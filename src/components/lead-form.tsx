"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/site.config";

export function LeadForm({ source = "website" }: { source?: string }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      await fetch(`https://formspree.io/f/${siteConfig.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      router.push("/thank-you");
    } catch {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border bg-white p-6 shadow-lg"
    >
      <input type="hidden" name="_source" value={source} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Your name"
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(951) 555-1234"
            className="mt-1"
          />
        </div>
      </div>
      <div>
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="address">Pool Address in Riverside</Label>
        <Input
          id="address"
          name="address"
          placeholder="Street address"
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="service">Service Needed</Label>
        <select
          id="service"
          name="service"
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="">Select a service...</option>
          {siteConfig.services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="message">Tell Us About Your Pool</Label>
        <Textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Pool size, current condition, any issues..."
          className="mt-1"
        />
      </div>
      <Button
        type="submit"
        disabled={submitting}
        className="w-full bg-cta py-3 text-lg font-bold text-white hover:bg-cta-hover"
      >
        {submitting ? "Sending..." : "Get My Free Quote"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Free quotes within 2 hours. No obligation, no spam.
      </p>
    </form>
  );
}
