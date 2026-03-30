import Link from "next/link";
import { ArrowRight, Phone, UtensilsCrossed, Stethoscope } from "lucide-react";
import { SPOTLIGHTS } from "@/content/spotlights";
import { RESOURCES } from "@/content/resources";
import { SectionHeader } from "@/components/shared/section-header";
import { getCategoryByLabel } from "@/content/taxonomy";
import { cn } from "@/lib/utils";

const DOT_COLORS: Record<string, string> = {
  river: "bg-river-700",
  harvest: "bg-harvest-500",
  clay: "bg-clay-500",
  evergreen: "bg-evergreen-600",
};

const SPOTLIGHT_ICONS = [Phone, UtensilsCrossed, Stethoscope];

export function SpotlightSection() {
  const spotlights = SPOTLIGHTS.sort((a, b) => a.priority - b.priority).map(
    (spotlight) => {
      const resource = RESOURCES.find((r) => r.id === spotlight.resourceId);
      return { ...spotlight, resource };
    }
  );

  return (
    <section className="section-padding section-width py-20 md:py-28">
      <SectionHeader
        eyebrow="Spotlight"
        title="Resources that make a difference"
        description="Three essential Cedar Valley resources that serve as vital community lifelines."
        large
      />

      <div className="grid grid-cols-1 divide-dashed divide-border border-t border-dashed border-border md:grid-cols-3 md:divide-x">
        {spotlights.map((spot, index) => {
          const category = spot.resource
            ? getCategoryByLabel(spot.resource.primaryCategory)
            : null;
          const accent = category?.accent || "river";
          const dotClass = DOT_COLORS[accent];
          const SpotIcon = SPOTLIGHT_ICONS[index] || Phone;

          return (
            <div
              key={spot.resourceId}
              className="flex flex-col border-b border-dashed border-border px-5 py-8 md:border-b-0 md:last:border-b-0 lg:px-8 lg:py-10"
            >
              <SpotIcon
                className="size-12 text-foreground/60"
                strokeWidth={1.5}
              />

              <div className="mt-6 flex flex-col gap-3 pt-8 lg:pt-16">
                <div className="inline-flex w-fit items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className={cn("h-2 w-2 rounded-full", dotClass)} />
                  {spot.themeTag}
                </div>

                <h3 className="font-display text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
                  {spot.headline}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {spot.summary}
                </p>

                <Link
                  href={`/directory?q=${encodeURIComponent(spot.resource?.name || "")}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  {spot.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
