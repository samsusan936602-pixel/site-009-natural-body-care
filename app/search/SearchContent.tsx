"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";

export default function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q")?.toLowerCase();
  const cat = searchParams.get("cat");

  const results = useMemo(() => {
    let r = [...products];
    if (q) r = r.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
    if (cat) r = r.filter((p) => p.categorySlug === cat);
    return r;
  }, [q, cat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--teal)]">Search</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{q ? `Results for "${q}"` : "Search for products by name, description, or ingredient."}</p>
      {q && (
        <form className="mt-4 flex gap-2">
          <input type="text" defaultValue={q} name="q" placeholder="Search..." className="input-brand flex-1" />
          <button type="submit" className="btn-primary rounded-full px-6 py-2 text-sm">Search</button>
        </form>
      )}
      {results.length > 0 ? (
        <>
          <p className="mt-4 text-sm text-[var(--text-muted)]">{results.length} {results.length === 1 ? "result" : "results"}</p>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      ) : q ? (
        <div className="mt-8 flex flex-col items-center gap-4 py-12">
          <p className="text-sm text-[var(--text-secondary)]">No products found for &quot;{q}&quot;</p>
          <Link href="/shop" className="btn-primary rounded-full px-6 py-3 text-sm">Browse all products</Link>
        </div>
      ) : null}
    </div>
  );
}