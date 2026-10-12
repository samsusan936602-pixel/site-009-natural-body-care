import { siteConfig } from "@/config/site";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Terms of Service</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 20, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using the JOHN VARELIX website (&quot;Site&quot;) operated by {siteConfig.legal.companyName} (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use the Site.</p>

        <h2>2. Eligibility</h2>
        <p>You must be at least 18 years old to use this Site. By using the Site, you represent and warrant that you are at least 18 and legally capable of entering into binding contracts.</p>

        <h2>3. Online Payment Availability</h2>
        <p>Online payments are not yet enabled. Products may be added to the cart and checkout details reviewed, but no order is submitted or payment collected until payment services become available.</p>

        <h2>4. Account Registration</h2>
        <p>You may browse and purchase products as a guest. If you choose to create an account, you agree to provide accurate and complete information and to update your information to keep it accurate. You are responsible for safeguarding your password.</p>

        <h2>5. Products and Pricing</h2>
        <p>We strive to display products and prices accurately. However, we do not warrant that product descriptions, pricing, or availability are accurate, complete, or current. All products are subject to availability. We reserve the right to correct errors and modify prices without notice.</p>

        <h2>6. Orders</h2>
        <p>All orders placed through this Site are subject to acceptance and availability. We reserve the right to refuse or cancel any order at any time. Orders cannot currently be submitted while online payments are unavailable.</p>

        <h2>7. Shipping</h2>
        <p>We ship to addresses within the United States only. Shipping rates and delivery times are described in our <a href="/shipping" className="link-underline">Shipping Policy</a>. We are not liable for shipping delays caused by carriers.</p>

        <h2>8. Returns and Refunds</h2>
        <p>We accept returns within {siteConfig.returnsWindowDays} days of delivery. See our <a href="/returns" className="link-underline">Returns Policy</a> and <a href="/refund" className="link-underline">Refund Policy</a> for full details.</p>

        <h2>9. Warranty</h2>
        <p>Product warranty information is available in our <a href="/warranty" className="link-underline">Warranty Policy</a>. Warranty periods and coverage vary by product.</p>

        <h2>10. Intellectual Property</h2>
        <p>All content on this Site, including text, graphics, logos, images, and software, is the property of {siteConfig.legal.companyName} or its licensors and is protected by U.S. and international copyright laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>

        <h2>11. User-Generated Content</h2>
        <p>If you submit reviews, comments, or other content, you grant us a non-exclusive, royalty-free, perpetual, irrevocable, and fully sublicensable right to use, reproduce, modify, adapt, publish, translate, and distribute such content in any media. You represent that you own or have the necessary rights to submit the content.</p>

        <h2>12. Prohibited Conduct</h2>
        <p>You agree not to: (a) use the Site for any unlawful purpose; (b) interfere with or disrupt the Site; (c) attempt to gain unauthorized access to any portion of the Site; (d) use automated tools to disrupt the Site; (e) collect personal information about other users.</p>

        <h2>13. Third-Party Links</h2>
        <p>The Site may contain links to third-party websites. We are not responsible for the content or practices of third-party sites. Accessing third-party links is at your own risk.</p>

        <h2>14. Disclaimer of Warranties</h2>
        <p>The Site and products are provided &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the Site will be uninterrupted or error-free.</p>

        <h2>15. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, {siteConfig.legal.companyName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising out of or related to your use of the Site or products. Our total liability for any claim shall not exceed the amount you paid for the product(s) giving rise to the claim, or $100, whichever is greater.</p>

        <h2>16. Indemnification</h2>
        <p>You agree to indemnify and hold harmless {siteConfig.legal.companyName}, its officers, directors, employees, and agents from any claim, demand, or damages arising out of your use of the Site, your violation of these Terms, or your infringement of any third-party rights.</p>

        <h2>17. Dispute Resolution — Binding Arbitration</h2>
        <p>Any dispute or claim arising out of or relating to these Terms or your use of the Site shall be resolved by binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services) in accordance with its Streamlined Arbitration Rules. The arbitration shall be conducted in {siteConfig.legal.state}. The arbitrator&apos;s award shall be final and binding, and judgment may be entered in any court of competent jurisdiction.</p>

        <h2>18. Class Action Waiver</h2>
        <p>You and {siteConfig.legal.companyName} agree that each party may bring claims against the other only in an individual capacity and not as a plaintiff or class member in any purported class, consolidated, or representative action. The arbitrator may not consolidate more than one person&apos;s claims and may not otherwise preside over any form of a representative or class proceeding.</p>

        <h2>19. Governing Law and FAA</h2>
        <p>These Terms shall be governed by the laws of the {siteConfig.legal.governingLaw}, without regard to conflict of law principles. The Federal Arbitration Act (9 U.S.C. §§ 1-16) governs the interpretation and enforcement of the arbitration provision. If arbitration is deemed unenforceable for any claim, that claim shall be resolved in the state or federal courts located in {siteConfig.legal.state}.</p>

        <h2>20. Force Majeure</h2>
        <p>We shall not be liable for any delay or failure to perform our obligations due to causes beyond our reasonable control, including but not limited to acts of God, natural disasters, war, terrorism, civil unrest, labor disputes, government actions, pandemics, supply chain disruptions, or failures of internet or telecommunications infrastructure.</p>

        <h2>21. Privacy</h2>
        <p>Our data collection and use practices are described in our <a href="/privacy" className="link-underline">Privacy Policy</a>, which is incorporated into these Terms by reference.</p>

        <h2>22. Cookies</h2>
        <p>We use only necessary cookies for cart and session functionality. See our <a href="/cookie-policy" className="link-underline">Cookie Policy</a> for details.</p>

        <h2>23. California Consumer Privacy</h2>
        <p>California residents have specific rights under CCPA and CPRA. See our <a href="/privacy#ccpa" className="link-underline">Privacy Policy</a> for details. California residents may also exercise their right to opt out of the sale of personal information by visiting our &quot;Do Not Sell My Info&quot; link in the footer.</p>

        <h2>24. Children&apos;s Privacy (COPPA)</h2>
        <p>This Site is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected such information, please contact us at {siteConfig.email} and we will delete it.</p>

        <h2>25. CAN-SPAM Compliance</h2>
        <p>We comply with the CAN-SPAM Act. All marketing emails include a clear unsubscribe link and our physical mailing address. To unsubscribe, click the link in any email or contact {siteConfig.email}.</p>

        <h2>26. Severability</h2>
        <p>If any provision of these Terms is held to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. The invalid provision shall be modified to the minimum extent necessary to make it enforceable.</p>

        <h2>27. Waiver</h2>
        <p>Our failure to enforce any right or provision of these Terms shall not be considered a waiver of that right or provision. No waiver shall be effective unless in writing and signed by an authorized representative.</p>

        <h2>28. Entire Agreement</h2>
        <p>These Terms, together with our Privacy Policy, Returns Policy, Refund Policy, Shipping Policy, Warranty Policy, and Cookie Policy, constitute the entire agreement between you and {siteConfig.legal.companyName} regarding your use of the Site and supersede all prior agreements.</p>

        <h2>29. Survival</h2>
        <p>Provisions that by their nature should survive termination of these Terms shall survive, including but not limited to intellectual property, disclaimer of warranties, limitation of liability, indemnification, dispute resolution, and governing law provisions.</p>

        <h2>30. Assignment</h2>
        <p>You may not assign or transfer these Terms or your rights hereunder without our prior written consent. We may assign these Terms without restriction. Any attempted assignment in violation of this section is void.</p>

        <h2>31. Changes to Terms</h2>
        <p>We reserve the right to modify these Terms at any time. Changes are effective when posted on this page. Your continued use of the Site after changes constitutes acceptance of the modified Terms.</p>

        <h2>32. Contact</h2>
        <p>Questions about these Terms? Contact us at {siteConfig.email} or {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}. See also our <a href="/contact" className="link-underline">Contact page</a> and <a href="/faq" className="link-underline">FAQ</a>.</p>
      </div>
    </div>
  );
}