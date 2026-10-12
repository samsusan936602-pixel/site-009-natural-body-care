"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ShoppingBag, Package, User as UserIcon, Mail } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items, subtotal } = useCartStore();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    setTimeout(() => {
      setLoggingOut(false);
      router.push("/");
    }, 500);
  };

  // Not logged in — show sign in prompt
  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)]">Account</h1>
        <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8 text-center">
          <UserIcon size={48} className="mx-auto text-[var(--text-muted)]" />
          <h2 className="mt-4 font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">You are not signed in</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Sign in to view your account, or continue as a guest.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/login" className="btn-primary rounded-full px-6 py-3 text-sm">Sign in</Link>
            <Link href="/register" className="btn-ghost rounded-full px-6 py-3 text-sm">Create account</Link>
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)]">Guest checkout is always available — no account required to shop.</p>
        </div>
      </div>
    );
  }

  // Logged in — show account dashboard
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)]">Account</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <Mail size={14} className="text-[var(--accent)]" />
            {user?.email}
          </div>
        </div>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="btn-ghost flex items-center gap-2 rounded-full px-5 py-2.5 text-sm"
        >
          <LogOut size={16} /> {loggingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {/* Cart summary */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-[var(--accent)]" />
            <h2 className="font-[var(--font-display)] text-lg font-semibold text-[var(--teal)]">Cart</h2>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {items.length > 0 ? `${items.length} ${items.length === 1 ? "item" : "items"} · ${formatPrice(subtotal())}` : "Your cart is empty"}
          </p>
          {items.length > 0 && (
            <Link href="/cart" className="mt-3 inline-block text-sm font-semibold text-[var(--accent)] hover:underline">View cart →</Link>
          )}
        </div>

        {/* Orders */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
          <div className="flex items-center gap-2">
            <Package size={18} className="text-[var(--accent)]" />
            <h2 className="font-[var(--font-display)] text-lg font-semibold text-[var(--teal)]">Orders</h2>
          </div>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Online ordering will open when payments are enabled.</p>
          <Link href="/shop" className="mt-3 inline-block text-sm font-semibold text-[var(--accent)] hover:underline">Start shopping →</Link>
        </div>

        {/* Profile */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:col-span-2">
          <div className="flex items-center gap-2">
            <UserIcon size={18} className="text-[var(--accent)]" />
            <h2 className="font-[var(--font-display)] text-lg font-semibold text-[var(--teal)]">Profile</h2>
          </div>
          <dl className="mt-4 divide-y divide-[var(--border)]">
            <div className="grid grid-cols-[8rem_1fr] gap-4 py-2 text-sm">
              <dt className="text-[var(--text-muted)]">Name</dt>
              <dd className="font-medium text-[var(--text)]">{user?.name || "Not provided"}</dd>
            </div>
            <div className="grid grid-cols-[8rem_1fr] gap-4 py-2 text-sm">
              <dt className="text-[var(--text-muted)]">Email</dt>
              <dd className="font-medium text-[var(--text)]">{user?.email}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-xs text-[var(--text-muted)]">
        Your account details are stored securely on our server.
      </div>
    </div>
  );
}