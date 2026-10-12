import { siteConfig } from "@/config/site";

export default function Prop65Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Proposition 65 Warning</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Proposition 65 Overview</h2>
        <p>California&apos;s Proposition 65 (the Safe Drinking Water and Toxic Enforcement Act of 1986) requires businesses to provide warnings to California residents about exposures to chemicals that cause cancer, birth defects, or other reproductive harm. A chemical listed as a carcinogen or reproductive toxicant under Prop 65 may be present in certain products even at trace levels. The list of chemicals is maintained by the California Office of Environmental Health Hazard Assessment (OEHHA).</p>

        <h2>2. JOHN VARELIX Products and Prop 65</h2>
        <p>Some JOHN VARELIX products contain essential oils, botanical extracts, and fragrance compounds that may include chemicals listed under Proposition 65. These may include, but are not limited to:</p>
        <ul className="ml-6 list-disc">
          <li><strong>Essential Oils:</strong> Some essential oils (e.g., lavender, eucalyptus, citrus) contain naturally occurring compounds such as linalool, limonene, and eugenol, which are on the Prop 65 list.</li>
          <li><strong>Fragrance Compounds:</strong> Natural and synthetic fragrance ingredients may contain trace amounts of listed chemicals.</li>
          <li><strong>Botanical Extracts:</strong> Plant-based ingredients may contain trace levels of heavy metals such as lead or cadmium due to natural soil content.</li>
        </ul>

        <h2>3. Lead and Cadmium Disclosure</h2>
        <p>Some botanical ingredients may contain trace amounts of lead or cadmium from natural soil deposits. These elements are naturally occurring in plants and are not added during manufacturing. The levels are typically below regulatory limits but may require a Prop 65 warning under California&apos;s stringent standards.</p>

        <h2>4. Natural Mineral Content</h2>
        <p>Products containing clay, salt, or mineral-based ingredients (e.g., bentonite clay, Epsom salt, Himalayan pink salt) may contain trace amounts of heavy metals. These are naturally occurring and not added during processing.</p>

        <h2>5. Warning Statement</h2>
        <p><strong>WARNING:</strong> Some JOHN VARELIX products may contain chemicals listed under California&apos;s Proposition 65. For more information, visit <a href="https://www.p65warnings.ca.gov" className="link-underline" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.</p>

        <h2>6. Product-Specific Information</h2>
        <p>For product-specific Prop 65 information, check the product page or contact {siteConfig.email}. We provide ingredient lists (materials) on every product page so you can make informed decisions.</p>

        <h2>7. OEHHA Reference</h2>
        <p>The complete Proposition 65 chemical list is available at the OEHHA website: <a href="https://oehha.ca.gov/proposition-65" className="link-underline" target="_blank" rel="noopener noreferrer">oehha.ca.gov/proposition-65</a>.</p>

        <h2>8. Contact</h2>
        <p>Questions about Prop 65? Contact {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/privacy" className="link-underline">Privacy Policy</a> and <a href="/faq" className="link-underline">FAQ</a>.</p>
      </div>
    </div>
  );
}