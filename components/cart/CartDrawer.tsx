"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore();
  const total = subtotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={closeCart}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-[var(--bg)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
              <h2 className="font-[var(--font-display)] text-lg font-semibold text-[var(--teal)]">
                Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button onClick={closeCart} className="p-1 text-[var(--text-muted)] hover:text-[var(--text)]" aria-label="Close cart">
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-4 px-6 py-16">
                <ShoppingBag size={48} className="text-[var(--text-muted)]" />
                <p className="text-sm text-[var(--text-secondary)]">Your cart is empty</p>
                <Link href="/shop" onClick={closeCart} className="btn-primary rounded-full px-6 py-3 text-sm">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 border-b border-[var(--border)] py-4 last:border-0">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[var(--bg-secondary)]">
                        <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="line-clamp-2 text-sm font-medium text-[var(--text)]">{item.title}</p>
                        <p className="text-xs text-[var(--text-muted)]">{item.variantTitle}</p>
                        <p className="mt-1 text-sm font-semibold text-[var(--teal)]">{formatPrice(item.price)}</p>
                        <div className="mt-auto flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                              className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border)] hover:bg-[var(--bg-secondary)]"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="min-w-[1.5rem] text-center text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                              className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border)] hover:bg-[var(--bg-secondary)]"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId, item.variantId)}
                            className="text-[var(--text-muted)] hover:text-[var(--danger)]"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-[var(--text)]">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[var(--border)] px-6 py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">Subtotal</span>
                    <span className="font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">{formatPrice(total)}</span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">Shipping calculated at checkout</p>
                  <div className="mt-4 flex gap-3">
                    <Link href="/checkout" onClick={closeCart} className="btn-primary flex-1 rounded-full py-3 text-center text-sm">
                      Checkout
                    </Link>
                    <button onClick={closeCart} className="btn-ghost rounded-full px-6 py-3 text-sm">
                      Continue Shopping
                    </button>
                  </div>
                  <p className="mt-3 text-center text-xs text-[var(--text-muted)]">No account required — guest checkout available</p>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}