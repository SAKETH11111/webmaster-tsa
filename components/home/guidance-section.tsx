import Link from "next/link";
import { ArrowRight, Phone, FileText, HelpCircle } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";

const TIPS = [
  {
    icon: Phone,
    title: "Call ahead when you can",
    description:
      "Many services have specific hours, eligibility requirements, or documents you'll need. A quick call can save you a trip and help you prepare.",
    href: "/guides#what-to-prepare",
  },
  {
    icon: FileText,
    title: "Gather a few key documents",
    description:
      "Having your ID, proof of address, and income information handy makes conversations with service providers faster and smoother.",
    href: "/guides#what-to-prepare",
  },
  {
    icon: HelpCircle,
    title: "Not sure where to start?",
    description:
      "Dial 211 for personalized guidance. Trained specialists help you find the right resource for your situation — no appointment needed.",
    href: "/guides#211-vs-988",
  },
];

export function GuidanceSection() {
  return (
    <section className="border-y border-border bg-muted">
      <div className="section-padding section-width py-20 md:py-24">
        <SectionHeader
          eyebrow="Practical tips"
          title="Before you reach out"
          description="Small steps that make getting help easier."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {TIPS.map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <tip.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-foreground">
                {tip.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {tip.description}
              </p>
              <Link
                href={tip.href}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80"
              >
                Read more
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
