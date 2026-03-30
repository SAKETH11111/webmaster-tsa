"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ResourceCard } from "@/components/directory/resource-card";
import { EmptyState } from "@/components/directory/empty-state";
import { RESOURCES } from "@/content/resources";
import { CATEGORIES, CITY_OPTIONS } from "@/content/taxonomy";
import { createResourceSearch, filterResources } from "@/lib/search";
import type { Resource } from "@/lib/types";

export function DirectoryClient() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [city, setCity] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const fuse = useMemo(() => createResourceSearch(RESOURCES), []);

  const results = useMemo(
    () => filterResources(RESOURCES, { query, category, city }, fuse),
    [query, category, city, fuse]
  );

  const hasFilters = query || category || city;

  const clearFilters = () => {
    setQuery("");
    setCategory("");
    setCity("");
  };

  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    if (q) setQuery(q);
    if (cat) {
      const match = CATEGORIES.find(
        (c) => c.slug === cat || c.label === cat
      );
      if (match) setCategory(match.label);
    }
  }, [searchParams]);

  const FilterControls = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? "space-y-4" : "flex items-center gap-3"}>
      <Select
        value={category || "all"}
        onValueChange={(v) => setCategory(v === "all" ? "" : (v ?? ""))}
      >
        <SelectTrigger
          className={`rounded-none border-dashed bg-card ${mobile ? "w-full" : "w-[200px]"}`}
        >
          <SelectValue placeholder="All categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All categories</SelectItem>
          {CATEGORIES.map((cat) => (
            <SelectItem key={cat.slug} value={cat.label}>
              {cat.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={city || "all"} onValueChange={(v) => setCity(v === "all" ? "" : (v ?? ""))}>
        <SelectTrigger
          className={`rounded-none border-dashed bg-card ${mobile ? "w-full" : "w-[180px]"}`}
        >
          <SelectValue placeholder="All locations" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All locations</SelectItem>
          {CITY_OPTIONS.map((c) => (
            <SelectItem key={c} value={c}>
              {c}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {mobile && hasFilters && (
        <Button
          variant="outline"
          className="w-full rounded-none border-dashed"
          onClick={() => {
            clearFilters();
            setMobileFiltersOpen(false);
          }}
        >
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div>
      <div className="sticky top-16 z-30 border-b border-dashed border-border bg-background/95 backdrop-blur-sm md:top-[68px]">
        <div className="section-padding section-width py-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder='Try "food pantry", "counseling", or another need'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-11 rounded-none border-dashed bg-card pl-10 pr-10 text-sm shadow-none"
                aria-label="Search resources"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="hidden md:flex md:items-center md:gap-3">
              <FilterControls />
            </div>

            <Sheet
              open={mobileFiltersOpen}
              onOpenChange={setMobileFiltersOpen}
            >
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    className="gap-2 rounded-none border-dashed md:hidden"
                  />
                }
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {(category || city) && (
                  <Badge
                    variant="secondary"
                    className="ml-1 h-5 w-5 rounded-full p-0 text-xs"
                  >
                    {(category ? 1 : 0) + (city ? 1 : 0)}
                  </Badge>
                )}
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-none border-t border-dashed border-border bg-background">
                <SheetHeader>
                  <SheetTitle className="font-display">
                    Filter Resources
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-4 pb-6">
                  <FilterControls mobile />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {hasFilters && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {query && (
                <Badge
                  variant="secondary"
                  className="gap-1 rounded-none border border-dashed border-primary/30 bg-primary/5 text-primary"
                >
                  &quot;{query}&quot;
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Remove search"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {category && category !== "all" && (
                <Badge
                  variant="secondary"
                  className="gap-1 rounded-none border border-dashed border-primary/30 bg-primary/5 text-primary"
                >
                  {category}
                  <button
                    onClick={() => setCategory("")}
                    aria-label="Remove category filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {city && city !== "all" && (
                <Badge
                  variant="secondary"
                  className="gap-1 rounded-none border border-dashed border-primary/30 bg-primary/5 text-primary"
                >
                  {city}
                  <button
                    onClick={() => setCity("")}
                    aria-label="Remove location filter"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              <button
                onClick={clearFilters}
                className="text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="section-padding section-width py-8 md:py-10">
        <div aria-live="polite" className="mb-6">
          <p className="text-sm font-medium text-muted-foreground">
            {results.length === 1
              ? "1 resource found"
              : `${results.length} resources found`}
            {hasFilters && (
              <span className="text-muted-foreground/60">
                {query ? `, matching "${query}"` : ", with current filters"}
              </span>
            )}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
            {results.map((resource: Resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <EmptyState onClearFilters={clearFilters} />
        )}
      </div>
    </div>
  );
}
