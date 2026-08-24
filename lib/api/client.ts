import { products as allProducts } from "@/lib/data/products";
import type { Product } from "@/lib/api/types";

export function getProducts(): Product[] {
  return allProducts;
}

export function getProductById(id: string): Product | undefined {
  return allProducts.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return allProducts.filter((p) => p.categorySlug === categorySlug);
}

export function getRelatedProducts(productId: string, limit = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];
  return allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== productId)
    .slice(0, limit);
}