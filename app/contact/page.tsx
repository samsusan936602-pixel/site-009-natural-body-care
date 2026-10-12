import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
export default function ContactPage() {
 return <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
  <h1 className="font-[var(--font-display)] text-4xl font-semibold text-[var(--teal)]">Contact us</h1>
  <p className="mt-3 text-base text-[var(--text-secondary)]">Questions about a product, ingredient, or your account? Email our support team.</p>
  <div className="mt-8 space-y-6 text-sm">
   <div><h2 className="text-lg font-semibold">{siteConfig.legal.companyName}</h2><p className="mt-2">Company representative: {siteConfig.legal.representative}</p></div>
   <div className="flex gap-3"><MapPin size={18}/><p>{siteConfig.address.street}<br/>{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br/>United States</p></div>
   <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-3 text-[var(--accent)] underline"><Mail size={18}/>{siteConfig.email}</a>
  </div>
 </div>;
}
