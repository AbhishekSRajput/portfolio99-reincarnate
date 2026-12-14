import type { Metadata } from "next";
import { profile, projects } from "@/lib/content";
import { PORTFOLIO_ORIGIN, productHref, productOrigin, siteHref } from "@/lib/site-urls";
import { youScrollMarketing } from "@/lib/youscroll-marketing";

type ProductSlug = (typeof projects)[number]["slug"];
type ImageKind = "portfolio" | ProductSlug;

export function shareImage(kind: ImageKind = "portfolio") {
  const product = projects.find(({ slug }) => slug === kind);
  const origin = productOrigin(kind) ?? PORTFOLIO_ORIGIN;
  return {
    url: `${origin}/share/${kind}.png`,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: product
      ? `${product.name} — ${product.tagline}`
      : `${profile.displayName} — ${profile.tagline}`,
  };
}

/**
 * A product home's title, shared by its metadata and structured data. YouScroll's
 * names what people search for; its tagline stays on the page and share image.
 */
export function productHomeTitle(product: (typeof projects)[number]) {
  return product.slug === "youscroll"
    ? "YouScroll: Watch Party Extension for Netflix, YouTube & More"
    : `${product.name} — ${product.tagline}`;
}

/** Explicit page metadata prevents inherited canonicals and social-card drift. */
export function pageMetadata({
  title,
  description,
  url,
  image = "portfolio",
  index = true,
}: {
  title: string;
  description: string;
  url: string;
  image?: ImageKind;
  index?: boolean;
}): Metadata {
  const preview = shareImage(image);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName:
        productOrigin(image) !== null
          ? (projects.find(({ slug }) => slug === image)?.name ?? profile.displayName)
          : profile.displayName,
      title,
      description,
      url,
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: preview.url, alt: preview.alt }],
    },
    // YouScroll's pages show the extension's own icon, in search results too;
    // every other page keeps the root layout's CodeCube99 cube.
    ...(image === "youscroll"
      ? {
          icons: {
            icon: [
              { url: "/products/youscroll/favicon-32.png", sizes: "32x32", type: "image/png" },
              { url: "/products/youscroll/favicon-48.png", sizes: "48x48", type: "image/png" },
              { url: "/products/youscroll/brand-mark.png", sizes: "128x128", type: "image/png" },
            ],
            apple: [{ url: "/products/youscroll/brand-mark.png", sizes: "128x128", type: "image/png" }],
          },
        }
      : {}),
    robots: {
      index,
      follow: true,
      googleBot: { index, follow: true, "max-image-preview": "large" },
    },
  };
}

export function productMetadata(slug: ProductSlug, page: string, title: string, description: string) {
  return pageMetadata({ title, description, url: productHref(slug, page), image: slug });
}

const portfolioWebsite = {
  "@type": "WebSite",
  "@id": `${PORTFOLIO_ORIGIN}/#website`,
  url: siteHref("/"),
  name: profile.displayName,
  alternateName: profile.brand,
  description: profile.description,
  inLanguage: "en",
};

export function portfolioStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      portfolioWebsite,
      {
        "@type": "WebPage",
        "@id": `${PORTFOLIO_ORIGIN}/#webpage`,
        url: siteHref("/"),
        name: `${profile.displayName} — ${profile.tagline}`,
        description: profile.description,
        isPartOf: { "@id": portfolioWebsite["@id"] },
        primaryImageOfPage: {
          "@type": "ImageObject",
          contentUrl: shareImage().url,
          width: 1200,
          height: 630,
          caption: shareImage().alt,
        },
      },
    ],
  };
}

/** The maker behind every product: CodeCube99, from the shared profile. */
const organization = {
  "@type": "Organization",
  "@id": `${PORTFOLIO_ORIGIN}/#organization`,
  name: profile.displayName,
  alternateName: profile.brand,
  url: siteHref("/"),
  sameAs: [profile.github],
};

/** Product homes' WebSite node, so inner pages can point at the same identifier. */
function productWebsite(slug: string) {
  const url = productHref(slug);
  return { "@type": "WebSite", "@id": `${url}#website`, url };
}

/** Only the prices the site already publishes, and only once Pro is on sale. */
function productOffers(slug: string) {
  if (slug !== "youscroll" || !youScrollMarketing.release.paidAvailable) return undefined;
  const { prices } = youScrollMarketing;
  const url = productHref("youscroll", "pricing");
  const pro = (name: string, price: number, unitCode: "MON" | "ANN") => ({
    "@type": "Offer",
    name,
    url,
    price: price.toFixed(2),
    priceCurrency: "USD",
    priceSpecification: { "@type": "UnitPriceSpecification", price: price.toFixed(2), priceCurrency: "USD", unitCode },
  });
  return [
    { "@type": "Offer", name: "YouScroll Free", url, price: "0", priceCurrency: "USD" },
    pro("YouScroll Pro, monthly", prices.monthly, "MON"),
    pro("YouScroll Pro, yearly", prices.yearly, "ANN"),
  ];
}

/** WebPage and breadcrumb for a product page other than its home. */
export function productPageStructuredData(slug: (typeof projects)[number]["slug"], page: string, name: string, description: string) {
  const product = projects.find((entry) => entry.slug === slug)!;
  const home = productHref(slug);
  const url = productHref(slug, page);
  const website = productOrigin(slug) !== null ? productWebsite(slug) : portfolioWebsite;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": website["@id"] },
        about: { "@id": `${home}#software` },
        publisher: { "@id": organization["@id"] },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: product.name, item: home },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

export function productStructuredData(product: (typeof projects)[number]) {
  const url = productHref(product.slug);
  const offers = productOffers(product.slug);
  // A product on its own host is its own website; others belong to the portfolio.
  const website = productOrigin(product.slug) !== null
    ? {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: product.name,
        description: product.description,
        inLanguage: "en",
      }
    : portfolioWebsite;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...website, publisher: { "@id": organization["@id"] } },
      organization,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: productHomeTitle(product),
        description: product.description,
        isPartOf: { "@id": website["@id"] },
        mainEntity: { "@id": `${url}#software` },
        publisher: { "@id": organization["@id"] },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: product.name,
        description: product.description,
        url,
        image: shareImage(product.slug).url,
        applicationCategory: "BrowserApplication",
        operatingSystem: "Chrome, Microsoft Edge",
        installUrl: product.storeUrl,
        softwareHelp: { "@type": "WebPage", url: productHref(product.slug, "support") },
        publisher: { "@id": organization["@id"] },
        ...(offers ? { offers } : {}),
      },
    ],
  };
}
