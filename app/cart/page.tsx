"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCartStore();
  const total = subtotal();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <ShoppingBag size={48} className="text-[var(--text-muted)]" />
        <h1 className="mt-4 font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">Your cart is empty</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">Browse our natural body care collection.</p>
        <Link href="/shop" className="btn-primary mt-6 rounded-full px-6 py-3 text-sm">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)]">Your Cart</h1>
      <div className="mt-8 divide-y divide-[var(--border)]">
        {items.map((item) => (
          <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-6">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--bg-secondary)]">
              <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
            </div>
            <div className="flex flex-1 flex-col">
              <Link href={`/product/${item.productId}`} className="text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]">{item.title}</Link>
              <p className="text-xs text-[var(--text-muted)]">{item.variantTitle}</p>
              <p className="mt-1 text-sm font-semibold text-[var(--teal)]">{formatPrice(item.price)}</p>
              <div className="mt-auto flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="flex h-7 w-7 items-center justify-center rounded border border-[var(--border)] hover:bg-[var(--bg-secondary)]" aria-label="Decrease quantity"><Minus size={12} /></button>
                  <span className="min-w-[1.5rem] text-center text-sm font-medium">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="flex h-7 w-7 items-center justify-center rounded border border-[var(--border)] hover:bg-[var(--bg-secondary)]" aria-label="Increase quantity"><Plus size={12} /></button>
                </div>
                <button onClick={() => removeItem(item.productId, item.variantId)} className="text-[var(--text-muted)] hover:text-[var(--danger)]" aria-label="Remove item"><Trash2 size={16} /></button>
              </div>
            </div>
            <p className="text-sm font-semibold text-[var(--text)]">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 border-t border-[var(--border)] pt-6">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[var(--text-secondary)]">Subtotal</span>
          <span className="font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">{formatPrice(total)}</span>
        </div>
        <p className="mt-1 text-xs text-[var(--text-muted)]">Shipping calculated at checkout</p>
        <div className="mt-6 flex gap-3">
          <Link href="/checkout" className="btn-primary flex-1 rounded-full py-3.5 text-center text-sm">Checkout</Link>
          <Link href="/shop" className="btn-ghost rounded-full px-6 py-3.5 text-sm">Continue Shopping</Link>
        </div>
        <p className="mt-3 text-center text-xs text-[var(--text-muted)]">No account required — guest checkout available</p>
      </div>
    </div>
  );
}