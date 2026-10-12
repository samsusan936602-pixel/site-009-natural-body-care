import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

const GUIDES = [
  { cat: "Soap Bars", title: "How to use a natural soap bar", body: "Lather with warm water between your hands or on a washcloth. Apply to skin, then rinse thoroughly. Allow the bar to dry between uses on a draining soap dish — this extends its life significantly. A 4 oz bar typically lasts 3-4 weeks with daily use." },
  { cat: "Shampoo Bars", title: "Transitioning to a shampoo bar", body: "Wet hair thoroughly. Rub the bar directly onto scalp in circular motions, or lather in hands first. Massage into roots, then work through lengths. Rinse with warm water. A vinegar rinse (1 tbsp apple cider vinegar in 1 cup water) helps remove buildup during the first 1-2 weeks of transition." },
  { cat: "Body Mist", title: "Applying body mist", body: "Hold 6-8 inches from skin and spray onto pulse points — wrists, neck, behind ears. Apply to clean, dry skin. Reapply as desired throughout the day. Body mists are lighter than perfumes and designed for all-over application." },
  { cat: "Bath Bombs", title: "Using bath bombs and soaks", body: "Fill bathtub with warm water to desired level. Drop in the bath bomb and allow it to fizz and dissolve completely. For bath soaks, add 1/2 cup to running water. Soak for 15-20 minutes. Rinse tub after use to prevent staining from botanical ingredients." },
  { cat: "Natural Deodorant", title: "Switching to natural deodorant", body: "Apply to clean, dry underarms. A pea-sized amount per arm is sufficient for stick or cream formulas. During the first 1-2 weeks, your body may adjust from aluminum-based antiperspirants. Reapply midday if needed during transition. Discontinue use if irritation occurs." },
  { cat: "Body Lotion", title: "When to apply body lotion", body: "Apply to damp skin immediately after showering or bathing — this locks in moisture. Use a quarter-sized amount per limb, massaging in upward circular motions. Focus on dry areas like elbows, knees, and heels. Reapply as needed throughout the day." },
];

export default function BathGuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Bath & body guide</h1>
      <p className="mt-3 text-base text-[var(--text-secondary)]">Practical usage guides for each product category.</p>
      <div className="mt-10 space-y-8">
        {GUIDES.map((guide, i) => (
          <RevealOnScroll key={i} delay={i * 0.05}>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{guide.cat}</p>
              <h2 className="mt-2 font-[var(--font-display)] text-xl font-semibold text-[var(--teal)]">{guide.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{guide.body}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}