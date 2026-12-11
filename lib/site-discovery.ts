import type { MetadataRoute } from "next";
import { notes, productGuides, projects } from "@/lib/content";
import { productHref, siteHref } from "@/lib/site-urls";

/** List completed content on its canonical host. */
export function sitemapEntries(origin: string): MetadataRoute.Sitemap {
  const urls = [
    siteHref("/"),
    siteHref("/journal/"),
    ...notes.map(({ slug }) => siteHref(`/journal/${slug}/`)),
    ...projects.flatMap(({ slug }) => [
      productHref(slug),
      ...productGuides[slug].docs.items.map(({ href }) => siteHref(href)),
    ]),
  ];

  return [...new Set(urls)]
    .filter((url) => new URL(url).origin === origin)
    .map((url) => ({ url }));
}
