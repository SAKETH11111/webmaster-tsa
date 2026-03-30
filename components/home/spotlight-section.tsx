"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Phone, UtensilsCrossed, Stethoscope } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SPOTLIGHTS } from "@/content/spotlights";
import { RESOURCES } from "@/content/resources";
import { SectionHeader } from "@/components/shared/section-header";
import { getCategoryByLabel } from "@/content/taxonomy";
import { cn } from "@/lib/utils";

const ACCENT_BARS: Record<string, string> = {
  river: "from-river-700 to-river-600",
  harvest: "from-harvest-500 to-harvest-500/80",
  clay: "from-clay-500 to-clay-500/80",
  evergreen: "from-evergreen-600 to-evergreen-600/80",
};

const SPOTLIGHT_ICONS = [Phone, UtensilsCrossed, Stethoscope];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] as const },
  },
};

const hoverVariants = {
  initial: { scale: 1, y: 0 },
  hover: {
    scale: 1.02,
    y: -4,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 20,
    },
  },
};

export function SpotlightSection() {
  const spotlights = SPOTLIGHTS.sort((a, b) => a.priority - b.priority).map(
    (spotlight) => {
      const resource = RESOURCES.find((r) => r.id === spotlight.resourceId);
      return { ...spotlight, resource };
    }
  );

  return (
    <section className="section-padding section-width py-20 md:py-24">
      <SectionHeader
        eyebrow="Spotlight"
        title="Resources that make a difference"
        description="Three essential Cedar Valley resources that serve as vital community lifelines."
      />
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 md:grid-cols-3"
      >
        {spotlights.map((spot, index) => {
          const category = spot.resource
            ? getCategoryByLabel(spot.resource.primaryCategory)
            : null;
          const accentBar = category
            ? ACCENT_BARS[category.accent]
            : ACCENT_BARS.river;
          const SpotIcon = SPOTLIGHT_ICONS[index] || Phone;

          return (
            <motion.div key={spot.resourceId} variants={cardVariants}>
              <motion.div
                variants={hoverVariants}
                initial="initial"
                whileHover="hover"
                className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <div
                  className={cn(
                    "h-1.5 w-full bg-gradient-to-r",
                    accentBar
                  )}
                />

                <div className="absolute right-4 bottom-4 opacity-[0.06]">
                  <SpotIcon className="h-32 w-32" strokeWidth={1} />
                </div>

                <div className="relative flex flex-1 flex-col p-6">
                  <Badge
                    variant="outline"
                    className="mb-5 w-fit rounded-full border-primary/20 bg-primary/10 text-xs font-medium text-primary"
                  >
                    <Star className="mr-1 h-3 w-3" />
                    {spot.themeTag}
                  </Badge>

                  <h3 className="mb-3 font-display text-2xl font-semibold leading-snug tracking-tight text-foreground">
                    {spot.headline}
                  </h3>

                  <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {spot.summary}
                  </p>

                  <Link
                    href={`/directory?q=${encodeURIComponent(spot.resource?.name || "")}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                  >
                    {spot.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
