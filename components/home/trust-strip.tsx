import { CheckCircle2, MapPin, Shield, BookOpen } from "lucide-react";
import { RESOURCES } from "@/content/resources";

const STATS = [
  {
    icon: BookOpen,
    value: `${RESOURCES.length}+`,
    label: "Verified resources",
  },
  {
    icon: MapPin,
    value: "Cedar Valley",
    label: "Service area coverage",
  },
  {
    icon: CheckCircle2,
    value: "Reviewed",
    label: "Regularly verified data",
  },
  {
    icon: Shield,
    value: "Open source",
    label: "Student-built & source-cited",
  },
];

export function TrustStrip() {
  return (
    <section className="border-y border-dashed border-border">
      <div className="section-padding section-width py-10 md:py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-dashed md:divide-border">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="mx-auto mb-2.5 h-5 w-5 text-muted-foreground/60" />
              <p className="font-display text-lg font-medium text-foreground md:text-xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
