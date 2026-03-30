import Link from "next/link";
import { SearchX, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onClearFilters: () => void;
}

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
        <SearchX className="h-6 w-6 text-primary" />
      </div>
      <h3 className="mb-2 font-display text-xl font-semibold text-foreground">
        No resources found
      </h3>
      <p className="mb-6 max-w-sm text-sm text-muted-foreground">
        We couldn&apos;t find resources matching your search. Try adjusting your
        filters or search terms.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          onClick={onClearFilters}
          variant="outline"
          className="rounded-full"
        >
          Clear all filters
        </Button>
        <Link href="/submit">
          <Button variant="ghost" className="gap-1.5 rounded-full text-primary">
            Submit a resource
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
