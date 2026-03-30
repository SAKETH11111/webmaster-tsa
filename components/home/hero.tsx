"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Compass } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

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
    <section className="relative min-h-[90vh] overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle,_white_1px,_transparent_1px)] opacity-[0.04] [background-size:24px_24px]" />

      <div className="absolute inset-0 z-0">
        <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/[0.04] blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-secondary/[0.06] blur-[100px]" />
      </div>

      <div className="relative z-10 section-padding section-width">
        <main className="pt-16 pb-12 md:pt-24 md:pb-16">
          <div className="flex flex-col gap-1 md:gap-2">
            <div className="md:flex gap-6 items-center">
              <p className="text-xs text-muted-foreground md:text-sm leading-5 max-w-[220px] md:max-w-[180px] mb-3 md:mb-0 md:text-right">
                Your guide to verified community resources across the Cedar Valley.
              </p>
              <h1 className="text-5xl md:text-7xl xl:text-[9rem] font-light leading-none tracking-wider text-foreground">
                FIND
              </h1>
            </div>

            <div className="md:flex gap-4 items-center">
              <h1 className="text-5xl md:text-7xl xl:text-[9rem] flex items-center font-light leading-none tracking-wider text-foreground">
                <span>L</span>
                <Compass
                  className="size-10 md:size-16 xl:size-32 text-primary mx-0.5"
                  strokeWidth={1.5}
                />
                <span>CAL</span>
              </h1>
              <p className="text-xs text-muted-foreground md:text-sm pt-4 md:pt-0 leading-5 max-w-[250px] md:max-w-[200px]">
                Food, housing, health, employment, and crisis support — all in one place.
              </p>
            </div>

            <div className="md:flex gap-6 items-center">
              <h1 className="text-5xl md:text-7xl xl:text-[9rem] md:flex items-center font-light leading-none tracking-wider text-foreground">
                <span>HELP</span>
                <span className="hidden lg:inline-block ml-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="120"
                    height="120"
                    viewBox="0 0 24 24"
                    className="fill-primary"
                  >
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </span>
                <span className="inline-block lg:hidden ml-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    className="fill-primary"
                  >
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </span>
              </h1>
            </div>
          </div>

          <div className="mx-auto max-w-5xl w-full mt-10 md:mt-14">
            <div className="md:flex items-center gap-4">
              <Separator className="hidden md:block flex-1 max-w-xs" />
              <div className="text-xs md:text-sm text-muted-foreground whitespace-nowrap tracking-wider uppercase">
                Cedar Falls &middot; Waterloo &middot; Cedar Valley
              </div>
              <div className="flex items-end gap-2 mt-3 md:mt-0">
                <span className="text-xl md:text-3xl font-thin text-foreground tracking-wide">CEDAR</span>
                <span className="text-2xl md:text-4xl font-bold italic text-primary">
                  Compass
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSearch}
            className="mt-10 md:mt-14 max-w-xl"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder='Try "food pantry" or "mental health"'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-12 rounded-xl border-border bg-card pl-11 pr-4 text-base shadow-sm"
                  aria-label="Search community resources"
                />
              </div>
              <Button
                type="submit"
                className="h-12 gap-2 rounded-xl px-6 text-base font-semibold"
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
        </main>
      </div>
    </section>
  );
}
