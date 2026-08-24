"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CreditCard, Truck, User as UserIcon, AlertCircle, Loader2 } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useAuthStore } from "@/lib/store/auth";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";

interface ContactInfo { email: string; firstName: string; lastName: string; phone: string; }
interface ShippingInfo { address: string; apartment: string; city: string; state: string; zip: string; }

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [contact, setContact] = useState<ContactInfo>({
    email: user?.email || "",
    firstName: user?.name || "",
    lastName: "",
    phone: "",
  });
  const [shipping, setShipping] = useState<ShippingInfo>({
    address: "", apartment: "", city: "", state: "", zip: "",
  });

  const total = subtotal();
  const shippingCost = total >= siteConfig.shipping.freeThreshold * 100 ? 0 : siteConfig.shipping.standardRate * 100;
  const grandTotal = total + shippingCost;

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-glow)]">
          <Check size={32} className="text-[var(--accent)]" />
        </div>
        <h1 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">Demo order placed</h1>
        <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
          This is a development preview. No payment was processed and no order was shipped.
          Do not enter real payment information.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/shop" className="btn-primary rounded-full px-6 py-3 text-sm">Continue Shopping</Link>
          {isAuthenticated && <Link href="/account" className="btn-ghost rounded-full px-6 py-3 text-sm">View Account</Link>}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <h1 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">Your cart is empty</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">Add items to your cart before checking out.</p>
        <Link href="/shop" className="btn-primary mt-6 rounded-full px-6 py-3 text-sm">Start Shopping</Link>
      </div>
    );
  }

  const steps = [
    { label: "Contact", icon: UserIcon },
    { label: "Shipping", icon: Truck },
    { label: "Review", icon: CreditCard },
  ];

  const validateContact = () => {
    if (!contact.email || !contact.firstName || !contact.lastName) {
      setError("Please fill in all required contact fields.");
      return false;
    }
    setError("");
    return true;
  };

  const validateShipping = () => {
    if (!shipping.address || !shipping.city || !shipping.state || !shipping.zip) {
      setError("Please fill in all required shipping fields.");
      return false;
    }
    setError("");
    return true;
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      clear();
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-4 rounded-lg bg-[var(--accent-glow)] px-4 py-3 text-sm text-[var(--teal)]">
        Development preview — no payment is processed. Do not enter real payment information.
      </div>

      <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)]">Checkout</h1>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        {isAuthenticated ? `Signed in as ${user?.email}` : "Guest checkout — no account required"}
        {!isAuthenticated && <Link href="/login" className="ml-2 text-[var(--accent)] hover:underline">Sign in</Link>}
      </p>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-[var(--danger)]">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      {/* Step indicator */}
      <div className="mt-6 flex gap-2">
        {steps.map((s, i) => (
          <div key={s.label} className="flex items-center gap-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${i + 1 <= step ? "bg-[var(--teal)] text-white" : "bg-[var(--bg-secondary)] text-[var(--text-muted)]"}`}>
              {i + 1 < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`text-sm ${i + 1 <= step ? "font-semibold text-[var(--teal)]" : "text-[var(--text-muted)]"}`}>{s.label}</span>
            {i < steps.length - 1 && <span className="mx-2 text-[var(--border)]">—</span>}
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {/* Step 1: Contact */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">Contact information</h2>
              <div>
                <label htmlFor="ck-email" className="block text-sm font-medium text-[var(--text)]">Email *</label>
                <input id="ck-email" type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} required placeholder="you@example.com" className="input-brand mt-1 w-full" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ck-first" className="block text-sm font-medium text-[var(--text)]">First name *</label>
                  <input id="ck-first" type="text" value={contact.firstName} onChange={(e) => setContact({ ...contact, firstName: e.target.value })} required placeholder="Jane" className="input-brand mt-1 w-full" />
                </div>
                <div>
                  <label htmlFor="ck-last" className="block text-sm font-medium text-[var(--text)]">Last name *</label>
                  <input id="ck-last" type="text" value={contact.lastName} onChange={(e) => setContact({ ...contact, lastName: e.target.value })} required placeholder="Doe" className="input-brand mt-1 w-full" />
                </div>
              </div>
              <div>
                <label htmlFor="ck-phone" className="block text-sm font-medium text-[var(--text)]">Phone (optional)</label>
                <input id="ck-phone" type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+1-555-0123" className="input-brand mt-1 w-full" />
              </div>
              <button onClick={() => { if (validateContact()) setStep(2); }} className="btn-primary rounded-full px-6 py-3 text-sm">Continue to shipping</button>
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">Shipping address</h2>
              <div>
                <label htmlFor="ck-addr" className="block text-sm font-medium text-[var(--text)]">Street address *</label>
                <input id="ck-addr" type="text" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} required placeholder="123 Main St" className="input-brand mt-1 w-full" />
              </div>
              <div>
                <label htmlFor="ck-apt" className="block text-sm font-medium text-[var(--text)]">Apartment, suite, etc. (optional)</label>
                <input id="ck-apt" type="text" value={shipping.apartment} onChange={(e) => setShipping({ ...shipping, apartment: e.target.value })} placeholder="Apt 4B" className="input-brand mt-1 w-full" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ck-city" className="block text-sm font-medium text-[var(--text)]">City *</label>
                  <input id="ck-city" type="text" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} required placeholder="Portland" className="input-brand mt-1 w-full" />
                </div>
                <div>
                  <label htmlFor="ck-state" className="block text-sm font-medium text-[var(--text)]">State *</label>
                  <input id="ck-state" type="text" value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })} required placeholder="OR" className="input-brand mt-1 w-full" />
                </div>
              </div>
              <div>
                <label htmlFor="ck-zip" className="block text-sm font-medium text-[var(--text)]">ZIP code *</label>
                <input id="ck-zip" type="text" value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} required placeholder="97201" className="input-brand mt-1 w-full" />
              </div>
              <p className="text-xs text-[var(--text-muted)]">US addresses only. Ships within the United States.</p>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-ghost rounded-full px-6 py-3 text-sm">Back</button>
                <button onClick={() => { if (validateShipping()) setStep(3); }} className="btn-primary rounded-full px-6 py-3 text-sm">Continue to review</button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">Review your order</h2>

              {/* Contact summary */}
              <div className="rounded-lg border border-[var(--border)] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[var(--teal)]">Contact</h3>
                  <button onClick={() => setStep(1)} className="text-xs text-[var(--accent)] hover:underline">Edit</button>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{contact.firstName} {contact.lastName}</p>
                <p className="text-sm text-[var(--text-secondary)]">{contact.email}</p>
                {contact.phone && <p className="text-sm text-[var(--text-secondary)]">{contact.phone}</p>}
              </div>

              {/* Shipping summary */}
              <div className="rounded-lg border border-[var(--border)] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[var(--teal)]">Shipping address</h3>
                  <button onClick={() => setStep(2)} className="text-xs text-[var(--accent)] hover:underline">Edit</button>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{shipping.address}{shipping.apartment ? `, ${shipping.apartment}` : ""}</p>
                <p className="text-sm text-[var(--text-secondary)]">{shipping.city}, {shipping.state} {shipping.zip}</p>
                <p className="text-sm text-[var(--text-secondary)]">United States</p>
              </div>

              {/* Items */}
              <div className="rounded-lg border border-[var(--border)]">
                <h3 className="border-b border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--teal)]">Items ({items.length})</h3>
                <div className="divide-y divide-[var(--border)]">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="flex items-center gap-3 px-4 py-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded bg-[var(--bg-secondary)]">
                        <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[var(--text)]">{item.title}</p>
                        <p className="text-xs text-[var(--text-muted)]">{item.variantTitle} × {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-[var(--text)]">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[var(--text-muted)]">By placing this demo order you acknowledge that no payment will be processed and no items will be shipped.</p>

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-ghost rounded-full px-6 py-3 text-sm" disabled={loading}>Back</button>
                <button onClick={handlePlaceOrder} disabled={loading} className="btn-primary flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm disabled:opacity-60">
                  {loading && <Loader2 size={16} className="animate-spin" />}
                  {loading ? "Placing order..." : "Place Demo Order"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary sidebar */}
        <div className="sticky top-24 h-fit rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
          <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--teal)]">Order summary</h3>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-[var(--text-muted)]">Subtotal ({items.length} {items.length === 1 ? "item" : "items"})</span><span>{formatPrice(total)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-muted)]">Shipping</span><span>{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span></div>
            {shippingCost > 0 && total < siteConfig.shipping.freeThreshold * 100 && (
              <p className="text-xs text-[var(--accent)]">Add {formatPrice(siteConfig.shipping.freeThreshold * 100 - total)} more for free shipping</p>
            )}
            <div className="border-t border-[var(--border)] pt-2">
              <div className="flex justify-between font-semibold"><span>Total</span><span className="text-[var(--teal)]">{formatPrice(grandTotal)}</span></div>
            </div>
          </div>

          {/* Shipping method */}
          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Shipping method</p>
            <div className="mt-2 space-y-2">
              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[var(--accent)] bg-[var(--accent-glow)] px-3 py-2 text-sm">
                <span className="font-medium text-[var(--teal)]">Standard (3-5 days)</span>
                <span className="font-semibold">{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
              </label>
              <p className="text-xs text-[var(--text-muted)]">Expedited and overnight options available at next step in production.</p>
            </div>
          </div>

          <p className="mt-4 text-xs text-[var(--text-muted)]">Free shipping on orders over ${siteConfig.shipping.freeThreshold}.</p>
        </div>
      </div>
    </div>
  );
}