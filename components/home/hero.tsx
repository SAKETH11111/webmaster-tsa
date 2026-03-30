"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Compass } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Marquee } from "@/components/ui/marquee";
import { Separator } from "@/components/ui/separator";

const MARQUEE_ROW_1 = [
  "Where can I find a food pantry?",
  "How do I get rent assistance?",
  "Where is the nearest shelter?",
  "How do I access free healthcare?",
];

const MARQUEE_ROW_2 = [
  "Who offers free counseling?",
  "How do I apply for SNAP benefits?",
  "Where can I get utility bill help?",
  "How do I find job training programs?",
];

const MARQUEE_ROW_3 = [
  "Where can I find childcare help?",
  "How do I call 211 for referrals?",
  "What transportation options exist?",
  "How do I get legal aid nearby?",
];

export function Hero() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/directory?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/directory");
    }
  };

  return (
    <section className="relative section-warm pt-20 sm:pt-40">
      <div className="mx-auto max-w-full">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-center space-y-4 px-5 text-center md:px-10">
          <h1 className="max-w-4xl font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-7xl">
            Find local help in the Cedar Valley
          </h1>
          <p className="max-w-xl text-base text-muted-foreground md:text-lg">
            Food, housing, health, employment, and crisis support, all in one place. Search community resources across Cedar Falls, Waterloo, and the broader Cedar Valley.
          </p>

          <form
            onSubmit={handleSearch}
            className="w-full max-w-xl pt-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder='Try "food pantry" or "mental health"'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-12 rounded-none border-dashed border-border bg-card pl-11 pr-4 text-base shadow-none"
                  aria-label="Search community resources"
                />
              </div>
              <Button
                type="submit"
                className="h-12 gap-2 rounded-none px-6 text-base font-semibold"
              >
                Search
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Or{" "}
              <a
                href="/directory"
                className="font-medium text-primary underline underline-offset-2 hover:text-primary/80"
              >
                browse all resources
              </a>
            </p>
          </form>

          <div className="relative mx-auto w-full max-w-3xl overflow-hidden pt-6">
            <div className="absolute left-0 z-10 h-full w-20 bg-gradient-to-r from-[oklch(0.9600_0.0120_75)]" />
            <div className="absolute right-0 z-10 h-full w-20 bg-gradient-to-l from-[oklch(0.9600_0.0120_75)]" />

            <div className="flex w-full flex-col gap-2">
              <Marquee className="[--duration:45s] [--gap:0.75rem]" repeat={4}>
                {MARQUEE_ROW_1.map((q) => (
                  <Badge
                    key={q}
                    variant="outline"
                    className="whitespace-nowrap rounded-none border-dashed border-harvest-100 bg-harvest-50 px-3 py-1.5 text-sm font-normal text-foreground/80"
                  >
                    {q}
                  </Badge>
                ))}
              </Marquee>

              <Marquee className="[--duration:50s] [--gap:0.75rem]" repeat={4} reverse>
                {MARQUEE_ROW_2.map((q) => (
                  <Badge
                    key={q}
                    variant="outline"
                    className="whitespace-nowrap rounded-none border-dashed border-river-100 bg-river-50 px-3 py-1.5 text-sm font-normal text-foreground/80"
                  >
                    {q}
                  </Badge>
                ))}
              </Marquee>

              <Marquee className="[--duration:42s] [--gap:0.75rem]" repeat={4}>
                {MARQUEE_ROW_3.map((q) => (
                  <Badge
                    key={q}
                    variant="outline"
                    className="whitespace-nowrap rounded-none border-dashed border-evergreen-100 bg-evergreen-50 px-3 py-1.5 text-sm font-normal text-foreground/80"
                  >
                    {q}
                  </Badge>
                ))}
              </Marquee>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-5 pb-6 pt-10 md:px-10">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="text-xs text-muted-foreground tracking-wider uppercase">
              Cedar Falls &middot; Waterloo &middot; Cedar Valley
            </div>
            <Separator orientation="vertical" className="hidden h-4 sm:block" />
            <div className="flex items-end gap-2">
              <Compass className="h-5 w-5 text-primary" strokeWidth={1.5} />
              <span className="text-xl font-thin text-foreground tracking-wide">CEDAR</span>
              <span className="text-2xl font-bold italic text-primary">
                Compass
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
