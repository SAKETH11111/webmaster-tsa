import { Phone, MessageCircle } from "lucide-react";
import { CRISIS_CONTACTS } from "@/content/site";

export function CrisisBlock() {
  return (
    <section
      id="crisis"
      className="border-t border-destructive/10 bg-[hsl(4_50%_96%)]"
    >
      <div className="section-padding section-width py-14 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-error-700/10">
              <Phone className="h-5 w-5 text-error-700" />
            </div>
          </div>
          <h2 className="font-display text-2xl font-semibold text-neutral-950 md:text-3xl">
            Need immediate help?
          </h2>
          <p className="mt-2 text-neutral-700">
            These services are free, confidential, and available 24/7.
          </p>
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
          {CRISIS_CONTACTS.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              className="flex flex-col items-center rounded-xl border border-error-700/10 bg-card p-5 text-center transition-colors hover:border-error-700/20"
            >
              <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-error-700 text-lg font-bold text-white">
                {contact.label}
              </span>
              <span className="text-sm font-semibold text-card-foreground">
                {contact.action}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-zinc-400">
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
