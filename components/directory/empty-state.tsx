import Link from "next/link";
import { SearchX, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onClearFilters: () => void;
}

export function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-border px-6 py-16 text-center">
      <SearchX className="mb-4 size-12 text-muted-foreground/60" strokeWidth={1.5} />
      <h3 className="mb-2 font-display text-xl font-medium text-foreground">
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
          className="rounded-none border-dashed"
        >
          Clear all filters
        </Button>
        <Link href="/submit">
          <Button variant="ghost" className="gap-1.5 text-primary">
            Submit a resource
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
