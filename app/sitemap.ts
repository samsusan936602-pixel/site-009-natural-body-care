import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://terrabath.shop";
  const staticRoutes = ["", "shop", "about", "contact", "faq", "bath-guide", "cart", "checkout", "login", "register", "account", "privacy", "terms", "refund", "returns", "shipping", "warranty", "accessibility", "cookie-policy", "prop65"].map((p) => ({ url: `${base}/${p}`, lastModified: new Date() }));
  const catRoutes = categories.map((c) => ({ url: `${base}/shop?cat=${c.slug}`, lastModified: new Date() }));
  const productRoutes = products.map((p) => ({ url: `${base}/product/${p.id}`, lastModified: new Date() }));
  return [...staticRoutes, ...catRoutes, ...productRoutes];
}