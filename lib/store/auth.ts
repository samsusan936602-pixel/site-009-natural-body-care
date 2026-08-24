"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  email: string;
  name?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (email: string, password: string, name?: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) return { ok: false, error: data.error || "Login failed" };
          set({ user: { email }, isAuthenticated: true });
          return { ok: true };
        } catch {
          return { ok: false, error: "Network error" };
        }
      },
      register: async (email, password, name) => {
        try {
          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, name }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) return { ok: false, error: data.error || "Registration failed" };
          set({ user: { email, name }, isAuthenticated: true });
          return { ok: true };
        } catch {
          return { ok: false, error: "Network error" };
        }
      },
      logout: () => {
        fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
        set({ user: null, isAuthenticated: false });
      },
    }),
    { name: "terra-bath-auth" },
  ),
);