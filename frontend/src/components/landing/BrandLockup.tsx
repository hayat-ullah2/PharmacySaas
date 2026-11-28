import { Pill } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/** Public-landing nav links (shared by the nav and the footer). */
export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/**
 * MediCare pill-icon + name/tagline lockup. No hooks, so it works in both server
 * and client components (nav + footer).
 */
export function BrandLockup({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const name = tone === "light" ? "text-white" : "text-navy-900";
  const tagline = tone === "light" ? "text-primary-200" : "text-navy-400";
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
        <Pill className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className={`block text-base font-bold ${name}`}>{siteConfig.brand.name}</span>
        <span className={`block text-xs ${tagline}`}>{siteConfig.brand.tagline}</span>
      </span>
    </span>
  );
}
