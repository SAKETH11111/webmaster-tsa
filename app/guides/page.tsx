import type { Metadata } from "next";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GUIDES } from "@/content/guides";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Practical guides for navigating community resources in the Cedar Valley: how to ask for help, what to prepare, and when to use 211 vs 988.",
};

export default function GuidesPage() {
  return (
    <div>
      <div className="border-b border-dashed border-border section-warm">
        <div className="section-padding section-width py-12 md:py-16">
          <h1 className="font-display text-3xl font-medium tracking-tight text-foreground md:text-5xl">
            Guides
          </h1>
          <p className="mt-3 max-w-xl text-base text-muted-foreground md:text-lg">
            Practical advice for navigating community resources, whether
            you&apos;re seeking help for yourself or supporting someone else.
          </p>
        </div>
      </div>

      <div className="section-padding section-width py-10 md:py-14">
        <div className="reading-width space-y-0">
          {GUIDES.map((guide, index) => {
            const IconComponent =
              (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>>)[
                guide.icon
              ] || LucideIcons.BookOpen;

            return (
              <article key={guide.id} id={guide.id}>
                {index > 0 && (
                  <div className="my-12 border-t border-dashed border-border md:my-16" />
                )}
                <div className="flex items-start gap-4">
                  <IconComponent className="mt-1 size-8 shrink-0 text-foreground/60" strokeWidth={1.5} />
                  <div>
                    <h2 className="font-display text-2xl font-medium tracking-tight text-foreground md:text-3xl">
                      {guide.title}
                    </h2>
                    <p className="mt-1.5 text-muted-foreground">{guide.summary}</p>
                  </div>
                </div>

                <div className="mt-8">
                  {guide.content.split("\n\n").map((block, i) => {
                    if (block.startsWith("### ")) {
                      return (
                        <h3
                          key={i}
                          className="mb-3 mt-8 text-lg font-medium text-foreground"
                        >
                          {block.replace("### ", "")}
                        </h3>
                      );
                    }
                    if (block.startsWith("**") && block.endsWith("**")) {
                      return (
                        <p
                          key={i}
                          className="mb-4 font-medium text-foreground"
                        >
                          {block.replace(/\*\*/g, "")}
                        </p>
                      );
                    }
                    if (block.startsWith("- ") || block.startsWith("1. ")) {
                      const items = block.split("\n").filter(Boolean);
                      const isOrdered = block.startsWith("1. ");
                      const Tag = isOrdered ? "ol" : "ul";
                      return (
                        <Tag
                          key={i}
                          className={`mb-4 space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground ${isOrdered ? "list-decimal" : "list-disc"}`}
                        >
                          {items.map((item, j) => (
                            <li
                              key={j}
                              className="[&_strong]:font-medium [&_strong]:text-foreground"
                              dangerouslySetInnerHTML={{
                                __html: item
                                  .replace(/^[-\d]+[.)]\s*/, "")
                                  .replace(
                                    /\*\*(.*?)\*\*/g,
                                    '<strong>$1</strong>'
                                  ),
                              }}
                            />
                          ))}
                        </Tag>
                      );
                    }
                    if (block.includes("|") && block.includes("---")) {
                      const rows = block
                        .split("\n")
                        .filter((r) => r.trim() && !r.includes("---"));
                      return (
                        <div
                          key={i}
                          className="my-6 overflow-hidden border border-dashed border-border"
                        >
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="section-warm">
                                {rows[0]
                                  ?.split("|")
                                  .filter(Boolean)
                                  .map((cell, ci) => (
                                    <th
                                      key={ci}
                                      className="px-4 py-2.5 text-left font-medium text-foreground"
                                    >
                                      {cell.trim()}
                                    </th>
                                  ))}
                              </tr>
                            </thead>
                            <tbody>
                              {rows.slice(1).map((row, ri) => (
                                <tr key={ri} className="border-t border-dashed border-border">
                                  {row
                                    .split("|")
                                    .filter(Boolean)
                                    .map((cell, ci) => (
                                      <td
                                        key={ci}
                                        className="px-4 py-2.5 text-muted-foreground"
                                        dangerouslySetInnerHTML={{
                                          __html: cell
                                            .trim()
                                            .replace(
                                              /\*\*(.*?)\*\*/g,
                                              '<strong class="font-medium text-foreground">$1</strong>'
                                            ),
                                        }}
                                      />
                                    ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    }
                    return (
                      <p
                        key={i}
                        className="mb-4 text-sm leading-relaxed text-muted-foreground"
                        dangerouslySetInnerHTML={{
                          __html: block.replace(
                            /\*\*(.*?)\*\*/g,
                            '<strong class="font-medium text-foreground">$1</strong>'
                          ),
                        }}
                      />
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <div className="my-12 border-t border-dashed border-border md:my-16" />

        <div className="reading-width">
          <div className="border border-dashed border-error-700/20 bg-[hsl(4_50%_96%)] p-6 text-center">
            <Phone className="mx-auto mb-3 size-8 text-error-700/70" strokeWidth={1.5} />
            <h3 className="font-display text-lg font-medium text-neutral-950">
              Need immediate help?
            </h3>
            <p className="mt-1 text-sm text-neutral-700">
              Call{" "}
              <a href="tel:988" className="font-semibold text-error-700">
                988
              </a>{" "}
              for crisis support or{" "}
              <a href="tel:211" className="font-semibold text-primary">
                211
              </a>{" "}
              for community services.
            </p>
          </div>

          <div className="mt-10 text-center">
            <p className="mb-4 text-sm text-muted-foreground">
              Know a resource or tip we should add?
            </p>
            <Link href="/submit">
              <Button className="gap-2 rounded-none px-6">
                Submit a resource
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
