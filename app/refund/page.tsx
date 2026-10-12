import { siteConfig } from "@/config/site";

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Refund Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Refund Eligibility</h2>
        <p>Refunds are issued for items returned within {siteConfig.returnsWindowDays} days of delivery that meet the condition requirements in our <a href="/returns" className="link-underline">Returns Policy</a>. Refunds are also issued for canceled orders and damaged or defective items.</p>

        <h2>2. Refund Method</h2>
        <p>Refunds are processed to the original payment method used for the purchase. If the original payment method is unavailable, we will contact you to arrange an alternative refund method.</p>

        <h2>3. Refund Timeline</h2>
        <p>Refunds are processed within 5-7 business days after we receive and inspect the returned item. The time for the refund to appear in your account depends on your bank or card issuer (typically 3-10 additional business days).</p>

        <h2>4. Partial Refunds</h2>
        <p>In certain cases, we may issue partial refunds: (a) items returned with missing packaging or accessories (up to 25% restocking fee); (b) items showing signs of use; (c) orders where only some items are returned. Shipping charges are non-refundable except for damaged or defective items.</p>

        <h2>5. Exchange Price Difference</h2>
        <p>If you exchange an item for a different product, and the new item costs more, you pay the difference. If the new item costs less, we refund the difference to your original payment method within 5-7 business days.</p>

        <h2>6. Canceled Orders</h2>
        <p>Orders can be canceled within 2 hours of placement for a full refund. Contact {siteConfig.email} with your order number. After 2 hours, the order enters processing and may not be cancelable. If the order has already shipped, it must be returned per our <a href="/returns" className="link-underline">Returns Policy</a>.</p>

        <h2>7. Non-Refundable Items</h2>
        <p>The following are not eligible for refunds: (a) opened personal care products for hygiene reasons; (b) items returned after the {siteConfig.returnsWindowDays}-day window; (c) items marked &quot;final sale&quot;; (d) original shipping charges (except for damaged/defective items). See our <a href="/returns" className="link-underline">Returns Policy</a> Section 2 for the full list.</p>

        <h2>8. Damaged or Defective Item Refunds</h2>
        <p>If you receive a damaged or defective item, you are eligible for a full refund or replacement. Contact {siteConfig.email} within 48 hours of delivery with a photo. We will issue a refund or send a replacement at no cost to you, including refund of shipping charges.</p>

        <h2>9. Refund Confirmation</h2>
        <p>You will receive an email confirmation when your refund has been processed. The email will include the refund amount and the payment method. If you do not receive confirmation within 10 business days, contact {siteConfig.email}.</p>

        <h2>10. Contact</h2>
        <p>Questions about refunds? Contact {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/returns" className="link-underline">Returns Policy</a>, <a href="/shipping" className="link-underline">Shipping Policy</a>, and <a href="/faq" className="link-underline">FAQ</a>.</p>
      </div>
    </div>
  );
}