import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "References",
  description:
    "Citations, attributions, technical disclosure, and compliance documentation for Cedar Compass.",
};

const RESEARCH_SOURCES = [
  {
    title: "211 Iowa: Community Resource Referral Service",
    url: "https://www.211iowa.org/",
    note: "Primary reference for community service navigation patterns and crisis referral workflows.",
  },
  {
    title: "Findhelp (formerly Aunt Bertha): Social Care Network",
    url: "https://www.findhelp.org/",
    note: "UX research reference for directory search, filtering, and resource card design patterns.",
  },
  {
    title: "PA 211: Pennsylvania 211 Search Interface",
    url: "https://search.pa211.org/",
    note: "Reference for search-first community resource navigation and filter behavior.",
  },
  {
    title: "988 Suicide & Crisis Lifeline",
    url: "https://988lifeline.org/",
    note: "Official resource for crisis intervention information and messaging guidelines.",
  },
  {
    title: "United Way Worldwide: Community Impact Model",
    url: "https://www.unitedway.org/",
    note: "Reference for community impact measurement and service area organization.",
  },
  {
    title: "WCAG 2.1: Web Content Accessibility Guidelines",
    url: "https://www.w3.org/WAI/WCAG21/quickref/",
    note: "Primary reference for accessibility implementation standards.",
  },
  {
    title: "Iowa Department of Human Services",
    url: "https://dhs.iowa.gov/",
    note: "Reference for Iowa-specific social services, eligibility guidelines, and program structures.",
  },
];

const DESIGN_SOURCES = [
  {
    title: "Vercel Design System",
    url: "https://vercel.com/design",
    note: "Inspiration for premium web interface patterns, typography, and spacing systems.",
  },
  {
    title: "Linear: Product Design",
    url: "https://linear.app/",
    note: "Reference for clean interface composition, card systems, and restrained motion.",
  },
  {
    title: "shadcn/ui Component Library",
    url: "https://ui.shadcn.com/",
    note: "Foundation component primitives used as the base system, heavily customized.",
  },
  {
    title: "21st.dev: UI Component Inspiration",
    url: "https://21st.dev/",
    note: "Composition and layout inspiration for hero sections and editorial cards.",
  },
  {
    title: "Refactoring UI: Design Heuristics",
    url: "https://www.refactoringui.com/",
    note: "Design decision framework for spacing, typography hierarchy, and color usage.",
  },
];

const TECH_STACK = [
  { name: "Next.js 16", url: "https://nextjs.org/", license: "MIT" },
  { name: "React 19", url: "https://react.dev/", license: "MIT" },
  { name: "TypeScript 5", url: "https://www.typescriptlang.org/", license: "Apache-2.0" },
  { name: "Tailwind CSS 4", url: "https://tailwindcss.com/", license: "MIT" },
  { name: "shadcn/ui", url: "https://ui.shadcn.com/", license: "MIT" },
  { name: "Lucide Icons", url: "https://lucide.dev/", license: "ISC" },
  { name: "Framer Motion", url: "https://www.framer.com/motion/", license: "MIT" },
  { name: "Fuse.js", url: "https://www.fusejs.io/", license: "Apache-2.0" },
  { name: "Formspree", url: "https://formspree.io/", license: "Service" },
];

const FONT_ATTRIBUTIONS = [
  {
    name: "Fraunces",
    designer: "Phaedra Charles, Flavia Zimbardi (Undercase Type)",
    url: "https://fonts.google.com/specimen/Fraunces",
    license: "SIL Open Font License 1.1",
  },
  {
    name: "DM Sans",
    designer: "Colophon Foundry for Google",
    url: "https://fonts.google.com/specimen/DM+Sans",
    license: "SIL Open Font License 1.1",
  },
];

