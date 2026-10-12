"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { cat: "Orders", q: "Do I need an account to place an order?", a: "No. Guest checkout is available. You can browse, add items to cart, and complete checkout without creating an account." },
  { cat: "Orders", q: "Can I modify or cancel my order after placing it?", a: "Orders enter processing quickly. Contact support@johnvarelix.com within 2 hours of placing your order to request a modification or cancellation." },
  { cat: "Shipping", q: "Where do you ship?", a: "We ship to addresses within the United States only. We do not currently ship internationally." },
  { cat: "Shipping", q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. Expedited (2-day) and overnight options are available at checkout." },
  { cat: "Shipping", q: "Do you ship to PO Boxes or APO/FPO addresses?", a: "Yes, we ship to PO Boxes and APO/FPO addresses via USPS. See our Shipping Policy for details." },
  { cat: "Shipping", q: "Do you ship to Hawaii and Alaska?", a: "Yes, with an additional surcharge. See our Shipping Policy for rates." },
  { cat: "Returns", q: "What is the return window?", a: "We accept returns within 7 days of delivery. Items must be unused and in original packaging. See our Returns Policy for full details." },
  { cat: "Returns", q: "How do I start a return?", a: "Email support@johnvarelix.com with your order number and the item you want to return. We will send a return shipping label." },
  { cat: "Returns", q: "Can I exchange an item?", a: "Yes, exchanges are available within the 7-day return window. If the new item costs more, you pay the difference. If it costs less, we refund the difference." },
  { cat: "Products", q: "Are the ingredient lists on the product page accurate?", a: "Yes. Materials are listed on every product page. If you have questions about a specific ingredient, contact us." },
  { cat: "Products", q: "Are products tested on animals?", a: "We do not test products on animals. Individual supplier practices may vary — check the product tags or contact us for specifics." },
  { cat: "Products", q: "Do you have a Prop 65 warning?", a: "Some products contain essential oils or fragrances that may require a Proposition 65 warning for California residents. See our Prop 65 page for details." },
  { cat: "Products", q: "What is the shelf life of your products?", a: "Shelf life varies by product. Check the product page specifications or the product packaging for expiration information." },
  { cat: "Payment", q: "What payment methods do you accept?", a: "Online payments are not yet enabled. The displayed payment marks indicate planned payment options; available methods will be confirmed when payments launch." },
  { cat: "Payment", q: "Is my payment information secure?", a: "We do not collect card details. Online payments are not yet enabled." },
  { cat: "Account", q: "Do I need an account to track my order?", a: "No. You will receive tracking information via email once your order ships. Guest checkout is fully supported." },
  { cat: "Account", q: "Can I create an account?", a: "Account creation is available but optional. Accounts allow you to view order history and save shipping addresses." },
  { cat: "General", q: "Is this a real store?", a: "JOHN VARELIX LLC operates this storefront. You can browse all products, create an account, and save your cart. Online payments and order submission will open later." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  const cats = [...new Set(FAQS.map((f) => f.cat))];
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Frequently asked questions</h1>
      <p className="mt-3 text-base text-[var(--text-secondary)]">{FAQS.length} questions across {cats.length} categories.</p>
      <div className="mt-8 space-y-8">
        {cats.map((cat) => (
          <div key={cat}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">{cat}</h2>
            <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
              {FAQS.filter((f) => f.cat === cat).map((faq, i) => {
                const idx = FAQS.indexOf(faq);
                return (
                  <div key={i}>
                    <button
                      onClick={() => setOpen(open === idx ? null : idx)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[var(--text)] hover:bg-[var(--bg-secondary)]"
                      aria-expanded={open === idx}
                    >
                      {faq.q}
                      <ChevronDown size={16} className={`shrink-0 text-[var(--text-muted)] transition-transform ${open === idx ? "rotate-180" : ""}`} />
                    </button>
                    {open === idx && (
                      <div className="px-4 pb-4 text-sm leading-6 text-[var(--text-secondary)]">{faq.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}