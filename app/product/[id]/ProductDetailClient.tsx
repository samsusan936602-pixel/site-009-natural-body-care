"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Check, Star } from "lucide-react";
import type { Product, ProductVariant } from "@/lib/api/types";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const { addToast } = useToast();

  // Extract scent and size options from variants
  const { scents, sizes, hasScent, hasSize } = useMemo(() => {
    const scentSet = new Set<string>();
    const sizeSet = new Set<string>();
    for (const v of product.variants) {
      if (v.scent) scentSet.add(v.scent);
      if (v.size) sizeSet.add(v.size);
    }
    const scents = [...scentSet];
    const sizes = [...sizeSet];
    return { scents, sizes, hasScent: scents.length > 0, hasSize: sizes.length > 0 };
  }, [product]);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedScent, setSelectedScent] = useState<string | null>(
    scents.length > 0 ? scents.find(s => product.variants.find(v => v.scent === s && v.available)) || scents[0] : null,
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(
    sizes.length > 0 ? sizes.find(s => product.variants.find(v => v.size === s && v.available)) || sizes[0] : null,
  );

  // Find matching variant based on selected scent + size
  const selectedVariant = useMemo<ProductVariant | undefined>(() => {
    if (!hasScent && !hasSize) {
      // Single variant or flat-title variants
      return product.variants[selectedVariantIdx];
    }
    return product.variants.find(v => {
      const scentMatch = !hasScent || v.scent === selectedScent;
      const sizeMatch = !hasSize || v.size === selectedSize;
      return scentMatch && sizeMatch;
    });
  }, [product, hasScent, hasSize, selectedScent, selectedSize, selectedVariantIdx]);

  const isAvailable = selectedVariant?.available ?? false;
  const relatedProducts = products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedVariant || !isAvailable) return;
    addItem({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      price: selectedVariant.price,
      image: product.images[0],
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
    }, quantity);
    addToast(`${product.title} added to cart`);
  };

  // Check if a scent+size combo is available
  const isComboAvailable = (scent?: string | null, size?: string | null) => {
    return product.variants.some(v => {
      const sm = !scent || v.scent === scent;
      const zm = !size || v.size === size;
      return sm && zm && v.available;
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--accent)]">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?cat=${product.categorySlug}`} className="hover:text-[var(--accent)]">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--text)]">{product.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square overflow-hidden rounded-xl bg-[var(--bg-secondary)]">
            <img src={product.images[selectedImage]} alt={product.title} className="h-full w-full object-contain" />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`h-20 w-20 overflow-hidden rounded-lg border-2 transition ${i === selectedImage ? "border-[var(--accent)]" : "border-transparent hover:border-[var(--border)]"}`}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img} alt={`${product.title} view ${i + 1}`} className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">{product.category}</p>
          <h1 className="mt-2 font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)] sm:text-4xl">{product.title}</h1>
          <p className="mt-3 text-2xl font-semibold text-[var(--teal)]">
            {selectedVariant ? formatPrice(selectedVariant.price) : formatPrice(product.price)}
          </p>

          {product.reviewCount > 0 && (
            <div className="mt-2 flex items-center gap-1 text-sm text-[var(--text-muted)]">
              <Star size={14} className="fill-[var(--accent)] text-[var(--accent)]" />
              <span>{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
            </div>
          )}

          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{product.longDescription}</p>

          {/* SKU */}
          {product.sku && <p className="mt-3 text-xs text-[var(--text-muted)]">SKU: {product.sku}</p>}

          {/* Materials */}
          {product.materials.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[var(--teal)]">Materials</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.materials.map((m, i) => (
                  <span key={i} className="rounded-full bg-[var(--bg-secondary)] px-3 py-1 text-xs text-[var(--text-secondary)]">{m}</span>
                ))}
              </div>
            </div>
          )}

          {/* Specs */}
          {Object.keys(product.specs).length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[var(--teal)]">Specifications</h3>
              <dl className="mt-2 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-[8rem_1fr] gap-4 px-4 py-2 text-sm">
                    <dt className="text-[var(--text-muted)]">{key}</dt>
                    <dd className="font-medium text-[var(--text)]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Scent Selection */}
          {hasScent && scents.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[var(--teal)]">
                Scent {selectedScent && <span className="font-normal text-[var(--text-muted)]">— {selectedScent}</span>}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {scents.map((scent) => {
                  const comboAvailable = isComboAvailable(scent, selectedSize);
                  return (
                    <button
                      key={scent}
                      onClick={() => setSelectedScent(scent)}
                      disabled={!comboAvailable}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                        selectedScent === scent
                          ? "border-[var(--accent)] bg-[var(--accent-glow)] text-[var(--teal)]"
                          : comboAvailable
                            ? "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--text-muted)] line-through opacity-50"
                      }`}
                    >
                      {scent}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {hasSize && sizes.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold text-[var(--teal)]">
                Size {selectedSize && <span className="font-normal text-[var(--text-muted)]">— {selectedSize}</span>}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {sizes.map((size) => {
                  const comboAvailable = isComboAvailable(selectedScent, size);
                  const sizeVariant = product.variants.find(v => v.size === size);
                  const priceDiff = sizeVariant ? sizeVariant.price - product.price : 0;
                  const priceLabel = priceDiff !== 0 ? ` (${priceDiff > 0 ? "+" : ""}${formatPrice(Math.abs(priceDiff))})` : "";
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      disabled={!comboAvailable}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                        selectedSize === size
                          ? "border-[var(--accent)] bg-[var(--accent-glow)] text-[var(--teal)]"
                          : comboAvailable
                            ? "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--text-muted)] line-through opacity-50"
                      }`}
                    >
                      {size}{priceLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Fallback: flat variant selection (no scent/size attributes) */}
          {!hasScent && !hasSize && product.variants.length > 1 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-[var(--teal)]">Options</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const idx = product.variants.indexOf(v);
                  const isSelected = selectedVariant?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantIdx(idx)}
                      disabled={!v.available}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                        isSelected
                          ? "border-[var(--accent)] bg-[var(--accent-glow)] text-[var(--teal)]"
                          : v.available
                            ? "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--text-muted)] line-through opacity-50"
                      }`}
                    >
                      {v.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] hover:bg-[var(--bg-secondary)]"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="min-w-[2rem] text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] hover:bg-[var(--bg-secondary)]"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!isAvailable}
              className="btn-primary flex-1 rounded-full py-3.5 text-sm disabled:opacity-50"
            >
              {isAvailable ? (
                <span className="flex items-center justify-center gap-2"><ShoppingBag size={16} /> Add to Cart</span>
              ) : (
                "Out of Stock"
              )}
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Check size={14} className="text-[var(--success)]" />
            <span>7-day return window · Ships in 1-2 business days · Guest checkout available</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 border-t border-[var(--border)] pt-12">
          <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">Related products</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
