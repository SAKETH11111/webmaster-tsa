import Link from "next/link";
import { Phone, FileText, HelpCircle, Clock, Shield } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

const FEATURES = [
  {
    icon: Phone,
    title: "Call ahead when you can",
    description:
      "Many services have specific hours, eligibility requirements, or documents you'll need. A quick call can save a trip and help you prepare.",
    href: "/guides#what-to-prepare",
  },
  {
    icon: FileText,
    title: "Gather key documents",
    description:
      "Having your ID, proof of address, and income information handy makes conversations with service providers faster.",
    href: "/guides#what-to-prepare",
  },
  {
    icon: Clock,
    title: "Check hours before going",
    description:
      "Many organizations have seasonal schedules or serve walk-ins only during specific windows. Every listing shows hours when available.",
    href: "/directory",
  },
  {
    icon: HelpCircle,
    title: "Not sure where to start? Dial 211.",
    description:
      "Trained specialists help you find the right resource for your situation, 24/7 by phone, text, or chat. No appointment needed.",
    href: "/guides#211-vs-988",
  },
  {
    icon: Shield,
    title: "Everything here is free and confidential",
    description:
      "All crisis lines and most resources listed in Cedar Compass are free to use. Your information stays private.",
    href: "/about",
  },
];

export function GuidanceSection() {
  return (
    <section className="section-warm">
      <div className="section-padding section-width py-20 md:py-28">
        <SectionHeader
          eyebrow="Practical tips"
          title="Before you reach out"
          description="Small steps that make getting help easier."
          large
        />

        <div className="grid grid-cols-1 divide-dashed divide-border border-t border-dashed border-border sm:grid-cols-2 sm:divide-x lg:grid-cols-5">
          {FEATURES.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group flex flex-col gap-5 border-b border-dashed border-border px-5 py-8 transition-colors hover:bg-background/60 sm:border-b-0 sm:last:border-b-0 lg:px-6 lg:py-10"
            >
              <feature.icon
                className="size-12 text-foreground/60 transition-colors group-hover:text-primary"
                strokeWidth={1.5}
              />

              <div className="flex flex-col gap-2 pt-10 lg:pt-20">
                <h3 className="font-display text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
