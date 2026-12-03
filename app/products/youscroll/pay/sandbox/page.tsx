import type { Metadata } from "next";
import { YouScrollPay } from "@/components/youscroll-pay";
import { pageMetadata } from "@/lib/seo";
import { productHref } from "@/lib/site-urls";
import "../pay.css";

// The same checkout page against Paddle's sandbox, for test transactions:
// /pay/sandbox/?_ptxn=txn_…. Unlisted and noindex like /pay/.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sandbox checkout — YouScroll",
    description: "YouScroll's test checkout in Paddle's sandbox. No real payment is taken.",
    url: productHref("youscroll", "pay/sandbox"),
    image: "youscroll",
    index: false,
  }),
  referrer: "strict-origin",
};

export default function SandboxPayPage() {
  return <YouScrollPay environment="sandbox" />;
}
