import type { Metadata } from "next";
import { ProductBar } from "@/components/product-ui";
import { YouScrollEdgeLink } from "@/components/youscroll-edge-link";
import { productEmail } from "@/lib/content";
import { StructuredData } from "@/components/structured-data";
import { productMetadata, productPageStructuredData } from "@/lib/seo";
import { youScrollMarketing as marketing } from "@/lib/youscroll-marketing";
import "../../youscroll-pricing.css";
import "../../youscroll-compare.css";

const { prices, capacity, trialDays } = marketing;
const services: readonly string[] = marketing.platforms.map((platform) => platform.name);
const joinNames = (names: readonly string[], last: "and" | "or") =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${last} ${names.at(-1)}`;
const serviceList = joinNames(services, "and");

// Teleparty facts come only from its own pages, read on the date below. Recheck
// them before changing this page: prices and services there change without notice.
const checkedOn = "8 December 2026";
const telepartySources = [
  { label: "Teleparty support", href: "https://ww1.teleparty.com/support" },
  { label: "Teleparty Premium", href: "https://www.teleparty.com/premium" },
  { label: "Teleparty on the Chrome Web Store", href: "https://chromewebstore.google.com/detail/netflix-party-is-now-tele/oocalimimngaihdkbihfgmpkcpnmlaoa" },
] as const;
// Services Teleparty names that YouScroll doesn't support yet. Each drops out of
// the "Pick Teleparty" reasons once `youScrollMarketing.platforms` lists it under
// the same name, so adding a service needs no edit here.
const telepartyOnly = ["Disney+", "Hulu", "HBO Max", "Paramount+"].filter((name) => !services.includes(name));

export const metadata: Metadata = productMetadata(
  "youscroll",
  "teleparty-alternative",
  "Teleparty Alternative for Crunchyroll & JioHotstar — YouScroll",
  `YouScroll vs Teleparty (formerly Netflix Party): host ${capacity.free} free on ${serviceList}. Pro adds rooms of ${capacity.pro} and voice.`,
);

const comparisons = [
  {
    feature: "Services",
    detail: "Where you can host a party",
    teleparty: "Netflix, YouTube, Disney+, Hulu, HBO Max and Prime Video free; Crunchyroll, Paramount+, ESPN+ and more with Premium",
    youscroll: `${serviceList}, all on Free`,
  },
  {
    feature: "JioHotstar",
    detail: "India’s Disney+ Hotstar and JioCinema service",
    teleparty: "Its store listing mentions JioHotstar fixes; its support and Premium pages don’t list it or say which plan it needs",
    youscroll: `Host up to ${capacity.free} free`,
  },
  {
    feature: "Crunchyroll",
    detail: "Hosting in the browser",
    teleparty: "Premium needed to host",
    youscroll: `Host up to ${capacity.free} free`,
  },
  {
    feature: "Paid plan",
    detail: "Prices in USD",
    teleparty: "$6.59/month, or $47.88/year",
    youscroll: `$${prices.monthly}/month, or $${prices.yearly}/year, plus tax where applicable`,
  },
  {
    feature: "Free trial",
    detail: "Before the first payment",
    teleparty: "7 days, on the annual plan",
    youscroll: `${trialDays} days of Pro at sign-in, no card needed`,
  },
  {
    feature: "Party size",
    detail: "Including the host",
    teleparty: "“Up to 1000+ friends”",
    youscroll: `${capacity.free} on Free, ${capacity.pro} on Pro`,
  },
  {
    feature: "Talking together",
    detail: "Besides text chat",
    teleparty: "Text chat; its Premium page also advertises video and audio chat",
    youscroll: "Voice calls in Pro rooms: Pro members talk, everyone else listens",
  },
  {
    feature: "On the video",
    detail: "Things to do while you watch",
    teleparty: "Chat, with badges and chat customization on Premium",
    youscroll: "Chat plus doodles, GIFs, throws and reactions over the picture",
  },
  {
    feature: "Joining",
    detail: "What a guest needs",
    teleparty: "The extension or app, and access to the service; Premium not needed",
    youscroll: "The extension, a free account and access to the service",
  },
  {
    feature: "Where it runs",
    detail: "Browsers and devices",
    teleparty: "Chrome, Edge and Opera, plus an Android beta app",
    youscroll: "Chrome and Microsoft Edge",
  },
] as const;

const picks = [
  {
    title: "Pick YouScroll if…",
    points: [
      "you watch Crunchyroll with friends and don’t want to pay just to host",
      "you watch JioHotstar: hosting it is part of YouScroll Free",
      `your group is ${capacity.pro} people or fewer`,
      "you’d rather hear each other than type, or draw on the moment together",
      "you also watch YouTube: comments, Up Next and Picture-in-Picture tools come free",
    ],
  },
  {
    title: "Pick Teleparty if…",
    points: [
      telepartyOnly.length > 0
        ? `you watch ${joinNames(telepartyOnly, "or")}, which YouScroll doesn’t support yet`
        : "you watch a service YouScroll doesn’t support",
      `your party is bigger than ${capacity.pro} people`,
      "someone is joining from Opera or an Android phone",
    ],
  },
] as const;

const faqs = [
  {
    question: "Is YouScroll free?",
    answer: `Yes. Hosting rooms of ${capacity.free}, the host included, is free on every supported service, and so is joining any room. Pro adds rooms of ${capacity.pro} and voice for $${prices.monthly} a month or $${prices.yearly} a year, and every account gets ${trialDays} days of Pro when it first signs in.`,
  },
  {
    question: "Does everyone need their own streaming subscription?",
    answer: "Yes, with both. Each person plays the title through their own access to the service; the extension keeps everyone in sync and adds the room around it. Available titles can vary by service and region.",
  },
  {
    question: "Can I use Teleparty and YouScroll together?",
    answer: "They are separate extensions, and each party runs in one of them. Everyone in a party needs the same extension, so pick one for each watch night.",
  },
  {
    question: "Is YouScroll connected to Teleparty?",
    answer: "No. YouScroll is an independent extension made by CodeCube99. Teleparty is a trademark of its owner and is named here only to compare the two.",
  },
] as const;

export default function TelepartyAlternativePage() {
  return (
    <>
      <StructuredData data={productPageStructuredData("youscroll", "teleparty-alternative", "Teleparty alternative", String(metadata.description))} />
      <ProductBar slug="youscroll" current="teleparty-alternative" />
      <main id="main-content" className="ys-page ys-pricing-page">
        <header className="ys-pricing-hero ys-pricing-wrap">
          <p className="ys-pricing-kicker">YOUSCROLL VS TELEPARTY</p>
          <div className="ys-pricing-title-wrap">
            <span className="ys-pricing-spark" aria-hidden="true">✳</span>
            <h1>A Teleparty<br /><span>alternative.</span></h1>
            <span className="ys-pricing-heart" aria-hidden="true">♡</span>
          </div>
          <p className="ys-pricing-lead">Looking for something other than Teleparty, formerly Netflix Party? YouScroll runs watch parties on {serviceList}, free for up to {capacity.free}.</p>
          <a className="ys-price-button ys-price-button-free ys-compare-cta" href={marketing.installUrl} target="_blank" rel="noreferrer">Add YouScroll to Chrome, free <span aria-hidden="true">↗</span></a>
          <YouScrollEdgeLink />
          <p className="ys-pricing-availability">YouScroll is our product. Teleparty details come from Teleparty’s own pages, checked on {checkedOn}. Prices and services can change, so check there before you choose.</p>
        </header>

        <section className="ys-pricing-compare ys-pricing-wrap" aria-labelledby="ys-compare-title">
          <div className="ys-pricing-section-heading"><p className="ys-pricing-kicker">SIDE BY SIDE</p><h2 id="ys-compare-title">How they <span>compare.</span></h2></div>
          <p className="ys-pricing-table-hint">Scroll across to compare both <span aria-hidden="true">→</span></p>
          <div className="ys-pricing-table-wrap" tabIndex={0} role="region" aria-label="Teleparty and YouScroll comparison, scroll horizontally if needed">
            <table className="ys-pricing-table">
              <caption className="ys-price-sr">Teleparty and YouScroll compared. Teleparty details as stated on its own pages on {checkedOn}.</caption>
              <thead><tr><th scope="col">What you get</th><th scope="col">Teleparty</th><th scope="col">YouScroll <span aria-hidden="true">✦</span></th></tr></thead>
              <tbody>{comparisons.map((row) => <tr key={row.feature}><th scope="row"><span>{row.feature}</span><small>{row.detail}</small></th><td>{row.teleparty}</td><td>{row.youscroll}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="ys-pricing-table-note">
            Sources:{" "}
            {telepartySources.map((source, index) => (
              <span key={source.href}>{index > 0 && " · "}<a href={source.href} target="_blank" rel="noreferrer">{source.label} <span aria-hidden="true">↗</span></a></span>
            ))}
            {" "}· <a href={marketing.links.pricing}>YouScroll pricing</a>
          </p>
        </section>

        <section className="ys-pricing-start ys-pricing-wrap" aria-labelledby="ys-picks-title">
          <div className="ys-pricing-start-intro">
            <p className="ys-pricing-kicker">HONESTLY</p>
            <h2 id="ys-picks-title">Which one is for your crew?</h2>
            <p>Both keep everyone on the same second. They differ in where they work, how big the room gets and what you can do together.</p>
            <a className="ys-price-button ys-price-button-free" href={marketing.installUrl} target="_blank" rel="noreferrer">Get YouScroll for Chrome <span aria-hidden="true">↗</span></a>
            <YouScrollEdgeLink />
          </div>
          <ol className="ys-pricing-steps">
            {picks.map((pick, index) => (
              <li key={pick.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{pick.title}</h3><ul className="ys-compare-reasons">{pick.points.map((point) => <li key={point}>{point}</li>)}</ul></div></li>
            ))}
          </ol>
        </section>

        <section className="ys-pricing-start ys-pricing-wrap" aria-labelledby="ys-switch-title">
          <div className="ys-pricing-start-intro">
            <p className="ys-pricing-kicker">SWITCHING FROM TELEPARTY</p>
            <h2 id="ys-switch-title">Start your first party in three steps.</h2>
            <p>Nothing carries over from Teleparty, and nothing needs to. Your friends add YouScroll too, then join with your code or link.</p>
          </div>
          <ol className="ys-pricing-steps">
            <li><span>01</span><div><h3>Add YouScroll and sign in</h3><p>Install it from the Chrome Web Store or Microsoft Edge Add-ons, open the extension popup and choose Continue with Google. Your {trialDays}-day Pro trial starts then, with no card.</p></div></li>
            <li><span>02</span><div><h3>Open a title and start a party</h3><p>Play something on {joinNames(services, "or")}, then open Social, go to Rooms and choose Start a party.</p></div></li>
            <li><span>03</span><div><h3>Invite your crew</h3><p>Copy the code or link from the Invite tab. Friends join with their own free account and their own access to the service.</p></div></li>
          </ol>
        </section>

        <section className="ys-pricing-faq ys-pricing-wrap" aria-labelledby="ys-faq-title">
          <div className="ys-pricing-section-heading"><p className="ys-pricing-kicker">BEFORE YOU SWITCH</p><h2 id="ys-faq-title">A few good <span>questions.</span></h2></div>
          <div className="ys-pricing-questions">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
          <p className="ys-pricing-help">Spotted something out of date? <a href={`mailto:${productEmail.youscroll}`}>Tell us <span aria-hidden="true">↗</span></a></p>
          <nav className="ys-pricing-policy-links" aria-label="More about YouScroll"><a href={marketing.links.pricing}>Pricing</a><a href={marketing.links.support}>Support</a><a href={marketing.links.privacy}>Privacy</a></nav>
        </section>
      </main>
    </>
  );
}
