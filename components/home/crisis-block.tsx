import { Phone, MessageCircle } from "lucide-react";
import { CRISIS_CONTACTS } from "@/content/site";

export function CrisisBlock() {
  return (
    <section
      id="crisis"
      className="border-t border-dashed border-border bg-[hsl(4_50%_96%)]"
    >
      <div className="section-padding section-width py-14 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <Phone className="mx-auto mb-4 size-10 text-error-700/70" strokeWidth={1.5} />
          <h2 className="font-display text-2xl font-medium text-neutral-950 md:text-3xl">
            Need immediate help?
          </h2>
          <p className="mt-2 text-neutral-700">
            These services are free, confidential, and available 24/7.
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 divide-dashed divide-border border border-dashed border-border sm:grid-cols-3 sm:divide-x">
          {CRISIS_CONTACTS.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              className="flex flex-col items-center border-b border-dashed border-border px-5 py-6 text-center transition-colors hover:bg-white/60 sm:border-b-0"
            >
              <span className="mb-2 flex h-12 w-12 items-center justify-center border border-dashed border-error-700/30 text-lg font-bold text-error-700">
                {contact.label}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {contact.action}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {contact.detail}
              </span>
            </a>
          ))}
        </div>

        <div className="mx-auto mt-6 flex max-w-md items-start justify-center gap-2 text-center">
          <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-neutral-700" />
          <p className="text-xs text-neutral-700">
            You can also text &quot;HELLO&quot; to 741741 for the Crisis Text
            Line. All services are confidential.
          </p>
        </div>
      </div>
    </section>
  );
}
