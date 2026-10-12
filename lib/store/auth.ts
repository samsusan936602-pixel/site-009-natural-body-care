"use client";
import { create } from 'zustand';
interface User { email: string; name?: string; }
interface AuthState {
  user: User | null; isAuthenticated: boolean;
  refresh: () => Promise<void>;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (email: string, password: string, name?: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
}
export const useAuthStore = create<AuthState>((set) => {
  const submit = async (action: string, email: string, password: string, name?: string) => {
    try {
      const res = await fetch(`/api/auth/${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, name }) });
      const data = await res.json();
      if (!res.ok) return { ok: false, error: data.error || 'Please try again.' };
      set({ user: data.user, isAuthenticated: true }); return { ok: true };
    } catch { return { ok: false, error: 'Network error. Please try again.' }; }
  };
  return {
    user: null, isAuthenticated: false,
    refresh: async () => {
      try { const res = await fetch('/api/auth/me', { cache: 'no-store' }); const data = await res.json(); set({ user: data.user, isAuthenticated: !!data.user }); }
      catch { set({ user: null, isAuthenticated: false }); }
    },
    login: (email, password) => submit('login', email, password),
    register: (email, password, name) => submit('register', email, password, name),
    logout: async () => { const res = await fetch('/api/auth/logout', { method: 'POST' }); if (!res.ok) throw new Error('Sign out failed'); set({ user: null, isAuthenticated: false }); },
  };
});
