"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Phone, Check, ShieldCheck } from "lucide-react";
import {
  FaApplePay,
  FaCcAmex,
  FaCcDiscover,
  FaCcMastercard,
  FaCcVisa,
  FaPaypal,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { siteConfig } from "@/config/site";
import { categories } from "@/config/site";

const paymentMethods: Array<{ label: string; icon: IconType; className: string }> = [
  { label: "Visa", icon: FaCcVisa, className: "text-[#1434CB]" },
  { label: "Mastercard", icon: FaCcMastercard, className: "text-[#EB001B]" },
  { label: "American Express", icon: FaCcAmex, className: "text-[#1F72CD]" },
  { label: "Discover", icon: FaCcDiscover, className: "text-[#231F20]" },
  { label: "PayPal", icon: FaPaypal, className: "text-[#003087]" },
  { label: "Apple Pay", icon: FaApplePay, className: "text-black" },
];

function PaymentMarks() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
        Payment methods
      </span>
      <ul className="flex flex-wrap items-center justify-center gap-2 sm:justify-start" aria-label="Payment method logos">
        {paymentMethods.map(({ label, icon: Icon, className }) => (
          <li
            key={label}
            title={label}
            aria-label={label}
            className="flex h-9 w-14 items-center justify-center rounded-md border border-black/10 bg-white shadow-sm"
          >
            <Icon aria-hidden="true" className={`h-6 w-auto max-w-10 ${className}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function CheckoutStatus() {
  return (
    <div
      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/60"
      aria-label="Demo checkout. No payment processed."
    >
      <ShieldCheck size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
      <span><strong className="font-semibold text-white/80">Demo checkout</strong> · No payment processed</span>
    </div>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="mt-auto bg-[var(--teal-dark)] text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr]">
          <div>
            <h3 className="font-[var(--font-display)] text-xl font-semibold text-white">Terra Bath</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/60">{siteConfig.description}</p>
            <div className="mt-4 space-y-2 text-xs text-white/50">
              <div className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" /> <span>{siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</span></div>
              <div className="flex items-center gap-2"><Phone size={14} /> <span>{siteConfig.phone}</span></div>
              <div className="flex items-center gap-2"><Mail size={14} /> <span>{siteConfig.email}</span></div>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}><Link href={`/shop?cat=${cat.slug}`} className="hover:text-[var(--accent)]">{cat.name}</Link></li>
              ))}
              <li><Link href="/shop" className="hover:text-[var(--accent)]">Shop All</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">Support</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-[var(--accent)]">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-[var(--accent)]">FAQ</Link></li>
              <li><Link href="/bath-guide" className="hover:text-[var(--accent)]">Bath Guide</Link></li>
              <li><Link href="/shipping" className="hover:text-[var(--accent)]">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-[var(--accent)]">Returns</Link></li>
              <li><Link href="/warranty" className="hover:text-[var(--accent)]">Warranty</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">Legal</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-[var(--accent)]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[var(--accent)]">Terms of Service</Link></li>
              <li><Link href="/refund" className="hover:text-[var(--accent)]">Refund Policy</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-[var(--accent)]">Cookie Policy</Link></li>
              <li><Link href="/prop65" className="hover:text-[var(--accent)]">Prop 65 Warning</Link></li>
              <li><Link href="/privacy#ccpa" className="hover:text-[var(--accent)]">Do Not Sell My Info</Link></li>
              <li><Link href="/accessibility" className="hover:text-[var(--accent)]">Accessibility</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">Newsletter</h4>
            <p className="mt-4 text-sm text-white/60">Get ingredient guides and new arrivals.</p>
            {subscribed ? (
              <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                <Check size={16} /> You are on the list.
              </div>
            ) : (
              <form
                className="mt-3 flex flex-col gap-2 sm:flex-row"
                onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                  aria-label="Email address"
                />
                <button type="submit" className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center gap-5 border-t border-white/10 pt-6 sm:flex-row sm:flex-wrap sm:justify-start">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} {siteConfig.legal.companyName}. All rights reserved.</p>
          <PaymentMarks />
          <CheckoutStatus />
        </div>
      </div>
    </footer>
  );
}
