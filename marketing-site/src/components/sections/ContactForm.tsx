"use client";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { subjects, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";

const empty: ContactInput = { name: "", email: "", phone: "", subject: "", message: "" };

const field =
  "mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-black/30 focus:border-brand focus:ring-2 focus:ring-brand/20 aria-[invalid=true]:border-red-500";

export default function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const honeypot = (new FormData(e.currentTarget).get("website") as string) ?? "";
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        setValues(empty);
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="grid min-h-96 place-items-center rounded-3xl border border-black/10 bg-white p-8 text-center">
        <div>
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={44} className="mx-auto text-brand" />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">Thanks, we got your message!</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            Our team will get back to you within one business day.
          </p>
          <button onClick={() => setStatus("idle")} className="mt-6 rounded-full border border-foreground px-5 py-2 text-sm font-medium">
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof ContactInput) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1 text-xs text-red-600">{errors[k]}</p>
    ) : null;
  const a11y = (k: keyof ContactInput) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Full name
          <input name="name" autoComplete="name" value={values.name} onChange={set("name")} placeholder="Your name" className={field} {...a11y("name")} />
          {err("name")}
        </label>
        <label className="text-sm font-medium">
          Email
          <input name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} placeholder="you@example.com" className={field} {...a11y("email")} />
          {err("email")}
        </label>
        <label className="text-sm font-medium">
          Phone <span className="font-normal text-muted">(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} placeholder="+91 98765 43210" className={field} {...a11y("phone")} />
          {err("phone")}
        </label>
        <label className="text-sm font-medium">
          Subject
          <select name="subject" value={values.subject} onChange={set("subject")} className={field} {...a11y("subject")}>
            <option value="" disabled>Select a subject</option>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {err("subject")}
        </label>
      </div>

      <label className="mt-5 block text-sm font-medium">
        Message
        <textarea name="message" rows={6} value={values.message} onChange={set("message")} placeholder="How can we help you?" className={`${field} resize-y`} {...a11y("message")} />
        {err("message")}
      </label>

      {/* Honeypot field: hidden from people, visible to bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-red-600">Something went wrong. Please check the form and try again.</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-full bg-foreground py-3 text-sm font-medium text-white transition hover:bg-foreground/85 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
