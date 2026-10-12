import { siteConfig } from "@/config/site";

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Shipping Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Shipping Area</h2>
        <p>We ship to addresses within the United States only. This includes all 50 states, Puerto Rico, and U.S. territories. We do not ship internationally at this time.</p>

        <h2>2. Processing Time</h2>
        <p>Orders are processed within 1-2 business days after placement. Orders placed on weekends or holidays are processed on the next business day.</p>

        <h2>3. Shipping Rates</h2>
        <ul className="ml-6 list-disc">
          <li><strong>Standard (3-5 business days):</strong> ${siteConfig.shipping.standardRate} — Free on orders over ${siteConfig.shipping.freeThreshold}</li>
          <li><strong>Expedited (2 business days):</strong> ${siteConfig.shipping.expeditedRate}</li>
          <li><strong>Overnight (1 business day):</strong> ${siteConfig.shipping.overnightRate}</li>
        </ul>

        <h2>4. PO Box Delivery</h2>
        <p>We ship to PO Boxes via USPS. Select &quot;Standard Shipping&quot; at checkout for PO Box delivery. Expedited and overnight options may not be available for PO Box addresses.</p>

        <h2>5. APO/FPO/DPO Addresses</h2>
        <p>We ship to military addresses (APO, FPO, DPO) via USPS Priority Mail. Delivery times may be longer due to military mail handling. Select &quot;Standard Shipping&quot; for APO/FPO/DPO addresses.</p>

        <h2>6. Hawaii and Alaska</h2>
        <p>We ship to Hawaii and Alaska with an additional surcharge of $5.00 per order. Delivery times may be extended by 2-3 business days. Expedited shipping is available at an additional cost.</p>

        <h2>7. Duties and Taxes</h2>
        <p>For shipments within the United States, applicable state and local sales taxes are collected at checkout. No additional duties or import taxes apply to domestic shipments.</p>

        <h2>8. Delay Disclaimer</h2>
        <p>We are not responsible for shipping delays caused by carriers, weather, natural disasters, holidays, or other events beyond our control. Estimated delivery times are not guaranteed. If your order is significantly delayed, contact {siteConfig.email}.</p>

        <h2>9. Lost Packages</h2>
        <p>If your package is lost in transit, contact us within 30 days of the expected delivery date. We will work with the carrier to locate the package or arrange a replacement or refund. See our <a href="/refund" className="link-underline">Refund Policy</a> for details.</p>

        <h2>10. Order Tracking</h2>
        <p>Once your order ships, you will receive a tracking number via email. You can track your package using the carrier&apos;s website. No account is required to receive tracking information.</p>

        <h2>11. Incorrect Address</h2>
        <p>You are responsible for providing an accurate shipping address. If a package is returned to us due to an incorrect address, we will contact you to arrange re-shipment. Additional shipping charges may apply. Contact {siteConfig.email} within 2 hours of placing your order to request an address correction.</p>

        <h2>12. Contact</h2>
        <p>Questions about shipping? Contact {siteConfig.email} or see our <a href="/faq" className="link-underline">FAQ</a>. Physical address: {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/returns" className="link-underline">Returns Policy</a>.</p>
      </div>
    </div>
  );
}