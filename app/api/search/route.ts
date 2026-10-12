import { NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase();
  const cat = searchParams.get("category");

  let result = [...products];

  if (q) {
    result = result.filter((p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (cat) result = result.filter((p) => p.categorySlug === cat);

  return NextResponse.json(result);
}