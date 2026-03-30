"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { CATEGORIES } from "@/content/taxonomy";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/lib/utils";

const ACCENT_STYLES: Record<string, { bg: string; text: string; hover: string }> = {
  river: {
    bg: "bg-river-50",
    text: "text-river-700",
    hover: "group-hover:bg-river-100",
  },
  harvest: {
    bg: "bg-harvest-50",
    text: "text-harvest-500",
    hover: "group-hover:bg-harvest-100",
  },
  clay: {
    bg: "bg-clay-50",
    text: "text-clay-500",
    hover: "group-hover:bg-clay-100",
  },
  evergreen: {
    bg: "bg-evergreen-50",
    text: "text-evergreen-600",
    hover: "group-hover:bg-evergreen-100",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { y: 16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: [0.2, 0.8, 0.2, 1] as const },
  },
};

export function CategoryBrowser() {
  const homeCategories = CATEGORIES.filter((c) => c.showOnHome);

  return (
    <section className="border-y border-border bg-muted">
      <div className="section-padding section-width py-20 md:py-24">
        <SectionHeader
          eyebrow="Browse by category"
          title="Explore resources by type"
          description="Select a category to see all matching resources in the directory."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {homeCategories.map((cat) => {
            const IconComponent =
              (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
                cat.icon
              ] || LucideIcons.Folder;
            const accent = ACCENT_STYLES[cat.accent] || ACCENT_STYLES.river;

            return (
              <motion.div key={cat.slug} variants={itemVariants}>
                <Link
                  href={`/directory?category=${cat.slug}`}
                  className="group flex h-full items-start gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md"
                >
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors",
                      accent.bg,
                      accent.text,
                      accent.hover
                    )}
                  >
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-foreground">
                        {cat.label}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
