import type { Metadata } from "next";
import Link from "next/link";
import {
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
  Building2,
  Users,
  Layers,
} from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/siteConfig";
import { LandingNav } from "@/components/landing/LandingNav";
import { ContactForm } from "@/components/landing/ContactForm";
import { BrandLockup, NAV_LINKS } from "@/components/landing/BrandLockup";

const TITLE = "MediCare — Pharmacy POS & Management Software in Pakistan";
const DESCRIPTION =
  "MediCare is pharmacy POS, inventory, billing and management software for Pakistan — multi-branch, batch & expiry tracking, prescriptions and real-time reports.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "pharmacy POS software Pakistan",
    "pharmacy management software",
    "medical store software Pakistan",
    "pharmacy billing software",
    "pharmacy inventory software",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/`,
    siteName: "MediCare",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_PK",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "MediCare — Pharmacy POS & Management Software for Pakistan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "ERP control center for owners",
    text: "An owner dashboard for complete pharmacy management — inventory, purchasing, suppliers, finance, staff and reports, all in one place.",
  },
  {
    icon: Store,
    title: "Fast online-store style POS & billing",
    text: "A quick, modern point-of-sale and billing screen your counter runs in seconds — retail or wholesale, with instant invoices and 58/80mm thermal receipts.",
  },
  {
    icon: Boxes,
    title: "Batch, expiry & stock tracking",
    text: "Track every medicine by batch and expiry with FEFO, low-stock reorder alerts and accurate stock across your medical store.",
  },
  {
    icon: TrendingUp,
    title: "Real-time sales & finance insights",
    text: "Live sales, margins and finance reports so pharmacy owners always know exactly how the business is performing.",
  },
];

const FAQS = [
  {
    q: "What is pharmacy POS software?",
    a: "Pharmacy POS (point-of-sale) software runs your billing and checkout while also managing inventory, batches, expiry and prescriptions in one system. MediCare combines POS, stock control and reporting so your medical store runs from a single screen.",
  },
  {
    q: "Does MediCare work for multiple branches?",
    a: "Yes. MediCare is multi-tenant — each pharmacy or branch keeps its own fully isolated data, staff and reports, so you can manage one shop or many without mixing records.",
  },
  {
    q: "Does it handle batch and expiry tracking?",
    a: "Yes. Every medicine is tracked by batch with FEFO (first-expiry-first-out) selling, automatic low-stock reorder alerts and clear expiry reporting to reduce wastage.",
  },
  {
    q: "Is my pharmacy's data private and secure?",
    a: "Absolutely. Your pharmacy's data is isolated from every other business on the platform and is only accessible to your own team through a secure login.",
  },
  {
    q: "How much does MediCare cost? Is there a trial?",
    a: "Pricing depends on your pharmacy's size and needs. We offer a free demo and guided onboarding — message us on WhatsApp or email and we will set you up.",
  },
  {
    q: "What support do you provide?",
    a: "We help with setup and initial data entry, and provide ongoing support over WhatsApp and email so your counter never stops.",
  },
];

// ─── Structured data (JSON-LD) ──────────────────────────────────────
const softwareLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MediCare",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: DESCRIPTION,
  url: `${siteConfig.siteUrl}/`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "PKR", description: "Free demo and onboarding" },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MediCare Systems",
  url: `${siteConfig.siteUrl}/`,
  logo: `${siteConfig.siteUrl}/medicare-logo.png`,
  email: siteConfig.email,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      telephone: siteConfig.phone.tel,
      areaServed: "PK",
      availableLanguage: ["en", "ur"],
    },
  ],
  sameAs: [whatsappUrl],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-navy-900">
      {/* JSON-LD structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <LandingNav />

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
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Built for pharmacies in Pakistan
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Run your entire pharmacy from one intelligent platform.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-100 sm:text-lg">
              From inventory and purchasing to point-of-sale, billing and prescriptions — MediCare
              unifies your operations with a clean, modern experience.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-sm transition hover:bg-primary-50"
              >
                Get started <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-navy-400">Today&apos;s sales</p>
                    <p className="font-display text-3xl font-bold tracking-tight text-navy-900">Rs 48,250</p>
                  </div>
                  <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-success-50 px-2 py-0.5 text-xs font-semibold text-success-700">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> 12.4%
                  </span>
                </div>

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

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-navy-100 pt-4">
                  <MiniStat icon={<Receipt className="h-4 w-4" aria-hidden="true" />} value="36" label="Orders" tone="info" />
                  <MiniStat icon={<Boxes className="h-4 w-4" aria-hidden="true" />} value="214" label="Items sold" tone="success" />
                  <MiniStat icon={<PackageX className="h-4 w-4" aria-hidden="true" />} value="5" label="Low stock" tone="warning" />
                </div>
              </div>

              <div className="absolute -bottom-4 left-0 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-pop ring-1 ring-navy-100 sm:-left-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-success-50 text-success-600">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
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
            Complete pharmacy management software
          </h2>
          <p className="mt-3 text-navy-500">
            Powerful for owners, effortless for the counter — built around how pharmacies and medical stores actually work.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <f.icon className="h-5 w-5" aria-hidden="true" />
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
            Built as true multi-branch, multi-tenant software
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-navy-600">
            Every pharmacy on MediCare is fully isolated — your data is yours alone, never shared across
            businesses. Work with clear roles — <span className="font-semibold text-navy-800">Admin / Owner</span> and{" "}
            <span className="font-semibold text-navy-800">Manager</span> — and sell the way you stock:
            loose units, strips, boxes or cartons with per-pack retail and wholesale pricing.
          </p>
          <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            {[
              { icon: Building2, value: "100%", label: "Data isolation per pharmacy" },
              { icon: Users, value: "Owner + Manager", label: "Clear staff roles" },
              { icon: Layers, value: "Multi-unit", label: "Loose · strip · box · carton" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-xl font-bold text-navy-900">{s.value}</p>
                <p className="mt-0.5 text-xs text-navy-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────────────────── */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">Frequently asked questions</h2>
          <p className="mt-3 text-navy-500">Everything pharmacy owners usually ask before getting started.</p>
        </div>
        <div className="mt-10 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-navy-900">{f.q}</h3>
                <span className="text-primary-600 transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ─── Contact ────────────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-20 bg-navy-50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">Get in touch</h2>
              <p className="mt-3 text-navy-500">
                Want a demo or ready to set up your pharmacy? Reach out — we usually reply the same day.
              </p>
              <div className="mt-8 space-y-4">
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-navy-700 transition hover:text-primary-700">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-navy-400">Email</span>
                    <span className="font-medium">{siteConfig.email}</span>
                  </span>
                </a>
                <a href={`tel:${siteConfig.phone.tel}`} className="flex items-center gap-3 text-navy-700 transition hover:text-primary-700">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <Phone className="h-5 w-5" aria-hidden="true" />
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
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-navy-900 text-navy-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <BrandLockup tone="light" />
            <nav className="flex flex-wrap gap-6" aria-label="Footer">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="text-sm text-navy-300 transition hover:text-white">
                  {l.label}
                </a>
              ))}
              <Link href={siteConfig.loginPath} className="text-sm text-navy-300 transition hover:text-white">
                Sign in
              </Link>
            </nav>
          </div>
          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-navy-400">
            © 2026 {siteConfig.brand.name} Systems · Pharmacy operations platform · Pakistan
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
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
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
