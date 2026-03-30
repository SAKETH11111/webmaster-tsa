import Link from "next/link";
import {
  UtensilsCrossed,
  Home,
  HeartHandshake,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

interface NeedItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

const NEEDS: NeedItem[] = [
  {
    id: "food",
    title: "I need food today",
    description:
      "Find pantries, meal programs, and grocery support nearby across Cedar Falls and Waterloo.",
    icon: UtensilsCrossed,
    href: "/directory?category=food-assistance",
  },
  {
    id: "housing",
    title: "I need housing help",
    description:
      "Emergency shelter, rent assistance, transitional housing, and utility payment guidance.",
    icon: Home,
    href: "/directory?category=housing-and-shelter",
  },
  {
    id: "mental-health",
    title: "I need mental health support",
    description:
      "Crisis lines, counseling, and emotional support, available now, many at no cost.",
    icon: HeartHandshake,
    href: "/directory?category=mental-health-and-crisis",
  },
  {
    id: "family",
    title: "I need help for my family",
    description:
      "Childcare, parenting support, youth programs, and family development services.",
    icon: Users,
    href: "/directory?category=family-and-child-support",
  },
];

export function NeedPaths() {
  return (
    <section className="section-padding section-width py-20 md:py-28">
      <SectionHeader
        eyebrow="Quick paths"
        title="What do you need help with?"
        description="Start here if you know what kind of support you're looking for."
        large
      />

      <div className="grid grid-cols-1 divide-dashed divide-border border-t border-dashed border-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
        {NEEDS.map((need) => (
          <Link
            key={need.id}
            href={need.href}
            className="group flex flex-col gap-5 border-b border-dashed border-border px-5 py-8 transition-colors hover:bg-accent/30 sm:border-b-0 sm:last:border-b-0 lg:px-6 lg:py-10"
          >
            <need.icon className="size-12 text-foreground/70 transition-colors group-hover:text-primary" strokeWidth={1.5} />

            <div className="flex flex-col gap-2 pt-10 lg:pt-20">
              <h3 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                {need.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {need.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
