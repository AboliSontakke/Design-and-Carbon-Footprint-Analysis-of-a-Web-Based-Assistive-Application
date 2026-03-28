import { ApplicationConfig, Component, OnInit, OnDestroy } from '@angular/core';
import { provideRouter, RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { ProfileService } from './profile/profile.service';
import { AuthService } from './auth/auth.service';
import { routes } from './app.routes';
import { FormsModule } from '@angular/forms';
 


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
})
export class AppComponent implements OnInit {
  theme: 'light' | 'dark' = 'light';
  highContrast = false;
  fontLevel = 0; // -1 small, 0 default, +1 large
  reduceMotion = false;
  profileName: string | null = null;
  avatarUrl: string | null = null;
  showProfileMenu = false;
  isAuthenticated = false;
  isAuthPage = false;

  private _profileListener = (e: any) => {
    try {
      const p = e && e.detail ? e.detail : null;
      if (p) {
        this.profileName = p.name || null;
        this.avatarUrl = p.avatarDataUrl || null;
      }
    } catch (err) {}
  };

  private _authListener = (e: any) => {
    try {
      const has = !!e && !!e.detail;
      // if detail is an object with email, set authenticated
      this.isAuthenticated = !!(e && e.detail) || !!localStorage.getItem('ta_session') || !!localStorage.getItem('ta_auth');
      if (!this.isAuthenticated) {
        this.profileName = this.profileName || null;
      } else {
        // try load profile from auth service
        try { const p = this.profileService.getProfile(); if (p && p.name) this.profileName = p.name; } catch(e){}
      }
    } catch (err) {}
  };

  constructor(private profileService: ProfileService, private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    try {
      const stored = localStorage.getItem('ta_theme');
      const storedHC = localStorage.getItem('ta_high_contrast');
      if (stored === 'dark') this.theme = 'dark';
      // default to high-contrast black/white if user has no stored preference
      if (storedHC === 'true') this.highContrast = true;
      if (storedHC === null) {
        this.highContrast = true;
        try { localStorage.setItem('ta_high_contrast', 'true'); } catch (e) {}
      }
      // if theme not stored, set dark for better contrast
      if (stored === null) {
        this.theme = 'dark';
        try { localStorage.setItem('ta_theme', 'dark'); } catch (e) {}
      }
    } catch (e) {
      // ignore localStorage errors
    }

    this.applyTheme();
    this.applyContrast();
    // load font and motion prefs
    try {
      const f = localStorage.getItem('ta_font_level');
      const rm = localStorage.getItem('ta_reduce_motion');
      if (f) this.fontLevel = parseInt(f, 10) || 0;
      if (rm === 'true') this.reduceMotion = true;
    } catch (e) {}
    this.applyFontLevel();
    this.applyReduceMotion();

    // load local profile if present
    try {
      const p = this.profileService.getProfile();
      if (p && p.name) this.profileName = p.name || null;
      if (p && p.avatarDataUrl) this.avatarUrl = p.avatarDataUrl || null;
    } catch (e) {}

    // load auth state from AuthService
    try {
      this.isAuthenticated = this.authService.isAuthenticated();
      const user = this.authService.currentUser();
      if (user) {
        if (!this.profileName) this.profileName = user.name || user.email;
        if (!this.avatarUrl && (user as any).avatar) this.avatarUrl = (user as any).avatar;
      }
    } catch (e) {}

    // listen for profile updates (so header updates immediately after save)
    try {
      window.addEventListener('ta:profile-updated', this._profileListener as EventListener);
    } catch (e) {}
    try { window.addEventListener('ta:auth-changed', this._authListener as EventListener); } catch (e) {}

    // track route changes to hide header on auth pages
    try {
      this.router.events
        .pipe(filter((event: any) => event instanceof NavigationEnd))
        .subscribe((event: any) => {
          this.isAuthPage = event.url === '/' || event.url === '/login' || event.url === '/register';
        });
      // check initial route
      const url = this.router.url;
      this.isAuthPage = url === '/' || url === '/login' || url === '/register';
    } catch (e) {}
  }

  ngOnDestroy(): void {
    try { window.removeEventListener('ta:profile-updated', this._profileListener as EventListener); } catch (e) {}
    try { window.removeEventListener('ta:auth-changed', this._authListener as EventListener); } catch (e) {}
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('ta_theme', this.theme); } catch (e) {}
    this.applyTheme();
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  signInDemo() {
    const name = prompt('Demo sign in name (will be stored locally):');
    if (!name) return;
    try { localStorage.setItem('ta_auth', name); } catch (e) {}
    this.isAuthenticated = true;
    this.profileName = name;
    // keep dropdown open briefly to show change
    this.showProfileMenu = false;
  }

  signOut() {
    try { localStorage.removeItem('ta_auth'); } catch (e) {}
    this.isAuthenticated = false;
  }

  applyTheme() {
    const root = document.documentElement;
    if (this.theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      root.classList.add('ta-dark');
    } else {
      root.removeAttribute('data-theme');
      root.classList.remove('ta-dark');
    }
    // also update global vision-style when dark theme is active
    this.updateVisionScheme();
  }

  toggleHighContrast() {
    this.highContrast = !this.highContrast;
    try { localStorage.setItem('ta_high_contrast', String(this.highContrast)); } catch (e) {}
    this.applyContrast();
  }

  applyContrast() {
    const root = document.documentElement;
    if (this.highContrast) {
      root.setAttribute('data-contrast', 'high');
      root.classList.add('ta-high-contrast');
      root.classList.add('strict-bw');
    } else {
      root.removeAttribute('data-contrast');
      root.classList.remove('ta-high-contrast');
      root.classList.remove('strict-bw');
    }
    // update vision scheme when contrast changes
    this.updateVisionScheme();
  }

  increaseFont() {
    if (this.fontLevel < 2) this.fontLevel++;
    try { localStorage.setItem('ta_font_level', String(this.fontLevel)); } catch (e) {}
    this.applyFontLevel();
  }

  decreaseFont() {
    if (this.fontLevel > -2) this.fontLevel--;
    try { localStorage.setItem('ta_font_level', String(this.fontLevel)); } catch (e) {}
    this.applyFontLevel();
  }

  applyFontLevel() {
    const root = document.documentElement;
    root.classList.remove('ta-font-sm','ta-font-md','ta-font-lg');
    if (this.fontLevel <= -1) root.classList.add('ta-font-sm');
    else if (this.fontLevel >= 1) root.classList.add('ta-font-lg');
    else root.classList.add('ta-font-md');
  }

  toggleReduceMotion() {
    this.reduceMotion = !this.reduceMotion;
    try { localStorage.setItem('ta_reduce_motion', String(this.reduceMotion)); } catch (e) {}
    this.applyReduceMotion();
  }

  applyReduceMotion() {
    const root = document.documentElement;
    if (this.reduceMotion) root.classList.add('ta-reduce-motion');
    else root.classList.remove('ta-reduce-motion');
  }

  updateVisionScheme() {
    const root = document.documentElement;
    // apply the Vision palette globally when high contrast or dark theme
    if (this.highContrast || this.theme === 'dark') {
      root.classList.add('ta-vision-scheme');
    } else {
      root.classList.remove('ta-vision-scheme');
    }
  }
}

