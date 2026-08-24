"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Contact us</h1>
      <p className="mt-3 text-base text-[var(--text-secondary)]">Questions about a product, ingredient, or order? Send us a message.</p>
      <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_1fr]">
        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 text-[var(--accent)]" /><div><p className="font-semibold text-[var(--teal)]">Address</p><p className="text-[var(--text-secondary)]">{siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p></div></div>
          <div className="flex items-center gap-3"><Phone size={16} className="text-[var(--accent)]" /><div><p className="font-semibold text-[var(--teal)]">Phone</p><p className="text-[var(--text-secondary)]">{siteConfig.phone}</p></div></div>
          <div className="flex items-center gap-3"><Mail size={16} className="text-[var(--accent)]" /><div><p className="font-semibold text-[var(--teal)]">Email</p><p className="text-[var(--text-secondary)]">{siteConfig.email}</p></div></div>
        </div>
        <div>
          {submitted ? (
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--success)]"><Check size={18} /> Message sent. We will reply within 1-2 business days.</div>
          ) : (
            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <input type="text" placeholder="Your name" required className="input-brand w-full" />
              <input type="email" placeholder="Email address" required className="input-brand w-full" />
              <textarea placeholder="Your message" required rows={4} className="input-brand w-full resize-none" />
              <button type="submit" className="btn-primary rounded-full px-6 py-3 text-sm">Send message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}