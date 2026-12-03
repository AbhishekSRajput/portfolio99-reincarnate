import { YOUSCROLL_ORIGIN } from "@/lib/site-urls";

export const dynamic = "force-static";

// The checkout pages are the one exception to "crawl everything, let noindex
// decide": their addresses carry a buyer's transaction and loading one opens
// Paddle's checkout, so crawlers stay out (they are noindex as well).
export function GET() {
  return new Response(
    `User-Agent: *\nAllow: /\nDisallow: /pay/\nDisallow: /products/youscroll/pay/\n\nSitemap: ${YOUSCROLL_ORIGIN}/sitemap.xml\n`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
