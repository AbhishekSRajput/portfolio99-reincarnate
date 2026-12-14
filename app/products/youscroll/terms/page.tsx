import type { Metadata } from "next";
import { productEmail, profile } from "@/lib/content";
import { StructuredData } from "@/components/structured-data";
import { productMetadata, productPageStructuredData } from "@/lib/seo";
import { youScrollMarketing } from "@/lib/youscroll-marketing";
import { ProductLink } from "@/components/product-link";
import { DocIntro, DocSection, ProductBar, Toc } from "@/components/product-ui";

// The owner's terms for YouScroll and its host plan. Behaviour described here
// must match the extension and its backend (trial, hosting, Paddle checkout).
// The extension asks people to agree before they use Social, and asks again
// when TERMS_VERSION in youscroll/src/lib/socialTerms.ts changes: change that
// version together with "Last updated" whenever a change here is material.
export const metadata: Metadata = productMetadata(
  "youscroll",
  "terms",
  "YouScroll terms of service",
  "The terms for using YouScroll, its watch parties and the paid host plan, sold through Paddle.com as merchant of record.",
);

const sections = [
  { id: "about-these-terms", label: "About these terms" },
  { id: "the-extension", label: "The extension" },
  { id: "who-can-use-social", label: "Who can use Social" },
  { id: "accounts", label: "Accounts" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "your-conduct", label: "Your content and other people" },
  { id: "enforcement", label: "When the rules are broken" },
  { id: "trial-and-paid-plans", label: "Free trial and paid plans" },
  { id: "refunds", label: "Refunds" },
  { id: "changes-to-the-service", label: "Changes to the service and to Pro" },
  { id: "third-party-services", label: "Other services" },
  { id: "third-party-platforms", label: "Third-party platforms and compatibility" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "indemnity", label: "Indemnity" },
  { id: "ending", label: "Ending your use" },
  { id: "changes-to-these-terms", label: "Changes to these terms" },
  { id: "governing-law", label: "Governing law" },
  { id: "general", label: "General" },
  { id: "contact", label: "Contact" },
] as const;
type SectionId = (typeof sections)[number]["id"];
const n = (id: SectionId) => sections.findIndex((section) => section.id === id) + 1;
const title = (id: SectionId) => sections.find((section) => section.id === id)!.label;

