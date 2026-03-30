"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertTriangle, CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import { CATEGORIES, CITY_OPTIONS } from "@/content/taxonomy";

interface FormData {
  name: string;
  category: string;
  summary: string;
  services: string;
  city: string;
  address: string;
  phone: string;
  website: string;
  submitterName: string;
  submitterEmail: string;
  confirmed: boolean;
}

interface FormErrors {
  [key: string]: string;
}

export function SubmitForm() {
  const [data, setData] = useState<FormData>({
    name: "",
    category: "",
    summary: "",
    services: "",
    city: "",
    address: "",
    phone: "",
    website: "",
    submitterName: "",
    submitterEmail: "",
    confirmed: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!data.name.trim()) newErrors.name = "Organization name is required.";
    if (!data.category) newErrors.category = "Please select a category.";
    if (!data.summary.trim()) newErrors.summary = "A brief description is required.";
    if (data.summary.length > 0 && data.summary.length < 20)
      newErrors.summary = "Please write at least a couple sentences.";
    if (!data.services.trim()) newErrors.services = "List at least one service.";
    if (!data.city) newErrors.city = "Please select a city.";
    if (!data.phone.trim()) newErrors.phone = "A contact phone number is required.";
    if (!data.submitterName.trim()) newErrors.submitterName = "Your name is required.";
    if (!data.submitterEmail.trim()) newErrors.submitterEmail = "Your email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.submitterEmail))
      newErrors.submitterEmail = "Please enter a valid email address.";
    if (!data.confirmed) newErrors.confirmed = "Please confirm the information is accurate.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!validate()) return;

    setStatus("submitting");

    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      const response = await fetch("https://formspree.io/f/xpwpjqvl", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const updateField = (field: keyof FormData, value: string | boolean) => {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center border border-dashed border-evergreen-100 bg-evergreen-50 px-6 py-16 text-center">
        <CheckCircle2 className="mb-4 size-12 text-evergreen-600" strokeWidth={1.5} />
        <h2 className="mb-2 font-display text-2xl font-medium text-foreground">
          Thank you for your submission
        </h2>
        <p className="mb-8 max-w-md text-muted-foreground">
          We&apos;ll review your suggestion and add it to the directory if it
          meets our inclusion criteria. This typically takes 1–2 weeks.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/directory">
            <Button className="gap-2 rounded-none">
              Browse the directory
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/about#methodology">
            <Button variant="outline" className="rounded-none border-dashed">
              Learn about our review process
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      <div className="border border-dashed border-error-700/20 bg-[hsl(4_50%_96%)] p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-error-700" />
          <div>
            <p className="text-sm font-medium text-foreground">
              This form is not for emergencies.
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              If you or someone you know needs immediate help, call{" "}
              <a href="tel:988" className="font-semibold text-error-700">
                988
              </a>{" "}
              or{" "}
              <a href="tel:911" className="font-semibold text-error-700">
                911
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <fieldset className="space-y-5">
        <legend className="mb-4 text-lg font-medium text-foreground">
          Resource information
        </legend>

        <Field label="Organization or resource name" error={errors.name} required>
          <Input
            value={data.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="e.g. Cedar Valley Food Pantry"
            className="rounded-none border-dashed"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
        </Field>

        <Field label="Primary category" error={errors.category} required>
          <Select
            value={data.category || undefined}
            onValueChange={(v) => updateField("category", v ?? "")}
          >
            <SelectTrigger
              className="rounded-none border-dashed"
              aria-invalid={!!errors.category}
            >
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.slug} value={cat.label}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        <Field label="Brief description" error={errors.summary} required>
          <Textarea
            value={data.summary}
            onChange={(e) => updateField("summary", e.target.value)}
            placeholder="Describe what this resource provides and who it serves."
            className="min-h-[100px] rounded-none border-dashed"
            aria-invalid={!!errors.summary}
            aria-describedby={errors.summary ? "error-summary" : undefined}
          />
        </Field>

        <Field label="Services offered" error={errors.services} required>
          <Textarea
            value={data.services}
            onChange={(e) => updateField("services", e.target.value)}
            placeholder="e.g. Food pantry, meal delivery, nutrition counseling"
            className="min-h-[80px] rounded-none border-dashed"
            aria-invalid={!!errors.services}
          />
          <p className="mt-1 text-xs text-muted-foreground/60">
            Separate services with commas.
          </p>
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="City" error={errors.city} required>
            <Select
              value={data.city || undefined}
              onValueChange={(v) => updateField("city", v ?? "")}
            >
              <SelectTrigger className="rounded-none border-dashed" aria-invalid={!!errors.city}>
                <SelectValue placeholder="Select a city" />
              </SelectTrigger>
              <SelectContent>
                {CITY_OPTIONS.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Phone number" error={errors.phone} required>
            <Input
              type="tel"
              value={data.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="(319) 555-0100"
              className="rounded-none border-dashed"
              aria-invalid={!!errors.phone}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Address" error={errors.address}>
            <Input
              value={data.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Street address (if applicable)"
              className="rounded-none border-dashed"
            />
          </Field>

          <Field label="Website" error={errors.website}>
            <Input
              type="url"
              value={data.website}
              onChange={(e) => updateField("website", e.target.value)}
              placeholder="https://..."
              className="rounded-none border-dashed"
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5 border-t border-dashed border-border pt-8">
        <legend className="mb-4 text-lg font-medium text-foreground">
          Your information
        </legend>
        <p className="!mt-0 text-sm text-muted-foreground">
          We may contact you if we have questions about this submission.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" error={errors.submitterName} required>
            <Input
              value={data.submitterName}
              onChange={(e) => updateField("submitterName", e.target.value)}
              className="rounded-none border-dashed"
              aria-invalid={!!errors.submitterName}
            />
          </Field>

          <Field label="Your email" error={errors.submitterEmail} required>
            <Input
              type="email"
              value={data.submitterEmail}
              onChange={(e) => updateField("submitterEmail", e.target.value)}
              className="rounded-none border-dashed"
              aria-invalid={!!errors.submitterEmail}
            />
          </Field>
        </div>
      </fieldset>

      <div className="border-t border-dashed border-border pt-6">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={data.confirmed}
            onChange={(e) => updateField("confirmed", e.target.checked)}
            className="mt-1 h-4 w-4 border-dashed border-border text-primary focus:ring-ring"
          />
          <span className="text-sm text-muted-foreground">
            I confirm that the information provided is accurate to the best of
            my knowledge and that this resource serves the Cedar Valley community.
          </span>
        </label>
        {errors.confirmed && (
          <p className="mt-1.5 text-sm text-error-700">{errors.confirmed}</p>
        )}
      </div>

      {status === "error" && (
        <div className="border border-dashed border-error-700/20 bg-[hsl(4_50%_96%)] p-4 text-sm text-error-700">
          Something went wrong. Please try again or contact us directly.
        </div>
      )}

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="h-12 w-full gap-2 rounded-none text-base font-semibold disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Submit resource
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-error-700">*</span>}
      </Label>
      {children}
      {error && (
        <p id={`error-${id}`} className="mt-1.5 text-sm text-error-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
