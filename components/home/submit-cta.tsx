import Link from "next/link";
import { ArrowRight, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitCTA() {
  return (
    <section className="section-padding section-width py-20 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-5 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <PlusCircle className="h-6 w-6 text-primary" />
          </div>
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Know a resource we&apos;re missing?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Help us build a more complete picture of support in the Cedar Valley.
          Suggest a resource and our team will review it for inclusion.
        </p>
        <div className="mt-8">
          <Link href="/submit">
            <Button className="h-12 gap-2 rounded-xl px-8 text-base font-semibold">
              Submit a resource
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
