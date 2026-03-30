import type { Metadata } from "next";
import { SubmitForm } from "@/components/submit/submit-form";

export const metadata: Metadata = {
  title: "Submit a Resource",
  description:
    "Know a community resource in the Cedar Valley that we're missing? Submit it for review and help us build a more complete directory.",
};

export default function SubmitPage() {
  return (
    <div>
      <div className="border-b border-border bg-muted">
        <div className="section-padding section-width py-10 md:py-14">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Submit a Resource
          </h1>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">
            Know a Cedar Valley resource that should be in our directory? Tell us
            about it. All submissions are reviewed before being added.
          </p>
        </div>
      </div>

      <div className="section-padding section-width py-10 md:py-14">
        <div className="form-width">
          <SubmitForm />
        </div>
      </div>
    </div>
  );
}
