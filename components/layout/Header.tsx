"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X, Search, User } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useAuthStore } from "@/lib/store/auth";
import { navLinks, siteConfig } from "@/config/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const totalItems = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const openCart = useCartStore((s) => s.openCart);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <>
      <div className="bg-[var(--teal)] px-4 py-2 text-center text-xs text-white/80">
        Free US shipping on orders over ${siteConfig.shipping.freeThreshold} · Product details and selected care essentials
      </div>
      <header className="sticky top-0 z-50 capsule-nav mx-auto max-w-7xl mt-3">
        <div className="flex items-center justify-between px-5 py-3">
          <Link href="/" className="font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">
            JOHN VARELIX
          </Link>
          <nav className="hidden items-center gap-6 lg:ml-5 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="link-underline text-sm font-medium text-[var(--text-secondary)]">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent)]"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <Link
              href={isAuthenticated ? "/account" : "/login"}
              className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent)]"
              aria-label={isAuthenticated ? "Account" : "Sign in"}
            >
              <User size={18} />
            </Link>
            <button
              onClick={openCart}
              className="relative p-2 text-[var(--text-secondary)] hover:text-[var(--accent)]"
              aria-label={`Open cart (${totalItems} items)`}
            >
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-[var(--text-secondary)] hover:text-[var(--accent)] lg:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[var(--border)]"
            >
              <form
                onSubmit={(e) => { e.preventDefault(); if (query) window.location.href = `/search?q=${encodeURIComponent(query)}`; }}
                className="flex items-center gap-2 px-5 py-3"
              >
                <Search size={16} className="text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute right-0 top-0 h-full w-72 bg-[var(--bg)] p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-[var(--font-display)] text-lg font-semibold">Menu</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={20} /></button>
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 border-t border-[var(--border)] pt-4">
                <Link
                  href={isAuthenticated ? "/account" : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {isAuthenticated ? "Account" : "Sign in"}
                </Link>
                {!isAuthenticated && (
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    Create account
                  </Link>
                )}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
