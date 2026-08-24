"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Leaf, Droplets, Sparkles, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { ProductCard } from "@/components/product/ProductCard";
import { categories, siteConfig } from "@/config/site";
import { products } from "@/lib/data/products";

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  if (subscribed) {
    return (
      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--success)]">
        <Check size={18} aria-hidden="true" />
        You are on the list. Check your inbox for 15% off.
      </div>
    );
  }
  return (
    <form
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
      onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }}
    >
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-white px-5 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-glow)]"
      />
      <button type="submit" className="btn-primary whitespace-nowrap rounded-full px-6 py-3 text-sm">Join the list</button>
    </form>
  );
}

export default function Home() {
  const featuredProducts = useMemo(
    () => categories.map((cat) => products.find((p) => p.categorySlug === cat.slug)).filter(Boolean).slice(0, 6),
    [],
  );
  const heroProducts = useMemo(() => products.filter((p) => p.images[0]).slice(0, 4), []);
  const galleryProducts = useMemo(() => products.filter((p) => p.images[0]).slice(10, 13), []);
  const heroProduct = products.find((p) => p.categorySlug === "natural-soap") ?? products[0];

  return (
    <>
      {/* Section 1: Grid Collage Hero */}
      <section className="relative overflow-hidden bg-[var(--teal)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr] lg:gap-8">
            <div className="flex flex-col justify-center">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]"
              >
                Botanical body care
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 max-w-2xl font-[var(--font-display)] text-5xl font-semibold leading-[0.96] tracking-[-0.03em] text-white sm:text-6xl xl:text-7xl"
              >
                Body care that starts with plants, not promises.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-lg text-base leading-7 text-white/70"
              >
                Soap bars, shampoo bars, body mists, bath bombs, deodorants, and lotions. Ingredient lists on every product page.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]">
                  Shop all <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/bath-guide" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                  Bath guide
                </Link>
              </motion.div>
              <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/15 pt-5 text-xs text-white/60 sm:text-sm">
                <div className="pr-4"><strong className="block text-white">US only</strong>Ships within the United States</div>
                <div className="border-x border-white/15 px-4"><strong className="block text-white">{siteConfig.returnsWindowDays} days</strong>Returns window</div>
                <div className="pl-4"><strong className="block text-white">Guest ready</strong>No account required</div>
              </div>
            </div>
            {/* Grid Collage — 4-tile asymmetric mosaic */}
            <div className="grid grid-cols-2 gap-3">
              {heroProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`overflow-hidden rounded-xl bg-white/5 ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "col-span-2" : ""}`}
                >
                  <Link href={`/product/${product.id}`} className="group block h-full">
                    <div className={`flex items-center justify-center ${i === 0 ? "h-full min-h-[18rem]" : "h-40 sm:h-48"}`}>
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="max-h-full max-w-full object-contain p-4 transition duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Leaf, label: "Ingredient transparency", sub: "Full lists on every product" },
            { icon: Droplets, label: "Free US shipping", sub: `On orders over $${siteConfig.shipping.freeThreshold}` },
            { icon: Heart, label: `${siteConfig.returnsWindowDays}-day returns`, sub: "Hassle-free return window" },
            { icon: Sparkles, label: "Guest checkout", sub: "No account required" },
          ].map((item, i) => (
            <RevealOnScroll key={i} delay={i * 0.06} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-glow)]">
                <item.icon size={18} className="text-[var(--accent)]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--teal)]">{item.label}</p>
                <p className="text-xs text-[var(--text-muted)]">{item.sub}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Section 3: Categories — Large feature cards stacked */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="border-b border-[var(--border)] pb-8">
              <h2 className="max-w-2xl font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--teal)] sm:text-5xl">
                Six categories. One routine.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-[var(--text-secondary)]">
                From morning shower to evening unwind — each category serves a specific part of your daily body care ritual.
              </p>
            </div>
          </RevealOnScroll>
          <div className="mt-2 divide-y divide-[var(--border)]">
            {categories.map((category, index) => {
              const catProduct = products.find((p) => p.categorySlug === category.slug);
              const count = products.filter((p) => p.categorySlug === category.slug).length;
              return (
                <RevealOnScroll key={category.id} delay={index * 0.05}>
                  <Link
                    href={`/shop?cat=${category.slug}`}
                    className="group grid items-center gap-4 py-8 transition-colors hover:bg-[var(--bg-secondary)]/50 sm:grid-cols-[6rem_minmax(12rem,1fr)_1.5fr_4rem] sm:gap-6 sm:px-4"
                  >
                    <span className="font-[var(--font-display)] text-3xl font-semibold text-[var(--accent)]/30">{String(index + 1).padStart(2, "0")}</span>
                    {catProduct && (
                      <div className="h-24 w-24 overflow-hidden rounded-lg bg-[var(--bg-secondary)]">
                        <img src={catProduct.images[0]} alt={category.name} className="h-full w-full object-contain" loading="lazy" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)] transition-colors group-hover:text-[var(--accent)]">{category.name}</h3>
                      <p className="mt-1 max-w-md text-sm leading-6 text-[var(--text-secondary)]">{category.description}</p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{count} products</p>
                    </div>
                    <ArrowRight size={20} className="ml-auto text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Featured Products — Masonry waterfall */}
      <section className="bg-[var(--bg-secondary)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">A considered edit</p>
                <h2 className="mt-3 font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--teal)] sm:text-5xl">Start with these.</h2>
              </div>
              <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--teal)] hover:text-[var(--accent)]">
                View all products <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
          <div className="mt-12 masonry-grid sm:columns-2 lg:columns-3">
            {featuredProducts.map((product, index) => product && (
              <RevealOnScroll key={product.id} delay={index * 0.08} className="masonry-item">
                <ProductCard product={product} showSku={false} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Ingredient Spotlight */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="max-w-2xl font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--teal)] sm:text-5xl">
              What goes in matters.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-[var(--text-secondary)]">
              Three botanical ingredients that show up across our collection.
            </p>
          </RevealOnScroll>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { name: "Shea Butter", desc: "Pressed from the nuts of the West African shea tree. Rich in vitamins A and E. Used in soaps, lotions, and balms for its moisturizing properties.", icon: Leaf },
              { name: "Essential Oil Blends", desc: "Steam-distilled and cold-pressed botanical oils. Lavender, eucalyptus, peppermint, and bergamot provide natural scent without synthetic fragrance.", icon: Droplets },
              { name: "Coconut Oil", desc: "Cold-pressed from mature coconut meat. Antibacterial and deeply moisturizing. Found in shampoo bars, deodorants, and bath products.", icon: Sparkles },
            ].map((item, i) => (
              <RevealOnScroll key={i} delay={i * 0.08}>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-glow)]">
                    <item.icon size={22} className="text-[var(--accent)]" />
                  </div>
                  <h3 className="font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Brand Story */}
      <section className="bg-[var(--teal)] py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_.92fr] lg:items-center lg:px-8">
          <RevealOnScroll>
            <p className="text-sm font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">Our approach</p>
            <h2 className="mt-4 max-w-xl font-[var(--font-display)] text-4xl font-semibold leading-[.98] tracking-[-0.03em] sm:text-5xl">
              Read the label. That is the brand story.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/70">
              Every product page lists the materials used. No vague claims about "natural" or "clean" — the ingredient list is right there. You decide what works for your skin.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/70">
              We source from multiple suppliers and categorize by function, not marketing. Soap belongs in soap. Deodorant belongs in deodorant. The ingredient list tells the rest.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-white">
              About Terra Bath <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <div className="border border-white/15 bg-white/[0.06] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4 text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
                <span>Product detail</span><span>Open data</span>
              </div>
              <dl className="mt-2 divide-y divide-white/10">
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-sm"><dt className="text-white/55">SKU</dt><dd className="font-medium text-white">{heroProduct?.sku || "TRB-SOAP-0001"}</dd></div>
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-sm"><dt className="text-white/55">Materials</dt><dd className="font-medium text-white">{heroProduct?.materials.slice(0, 3).join(", ") || "Shea Butter, Essential Oils, Glycerin"}</dd></div>
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-sm"><dt className="text-white/55">Returns</dt><dd className="font-medium text-white">{siteConfig.returnsWindowDays}-day window for eligible orders</dd></div>
              </dl>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 7: Product Gallery — real product images, no fabricated reviews */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-8">
              <h2 className="max-w-lg font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--teal)] sm:text-5xl">
                From the collection.
              </h2>
              <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--teal)] hover:text-[var(--accent)]">
                Browse all products <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {galleryProducts.map((product, index) => (
              <RevealOnScroll key={product.id} delay={index * 0.08}>
                <Link href={`/product/${product.id}`} className="group block overflow-hidden rounded-xl bg-[var(--bg-secondary)]">
                  <div className="aspect-[4/5] p-7">
                    <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-4">
                    <span className="line-clamp-1 text-sm font-semibold text-[var(--teal)]">{product.title}</span>
                    <Plus className="ml-3 shrink-0 text-[var(--accent)]" size={18} aria-hidden="true" />
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Newsletter */}
      <section className="border-t border-[var(--border)] bg-[var(--accent)] py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-white">A useful note, now and then.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/80">Ingredient guides and new arrivals, sent with a first-order offer.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
