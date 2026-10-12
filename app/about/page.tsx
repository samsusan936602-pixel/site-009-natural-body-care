import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";

export default function AboutPage() {
  const showcaseProducts = products.slice(0, 3);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)] sm:text-5xl">About JOHN VARELIX</h1>
        <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
          JOHN VARELIX is a curated storefront for natural body care and bath products. We organize products into six clear categories — cleansers, hair care, fragrance and accessories, sets, deodorant, and skin care — so you can find what you need without sorting through a generic aisle.
        </p>
      </RevealOnScroll>
      <RevealOnScroll delay={0.05}>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {showcaseProducts.map((p) => (
            <div key={p.id} className="aspect-square overflow-hidden rounded-lg bg-[var(--bg-secondary)]">
              <img src={p.images[0]} alt={p.title} className="h-full w-full object-contain p-2" loading="lazy" />
            </div>
          ))}
        </div>
      </RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 className="mt-12 font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">Our approach</h2>
        <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
          We believe in clear product information. Check the current product label for ingredients and contact our support team with any questions before choosing a product.
        </p>
        <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
          Products are sourced from multiple suppliers and categorized by function. Soap belongs in soap. Deodorant belongs in deodorant. The ingredient list tells the rest.
        </p>
      </RevealOnScroll>
      <RevealOnScroll delay={0.15}>
        <h2 className="mt-12 font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">Categories</h2>
        <div className="mt-3 space-y-3">
          {categories.map((cat) => (
            <div key={cat.id}>
              <p className="text-sm font-semibold text-[var(--teal)]">{cat.name}</p>
              <p className="text-sm text-[var(--text-secondary)]">{cat.description}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <h2 className="mt-12 font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">What we do not do</h2>
        <ul className="mt-3 space-y-2 text-base leading-7 text-[var(--text-secondary)]">
          <li>We do not fabricate founding stories or workshop locations.</li>
          <li>We do not publish review counts or ratings without a real review system.</li>
          <li>We do not use stock photos for product images — all product images come from the supplier.</li>
          <li>We do not claim every product is &quot;handcrafted&quot; or &quot;small-batch&quot; without evidence.</li>
        </ul>
      </RevealOnScroll>
      <RevealOnScroll delay={0.25}>
        <h2 className="mt-12 font-[var(--font-display)] text-2xl font-semibold text-[var(--teal)]">Contact</h2>
        <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
          Questions about a product or ingredient? Email us at support@johnvarelix.com or visit our contact page.
        </p>
      </RevealOnScroll>
    </div>
  );
}