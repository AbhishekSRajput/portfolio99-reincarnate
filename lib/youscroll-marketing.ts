import { productHref } from "./site-urls";

export type YouScrollReleaseStage = "preview" | "social-live" | "paid-live";

export interface YouScrollRelease {
  socialAvailable: boolean;
  paidAvailable: boolean;
  badge: string;
  notice: string;
  proCtaLabel: string;
  proCtaHref: string;
}

const pricingUrl = productHref("youscroll", "pricing");

/** Release copy is a deliberate publishing decision, not inferred from a build. */
export function getYouScrollRelease(stage: YouScrollReleaseStage): YouScrollRelease {
  const releases: Record<YouScrollReleaseStage, YouScrollRelease> = {
    preview: {
      socialAvailable: false,
      paidAvailable: false,
      badge: "Watch parties are coming soon",
      notice: "The Chrome Web Store version includes the free YouTube tools. Watch parties, streaming services and Pro are coming soon.",
      proCtaLabel: "See how Pro will work",
      proCtaHref: `${pricingUrl}#ys-start`,
    },
    "social-live": {
      socialAvailable: true,
      paidAvailable: false,
      badge: "Five services. Free for four.",
      notice: "Host four for free on every supported service. Every account gets 14 days of Pro at sign-in, for rooms of eight and voice. Paid subscriptions are coming soon.",
      proCtaLabel: "How your trial starts",
      proCtaHref: `${pricingUrl}#ys-start`,
    },
    "paid-live": {
      socialAvailable: true,
      paidAvailable: true,
      badge: "Free to play. More with Pro.",
      notice: "Host four for free on every supported service. Every account gets 14 days of Pro at sign-in; upgrade inside YouScroll to keep rooms of eight and voice.",
      proCtaLabel: "Start in YouScroll",
      proCtaHref: `${pricingUrl}#ys-start`,
    },
  };
  return releases[stage];
}

export interface YouScrollMarketing {
  name: string;
  releaseStage: YouScrollReleaseStage;
  release: YouScrollRelease;
  trialDays: number;
  prices: { monthly: number; yearly: number; annualSavingPercent: number };
  capacity: { free: number; pro: number };
  platforms: readonly { id: string; name: string }[];
  /** The Chrome Web Store listing, which structured data gives as the install address. */
  installUrl: string;
  /** The Microsoft Edge Add-ons listing, which gets the same package. The ID at the end finds it; the name before it can go out of date. */
  edgeInstallUrl: string;
  links: { home: string; pricing: string; support: string; privacy: string; terms: string; refunds: string };
}

// YouScroll 2.0 ships the live Social build with the 14-day Pro trial and Pro
// on sale after it. Live checkout passed its purchase and cancellation check on
// 6 December 2026, and the 2.0 store listing names the prices.
const releaseStage: YouScrollReleaseStage = "paid-live";
const monthly = 3.99;
const yearly = 29.99;

/** Prices mirror the extension's planCopy.ts; provider prices need release verification. */
export const youScrollMarketing: YouScrollMarketing = {
  name: "YouScroll",
  releaseStage,
  release: getYouScrollRelease(releaseStage),
  trialDays: 14,
  prices: { monthly, yearly, annualSavingPercent: Math.round((1 - yearly / (monthly * 12)) * 100) },
  capacity: { free: 4, pro: 8 },
  platforms: [
    { id: "youtube", name: "YouTube" },
    { id: "netflix", name: "Netflix" },
    { id: "prime", name: "Prime Video" },
    { id: "hotstar", name: "JioHotstar" },
    { id: "crunchyroll", name: "Crunchyroll" },
  ],
  installUrl: "https://chromewebstore.google.com/detail/ajdjgkbpinaphnaonpamebhalgohphma?utm_source=portfolio",
  edgeInstallUrl: "https://microsoftedge.microsoft.com/addons/detail/youscroll-watch-party-fo/homldimbnlgildjdekahkemoledikfhn",
  links: {
    home: productHref("youscroll"),
    pricing: pricingUrl,
    support: productHref("youscroll", "support"),
    privacy: productHref("youscroll", "privacy"),
    terms: productHref("youscroll", "terms"),
    refunds: productHref("youscroll", "refunds"),
  },
};
