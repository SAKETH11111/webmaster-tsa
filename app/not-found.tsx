import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 py-20">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-river-50">
        <Compass className="h-8 w-8 text-river-700" />
      </div>
      <h1 className="mb-2 font-display text-3xl font-semibold tracking-tight text-ink-900">
        Page not found
      </h1>
      <p className="mb-8 max-w-sm text-center text-slate-600">
        We couldn&apos;t find what you&apos;re looking for. Try heading back to
        the homepage or browsing the resource directory.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/">
          <Button className="gap-2 rounded-xl bg-river-700 hover:bg-river-600">
            Go home
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <Link href="/directory">
          <Button variant="outline" className="rounded-xl">
            Browse directory
          </Button>
        </Link>
      </div>
    </div>
  );
}
