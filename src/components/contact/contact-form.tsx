"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const services = [
  "Power BI Dashboards",
  "Business Intelligence",
  "AI Automation",
  "Make.com Automation",
  "Stripe Integration",
  "Web Development",
  "Other",
];

const budgets = ["< $2k", "$2k – $5k", "$5k – $15k", "$15k+"];

type Status = "idle" | "submitting" | "success";

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [service, setService] = React.useState(services[0]);
  const [budget, setBudget] = React.useState(budgets[1]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // Placeholder submission — wire up to your form backend / CRM / email service.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-10 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-8" />
        </span>
        <h3 className="font-display text-2xl font-bold tracking-tight">
          Message received!
        </h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Thanks for reaching out. We&apos;ll get back to you within 48 hours.
          For anything urgent, message us on WhatsApp.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" placeholder="Jane Doe" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="jane@company.com"
            required
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" placeholder="Acme Inc." />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="country">Country</Label>
          <Input id="country" name="country" placeholder="United States" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label>What do you need help with?</Label>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setService(s)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
                service === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background/50 text-muted-foreground hover:border-primary/40"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <input type="hidden" name="service" value={service} />
      </div>

      <div className="flex flex-col gap-2">
        <Label>Estimated budget</Label>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBudget(b)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
                budget === b
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background/50 text-muted-foreground hover:border-primary/40"
              )}
            >
              {b}
            </button>
          ))}
        </div>
        <input type="hidden" name="budget" value={budget} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Project details</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your goals, data sources and timeline..."
          required
        />
      </div>

      <Button
        type="submit"
        variant="gradient"
        size="lg"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send message <Send className="size-4" />
          </>
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        We respect your privacy. Your details are never shared.
      </p>
    </form>
  );
}
