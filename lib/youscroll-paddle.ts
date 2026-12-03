import { productHref } from "@/lib/site-urls";

/**
 * YouScroll's Paddle Billing checkout pages: /pay/ (live) and /pay/sandbox/.
 *
 * The backend creates each transaction (with the buyer's account in its
 * custom data) and the extension opens one of those pages with a single
 * `?_ptxn=txn_…` parameter. Paddle.js then opens the checkout for that
 * transaction by itself; these pages never open a checkout from items or
 * prices, which would create a purchase no account owns.
 */
export type PaddleEnvironment = "live" | "sandbox";

/**
 * Paddle client-side tokens. They are public by design: Paddle documents them
 * as safe to publish, and they can only open checkouts and preview prices.
 * They are not API keys; never put a Paddle API key anywhere in this repo.
 *
 * Supplied by the owner on 4 December 2026 from Paddle > Developer tools >
 * Authentication > Client-side tokens, one per environment (the backend's
 * local .dev.vars keeps the same values as PADDLE_CLIENT_TOKEN_LIVE and
 * PADDLE_CLIENT_TOKEN_SANDBOX). To rotate one, create the new token in Paddle,
 * replace it here and deploy, then revoke the old one. If a token is empty or
 * does not match its environment's prefix, that page shows its static fallback
 * and never loads Paddle.js.
 */
export const YOUSCROLL_PADDLE_CLIENT_TOKENS: Readonly<Record<PaddleEnvironment, string>> = {
  /** Live client-side token: starts with `live_`. */
  live: "live_e27658c87d5681b8f3aab84579e",
  /** Sandbox client-side token: starts with `test_`. */
  sandbox: "test_990fdb37f816863f9babd7395b3",
};

/** The only third-party script on this site, loaded only by the /pay/ pages. */
export const PADDLE_SCRIPT_URL = "https://cdn.paddle.com/paddle/v2/paddle.js";

/** Where Paddle sends the buyer after a completed checkout. */
export const PADDLE_SUCCESS_URL = productHref("youscroll", "thanks");

const TOKEN_PATTERNS: Record<PaddleEnvironment, RegExp> = {
  live: /^live_[a-zA-Z0-9]+$/,
  sandbox: /^test_[a-zA-Z0-9]+$/,
};
const TRANSACTION_PATTERN = /^txn_[a-z0-9]{10,64}$/;

/** The environment's token, or null when it is missing or for the other environment. */
export function paddleClientToken(environment: PaddleEnvironment): string | null {
  const token = YOUSCROLL_PADDLE_CLIENT_TOKENS[environment];
  return TOKEN_PATTERNS[environment].test(token) ? token : null;
}

/**
 * Whether a page query names exactly one well-formed Paddle transaction. Only
 * the answer leaves this function: the transaction ID is not kept, logged or
 * sent anywhere by this site (Paddle.js reads it from the address itself).
 */
export function hasCheckoutTransaction(search: string): boolean {
  const values = new URLSearchParams(search).getAll("_ptxn");
  return values.length === 1 && TRANSACTION_PATTERN.test(values[0]);
}
