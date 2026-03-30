import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Phone,
  Globe,
  MapPin,
  Clock,
  Accessibility,
  AlertTriangle,
  Calendar,
  Languages,
} from "lucide-react";
import type { Resource } from "@/lib/types";
import { getCategoryByLabel } from "@/content/taxonomy";
import { cn } from "@/lib/utils";

const ACCENT_CLASSES: Record<string, string> = {
  river: "bg-river-50 text-river-700 border-river-100",
  harvest: "bg-harvest-50 text-harvest-500 border-harvest-100",
  clay: "bg-clay-50 text-clay-500 border-clay-100",
  evergreen: "bg-evergreen-50 text-evergreen-600 border-evergreen-100",
};

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const category = getCategoryByLabel(resource.primaryCategory);
  const accentClass = category
    ? ACCENT_CLASSES[category.accent]
    : ACCENT_CLASSES.river;

  return (
    <Card className="group relative overflow-hidden border border-border bg-card p-0 shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-sm">
      {resource.crisis && (
        <div className="flex items-center gap-1.5 border-b border-error-700/10 bg-error-50 px-5 py-2 text-xs font-medium text-error-700">
          <AlertTriangle className="h-3.5 w-3.5" />
          Crisis resource — immediate help available
        </div>
      )}

      <div className="p-5 md:p-6">
        <div className="mb-3 flex flex-wrap items-start gap-2">
          <Badge
            variant="outline"
            className={cn("rounded-full border text-xs font-medium", accentClass)}
          >
            {resource.primaryCategory}
          </Badge>
          {resource.cost && (
            <Badge
              variant="outline"
              className="rounded-full border-evergreen-100 bg-evergreen-50 text-xs font-medium text-evergreen-600"
            >
              {resource.cost}
            </Badge>
          )}
        </div>

        <h3 className="mb-2 text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
          {resource.name}
        </h3>

        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {resource.summary}
        </p>

        {resource.services.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {resource.services.slice(0, 4).map((service) => (
              <span
                key={service}
                className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
              >
                {service}
              </span>
            ))}
            {resource.services.length > 4 && (
              <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground/60">
                +{resource.services.length - 4} more
              </span>
            )}
          </div>
        )}

        <div className="space-y-2 border-t border-border pt-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
            <span className="truncate">
              {resource.address} — {resource.city}
            </span>
          </div>

          {resource.hours && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
              <span className="truncate">{resource.hours}</span>
            </div>
          )}

          {resource.languages && resource.languages.length > 1 && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Languages className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
              <span>{resource.languages.join(", ")}</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          <a
            href={`tel:${resource.contactPhone}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Phone className="h-3.5 w-3.5" />
            {resource.contactPhone}
          </a>

          {resource.website && (
            <a
              href={resource.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/20 hover:text-primary"
            >
              <Globe className="h-3.5 w-3.5" />
              Website
            </a>
          )}

          <div className="ml-auto flex items-center gap-2">
            {resource.wheelchairAccessible && (
              <Accessibility
                className="h-4 w-4 text-muted-foreground/60"
                aria-label="Wheelchair accessible"
              />
            )}
            {resource.appointmentRequired && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground/60">
                <Calendar className="h-3.5 w-3.5" />
                Appt
              </span>
            )}
          </div>
        </div>

        {resource.lastVerified && (
          <p className="mt-3 text-xs text-muted-foreground/60">
            Verified {resource.lastVerified}
          </p>
        )}
      </div>
    </Card>
  );
}
