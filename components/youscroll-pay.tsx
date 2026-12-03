import Image from "next/image";
import { ProductLink } from "./product-link";
import { ThemeToggle } from "./site-shell";
import { YouScrollCheckout } from "./youscroll-checkout";
import type { PaddleEnvironment } from "@/lib/youscroll-paddle";

/**
 * The page behind Paddle's overlay checkout on /pay/ and /pay/sandbox/. The
 * copy and artwork are server-rendered; only the checkout status is a client
 * island. It shows no plans or prices, so nothing here can drift from the
 * transaction the backend created.
 */
export function YouScrollPay({ environment }: { environment: PaddleEnvironment }) {
  const sandbox = environment === "sandbox";
  return (
    <main id="main-content" className="ys-page ys-pay" aria-labelledby="pay-title">
      <div className="ys-pay-wrap">
        <header className="ys-pay-header">
          <div className="ys-brand" aria-label="YouScroll">
            <Image src="/products/youscroll/brand-mark.png" alt="" width={42} height={42} unoptimized />
            <span>YouScroll<span className="ys-brand-dot">.</span></span>
          </div>
          <div className="ys-pay-header-note">
            {sandbox ? (
              <span className="ys-pay-sandbox">Sandbox<span className="ys-pay-sandbox-long"> · test payments only</span></span>
            ) : (
              <span>Secure checkout by Paddle</span>
            )}
            <ThemeToggle isHome={false} />
          </div>
        </header>

        <section className="ys-pay-hero" aria-labelledby="pay-title">
          <div className="ys-pay-copy">
            <p className="ys-eyebrow ys-pay-eyebrow">
              <span aria-hidden="true">✦</span> {sandbox ? "Sandbox checkout" : "Checkout"}
            </p>
            <h1 id="pay-title">Your upgrade,<br /><span>right this way.</span></h1>
            <YouScrollCheckout environment={environment} />
            <noscript>
              <style>{".ys-pay-status{display:none}"}</style>
              <p className="ys-pay-noscript">
                Checkout needs JavaScript. Turn it on and reload this page, or open YouScroll and choose{" "}
                <strong>Upgrade</strong> to start checkout.{" "}
                <ProductLink className="ys-pay-link" href="/products/youscroll/pricing/">Compare Free and Pro</ProductLink>
              </p>
            </noscript>
          </div>

          <div className="ys-pay-art" aria-hidden="true">
            <div className="ys-pay-orbit ys-pay-orbit-one" />
            <div className="ys-pay-orbit ys-pay-orbit-two" />
            <span className="ys-pay-spark ys-pay-spark-one">✦</span>
            <span className="ys-pay-spark ys-pay-spark-two">✧</span>
            <Image
              className="ys-pay-pals"
              src="/products/youscroll/play-pals-600.webp"
              alt=""
              width={600}
              height={381}
              sizes="(max-width: 767px) 80vw, 40vw"
              unoptimized
            />
          </div>
        </section>

        <p className="ys-pay-fine">
          Paddle.com is our online reseller and the merchant of record for every YouScroll order. It runs this
          checkout and processes your payment details; YouScroll never receives your card details.
          {sandbox && " This sandbox page uses Paddle’s test environment: no real payment is taken."}
        </p>
      </div>
    </main>
  );
}
