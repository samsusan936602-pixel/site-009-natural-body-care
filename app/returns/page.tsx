import { siteConfig } from "@/config/site";

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Returns Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Return Window</h2>
        <p>We accept returns within {siteConfig.returnsWindowDays} days of delivery. Items must be unused, in their original packaging, and in the same condition as received. This {siteConfig.returnsWindowDays}-day window is also referenced in our <a href="/terms" className="link-underline">Terms of Service</a> and <a href="/refund" className="link-underline">Refund Policy</a>.</p>

        <h2>2. Non-Returnable Items</h2>
        <p>The following items are not eligible for returns for hygiene reasons: (a) opened soaps, shampoos, or body care products; (b) used deodorants; (c) items marked &quot;final sale.&quot; If you received a damaged or defective item, contact us immediately — these are handled separately (see Section 5).</p>

        <h2>3. How to Start a Return</h2>
        <p>Email {siteConfig.email} with your order number and the item(s) you wish to return. We will respond within 1-2 business days with a return authorization and instructions.</p>

        <h2>4. Return Shipping Label</h2>
        <p>We provide a prepaid return label for orders shipped within the continental United States. The return label is emailed to you after we approve your return request. For returns from Hawaii, Alaska, or APO/FPO addresses, the customer is responsible for return shipping costs unless the item was damaged or defective.</p>

        <h2>5. Damaged or Defective Items</h2>
        <p>If you receive a damaged or defective item, contact {siteConfig.email} within 48 hours of delivery with a photo of the damage. We will arrange a replacement or full refund at no cost to you. Do not return damaged items without first contacting us.</p>

        <h2>6. High-Value Items ($500+)</h2>
        <p>For items valued at $500 or more, we require signature confirmation on delivery and insurance for the full value during return shipping. Contact us for specific return instructions for high-value orders.</p>

        <h2>7. Exchanges</h2>
        <p>Exchanges are available within the {siteConfig.returnsWindowDays}-day return window. If the new item costs more, you pay the difference. If it costs less, we refund the difference. Contact {siteConfig.email} to initiate an exchange.</p>

        <h2>8. Return Processing Time</h2>
        <p>Once we receive your return, we inspect it within 3-5 business days. Refunds are processed to the original payment method within 5-7 business days after inspection. See our <a href="/refund" className="link-underline">Refund Policy</a> for details.</p>

        <h2>9. Return Condition</h2>
        <p>Returned items must be in original, unused condition with all packaging intact. Items that show signs of use, missing packaging, or damage not present at delivery may be subject to a restocking fee of up to 25% or may be returned to you.</p>

        <h2>10. Contact</h2>
        <p>Questions about returns? Contact {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/shipping" className="link-underline">Shipping Policy</a> and <a href="/faq" className="link-underline">FAQ</a>.</p>
      </div>
    </div>
  );
}