export default function ReferencesPage() {
  return (
    <div>
      <div className="border-b border-dashed border-border section-warm">
        <div className="section-padding section-width py-12 md:py-16">
          <h1 className="font-display text-3xl font-medium tracking-tight text-foreground md:text-5xl">
            References & Disclosure
          </h1>
          <p className="mt-3 max-w-xl text-base text-muted-foreground md:text-lg">
            Full citations, attributions, and technical documentation for Cedar
            Compass.
          </p>
        </div>
      </div>

      <div className="section-padding section-width py-10 md:py-14">
        <div className="reading-width">
          <section>
            <h2 className="font-display text-xl font-medium text-foreground">
              Research & Factual Sources
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Sources consulted for content accuracy, service information, and
              community resource best practices.
            </p>
            <div className="mt-6 space-y-4">
              {RESEARCH_SOURCES.map((source) => (
                <div
                  key={source.title}
                  className="border border-dashed border-border bg-card p-4"
                >
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:text-primary/80 hover:underline"
                  >
                    {source.title}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">{source.note}</p>
                  <p className="mt-1 text-xs text-muted-foreground/60 break-all">
                    {source.url}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="my-10 border-t border-dashed border-border" />

          <section>
            <h2 className="font-display text-xl font-medium text-foreground">
              Design & UX References
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Design systems and interfaces studied for composition, typography,
              and interaction patterns.
            </p>
            <div className="mt-6 space-y-4">
              {DESIGN_SOURCES.map((source) => (
                <div
                  key={source.title}
                  className="border border-dashed border-border bg-card p-4"
                >
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:text-primary/80 hover:underline"
                  >
                    {source.title}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">{source.note}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="my-10 border-t border-dashed border-border" />

          <section>
            <h2 className="font-display text-xl font-medium text-foreground">
              Technical Stack Disclosure
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Open-source frameworks, libraries, and services used in this
              project.
            </p>
            <div className="mt-6 overflow-hidden border border-dashed border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-dashed border-border section-warm">
                    <th className="px-4 py-2.5 text-left font-medium text-foreground">
                      Technology
                    </th>
                    <th className="px-4 py-2.5 text-left font-medium text-foreground">
                      License
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {TECH_STACK.map((tech) => (
                    <tr key={tech.name} className="border-b border-dashed border-border last:border-0">
                      <td className="px-4 py-2.5">
                        <a
                          href={tech.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary hover:underline"
                        >
                          {tech.name}
                        </a>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground">
                        {tech.license}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="my-10 border-t border-dashed border-border" />

          <section>
            <h2 className="font-display text-xl font-medium text-foreground">
              Font Attributions
            </h2>
            <div className="mt-6 space-y-4">
              {FONT_ATTRIBUTIONS.map((font) => (
                <div
                  key={font.name}
                  className="border border-dashed border-border bg-card p-4"
                >
                  <a
                    href={font.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    {font.name}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Designed by {font.designer}. Licensed under {font.license}.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="my-10 border-t border-dashed border-border" />

          <section>
            <h2 className="font-display text-xl font-medium text-foreground">
              Originality Statement
            </h2>
            <div className="mt-4 border border-dashed border-border section-warm p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                This website was designed and built entirely by the team. No
                pre-built website templates, themes, or starter kits were used.
                The visual design, information architecture, content, and code
                are original work. shadcn/ui was used as a component primitive
                library and was heavily customized; it is not a template or
                theme. All third-party assets remain the property of their
                respective owners and are used in accordance with their
                licenses.
              </p>
            </div>
          </section>

          <div className="my-10 border-t border-dashed border-border" />

          <section>
            <h2 className="font-display text-xl font-medium text-foreground">
              Competition Documents
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Required TSA compliance documents for the 2025–2026 Webmaster
              event.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 border border-dashed border-border p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-dashed border-primary/30 bg-primary/5 text-xs font-bold text-primary">
                  PDF
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Copyright Checklist
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    To be included in final competition package
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 border border-dashed border-border p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-dashed border-primary/30 bg-primary/5 text-xs font-bold text-primary">
                  PDF
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Work Log
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    To be included in final competition package
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="my-10 border-t border-dashed border-border" />

          <section>
            <h2 className="font-display text-xl font-medium text-foreground">
              Content Disclaimer
            </h2>
            <div className="mt-4 border border-dashed border-border section-warm p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Cedar Compass is a student-built educational project created for
                the TSA Webmaster competition. While resource information has
                been researched for accuracy, this directory should not be
                treated as the sole source of truth for community services.
                Users should verify hours, eligibility, and availability directly
                with each organization. For emergencies, call 911. For crisis
                support, call or text 988. For community service referrals, dial
                211.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
