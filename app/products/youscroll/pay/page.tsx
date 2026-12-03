import type { Metadata } from "next";
import { YouScrollPay } from "@/components/youscroll-pay";
import { pageMetadata } from "@/lib/seo";
import { productHref } from "@/lib/site-urls";
import "./pay.css";

// Paddle Billing's default payment link: the extension opens /pay/?_ptxn=txn_…
// for a transaction the backend created. Unlisted, noindex, and its address is
// kept out of referrers (vercel.json also sends these as headers).
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Checkout — YouScroll",
    description: "YouScroll's secure checkout, run by Paddle.com. Start it from Upgrade in the YouScroll extension.",
    url: productHref("youscroll", "pay"),
    image: "youscroll",
    index: false,
  }),
  referrer: "strict-origin",
};

export default function PayPage() {
  return <YouScrollPay environment="live" />;
}
