import { siteConfig } from "@/config/site";

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Cookie Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. What Are Cookies</h2>
        <p>Cookies are small text files stored on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to site owners.</p>

        <h2>2. Types of Cookies We Use</h2>
        <p>We use only necessary cookies. These are cookies that are essential for the operation of our Site:</p>
        <ul className="ml-6 list-disc">
          <li><strong>Cart Cookie:</strong> Stores your shopping cart contents so items persist across page loads.</li>
          <li><strong>Session Cookie:</strong> Maintains your browsing session and user interface preferences.</li>
          <li><strong>Cookie Consent Cookie:</strong> Records that you have acknowledged our cookie banner.</li>
          <li><strong>Security Cookie:</strong> Helps protect against CSRF and other security threats.</li>
        </ul>

        <h2>3. Cookies We Do Not Use</h2>
        <p>We do not use: (a) analytics cookies (e.g., Google Analytics); (b) advertising cookies; (c) third-party tracking cookies; (d) social media cookies. If we add any of these in the future, we will update this policy and obtain your consent before activating non-essential cookies.</p>

        <h2>4. Managing Cookies</h2>
        <p>You can control and delete cookies through your browser settings. Disabling necessary cookies will affect Site functionality — your cart will not persist across pages and some features may not work. Each browser manages cookies differently; see your browser&apos;s help documentation for instructions.</p>

        <h2>5. Cookie Duration</h2>
        <p>Session cookies are deleted when you close your browser. Persistent cookies (cart contents) are retained for up to 30 days. The cookie consent record is retained for 12 months.</p>

        <h2>6. Third-Party Cookies</h2>
        <p>We do not allow third-party cookies on our Site at this time. If we integrate third-party services in the future that use cookies, we will disclose them here and obtain your consent.</p>

        <h2>7. CCPA and Cookies</h2>
        <p>Under CCPA, cookies may constitute a &quot;sale&quot; of personal information if they share data with third parties for advertising. Since we do not use advertising or tracking cookies, no sale occurs. See our <a href="/privacy#ccpa" className="link-underline">Privacy Policy</a> Section 3 for more details.</p>

        <h2>8. Contact</h2>
        <p>Questions about cookies? Contact {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/privacy" className="link-underline">Privacy Policy</a>.</p>
      </div>
    </div>
  );
}