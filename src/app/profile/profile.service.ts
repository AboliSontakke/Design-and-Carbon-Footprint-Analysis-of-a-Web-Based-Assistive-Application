import { Injectable } from '@angular/core';
import { AuthService } from '../auth/auth.service';

export interface Profile {
  name?: string;
  email?: string;
  avatarDataUrl?: string | null;
  preferences?: Record<string, any>;
}

const STORAGE_KEY = 'ta_profile';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  constructor(private auth: AuthService) {}
  private getStorageKey(): string {
    const user = this.auth.currentUser();
    return user ? `${STORAGE_KEY}_${user.email}` : STORAGE_KEY;
  }

  getProfile(): Profile | null {
    try {
      const key = this.getStorageKey();
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw) as Profile;
    } catch (e) {
      return null;
    }
  }

  saveProfile(profile: Profile) {
    try {
      const key = this.getStorageKey();
      localStorage.setItem(key, JSON.stringify(profile));
      try {
        // notify other parts of the app that profile changed
        const ev = new CustomEvent('ta:profile-updated', { detail: profile });
        window.dispatchEvent(ev);
      } catch (e) {}
      return true;
    } catch (e) {
      return false;
    }
  }

  clearProfile() {
    try {
      const key = this.getStorageKey();
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }
}
