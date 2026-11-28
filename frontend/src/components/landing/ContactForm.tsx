"use client";

import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Contact form. Composes a pre-filled email to our address via the visitor's
 * own mail app (no backend). Easy to swap for an API endpoint later.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ pharmacy: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`MediCare enquiry — ${form.pharmacy || "Pharmacy"}`);
    const body = encodeURIComponent(`Pharmacy: ${form.pharmacy}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-navy-100 bg-white p-8 text-center shadow-card">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success-50 text-success-600">
          <Mail className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-4 font-display text-lg font-semibold text-navy-900">Your email is ready to send</p>
        <p className="mt-1 text-sm text-navy-500">
          We&apos;ve opened your mail app with the message pre-filled. Hit send and we&apos;ll be in touch.
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-4 text-sm font-medium text-primary-600 hover:text-primary-700">
          Send another
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="pharmacy" className="mb-1.5 block text-sm font-medium text-navy-700">Pharmacy name</label>
          <input
            id="pharmacy" name="pharmacy" type="text" required value={form.pharmacy}
            onChange={(e) => setForm((f) => ({ ...f, pharmacy: e.target.value }))}
            placeholder="e.g. City Care Pharmacy"
            className="h-11 w-full rounded-lg border border-navy-200 bg-white px-3 text-sm text-navy-900 placeholder:text-navy-400 transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-navy-700">Email</label>
          <input
            id="contact-email" name="email" type="email" required value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@pharmacy.pk"
            className="h-11 w-full rounded-lg border border-navy-200 bg-white px-3 text-sm text-navy-900 placeholder:text-navy-400 transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-700">Message</label>
          <textarea
            id="message" name="message" rows={4} required value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            placeholder="Tell us about your pharmacy and what you need…"
            className="w-full rounded-lg border border-navy-200 bg-white px-3 py-2.5 text-sm text-navy-900 placeholder:text-navy-400 transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
        >
          Send <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
