"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motionAllowed } from "./motion";
import { ProductLink } from "./product-link";
import { ORB_SPEED, paintOrb } from "@/lib/vendor/thinking-orbs/orbits";
import {
  PADDLE_SCRIPT_URL,
  PADDLE_SUCCESS_URL,
  hasCheckoutTransaction,
  paddleClientToken,
  type PaddleEnvironment,
} from "@/lib/youscroll-paddle";

/** Only `name` is ever read from a Paddle event; its data is left untouched. */
type PaddleEvent = { name?: unknown };
type PaddleGlobal = {
  Environment: { set(environment: "sandbox"): void };
  Initialize(options: {
    token: string;
    eventCallback: (event: PaddleEvent) => void;
    checkout: {
      settings: { successUrl: string; allowLogout: boolean; showAddDiscounts: boolean };
    };
  }): void;
};

/** How long to wait for Paddle's checkout before offering the fallback. */
const OPEN_TIMEOUT_MS = 20_000;
const ORB_SIZE = 20;
const PRICING = "/products/youscroll/pricing/";

// Paddle.js may be added and initialized once per document, however often
// this component mounts (React's development checks mount it twice).
let paddleScript: Promise<PaddleGlobal> | null = null;
let paddleInitialized = false;
let onCheckoutEvent: ((name: unknown) => void) | null = null;

function loadPaddle() {
  paddleScript ??= new Promise<PaddleGlobal>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = PADDLE_SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      const paddle = (window as Window & { Paddle?: PaddleGlobal }).Paddle;
      if (paddle) resolve(paddle);
      else reject(new Error("Paddle.js did not start"));
    };
    script.onerror = () => reject(new Error("Paddle.js did not load"));
    document.head.append(script);
  });
  return paddleScript;
}

type Request = "pending" | "missing" | "ready";
const noSubscription = () => () => {};

/**
 * Opens Paddle's checkout for the transaction in this page's `_ptxn`, or
 * explains how to start one. The server HTML and hydration show the busy
 * state; the address is read only in the browser.
 */
export function YouScrollCheckout({ environment }: { environment: PaddleEnvironment }) {
  // "missing" covers a missing or malformed `_ptxn` and an unset client token:
  // either way checkout has to start again from the extension.
  const request = useSyncExternalStore<Request>(
    noSubscription,
    () =>
      paddleClientToken(environment) && hasCheckoutTransaction(window.location.search)
        ? "ready"
        : "missing",
    () => "pending",
  );
  const [phase, setPhase] = useState<"loading" | "open" | "closed" | "failed">("loading");

  useEffect(() => {
    const token = paddleClientToken(environment);
    if (request !== "ready" || !token) return;
    let active = true;
    onCheckoutEvent = (name) => {
      if (name === "checkout.loaded") setPhase("open");
      else if (name === "checkout.closed") setPhase("closed");
      else if (name === "checkout.error") setPhase("failed");
    };
    const timer = window.setTimeout(
      () => setPhase((current) => (current === "loading" ? "failed" : current)),
      OPEN_TIMEOUT_MS,
    );
    loadPaddle().then(
      (paddle) => {
        if (!active || paddleInitialized) return;
        paddleInitialized = true;
        try {
          // Sandbox first, before any other Paddle.js call; live never sets it.
          if (environment === "sandbox") paddle.Environment.set("sandbox");
          // Paddle.js opens the checkout for `_ptxn` by itself after this.
          paddle.Initialize({
            token,
            eventCallback: (event) => onCheckoutEvent?.(event?.name),
            checkout: {
              settings: { successUrl: PADDLE_SUCCESS_URL, allowLogout: false, showAddDiscounts: false },
            },
          });
        } catch {
          setPhase("failed");
        }
      },
      () => {
        if (active) setPhase("failed");
      },
    );
    return () => {
      active = false;
      onCheckoutEvent = null;
      window.clearTimeout(timer);
    };
  }, [request, environment]);

  const view = request === "pending" ? "loading" : request === "missing" ? "start" : phase;
  const reload = () => window.location.reload();

  return (
    <div className="ys-pay-status" data-state={view}>
      <div className="ys-pay-message" role="status">
        {view === "loading" && (
          <>
            <p className="ys-pay-state"><WorkingOrb /> Opening secure checkout…</p>
            <p className="ys-pay-note">Paddle’s checkout opens on this page in a moment.</p>
          </>
        )}
        {view === "open" && (
          <>
            <p className="ys-pay-state"><span className="ys-pay-dot" aria-hidden="true" /> Checkout is open.</p>
            <p className="ys-pay-note">Finish your upgrade in the Paddle window. Once payment goes through, Paddle brings you to our thank-you page.</p>
          </>
        )}
        {view === "closed" && (
          <>
            <p className="ys-pay-state">Checkout closed.</p>
            <p className="ys-pay-note">Closed it by mistake? Open it again from this page, or open YouScroll and choose <strong>Upgrade</strong> to start checkout.</p>
          </>
        )}
        {view === "failed" && (
          <>
            <p className="ys-pay-state">Checkout couldn’t open.</p>
            <p className="ys-pay-note">Reload this page to try again, or open YouScroll and choose <strong>Upgrade</strong> to start checkout.</p>
          </>
        )}
        {view === "start" && (
          <>
            <p className="ys-pay-state">Checkout starts in YouScroll.</p>
            <p className="ys-pay-note">Open YouScroll and choose <strong>Upgrade</strong> to start checkout.</p>
          </>
        )}
      </div>
      {(view === "closed" || view === "failed") && (
        <div className="ys-pay-actions">
          <button type="button" className="ys-button ys-button-small" onClick={reload}>
            {view === "closed" ? "Open checkout again" : "Try again"}
          </button>
          <ProductLink className="ys-pay-link" href={PRICING}>Compare Free and Pro</ProductLink>
        </div>
      )}
      {view === "start" && (
        <div className="ys-pay-actions">
          <ProductLink className="ys-button ys-button-small" href={PRICING}>
            Compare Free and Pro <span aria-hidden="true">↗</span>
          </ProductLink>
        </div>
      )}
    </div>
  );
}

/**
 * thinking-orbs' "working" orb at its 20px preset. Decorative: the text beside
 * it says what is busy. A reduced-motion request or the saved pause preference
 * gets one still frame; theme and motion changes repaint it.
 */
function WorkingOrb() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = canvas.height = Math.round(ORB_SIZE * dpr);
    let frame = 0;
    const tick = () => {
      const moving = motionAllowed();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintOrb(ctx, ORB_SIZE, moving ? (performance.now() / 1000) * ORB_SPEED : 0.6, root.dataset.theme !== "light");
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      tick();
    };
    const observer = new MutationObserver(restart);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
    reduced.addEventListener("change", restart);
    tick();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={ref} className="ys-pay-orb" aria-hidden="true" />;
}
