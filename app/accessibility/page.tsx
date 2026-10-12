import { siteConfig } from "@/config/site";

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Accessibility Statement</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Our Commitment</h2>
        <p>{siteConfig.legal.companyName} is committed to making our website accessible to all users, including those with disabilities. We aim to comply with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA and the Americans with Disabilities Act (ADA).</p>

        <h2>2. Accessibility Features</h2>
        <ul className="ml-6 list-disc">
          <li>Semantic HTML with proper heading structure</li>
          <li>Keyboard navigation support</li>
          <li>Alt text on product images</li>
          <li>ARIA labels on interactive elements</li>
          <li>Sufficient color contrast (WCAG AA)</li>
          <li>Responsive design for all screen sizes</li>
          <li>Support for screen readers</li>
        </ul>

        <h2>3. Known Limitations</h2>
        <p>While we strive for full accessibility, some areas may not yet meet WCAG 2.1 AA standards. If you encounter an accessibility issue, please contact us and we will work to resolve it.</p>

        <h2>4. Third-Party Content</h2>
        <p>Some content on our Site is provided by third parties (e.g., product images, payment forms). We cannot guarantee the accessibility of third-party content but will work with our partners to improve it.</p>

        <h2>5. Feedback</h2>
        <p>We welcome feedback on our accessibility. If you have difficulty accessing any part of our Site, contact {siteConfig.email} with a description of the issue and we will respond within 2 business days.</p>

        <h2>6. Compatibility</h2>
        <p>Our Site is designed to be compatible with major browsers and assistive technologies, including JAWS, NVDA, VoiceOver, and TalkBack. We recommend using the latest version of your browser for the best experience.</p>

        <h2>7. Contact</h2>
        <p>Accessibility questions? Contact {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/privacy" className="link-underline">Privacy Policy</a> and <a href="/terms" className="link-underline">Terms of Service</a>.</p>
      </div>
    </div>
  );
}