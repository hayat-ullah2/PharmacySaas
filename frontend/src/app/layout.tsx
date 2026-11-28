import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Display font for headings (used by the public landing page via `font-display`).
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.medicarepos.shop"),
  title: "MediCare — Pharmacy POS & Management Software in Pakistan",
  description:
    "MediCare is pharmacy POS, inventory, billing and management software for Pakistan — multi-branch, batch & expiry tracking, prescriptions and real-time reports.",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full`}>
      <body className="min-h-full antialiased text-navy-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
