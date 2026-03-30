"use client";

import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { CATEGORIES } from "@/content/taxonomy";
import { SectionHeader } from "@/components/shared/section-header";

export function CategoryBrowser() {
  const homeCategories = CATEGORIES.filter((c) => c.showOnHome);

  return (
    <section className="border-t border-dashed border-border section-warm">
      <div className="section-padding section-width py-20 md:py-28">
        <SectionHeader
          eyebrow="Browse by category"
          title="Explore resources by type"
          description="Select a category to see all matching resources in the directory."
        />
        <div className="grid grid-cols-1 divide-dashed divide-border border-t border-dashed border-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {homeCategories.map((cat) => {
            const IconComponent =
              (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>>)[
                cat.icon
              ] || LucideIcons.Folder;

            return (
              <Link
                key={cat.slug}
                href={`/directory?category=${cat.slug}`}
                className="group flex flex-col gap-4 border-b border-dashed border-border px-5 py-8 transition-colors hover:bg-background/80 sm:border-b-0 sm:last:border-b-0 lg:px-6 lg:py-10"
              >
                <IconComponent
                  className="size-10 text-foreground/60 transition-colors group-hover:text-primary"
                  strokeWidth={1.5}
                />

                <div className="flex flex-col gap-1.5 pt-6 lg:pt-12">
                  <h3 className="font-display text-lg font-medium tracking-tight text-foreground sm:text-xl">
                    {cat.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
