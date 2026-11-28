/**
 * Public marketing-site config. Everything a non-developer might want to change
 * lives here in one place. Replace the PLACEHOLDER values with the real ones.
 */
export const siteConfig = {
  brand: {
    name: "MediCare",
    tagline: "Pharmacy Management & POS",
  },

  // ── Contact details ─────────────────────────────────────────────
  // WhatsApp Business number, international format, DIGITS ONLY (no +/spaces).
  whatsappNumber: "923479339831",

  // Contact email + where the contact form sends.
  email: "hayatka472@gmail.com",

  // Phone — `display` is what visitors see; `tel` is the dialable form.
  phone: {
    display: "+92 347 9339831",
    tel: "+923479339831",
  },

  // Where every "Sign in" / "Get started → sign in" routes to. Leave as /login.
  loginPath: "/login",

  // Canonical site URL — www is the primary domain on Vercel (apex redirects to it).
  siteUrl: "https://www.medicarepos.shop",
} as const;

/** Full https://wa.me/<number> link, built from whatsappNumber. */
export const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}`;
