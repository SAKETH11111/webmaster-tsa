import type { Metadata } from "next";
import { Suspense } from "react";
import { DirectoryClient } from "@/components/directory/directory-client";
import { RESOURCES } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resource Directory",
  description:
    "Search and filter community resources across Cedar Falls, Waterloo, and the Cedar Valley. Find help with food, housing, health, employment, and more.",
};

export default function DirectoryPage() {
  return (
    <div className="min-h-[60vh]">
      <div className="border-b border-dashed border-border section-warm">
        <div className="section-padding section-width py-12 md:py-16">
          <h1 className="font-display text-3xl font-medium tracking-tight text-foreground md:text-5xl">
            Resource Directory
          </h1>
          <p className="mt-3 max-w-xl text-base text-muted-foreground md:text-lg">
            Search {RESOURCES.length}+ verified community resources across the
            Cedar Valley. Filter by category, location, or keywords.
          </p>
        </div>
      </div>
      <Suspense>
        <DirectoryClient />
      </Suspense>
    </div>
  );
}
