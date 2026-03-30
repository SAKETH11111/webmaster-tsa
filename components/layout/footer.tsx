import Link from "next/link";
import { Compass, Phone, Heart } from "lucide-react";
import { SITE_META, FOOTER_SECTIONS, CRISIS_CONTACTS } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-dashed border-border bg-background">
      <div className="section-padding section-width py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Compass className="h-4.5 w-4.5 text-primary" />
              </div>
              <span className="font-display text-lg font-semibold text-foreground">
                Cedar Compass
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE_META.description}
            </p>
            <p className="mt-6 text-xs text-muted-foreground/60">
              {SITE_META.trustLine}
            </p>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground/60">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-dashed border-border pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground/60">
                <Phone className="h-3.5 w-3.5" />
                Immediate help:
              </p>
              {CRISIS_CONTACTS.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="rounded-none border border-dashed border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
                >
                  {contact.action}
                </a>
              ))}
            </div>
            <p className="flex items-center gap-1 text-xs text-muted-foreground/50">
              Built with <Heart className="h-3 w-3 text-clay-500" /> in Cedar
              Falls
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
