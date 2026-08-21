"use client";

import { useState, FormEvent } from "react";

const SERVICES = [
  { value: "inspection", label: "Free roof inspection" },
  { value: "repair", label: "Repair a leak or damage" },
  { value: "replacement", label: "Full roof replacement" },
  { value: "new-fitting", label: "New roof fitting (new build/extension)" },
  { value: "gutters", label: "Gutters & fascia" },
];

type Status = "idle" | "submitting" | "success" | "error";

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not submit your request.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-copper/30 bg-parchment p-8 text-center">
        <p className="font-display text-2xl font-semibold text-ink">Request received.</p>
        <p className="mt-2 text-slate">
          We&apos;ll call to confirm your appointment within one business day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-sm uppercase tracking-wide text-copper underline underline-offset-4"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name">
        <input name="name" type="text" required className="input" placeholder="Jordan Blake" />
      </Field>
      <Field label="Phone">
        <input name="phone" type="tel" required className="input" placeholder="(555) 010-2938" />
      </Field>
      <Field label="Email">
        <input name="email" type="email" required className="input" placeholder="you@example.com" />
      </Field>
      <Field label="Preferred date">
        <input name="preferredDate" type="date" required className="input" />
      </Field>
      <Field label="Property address" full>
        <input
          name="address"
          type="text"
          required
          className="input"
          placeholder="123 Ridgeline Ave, Springfield"
        />
      </Field>
      <Field label="What do you need?" full>
        <select name="serviceType" required defaultValue="" className="input">
          <option value="" disabled>
            Choose a service
          </option>
          {SERVICES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Anything we should know? (optional)" full>
        <textarea
          name="message"
          rows={3}
          className="input"
          placeholder="E.g. leak near the chimney after last week's storm"
        />
      </Field>

      {status === "error" && (
        <p className="sm:col-span-2 text-sm text-copper-bright">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="sm:col-span-2 mt-2 inline-flex items-center justify-center rounded-md bg-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-paper transition hover:bg-copper disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Request appointment"}
      </button>
    </form>
  );
}

function Field({
  label,
  full,
  children,
}: {
  label: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <span className="font-mono text-xs uppercase tracking-wide text-slate">{label}</span>
      {children}
    </label>
  );
}
