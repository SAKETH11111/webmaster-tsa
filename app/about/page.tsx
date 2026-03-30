import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Shield, Eye, Users, Accessibility } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RESOURCES } from "@/content/resources";
import { CATEGORIES } from "@/content/taxonomy";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Cedar Compass — our mission, service area, methodology, and commitment to accessibility.",
};

export default function AboutPage() {
  return (
    <div>
      <div className="border-b border-border bg-muted">
        <div className="section-padding section-width py-10 md:py-14">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            About Cedar Compass
          </h1>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">
            A transparent look at how this project works, who it serves, and why
            it was built.
          </p>
        </div>
      </div>

      <div className="section-padding section-width py-10 md:py-14">
        <div className="reading-width space-y-0">
          <section>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  Our Mission
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Cedar Compass exists to make it easier for Cedar Valley residents
                to find the support they need. Whether someone is looking for
                food assistance, housing help, health care, or crisis support,
                this directory connects them to real, local resources — quickly,
                clearly, and without barriers.
              </p>
              <p>
                We believe that finding help shouldn&apos;t require navigating
                complicated systems or searching through outdated lists. Cedar
                Compass is designed to reduce friction for people who may be
                overwhelmed and need a clear starting point.
              </p>
            </div>
          </section>

          <Separator className="my-12" />

          <section id="service-area">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-harvest-50">
                <MapPin className="h-5 w-5 text-harvest-500" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  Service Area
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Cedar Compass focuses on the <strong className="text-foreground">Cedar Valley</strong>{" "}
                region of northeast Iowa, including:
              </p>
              <ul className="ml-5 list-disc space-y-1">
                <li><strong className="text-foreground">Cedar Falls</strong> — our home base</li>
                <li><strong className="text-foreground">Waterloo</strong> — our neighboring city</li>
                <li><strong className="text-foreground">Black Hawk County</strong> — the broader county area</li>
                <li>Surrounding communities including Evansdale, Hudson, and Waverly</li>
              </ul>
              <p>
                While some resources serve broader regions (like 211 Iowa, which
                operates statewide), our focus is on services accessible to Cedar
                Valley residents.
              </p>
            </div>
          </section>

          <Separator className="my-12" />

          <section id="methodology">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-evergreen-50">
                <Shield className="h-5 w-5 text-evergreen-600" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  How Resources Are Reviewed
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Every resource in the directory has been researched and reviewed
                for inclusion. Our review process considers:
              </p>
              <ul className="ml-5 list-disc space-y-1">
                <li>Whether the organization serves the Cedar Valley area</li>
                <li>Whether the service is accessible to the general public</li>
                <li>Whether contact information and service details are current</li>
                <li>Whether the resource fills a genuine community need</li>
              </ul>
              <p>
                The directory currently includes{" "}
                <strong className="text-foreground">{RESOURCES.length} resources</strong>{" "}
                across{" "}
                <strong className="text-foreground">{CATEGORIES.length} categories</strong>.
                Each listing shows a &quot;last verified&quot; date so users can see how
                recently the information was reviewed.
              </p>
              <p>
                Submitted resources are reviewed before publication. We do not
                auto-publish submissions. This is a curated directory, not an
                open listing.
              </p>
            </div>
          </section>

          <Separator className="my-12" />

          <section id="accessibility">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-clay-50">
                <Accessibility className="h-5 w-5 text-clay-500" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  Accessibility Commitment
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Cedar Compass is built with accessibility as a core design
                principle, not an afterthought. We follow WCAG 2.1 AA guidelines
                and have implemented:
              </p>
              <ul className="ml-5 list-disc space-y-1">
                <li>Keyboard-operable navigation, filters, and forms</li>
                <li>Visible focus indicators throughout the interface</li>
                <li>Semantic HTML landmarks and heading structure</li>
                <li>ARIA labels and live regions for dynamic content</li>
                <li>Color contrast ratios meeting AA standards</li>
                <li>Support for reduced-motion preferences</li>
                <li>Labeled form fields with inline validation</li>
                <li>Skip-to-content link for screen reader users</li>
              </ul>
              <p>
                We recognize that accessibility is an ongoing commitment. If you
                encounter any barriers using this site, please let us know.
              </p>
            </div>
          </section>

          <Separator className="my-12" />

          <section>
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  About This Project
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Cedar Compass was designed and built by students for the{" "}
                <strong className="text-foreground">
                  TSA Webmaster 2025–2026 competition
                </strong>
                , which challenges teams to create a community resource hub. The
                theme called for a searchable directory, spotlight features, a
                submission form, and enrichment content.
              </p>
              <p>
                Rather than building a generic directory, we set out to create
                something that could genuinely help people in our community — a
                resource navigator that respects the urgency and sensitivity of
                the situations people face when seeking support.
              </p>
              <p>
                The site is built with Next.js, TypeScript, Tailwind CSS, and
                shadcn/ui. All design, code, content, and research are original
                work by the team. No starter templates were used. Full technical
                disclosure is available on the{" "}
                <Link
                  href="/references"
                  className="font-medium text-primary underline underline-offset-2"
                >
                  References page
                </Link>
                .
              </p>
            </div>
          </section>

          <div className="mt-12 text-center">
            <Link href="/directory">
              <Button className="gap-2 rounded-xl">
                Explore the directory
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
