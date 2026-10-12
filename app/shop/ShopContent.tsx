"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { categories } from "@/config/site";
import { products } from "@/lib/data/products";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat");
  const sort = searchParams.get("sort");

  const filtered = useMemo(() => {
    let result = [...products];
    if (cat) result = result.filter((p) => p.categorySlug === cat);
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [cat, sort]);

  const activeCategory = categories.find((c) => c.slug === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--accent)]">Home</Link>
        <span className="mx-2">/</span>
        <span>{activeCategory ? activeCategory.name : "Shop All"}</span>
      </nav>

      <div className="border-b border-[var(--border)] pb-6">
        <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)] sm:text-4xl">
          {activeCategory ? activeCategory.name : "All Products"}
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {activeCategory ? activeCategory.description : "Browse our full collection of natural body care products."}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/shop"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${!cat ? "bg-[var(--teal)] text-white" : "border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"}`}
          >
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/shop?cat=${c.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${cat === c.slug ? "bg-[var(--teal)] text-white" : "border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"}`}
            >
              {c.name}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[var(--text-muted)]">Sort:</span>
          <Link href={`/shop?cat=${cat || ""}&sort=price-low`} className="hover:text-[var(--accent)]">Price ↑</Link>
          <span className="text-[var(--border)]">|</span>
          <Link href={`/shop?cat=${cat || ""}&sort=price-high`} className="hover:text-[var(--accent)]">Price ↓</Link>
        </div>
      </div>

      <p className="mt-4 text-sm text-[var(--text-muted)]">{filtered.length} {filtered.length === 1 ? "product" : "products"}</p>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <p className="text-sm text-[var(--text-secondary)]">No products found</p>
          <Link href="/shop" className="btn-primary rounded-full px-6 py-3 text-sm">View All Products</Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}