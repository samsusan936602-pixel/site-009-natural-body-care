import { NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const cat = searchParams.get("category");
  const sort = searchParams.get("sort");
  const limit = searchParams.get("limit");

  let result = [...products];

  if (id) {
    const product = result.find((p) => p.id === id);
    return product ? NextResponse.json(product) : NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (cat) result = result.filter((p) => p.categorySlug === cat);

  if (sort === "price-low") result.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") result.sort((a, b) => b.price - a.price);
  else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

  if (limit) result = result.slice(0, parseInt(limit));

  return NextResponse.json(result);
}