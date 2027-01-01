import type { Metadata } from "next";
import { ProductBar } from "@/components/product-ui";
import { YouScrollEdgeLink } from "@/components/youscroll-edge-link";
import { productEmail } from "@/lib/content";
import { StructuredData } from "@/components/structured-data";
import { productMetadata, productPageStructuredData } from "@/lib/seo";
import { youScrollMarketing as marketing } from "@/lib/youscroll-marketing";
import { youScrollService, youScrollServices, type YouScrollServiceId } from "@/lib/youscroll-services";
import { productHref } from "@/lib/site-urls";
import "../app/products/youscroll-pricing.css";
import "../app/products/youscroll-compare.css";

const { release, prices, capacity, trialDays } = marketing;

export function serviceMetadata(id: YouScrollServiceId): Metadata {
  const service = youScrollService(id);
  return productMetadata("youscroll", service.slug, service.title, service.description);
}

/** A server-rendered "<service> watch party" page; every service shares this layout. */
export function YouScrollServicePage({ id }: { id: YouScrollServiceId }) {
  const service = youScrollService(id);
  const others = youScrollServices.filter((other) => other.id !== id);
  const rows = [
    { feature: "Room size", detail: "Including you", free: `${capacity.free} people`, pro: `${capacity.pro} people` },
    { feature: "Playback sync & chat", detail: "Play, pause and seek together", free: "Included", pro: "Included" },
    { feature: "Shared effects", detail: "Doodles, GIFs, throws and reactions", free: "Included", pro: "Included" },
    { feature: "Voice", detail: "Talk while you watch", free: "Listen in a Pro host’s call", pro: "Offer voice, and talk" },
    {
      feature: "Price",
      detail: "Prices in USD",
      free: "Free",
      pro: release.paidAvailable ? `$${prices.monthly}/month or $${prices.yearly}/year, plus tax where applicable` : `${trialDays}-day trial`,
    },
  ];
  const faqs = [
    ...service.faqs,
    {
      question: `Is a ${service.name} watch party free?`,
      answer: `Yes. Hosting a room of ${capacity.free}, you included, is free, and so is joining one. Pro adds rooms of ${capacity.pro} and voice, and every account gets ${trialDays} days of Pro when it first signs in, with no card.`,
    },
    // YouTube needs no subscription, so the access question is for streaming services only.
    ...(id === "youtube"
      ? []
      : [{
          question: `Does everyone need their own ${service.name} access?`,
          answer: `Yes. Each person plays the title through their own access to ${service.name}; YouScroll keeps everyone in sync and adds the room around it. Available titles can vary by region.`,
        }]),
    {
      question: "Does it work on phones or TVs?",
      answer: "No. YouScroll is a browser extension, so everyone watches in Chrome or Microsoft Edge on a computer.",
    },
    // The extension's popup has per-site switches only for the streaming services.
    ...(id === "youtube"
      ? []
      : [{
          question: `Can I turn YouScroll off on ${service.name}?`,
          answer: `Yes. The extension popup has separate switches for each streaming service, and for Social and Play on it. Turning Social off on ${service.name} leaves that tab’s party and call; a disabled site shows neither widget.`,
        }]),
    {
      question: "What if my friends are on a different service?",
      answer: "Each party runs on one service, and you watch with your own access to it. Rooms lists open parties on all five: choose Join on Netflix, for example, and YouScroll takes you there. If you join with a code or link instead, it offers Open, which does the same.",
    },
  ];

  return (
    <>
      <StructuredData data={productPageStructuredData("youscroll", service.slug, `${service.name} watch party`, service.description)} />
      <ProductBar slug="youscroll" current={service.slug} />
      <main id="main-content" className="ys-page ys-pricing-page">
        <header className="ys-pricing-hero ys-pricing-wrap">
          <p className="ys-pricing-kicker">WATCH TOGETHER ON {service.name.toUpperCase()}</p>
          <div className="ys-pricing-title-wrap">
            <span className="ys-pricing-spark" aria-hidden="true">✳</span>
            <h1>{service.name}<br /><span>watch party.</span></h1>
            <span className="ys-pricing-heart" aria-hidden="true">♡</span>
          </div>
          <p className="ys-pricing-lead">{service.lead} Free for up to {capacity.free}, you included.</p>
          <a className="ys-price-button ys-price-button-free ys-compare-cta" href={marketing.installUrl} target="_blank" rel="noreferrer">Add YouScroll to Chrome, free <span aria-hidden="true">↗</span></a>
          <YouScrollEdgeLink />
          <p className="ys-pricing-availability">{release.notice}</p>
        </header>

        <section className="ys-pricing-start ys-pricing-wrap" aria-labelledby="ys-steps-title">
          <div className="ys-pricing-start-intro">
            <p className="ys-pricing-kicker">HOW IT WORKS</p>
            <h2 id="ys-steps-title">Start a {service.name} party in three steps.</h2>
            <p>Your friends add YouScroll too, then join with your code or link.</p>
          </div>
          <ol className="ys-pricing-steps">
            <li><span>01</span><div><h3>Add YouScroll and sign in</h3><p>Install it from the Chrome Web Store or Microsoft Edge Add-ons, open the extension popup and choose Continue with Google.</p></div></li>
            <li><span>02</span><div><h3>Open {service.name} and start a party</h3><p>{service.open} Then open Social, go to Rooms and choose Start a party.</p></div></li>
            <li><span>03</span><div><h3>Invite your crew</h3><p>Copy the code or link from the Invite tab. Friends join with their own free account and their own access to {service.name}.</p></div></li>
          </ol>
        </section>

        <section className="ys-pricing-compare ys-pricing-wrap" aria-labelledby="ys-room-title">
          <div className="ys-pricing-section-heading"><p className="ys-pricing-kicker">IN THE ROOM</p><h2 id="ys-room-title">What your party <span>gets.</span></h2></div>
          <p className="ys-pricing-table-hint">Scroll across to compare both plans <span aria-hidden="true">→</span></p>
          <div className="ys-pricing-table-wrap" tabIndex={0} role="region" aria-label={`Free and Pro ${service.name} rooms compared, scroll horizontally if needed`}>
            <table className="ys-pricing-table">
              <caption className="ys-price-sr">What a {service.name} party includes on Free and Pro. Room sizes include the host.</caption>
              <thead><tr><th scope="col">What’s included</th><th scope="col">Free</th><th scope="col">Pro <span aria-hidden="true">✦</span></th></tr></thead>
              <tbody>{rows.map((row) => <tr key={row.feature}><th scope="row"><span>{row.feature}</span><small>{row.detail}</small></th><td>{row.free}</td><td>{row.pro}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="ys-pricing-table-note">Hosts choose which shared tools are on. <a href={marketing.links.pricing}>See all plan details</a></p>
        </section>

        <section className="ys-service-notes ys-pricing-wrap" aria-labelledby="ys-notes-title">
          <div className="ys-pricing-section-heading"><p className="ys-pricing-kicker">GOOD TO KNOW</p><h2 id="ys-notes-title">On <span>{service.name}.</span></h2></div>
          <ul>{service.notes.map((note) => <li key={note}>{note}</li>)}</ul>
        </section>

        <section className="ys-pricing-platforms ys-pricing-wrap" aria-labelledby="ys-others-title">
          <h2 id="ys-others-title">The same party, on other services</h2>
          <ul>{others.map((other) => <li key={other.id}><a href={productHref("youscroll", other.slug)}>{other.name}</a></li>)}</ul>
          <p>Coming from Teleparty? <a href={productHref("youscroll", "teleparty-alternative")}>See how YouScroll compares</a></p>
        </section>

        <section className="ys-pricing-faq ys-pricing-wrap" aria-labelledby="ys-faq-title">
          <div className="ys-pricing-section-heading"><p className="ys-pricing-kicker">BEFORE YOU PRESS PLAY</p><h2 id="ys-faq-title">A few good <span>questions.</span></h2></div>
          <div className="ys-pricing-questions">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
          <p className="ys-pricing-help">Something else on your mind? <a href={`mailto:${productEmail.youscroll}`}>Let’s talk <span aria-hidden="true">↗</span></a></p>
          <nav className="ys-pricing-policy-links" aria-label="More about YouScroll"><a href={marketing.links.pricing}>Pricing</a><a href={marketing.links.support}>Support</a><a href={marketing.links.privacy}>Privacy</a></nav>
        </section>
      </main>
    </>
  );
}
