"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, AlertTriangle } from "lucide-react";
import { CRISIS_CONTACTS } from "@/content/site";

export function CrisisDialog() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="destructive"
            size="sm"
            className="gap-1.5 rounded-full px-4 text-xs font-semibold"
          />
        }
      >
        <Phone className="h-3.5 w-3.5" />
        Crisis Help
      </DialogTrigger>
      <DialogContent className="border-destructive/20 sm:max-w-md">
        <DialogHeader>
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-error-50">
            <AlertTriangle className="h-5 w-5 text-error-700" />
          </div>
          <DialogTitle className="font-display text-xl">
            Need immediate help?
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            These services are free, confidential, and available 24/7.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2 space-y-3">
          {CRISIS_CONTACTS.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              className="flex items-start gap-4 rounded-lg border border-border bg-muted p-4 transition-colors hover:border-primary/30 hover:bg-accent"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {contact.label}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{contact.action}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {contact.detail}
                </p>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-harvest-50 p-3">
          <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-harvest-500" />
          <p className="text-xs text-muted-foreground">
            You can also text &quot;HELLO&quot; to 741741 for the Crisis Text
            Line. All services are confidential.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