export default function TermsPage() {
  return (
    <>
      <StructuredData data={productPageStructuredData("youscroll", "terms", "Terms of service", String(metadata.description))} />
      <ProductBar slug="youscroll" current="terms" />
      <main id="main-content" className="pp pp-youscroll">
        <DocIntro
          slug="youscroll"
          id="terms-title"
          eyebrow="Terms of service"
          title={[["Terms of"], [{ text: "service.", serif: true, accent: true }]]}
        >
          <dl className="pp-meta">
            <div>
              <dt>Last updated</dt>
              <dd>5 December 2026</dd>
            </div>
            <div>
              <dt>Applies to</dt>
              <dd>YouScroll, its watch parties and the host plan</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <a className="pp-inline-link" href={`mailto:${productEmail.youscroll}`}>
                  {productEmail.youscroll}
                </a>
              </dd>
            </div>
          </dl>
        </DocIntro>

        <div className="section-wrap pp-reading">
          <Toc label="On this page" items={sections} />
          <article className="pp-prose" aria-labelledby="terms-title">
            <DocSection id="about-these-terms" index={n("about-these-terms")} title={title("about-these-terms")} className="pp-summary">
              <p>YouScroll is a browser extension made by {profile.legalName}, an individual in India trading as {profile.displayName} (“we”, “us”). These terms are an agreement between you and us. They apply when you install or use YouScroll, sign in to its watch parties, or buy its host plan.</p>
              <p>The first time you open <strong>Social</strong>, the extension asks you to agree to these terms and the privacy policy, and Social stays closed until you choose <strong>Agree and continue</strong>. By agreeing, or by otherwise using YouScroll, you accept these terms. If you don’t agree, don’t use Social.</p>
              <p>How YouScroll handles data is explained in the <ProductLink href="/products/youscroll/privacy/">privacy policy</ProductLink>, which is part of these terms.</p>
            </DocSection>

            <DocSection id="the-extension" index={n("the-extension")} title={title("the-extension")}>
              <p>YouScroll changes YouTube’s watch-page layout and adds video effects and watch parties on supported platforms. It is free to install and use. YouScroll is not made, endorsed or sponsored by YouTube, Google or the other supported platforms. Videos play directly from YouTube, Netflix, Prime Video, JioHotstar or Crunchyroll, under the terms of the service each person is using. Each viewer needs their own access to that service and title.</p>
              <p>We license the extension’s source code under the Apache License 2.0. Third-party components keep their own licenses, listed in the <ProductLink href="/products/youscroll/notices/">third-party notices</ProductLink>. That license covers the code; these terms cover the Social service, accounts and the host plan we run.</p>
            </DocSection>

            <DocSection id="who-can-use-social" index={n("who-can-use-social")} title={title("who-can-use-social")}>
              <p>You must be at least 13 years old to use Social. If you are under the age of majority where you live (18 in India), use Social only with the permission of a parent or guardian, who accepts these terms for you and is responsible for your use. You must not use Social if the law where you live forbids it, or if we have closed an account of yours before.</p>
            </DocSection>

            <DocSection id="accounts" index={n("accounts")} title={title("accounts")}>
              <p>The public Social preview uses demo state. In a configured Live Social build, sign-in with a YouScroll account is required to host or join a party. The account is created when you choose Google sign-in. Each account is for one person. You are responsible for everything that happens through your account and in your browser while you are signed in, so sign out on shared computers. You can delete your account at any time from the extension popup.</p>
            </DocSection>

            <DocSection id="acceptable-use" index={n("acceptable-use")} title={title("acceptable-use")}>
              <p>When you use YouScroll, don’t:</p>
              <ul>
                <li>harass, threaten, bully, stalk, impersonate or spam anyone, or post hateful, sexually explicit or violent material;</li>
                <li>share anything illegal, anything that sexualizes minors, or anything you have no right to share, including other people’s personal information;</li>
                <li>record or rebroadcast other people’s voice or messages without their consent;</li>
                <li>get around a video service’s restrictions, such as its region, subscription or copy protection, or use a party to show a title to people who have no access to it;</li>
                <li>break, overload, probe, scrape, reverse-engineer or gain unauthorized access to YouScroll’s service, or use bots or automated accounts;</li>
                <li>create more than one account to get another trial, avoid a limit or come back after being removed, or reuse someone else’s party code against their wishes;</li>
                <li>help or encourage anyone else to do any of these.</li>
              </ul>
              <p>Only invite people you want in your party. An open room can be found and joined by people you don’t know.</p>
            </DocSection>

            <DocSection id="your-conduct" index={n("your-conduct")} title={title("your-conduct")}>
              <p>You alone are responsible for what you say, type, draw, show or share in YouScroll, including your display name and profile picture, and for how you behave towards other people. Party chat, voice and effects reach other members live. We don’t review them before or while they happen, we don’t record voice, and we can’t take back something once it has reached others.</p>
              <p>Other users are not under our control. To the extent the law allows, we are not responsible for what they say or do, in YouScroll or anywhere else, and any dispute you have with another user is between you and them. Use <strong>Block</strong> and <strong>Report</strong> in the extension, and tell us at the address below about anything that breaks these terms.</p>
            </DocSection>

            <DocSection id="enforcement" index={n("enforcement")} title={title("enforcement")}>
              <p>If we reasonably believe you have broken these terms or the law, or that it is needed to protect other people, YouScroll or a supported video service, we may, without notice and at our discretion:</p>
              <ul>
                <li>remove you from a party or end a party;</li>
                <li>limit or turn off features for your account, including Pro features such as voice, larger rooms or animated profile pictures;</li>
                <li>end your trial, move your account to Free, or stop your subscription from renewing;</li>
                <li>suspend or close your account and block new ones;</li>
                <li>keep records we need for this, and report illegal activity to the authorities where the law requires or allows it.</li>
              </ul>
              <p>If we limit, suspend or close an account because its owner broke these terms, payments already made are refunded only as the refund policy or the law requires. We don’t have to keep any feature, room or account available to someone who breaks these terms.</p>
            </DocSection>

            <DocSection id="trial-and-paid-plans" index={n("trial-and-paid-plans")} title={title("trial-and-paid-plans")}>
              <p>In configured Live Social builds, Free accounts can host rooms for four people including the owner on YouTube, Netflix, Prime Video, JioHotstar and Crunchyroll. An active Pro trial or paid plan currently lets the owner host eight people on those same services and offer voice. Free accounts can join those rooms and listen in their voice calls; talking in a call needs your own active trial or paid plan. Everyone signs in to host or join and needs their own access to the video service and title. Solo Play is free on every supported service and needs no sign-in. Every account’s 14-day Pro trial starts automatically when you first sign in, with no payment details. Each Google account gets one trial, and a used trial cannot be restarted by deleting and recreating the account. When a trial or paid plan ends, its Pro features stop: new joins and voice joins above the Free limits close at once, and about ten minutes later a running room drops to the Free size and its voice call ends, though nobody in it is removed. What Pro includes can change, as described in Changes to the service and to Pro.</p>
              <p>{youScrollMarketing.release.notice}</p>
              <p>You are not charged during the trial. When purchasing becomes available, Pro is a subscription that costs {`US$${youScrollMarketing.prices.monthly}`} a month or {`US$${youScrollMarketing.prices.yearly}`} a year, plus any sales tax or VAT that applies where you live. Checkout shows the full amount before you pay. If you choose Upgrade while your trial is running, your card is saved and first charged when the trial ends. The plan renews automatically at the end of each period until you cancel. Cancel at any time with <strong>Manage billing</strong>; cancel before the trial ends and you are never charged, and after that you keep Pro until the end of the period you have paid for and are not charged again.</p>
              <p>Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders: it sells you the plan, processes your payment, collects any sales tax or VAT, and handles billing questions and returns. <a href="https://www.paddle.com/legal/buyer-terms" target="_blank" rel="noreferrer">Paddle’s buyer terms</a> also apply to the purchase. If we change the price, we will tell you before your next renewal at the new price, so you can cancel first.</p>
            </DocSection>

            <DocSection id="refunds" index={n("refunds")} title={title("refunds")}>
              <p>If Pro isn’t right for you, you can get a full refund of any payment, the first one or a renewal, by asking within 14 days of that payment. Paddle issues the refund to the payment method you used. The <ProductLink href="/products/youscroll/refunds/">refund policy</ProductLink> has the details.</p>
            </DocSection>

            <DocSection id="changes-to-the-service" index={n("changes-to-the-service")} title={title("changes-to-the-service")}>
              <p>We may add, change, limit or remove any part of YouScroll at any time, for everyone or for some accounts. That includes what Free and Pro include, such as room sizes, voice, profile pictures, the length of the trial, and limits on how much or how often a feature can be used. YouScroll also depends on the pages and players of the supported video services, which can change without notice, so a feature can stop working until we update the extension, or for good.</p>
              <p>If a change materially reduces what Pro includes while you have a paid subscription, we will tell you in the extension or on this website before it applies, and you can cancel before your next renewal; you keep what you have already paid for until then. If we stop offering the host plan, we will stop renewals and keep hosting available until the end of each period already paid for.</p>
            </DocSection>

            <DocSection id="third-party-services" index={n("third-party-services")} title={title("third-party-services")}>
              <p>YouScroll works alongside services we don’t run: the video services, Google sign-in, the browser, Cloudflare for voice, and Paddle.com for payments. Your use of each is governed by its own terms and policies, and we are not responsible for their content, availability, decisions or actions. That includes a video service limiting, suspending or closing your account there, or refusing to play a title, for any reason, including your use of a browser extension.</p>
            </DocSection>

            <DocSection id="third-party-platforms" index={n("third-party-platforms")} title={title("third-party-platforms")}>
              <p>YouScroll depends on third-party websites and streaming platforms, including YouTube, Netflix, Prime Video, JioHotstar and Crunchyroll, that we do not own or control. These platforms frequently update their websites, video players and security protocols without notice, which may temporarily disrupt or disable YouScroll features such as playback synchronization, chat, voice or screen overlays. We do not guarantee uninterrupted compatibility with any third-party platform.</p>
              <p>Temporary feature disruptions caused by third-party updates are a normal risk of browser extensions and do not constitute a breach of these terms. Outside the 14-day refund window, they do not qualify for full or partial refunds while we work on a compatibility update, except where the law or Paddle’s buyer terms require it. The <ProductLink href="/products/youscroll/refunds/#service-interruptions">refund policy</ProductLink> says the same.</p>
            </DocSection>

            <DocSection id="disclaimers" index={n("disclaimers")} title={title("disclaimers")}>
              <p>YouScroll is provided “as is” and “as available”, and you use it at your own risk. To the extent the law allows, we disclaim all warranties and conditions, express or implied, including those of merchantability, satisfactory quality, fitness for a particular purpose, non-infringement and accuracy. We don’t promise that YouScroll will be uninterrupted, timely, secure or error-free, that watch parties will stay in sync, that voice will connect or sound clear, that data will not be lost, or that other users will behave well.</p>
            </DocSection>

            <DocSection id="liability" index={n("liability")} title={title("liability")}>
              <p>To the extent the law allows, we and {profile.legalName} personally are not liable to you for:</p>
              <ul>
                <li>any indirect, incidental, special, consequential, exemplary or punitive loss or damage;</li>
                <li>any loss of profit, revenue, business, goodwill, data or content, or the cost of a replacement service;</li>
                <li>anything said, shared or done by other users, or by a supported video service or any other third party;</li>
                <li>a feature, party, call or account being changed, limited, interrupted, suspended or closed as these terms allow;</li>
                <li>unauthorized access to your account or device that we did not cause.</li>
              </ul>
              <p>To the extent the law allows, our total liability for all claims relating to YouScroll, together, is limited to the greater of the amount you paid for YouScroll in the 12 months before the event that gave rise to the claim, and 10 US dollars. These limits apply whatever the legal basis of the claim, including contract, negligence or other tort, and statute, even if we were told the loss was possible.</p>
              <p>Nothing in these terms excludes or limits liability that cannot be excluded or limited by law, such as liability for fraud, or takes away rights you have under consumer laws that cannot be changed by contract.</p>
            </DocSection>

            <DocSection id="indemnity" index={n("indemnity")} title={title("indemnity")}>
              <p>To the extent the law allows, you agree to defend, compensate and hold harmless us and {profile.legalName} against any claim, loss, liability, damage or cost, including reasonable legal fees, that arises from what you share or do in YouScroll, from your breach of these terms, or from your breach of the law or of anyone else’s rights.</p>
            </DocSection>

            <DocSection id="ending" index={n("ending")} title={title("ending")}>
              <p>You can stop using YouScroll at any time by uninstalling it, and delete your account from the extension popup. Deleting an account cancels any subscription that could still be charged. We may end access as described in When the rules are broken, or stop offering Social altogether as described in Changes to the service and to Pro. The sections on your content, enforcement, disclaimers, limitation of liability, indemnity, governing law and the general terms continue to apply after your use ends.</p>
            </DocSection>

            <DocSection id="changes-to-these-terms" index={n("changes-to-these-terms")} title={title("changes-to-these-terms")}>
              <p>We may update these terms. The date at the top shows the latest version. When a change is material, the extension asks you to agree again before you can keep using Social, and if a change affects paying subscribers materially, we will give notice before it applies to your next renewal. If you don’t agree to updated terms, stop using Social and, if you like, delete your account.</p>
            </DocSection>

            <DocSection id="governing-law" index={n("governing-law")} title={title("governing-law")}>
              <p>These terms are governed by the laws of India. This does not take away any protection you have under the mandatory consumer laws of the country where you live.</p>
            </DocSection>

            <DocSection id="general" index={n("general")} title={title("general")}>
              <p>These terms, with the privacy policy and refund policy, are the whole agreement between you and us about YouScroll. If a court finds part of them unenforceable, that part is limited as little as possible and the rest stays in force. If we don’t enforce a term straight away, we can still enforce it later. You may not transfer these terms or your account to anyone else; we may transfer them to someone who takes over YouScroll, and your rights under the law are not reduced by that transfer.</p>
            </DocSection>

            <DocSection id="contact" index={n("contact")} title={title("contact")} className="pp-contact">
              <p>Questions about these terms, billing or your account, or reports of abuse:</p>
              <p className="pp-contact-email">
                <a href={`mailto:${productEmail.youscroll}`}>{productEmail.youscroll}</a>
              </p>
            </DocSection>
          </article>
        </div>
      </main>
    </>
  );
}
