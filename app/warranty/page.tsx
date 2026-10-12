import { siteConfig } from "@/config/site";

export default function WarrantyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Warranty Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Warranty Period</h2>
        <p>We provide a 1-year warranty from the date of purchase against manufacturing defects for body care tools and accessories (e.g., soap dishes, bath accessories). Consumable products (soaps, lotions, mists, bath bombs, deodorants) are not covered by warranty due to their nature.</p>

        <h2>2. What Is Covered</h2>
        <p>This warranty covers manufacturing defects in materials and workmanship. It does not cover damage caused by normal wear and tear, misuse, improper care, accidents, or unauthorized modifications.</p>

        <h2>3. How to File a Warranty Claim</h2>
        <p>Contact {siteConfig.email} with your order number, a description of the defect, and a photo. We will evaluate your claim within 5-7 business days and provide instructions for returning the item if needed.</p>

        <h2>4. Warranty Remedies</h2>
        <p>If a valid warranty claim is approved, we will, at our option: (a) repair the item; (b) replace the item with the same or a comparable product; or (c) issue a refund for the purchase price.</p>

        <h2>5. Non-Transferable</h2>
        <p>This warranty is non-transferable and applies only to the original purchaser. Proof of purchase from {siteConfig.legal.companyName} is required.</p>

        <h2>6. Extended Warranty</h2>
        <p>We offer a 90-day extended warranty period for products registered through your account. Registration is optional and does not affect your standard warranty coverage.</p>

        <h2>7. Paid Repairs</h2>
        <p>For issues outside warranty coverage, we offer paid repair services on a case-by-case basis. Contact {siteConfig.email} for an estimate.</p>

        <h2>8. Shipping for Warranty Returns</h2>
        <p>The customer is responsible for shipping costs when returning warranty items to us. We cover return shipping for replacement items. See our <a href="/shipping" className="link-underline">Shipping Policy</a> for details.</p>

        <h2>9. Limitations</h2>
        <p>This warranty is in addition to, not in lieu of, any rights you may have under state law. Some states do not allow limitations on implied warranties, so the above limitations may not apply to you. See also our <a href="/terms" className="link-underline">Terms of Service</a> Section 14 (Disclaimer of Warranties).</p>

        <h2>10. Contact</h2>
        <p>Questions about warranty? Contact {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/returns" className="link-underline">Returns Policy</a> and <a href="/faq" className="link-underline">FAQ</a>.</p>
      </div>
    </div>
  );
}