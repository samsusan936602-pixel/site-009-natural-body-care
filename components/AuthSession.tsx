"use client";
import { useEffect } from 'react';
import { useAuthStore } from '@/lib/store/auth';
export function AuthSession() {
  useEffect(() => { void useAuthStore.getState().refresh(); }, []);
  return null;
}
