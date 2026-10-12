"use client";

import { Suspense } from "react";
import SearchContent from "./SearchContent";

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><div className="skeleton-shimmer h-8 w-8 rounded-full" /></div>}>
      <SearchContent />
    </Suspense>
  );
}