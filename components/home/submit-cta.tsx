import Link from "next/link";
import { ArrowRight, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitCTA() {
  return (
    <section className="border-t border-dashed border-border">
      <div className="section-padding section-width py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <PlusCircle className="mx-auto mb-5 size-12 text-foreground/60" strokeWidth={1.5} />
          <h2 className="font-display text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Know a resource we&apos;re missing?
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Help us build a more complete picture of support in the Cedar Valley.
            Suggest a resource and our team will review it for inclusion.
          </p>
          <div className="mt-8">
            <Link href="/submit">
              <Button className="h-12 gap-2 rounded-none px-8 text-base font-semibold">
                Submit a resource
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
