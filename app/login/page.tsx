"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.ok) {
      setSuccess(true);
      setTimeout(() => router.push("/account"), 1000);
    } else {
      setError(result.error || "Login failed. Please try again.");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)]">Sign in</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Optional — guest checkout is always available.</p>

      {success && (
        <div className="mt-6 flex items-center gap-2 rounded-lg bg-[var(--accent-glow)] px-4 py-3 text-sm font-medium text-[var(--success)]">
          <CheckCircle2 size={18} /> Signed in successfully. Redirecting...
        </div>
      )}

      {error && (
        <div className="mt-6 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-[var(--danger)]">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-[var(--text)]">Email</label>
          <div className="relative mt-1">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              placeholder="you@example.com"
              className="input-brand w-full pl-10"
            />
          </div>
        </div>
        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-[var(--text)]">Password</label>
          <div className="relative mt-1">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              placeholder="••••••••"
              className="input-brand w-full pl-10"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading || success}
          className="btn-primary flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm disabled:opacity-60"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-xs text-[var(--text-muted)]">
        Your account is stored securely by JOHN VARELIX LLC. Passwords are never stored in plain text.
      </div>

      <p className="mt-4 text-center text-sm text-[var(--text-muted)]">
        No account? <Link href="/register" className="text-[var(--accent)] hover:underline">Create one</Link>
      </p>
    </div>
  );
}