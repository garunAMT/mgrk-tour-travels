"use client";

import { useId, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const EVENT_TYPES = [
  "Wedding / Shaadi",
  "Corporate offsite",
  "Conference / MICE",
  "Pilgrimage group",
  "School / college trip",
  "Family reunion",
  "Other",
];

type Props = {
  variant?: "card" | "plain";
  withMessage?: boolean;
};

export function EnquiryForm({ variant = "plain", withMessage = false }: Props) {
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          payload?.error ??
            "We could not send your enquiry just now. Please call us instead.",
        );
      }

      setStatus("sent");
    } catch (cause) {
      setStatus("idle");
      setError(
        cause instanceof Error
          ? cause.message
          : "Something went wrong. Please call us instead.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-primary/25 bg-primary/5 p-6">
        <CheckCircle2 className="size-7 text-primary" aria-hidden />
        <div>
          <p className="text-base font-semibold">Enquiry received</p>
          <p className="mt-1 text-sm text-muted-foreground">
Your enquiry is on its way to mgrktravels@gmail.com. We will share hotel
            options and pricing within 24 hours.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="h-9 px-3"
          onClick={() => setStatus("idle")}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={
        variant === "card"
          ? "grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
          : "grid gap-4"
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={fieldId("name")}>Full name</Label>
          <Input id={fieldId("name")} name="name" placeholder="Ramesh Kumar" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={fieldId("phone")}>Phone</Label>
          <Input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={fieldId("event-type")}>Event type</Label>
          <Select name="eventType" defaultValue={EVENT_TYPES[0]}>
            <SelectTrigger id={fieldId("event-type")} className="w-full">
              <SelectValue placeholder="Select event" />
            </SelectTrigger>
            <SelectContent>
              {EVENT_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={fieldId("city")}>City / destination</Label>
          <Input id={fieldId("city")} name="city" placeholder="Udaipur" required />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={fieldId("checkin")}>Check-in date</Label>
          <Input id={fieldId("checkin")} name="checkin" type="date" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={fieldId("rooms")}>Rooms needed</Label>
          <Input
            id={fieldId("rooms")}
            name="rooms"
            type="number"
            min={1}
            placeholder="25"
            required
          />
        </div>
      </div>

      {withMessage ? (
        <div className="grid gap-2">
          <Label htmlFor={fieldId("message")}>Anything else we should know?</Label>
          <Textarea
            id={fieldId("message")}
            name="message"
            rows={4}
            placeholder="Banquet hall for 300 guests, vegetarian catering, airport pickup for 40 people…"
          />
        </div>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            {error} You can also call{" "}
            <a className="underline" href="tel:+919415881040">
              +91 94158 81040
            </a>
            .
          </span>
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="h-11 text-base"
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          "Request hotel options"
        )}
      </Button>
      <p className="text-xs text-muted-foreground">
        No advance payment needed to get a quote. Your details go straight to our
        inbox — we reply within 24 hours.
      </p>
    </form>
  );
}
