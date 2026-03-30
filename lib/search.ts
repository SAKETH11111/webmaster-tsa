import Fuse, { type IFuseOptions } from "fuse.js";
import type { Resource } from "@/lib/types";

const FUSE_OPTIONS: IFuseOptions<Resource> = {
  keys: [
    { name: "name", weight: 0.3 },
    { name: "summary", weight: 0.2 },
    { name: "services", weight: 0.2 },
    { name: "primaryCategory", weight: 0.15 },
    { name: "city", weight: 0.1 },
    { name: "serviceArea", weight: 0.05 },
    { name: "languages", weight: 0.05 },
    { name: "eligibility", weight: 0.05 },
  ],
  threshold: 0.4,
  ignoreLocation: true,
  minMatchCharLength: 2,
};

export function createResourceSearch(resources: Resource[]): Fuse<Resource> {
  return new Fuse(resources, FUSE_OPTIONS);
}

export function searchResources(
  fuse: Fuse<Resource>,
  query: string
): Resource[] {
  if (!query.trim()) return [];
  return fuse.search(query).map((result) => result.item);
}

export function filterResources(
  resources: Resource[],
  filters: {
    category?: string;
    city?: string;
    query?: string;
  },
  fuse?: Fuse<Resource>
): Resource[] {
  let results: Resource[];

  if (filters.query && filters.query.trim() && fuse) {
    results = searchResources(fuse, filters.query);
  } else {
    results = [...resources].sort((a, b) => a.name.localeCompare(b.name));
  }

  if (filters.category) {
    results = results.filter(
      (r) =>
        r.primaryCategory === filters.category ||
        r.secondaryCategories?.includes(filters.category!)
    );
  }

  if (filters.city) {
    results = results.filter(
      (r) => r.city === filters.city || r.serviceArea.includes(filters.city!)
    );
  }

  return results;
}
