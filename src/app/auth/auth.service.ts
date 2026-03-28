import { Injectable } from '@angular/core';

export interface DemoUser {
  name: string;
  email: string;
  password: string; // stored as base64 here (demo only)
  avatar?: string | null;
}

const USERS_KEY = 'ta_users';
const SESSION_KEY = 'ta_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor() {
    // seed a demo user if none
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) {
        const demo: DemoUser = { name: 'Demo User', email: 'demo@ta.local', password: btoa('demo123'), avatar: null };
        localStorage.setItem(USERS_KEY, JSON.stringify([demo]));
      }
    } catch (e) {}
  }

  private users(): DemoUser[] {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as DemoUser[];
    } catch (e) { return []; }
  }

  register(name: string, email: string, password: string) {
    const users = this.users();
    if (users.find(u => u.email === email)) {
      return { ok: false, error: 'Email already registered' };
    }
    const u: DemoUser = { name, email, password: btoa(password), avatar: null };
    users.push(u);
    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch (e) { return { ok: false, error: 'Storage error' }; }
    return { ok: true };
  }

  login(email: string, password: string) {
    const users = this.users();
    const u = users.find(x => x.email === email && x.password === btoa(password));
    if (!u) return { ok: false, error: 'Invalid credentials' };
    try { localStorage.setItem(SESSION_KEY, email); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('ta:auth-changed', { detail: { email } })); } catch (e) {}
    return { ok: true, user: u };
  }

  logout() {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    try { localStorage.removeItem('ta_profile'); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('ta:auth-changed', { detail: null })); } catch (e) {}
  }

  isAuthenticated() {
    try { return !!localStorage.getItem(SESSION_KEY); } catch (e) { return false; }
  }

  currentUser() {
    try {
      const email = localStorage.getItem(SESSION_KEY);
      if (!email) return null;
      return this.users().find(u => u.email === email) || null;
    } catch (e) { return null; }
  }
}
