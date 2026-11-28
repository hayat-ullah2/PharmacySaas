"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Pill,
  ShieldCheck,
  Store,
  Boxes,
  TrendingUp,
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  Receipt,
  PackageX,
  Menu,
  X,
  Building2,
  Users,
  Layers,
} from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/siteConfig";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Reusable MediCare pill-icon + name/tagline lockup (same as the login page). */
function BrandLockup({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const name = tone === "light" ? "text-white" : "text-navy-900";
  const tagline = tone === "light" ? "text-primary-200" : "text-navy-400";
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
        <Pill className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span className={`block text-base font-bold ${name}`}>{siteConfig.brand.name}</span>
        <span className={`block text-xs ${tagline}`}>{siteConfig.brand.tagline}</span>
      </span>
    </span>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ pharmacy: "", email: "", message: "" });

  // The contact form composes a pre-filled email to our address using the
  // visitor's own mail app (no backend). Easy to swap for an API later.
  const submitContact = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`MediCare enquiry — ${form.pharmacy || "Pharmacy"}`);
    const body = encodeURIComponent(
      `Pharmacy: ${form.pharmacy}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-navy-900">
      {/* ─── Sticky nav ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="MediCare home">
            <BrandLockup />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-navy-600 transition hover:text-navy-900">
                {l.label}
              </a>
            ))}
            <Link
              href={siteConfig.loginPath}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              Sign in <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile */}
          <button
            type="button"
            className="rounded-lg p-2 text-navy-700 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-navy-100 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-navy-700 hover:bg-navy-50"
                >
                  {l.label}
                </a>
              ))}
              <Link
                href={siteConfig.loginPath}
                className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Sign in <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ─── Hero ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.18) 0, transparent 40%), radial-gradient(circle at 85% 70%, rgba(255,255,255,0.12) 0, transparent 45%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20">
              <ShieldCheck className="h-3.5 w-3.5" /> Built for pharmacies in Pakistan
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Run your entire pharmacy from one intelligent platform.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-100 sm:text-lg">
              From inventory and purchasing to point-of-sale and prescriptions — MediCare
              unifies your operations with a clean, modern experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-sm transition hover:bg-primary-50"
              >
                Get started <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href={siteConfig.loginPath}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/20"
              >
                Sign in
              </Link>
            </div>
          </div>

          {/* Preview card — illustrative product mockup (sample numbers, not real data) */}
          <div className="lg:justify-self-end">
            <div className="relative mx-auto w-full max-w-sm lg:mx-0">
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-white/10 blur-2xl" />
              <div className="relative rounded-2xl bg-white p-5 text-navy-900 shadow-pop">
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-semibold text-navy-900">Sales overview</p>
                  <span className="rounded-full bg-navy-100 px-2 py-0.5 text-[11px] font-semibold text-navy-500">Preview</span>
                </div>

                {/* Big KPI + growth */}
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-navy-400">Today&apos;s sales</p>
                    <p className="font-display text-3xl font-bold tracking-tight text-navy-900">Rs 48,250</p>
                  </div>
                  <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-success-50 px-2 py-0.5 text-xs font-semibold text-success-700">
                    <TrendingUp className="h-3.5 w-3.5" /> 12.4%
                  </span>
                </div>

                {/* Sparkline */}
                <div className="mt-3">
                  <svg viewBox="0 0 280 96" className="h-24 w-full" preserveAspectRatio="none" role="img" aria-label="Weekly sales trend, rising">
                    <defs>
                      <linearGradient id="heroSpark" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0,74 L40,64 L80,68 L120,46 L160,52 L200,30 L240,36 L280,18 L280,96 L0,96 Z" fill="url(#heroSpark)" />
                    <path d="M0,74 L40,64 L80,68 L120,46 L160,52 L200,30 L240,36 L280,18" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-1 flex justify-between text-[10px] text-navy-400">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}
                  </div>
                </div>

                {/* Mini stats */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-navy-100 pt-4">
                  <MiniStat icon={<Receipt className="h-4 w-4" />} value="36" label="Orders" tone="info" />
                  <MiniStat icon={<Boxes className="h-4 w-4" />} value="214" label="Items sold" tone="success" />
                  <MiniStat icon={<PackageX className="h-4 w-4" />} value="5" label="Low stock" tone="warning" />
                </div>
              </div>

              {/* Floating "sale completed" chip for a bit of life */}
              <div className="absolute -bottom-4 left-0 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-pop ring-1 ring-navy-100 sm:-left-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-success-50 text-success-600">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-semibold text-navy-900">Sale completed</span>
                  <span className="block text-[10px] text-navy-400">INV-8421 · Rs 1,250</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features ───────────────────────────────────────────── */}
      <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">
            Everything your pharmacy needs, in one place
          </h2>
          <p className="mt-3 text-navy-500">
            Powerful for owners, effortless for the counter — built around how pharmacies actually work.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {[
            { icon: ShieldCheck, title: "ERP control center for owners", text: "Full oversight of inventory, purchasing, finance, staff and reports from one dashboard." },
            { icon: Store, title: "Fast online-store style POS", text: "A clean, modern checkout your team can run in seconds — retail or wholesale." },
            { icon: Boxes, title: "Batch, expiry & stock tracking", text: "Every unit tracked by batch with FEFO expiry control and automatic reorder alerts." },
            { icon: TrendingUp, title: "Real-time sales & finance insights", text: "Live KPIs, margins and trends so you always know how the business is performing." },
          ].map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── About ──────────────────────────────────────────────── */}
      <section id="about" className="scroll-mt-20 bg-navy-50">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">
            Built as true multi-tenant software
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-navy-600">
            Every pharmacy on MediCare is fully isolated — your data is yours alone, never shared across
            businesses. Work with three clear roles — <span className="font-semibold text-navy-800">Admin / Owner</span> and{" "}
            <span className="font-semibold text-navy-800">Manager</span> — and sell the way you stock:
            loose units, strips, boxes or cartons with per-pack retail and wholesale pricing.
          </p>
          <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            {[
              { icon: Building2, value: "100%", label: "Data isolation per pharmacy" },
              { icon: Users, value: "3 roles", label: "Admin, Owner & Manager" },
              { icon: Layers, value: "Multi-unit", label: "Loose · strip · box · carton" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="mt-3 font-display text-xl font-bold text-navy-900">{s.value}</p>
                <p className="mt-0.5 text-xs text-navy-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact ────────────────────────────────────────────── */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left — details */}
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">Get in touch</h2>
            <p className="mt-3 text-navy-500">
              Want a demo or ready to set up your pharmacy? Reach out — we usually reply the same day.
            </p>
            <div className="mt-8 space-y-4">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-navy-700 transition hover:text-primary-700">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-navy-400">Email</span>
                  <span className="font-medium">{siteConfig.email}</span>
                </span>
              </a>
              <a href={`tel:${siteConfig.phone.tel}`} className="flex items-center gap-3 text-navy-700 transition hover:text-primary-700">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-navy-400">Phone</span>
                  <span className="font-medium">{siteConfig.phone.display}</span>
                </span>
              </a>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1ebe5b]"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          {/* Right — form */}
          <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success-50 text-success-600">
                  <Mail className="h-6 w-6" />
                </span>
                <p className="mt-4 font-display text-lg font-semibold text-navy-900">Your email is ready to send</p>
                <p className="mt-1 text-sm text-navy-500">We&apos;ve opened your mail app with the message pre-filled. Hit send and we&apos;ll be in touch.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-4 text-sm font-medium text-primary-600 hover:text-primary-700">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submitContact} className="space-y-4">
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
                  Send <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-navy-900 text-navy-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <BrandLockup tone="light" />
            <div className="flex flex-wrap gap-6">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="text-sm text-navy-300 transition hover:text-white">
                  {l.label}
                </a>
              ))}
              <Link href={siteConfig.loginPath} className="text-sm text-navy-300 transition hover:text-white">
                Sign in
              </Link>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-navy-400">
            © 2026 {siteConfig.brand.name} Systems · Pharmacy operations platform
          </div>
        </div>
      </footer>

      {/* ─── Floating WhatsApp button ───────────────────────────── */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-pop transition hover:scale-105 hover:bg-[#1ebe5b]"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}

/** Compact stat used in the hero preview card's bottom row. */
function MiniStat({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  tone: "info" | "success" | "warning";
}) {
  const toneMap = {
    info: "text-info-600",
    success: "text-success-600",
    warning: "text-warning-600",
  } as const;
  return (
    <div>
      <span className={`flex h-7 w-7 items-center justify-center rounded-lg bg-navy-50 ${toneMap[tone]}`}>{icon}</span>
      <p className="mt-1.5 text-base font-bold text-navy-900">{value}</p>
      <p className="text-[10px] text-navy-500">{label}</p>
    </div>
  );
}
