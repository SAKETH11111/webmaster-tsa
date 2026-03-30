"use client";

import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

const ACCENT_BG: Record<string, string> = {
  river: "bg-river-700",
  harvest: "bg-harvest-500",
  clay: "bg-clay-500",
  evergreen: "bg-evergreen-600",
};

const ACCENT_BADGE: Record<string, string> = {
  river: "border-river-100 bg-river-50 text-river-700",
  harvest: "border-harvest-100 bg-harvest-50 text-harvest-500",
  clay: "border-clay-100 bg-clay-50 text-clay-500",
  evergreen: "border-evergreen-100 bg-evergreen-50 text-evergreen-600",
};

interface ResourceCardProps {
  resource: Resource;
}

function getInitials(name: string): string {
  return name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const category = getCategoryByLabel(resource.primaryCategory);
  const accent = category?.accent || "river";
  const bgClass = ACCENT_BG[accent];
  const badgeClass = ACCENT_BADGE[accent];

  return (
    <div className="group border border-dashed border-border bg-card transition-colors hover:bg-accent/20">
      {resource.crisis && (
        <div className="flex items-center gap-1.5 border-b border-dashed border-error-700/20 bg-[hsl(4_50%_96%)] px-5 py-2 text-xs font-medium text-error-700">
          <AlertTriangle className="h-3.5 w-3.5" />
          Crisis resource: immediate help available
        </div>
      )}

      <div className="p-5 md:p-6">
        <div className="mb-4 flex items-start gap-4">
          <Avatar className="h-12 w-12 shrink-0 rounded-none border border-dashed border-border">
            <AvatarImage
              src={resource.logoUrl}
              alt={`${resource.name} logo`}
              className="bg-white object-contain p-1.5"
            />
            <AvatarFallback
              className={cn("rounded-none text-sm font-bold text-white", bgClass)}
            >
              {getInitials(resource.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-start gap-1.5">
              <Badge
                variant="outline"
                className={cn("rounded-none border-dashed text-xs font-medium", badgeClass)}
              >
                {resource.primaryCategory}
              </Badge>
              {resource.cost && (
                <Badge
                  variant="outline"
                  className="rounded-none border-dashed border-evergreen-100 bg-evergreen-50 text-xs font-medium text-evergreen-600"
                >
                  {resource.cost}
                </Badge>
              )}
            </div>
            <h3 className="text-lg font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
              {resource.name}
            </h3>
          </div>
        </div>

        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {resource.summary}
        </p>

        {resource.services.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {resource.services.slice(0, 3).map((service) => (
              <span
                key={service}
                className="border border-dashed border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground"
              >
                {service}
              </span>
            ))}
            {resource.services.length > 3 && (
              <span className="border border-dashed border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground/60">
                +{resource.services.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="space-y-1.5 border-t border-dashed border-border pt-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
            <span className="truncate">
              {resource.address}, {resource.city}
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

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-3">
          <a
            href={`tel:${resource.contactPhone}`}
            className="inline-flex items-center gap-1.5 border border-dashed border-primary/30 bg-primary/5 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Phone className="h-3.5 w-3.5" />
            {resource.contactPhone}
          </a>

          {resource.website && (
            <a
              href={resource.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-dashed border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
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
    </div>
  );
}
