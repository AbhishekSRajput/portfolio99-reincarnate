import type { Metadata } from "next";
import { productEmail } from "@/lib/content";
import { StructuredData } from "@/components/structured-data";
import { productMetadata, productPageStructuredData } from "@/lib/seo";
import { youScrollMarketing } from "@/lib/youscroll-marketing";
import { ProductLink } from "@/components/product-link";
import { DocIntro, DocSection, ProductBar, Toc } from "@/components/product-ui";

// The owner's refund policy for the YouScroll host plan: a full refund of any
// payment requested within 14 days, as Paddle's seller policy expects. Payments
// run through Paddle.com as merchant of record, which issues the refunds.
export const metadata: Metadata = productMetadata(
  "youscroll",
  "refunds",
  "YouScroll refund policy",
  "YouScroll includes a 14-day Pro trial with no card needed and a full refund of any payment requested within 14 days. Cancel subscriptions any time.",
);

const sections = [
  { id: "try-first", label: "Try first, pay later" },
  { id: "refund-window", label: "14-day refunds" },
  { id: "asking-for-a-refund", label: "Asking for a refund" },
  { id: "service-interruptions", label: "Service interruptions" },
  { id: "cancelling", label: "Cancelling" },
  { id: "billing-mistakes", label: "Billing mistakes" },
  { id: "your-rights", label: "Your rights" },
] as const;
type SectionId = (typeof sections)[number]["id"];
const n = (id: SectionId) => sections.findIndex((section) => section.id === id) + 1;
const title = (id: SectionId) => sections.find((section) => section.id === id)!.label;

export default function RefundsPage() {
  const mail = `mailto:${productEmail.youscroll}?subject=${encodeURIComponent("YouScroll billing")}`;
  return (
    <>
      <StructuredData data={productPageStructuredData("youscroll", "refunds", "Refund policy", String(metadata.description))} />
      <ProductBar slug="youscroll" current="refunds" />
      <main id="main-content" className="pp pp-youscroll">
        <DocIntro
          slug="youscroll"
          id="refunds-title"
          eyebrow="Refund policy"
          title={[["Refund"], [{ text: "policy.", serif: true, accent: true }]]}
        >
          <dl className="pp-meta">
            <div>
              <dt>Last updated</dt>
              <dd>5 December 2026</dd>
            </div>
            <div>
              <dt>Applies to</dt>
              <dd>The YouScroll host plan</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <a className="pp-inline-link" href={mail}>
                  {productEmail.youscroll}
                </a>
              </dd>
            </div>
          </dl>
        </DocIntro>

        <div className="section-wrap pp-reading">
          <Toc label="On this page" items={sections} />
          <article className="pp-prose" aria-labelledby="refunds-title">
            <DocSection id="try-first" index={n("try-first")} title={title("try-first")} className="pp-summary">
              <p>The 14-day Pro trial starts automatically when you first sign in, with no payment details, and you are not charged during it. When checkout is available, an upgrade during an active trial preserves the remaining trial time before the first charge. Checkout without an active trial follows the billing date shown there.</p>
              <p>Local YouTube tools, solo Play on every supported service, hosting rooms for four people including the owner on YouTube, Netflix, Prime Video, JioHotstar and Crunchyroll, joining a Pro owner’s room and listening in its voice call remain Free features. Pro adds rooms for eight, voice in the rooms you host, and talking in voice calls.</p>
              <p>{youScrollMarketing.release.notice}</p>
            </DocSection>

            <DocSection id="refund-window" index={n("refund-window")} title={title("refund-window")}>
              <p>If Pro isn’t right for you, you can get a full refund of any payment for the host plan — the first payment or a renewal — by asking within 14 days of that payment. You don’t need to give a reason.</p>
              <p>A full refund ends the Pro time that payment paid for. Refunding your most recent payment also cancels the subscription, so you aren’t charged again. After 14 days, payments are not refunded, including for a partly used period, except for billing mistakes or where the law or Paddle’s buyer terms require it. We may refuse a refund where there is evidence of fraud or repeated refund abuse.</p>
            </DocSection>

            <DocSection id="asking-for-a-refund" index={n("asking-for-a-refund")} title={title("asking-for-a-refund")}>
              <p>Email <a href={mail}>{productEmail.youscroll}</a> with the order number on your Paddle receipt, or ask Paddle directly at <a href="https://www.paddle.net" target="_blank" rel="noreferrer">paddle.net</a>. Paddle.com is the merchant of record for every YouScroll order and issues the refund to the payment method you used.</p>
            </DocSection>

            <DocSection id="service-interruptions" index={n("service-interruptions")} title={title("service-interruptions")}>
              <p>YouScroll works on websites and video players we don’t control: YouTube, Netflix, Prime Video, JioHotstar and Crunchyroll. When one of them changes its site, player or security protocols, features such as playback synchronization, chat, voice or screen overlays can stop working on that service until we release a compatibility update.</p>
              <p>Within 14 days of a payment you can still get a full refund, as described above. After that, a temporary disruption like this is not a billing mistake and does not qualify for a full or partial refund, including for the time it lasts, except where the law or Paddle’s buyer terms require it. You can cancel at any time, as described below. The <ProductLink href="/products/youscroll/terms/#third-party-platforms">terms of service</ProductLink> explain this in full.</p>
            </DocSection>

            <DocSection id="cancelling" index={n("cancelling")} title={title("cancelling")}>
              <p>Cancel at any time with <strong>Manage billing</strong> in YouScroll’s Account page or the extension popup, which opens Paddle’s customer portal. Cancel before your trial ends and you are never charged. After that, cancelling stops future renewals: you keep Pro until the end of the period you have paid for, and you are not charged again.</p>
            </DocSection>

            <DocSection id="billing-mistakes" index={n("billing-mistakes")} title={title("billing-mistakes")}>
              <p>If you are charged twice, charged after cancelling, or charged the wrong amount, email <a href={mail}>{productEmail.youscroll}</a> with the order number on your Paddle receipt. A mistaken charge is refunded to the payment method you used.</p>
            </DocSection>

            <DocSection id="your-rights" index={n("your-rights")} title={title("your-rights")}>
              <p>Nothing in this policy limits rights you have under the consumer law where you live or under <a href="https://www.paddle.com/legal/buyer-terms" target="_blank" rel="noreferrer">Paddle’s buyer terms</a>.</p>
              <p>
                See also the <ProductLink href="/products/youscroll/terms/">terms of service</ProductLink> and{" "}
                <ProductLink href="/products/youscroll/pricing/">pricing</ProductLink>.
              </p>
            </DocSection>
          </article>
        </div>
      </main>
    </>
  );
}
