import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Privacy Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly: name, email, shipping address, phone number, and order details when you interact with the Site. We also collect technical data automatically, including IP address, browser type, pages visited, and timestamps.</p>

        <h2>2. How We Use Your Information</h2>
        <p>We use your information to: (a) process and fulfill orders; (b) communicate with you about your order; (c) send marketing emails if you subscribe to our newsletter; (d) improve our Site and products; (e) comply with legal obligations.</p>

        <h2>3. Information We Do Not Sell</h2>
        <p id="ccpa">We do not sell your personal information to third parties. We do not share your information for cross-context behavioral advertising. California residents may exercise their CCPA/CPRA rights by contacting {siteConfig.email}. See Section 11 below for details.</p>

        <h2>4. Cookies and Tracking</h2>
        <p>We use only necessary cookies for cart functionality and session management. We do not use analytics, tracking, or advertising cookies at this time. See our <a href="/cookie-policy" className="link-underline">Cookie Policy</a> for full details.</p>

        <h2>5. Data Retention</h2>
        <p>We retain personal information for as long as necessary to fulfill the purposes described in this policy, comply with legal obligations, resolve disputes, and enforce agreements. Order data is retained for 7 years for tax and accounting purposes.</p>

        <h2>6. Data Security</h2>
        <p>We implement reasonable technical and organizational measures to protect your information, including encryption in transit (TLS) and access controls. However, no method of transmission over the Internet is 100% secure.</p>

        <h2>7. Payment Card Information (PCI Compliance)</h2>
        <p>We do not store payment card information on our servers. Payment processing is handled by third-party payment processors that are PCI DSS compliant. Online payment processing is not currently enabled.</p>

        <h2>8. Third-Party Service Providers</h2>
        <p>We may share information with third-party processors that provide services on our behalf, including: (a) payment processors; (b) shipping carriers; (c) email service providers; (d) cloud hosting providers. These providers are contractually obligated to protect your information and may only use it to provide services to us.</p>

        <h2>9. Data Breach Notification</h2>
        <p>In the event of a data breach affecting your personal information, we will notify affected users within 72 hours of becoming aware of the breach, as required by applicable law. Notifications will include the nature of the breach, the types of information involved, and steps you can take to protect yourself.</p>

        <h2>10. Do Not Track Signals</h2>
        <p>We respond to Do Not Track (DNT) signals from your browser. Since we do not use tracking cookies or analytics, DNT does not change our current practices, but we are configured to respect DNT if tracking is added in the future.</p>

        <h2>11. California Consumer Privacy Rights (CCPA/CPRA)</h2>
        <p>California residents have the following rights under CCPA and CPRA:</p>
        <ul className="ml-6 list-disc">
          <li><strong>Right to Know:</strong> Request the categories and specific pieces of personal information we collect.</li>
          <li><strong>Right to Delete:</strong> Request deletion of your personal information, subject to exceptions.</li>
          <li><strong>Right to Correct:</strong> Request correction of inaccurate personal information.</li>
          <li><strong>Right to Opt-Out:</strong> Opt out of the sale or sharing of personal information. We do not sell personal information.</li>
          <li><strong>Right to Limit:</strong> Limit the use of sensitive personal information.</li>
          <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your rights.</li>
        </ul>
        <p>To exercise these rights, contact {siteConfig.email} with &quot;CCPA Request&quot; in the subject line. We will verify your identity before processing your request.</p>

        <h2>12. Children&apos;s Privacy (COPPA)</h2>
        <p>Our Site is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, contact {siteConfig.email} and we will delete it promptly. See also our <a href="/terms" className="link-underline">Terms of Service</a> Section 24.</p>

        <h2>13. CAN-SPAM Compliance</h2>
        <p>We comply with the CAN-SPAM Act. Marketing emails include a clear unsubscribe link and our physical mailing address: {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. Unsubscribe requests are processed within 10 business days.</p>

        <h2>14. International Users</h2>
        <p>This Site is intended for U.S. users. We do not intentionally collect information from users outside the United States. If you are accessing the Site from outside the U.S., you do so at your own risk and are responsible for compliance with local laws.</p>

        <h2>15. Your Rights</h2>
        <p>Depending on your state of residence, you may have additional privacy rights. Contact {siteConfig.email} for more information about your specific rights.</p>

        <h2>16. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. Changes are effective when posted on this page. We will notify you of material changes via email or a notice on the Site.</p>

        <h2>17. Contact</h2>
        <p>Questions about this Privacy Policy? Contact us at {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/terms" className="link-underline">Terms of Service</a>, <a href="/cookie-policy" className="link-underline">Cookie Policy</a>, and <a href="/accessibility" className="link-underline">Accessibility Statement</a>.</p>

        <h2>18. &quot;Do Not Sell My Info&quot; Link</h2>
        <p>As required by CCPA, a &quot;Do Not Sell My Info&quot; link is available in the footer of every page. Since we do not sell personal information, clicking this link will confirm your preference and record it in our system.</p>

        <h2>19. Accessibility</h2>
        <p>We are committed to making our Site accessible to all users. See our <a href="/accessibility" className="link-underline">Accessibility Statement</a> for details.</p>
      </div>
    </div>
  );
}