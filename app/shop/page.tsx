"use client";

import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><div className="skeleton-shimmer h-8 w-8 rounded-full" /></div>}>
      <ShopContent />
    </Suspense>
  );
}