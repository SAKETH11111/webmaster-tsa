import Link from "next/link";
import {
  UtensilsCrossed,
  Home,
  HeartHandshake,
  Users,
  ArrowRight,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

const NEEDS = [
  {
    title: "I need food today",
    description: "Find pantries, meal programs, and grocery support nearby.",
    icon: UtensilsCrossed,
    href: "/directory?category=food-assistance",
    accent: "bg-harvest-50 text-harvest-500",
  },
  {
    title: "I need housing help",
    description: "Emergency shelter, rent assistance, and housing guidance.",
    icon: Home,
    href: "/directory?category=housing-and-shelter",
    accent: "bg-river-50 text-river-700",
  },
  {
    title: "I need mental health support",
    description: "Crisis lines, counseling, and emotional support — now.",
    icon: HeartHandshake,
    href: "/directory?category=mental-health-and-crisis",
    accent: "bg-clay-50 text-clay-500",
  },
  {
    title: "I need help for my family",
    description: "Childcare, parenting support, and family services.",
    icon: Users,
    href: "/directory?category=family-and-child-support",
    accent: "bg-evergreen-50 text-evergreen-600",
  },
];

export function NeedPaths() {
  return (
    <section className="section-padding section-width py-20 md:py-24">
      <SectionHeader
        eyebrow="Quick paths"
        title="What do you need help with?"
        description="Start here if you know what kind of support you're looking for."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {NEEDS.map((need) => (
          <Link
            key={need.title}
            href={need.href}
            className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-sm"
          >
            <div
              className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg ${need.accent}`}
            >
              <need.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-1.5 text-base font-semibold text-foreground">
              {need.title}
            </h3>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
              {need.description}
            </p>
            <span className="flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:text-primary/80">
              Find resources
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
