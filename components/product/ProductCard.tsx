"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Star } from "lucide-react";
import type { Product } from "@/lib/api/types";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/format";

interface Props {
  product: Product;
  showSku?: boolean;
}

export function ProductCard({ product, showSku = true }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const { addToast } = useToast();

  const availableVariant = product.variants.find((v) => v.available);
  const isAvailable = !!availableVariant;
  const hasSecondImage = product.images.length > 1;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!availableVariant) return;
    addItem({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      price: availableVariant.price,
      image: product.images[0],
      variantId: availableVariant.id,
      variantTitle: availableVariant.title,
    });
    addToast(`${product.title} added to cart`);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col"
    >
      <Link href={`/product/${product.id}`} className="block h-full">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-[var(--bg-secondary)]">
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-full w-full object-contain transition duration-500 group-hover:opacity-0"
            loading="lazy"
          />
          {hasSecondImage && (
            <img
              src={product.images[1]}
              alt={`${product.title} alternate view`}
              className="absolute inset-0 h-full w-full object-contain opacity-0 transition duration-500 group-hover:opacity-100"
              loading="lazy"
            />
          )}
          {product.images.length > 1 && !hasSecondImage && (
            <img
              src={product.images[1]}
              alt={`${product.title} alternate view`}
              className="absolute inset-0 h-full w-full object-contain opacity-0 transition duration-500 group-hover:opacity-100"
              loading="lazy"
            />
          )}
          {!isAvailable && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[var(--teal)]">Sold Out</span>
            </div>
          )}
          {isAvailable && (
            <button
              onClick={handleQuickAdd}
              className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--teal)] text-white opacity-0 shadow-lg transition-all duration-300 hover:bg-[var(--teal-light)] group-hover:opacity-100"
              aria-label={`Quick add ${product.title} to cart`}
            >
              <Plus size={16} />
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-1 flex-col">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">{product.category}</p>
          <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
            {product.title}
          </h3>
          {product.reviewCount > 0 ? (
            <div className="mt-1 flex min-h-[18px] items-center gap-1 text-xs text-[var(--text-muted)]">
              <Star size={12} className="fill-[var(--accent)] text-[var(--accent)]" />
              <span>{product.rating.toFixed(1)} ({product.reviewCount})</span>
            </div>
          ) : (
            <div className="mt-1 min-h-[18px] text-xs text-[var(--text-muted)]">New</div>
          )}
          <div className="mt-auto flex items-center justify-between pt-2">
            <span className="text-sm font-semibold text-[var(--teal)]">{formatPrice(product.price)}</span>
            {showSku && product.sku && <span className="text-[10px] text-[var(--text-muted)]">{product.sku}</span>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
