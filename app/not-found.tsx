import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 py-20">
      <Compass className="mb-6 size-16 text-foreground/40" strokeWidth={1} />
      <h1 className="mb-2 font-display text-3xl font-medium tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mb-8 max-w-sm text-center text-muted-foreground">
        We couldn&apos;t find what you&apos;re looking for. Try heading back to
        the homepage or browsing the resource directory.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/">
          <Button className="gap-2 rounded-none">
            Go home
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <Link href="/directory">
          <Button variant="outline" className="rounded-none border-dashed">
            Browse directory
          </Button>
        </Link>
      </div>
    </div>
  );
}
