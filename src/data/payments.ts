import type { PlanId } from "@/hooks/use-auth";

/** PayPal settings. The Client ID is public (safe in the website). Switch to the Live Client ID to take real payments. */
const SANDBOX_CLIENT_ID = "BAAbRFXGf4Hqtuz3Id9Nq547ylnpX-v1u_2YNUcECcNI_zSNp8cXjutJsTEaR4a_0Fo_Gu3z04Xh8wIdOY";
const LIVE_CLIENT_ID = "BAAgoWcrHqmTmTxl9SenX1WqXYWtLUCLqUfqiFtYJPzb6n6L8KAdY_u6fKJuR_PMnbCPV87bQAVF5In81E";
const SANDBOX = false;    // false = LIVE: real payments. Set to true to test with fake money.

export const PAYPAL = {
  clientId: SANDBOX ? SANDBOX_CLIENT_ID : LIVE_CLIENT_ID,
  sandbox: SANDBOX,
  currency: "EUR",
};

/** Price per month in euros, shown on the site (package price ÷ months). */
export const PRICES: Record<PlanId, number> = {
  "Strong-and-Toned": 11,
  "VIP-1-1": 15,
};

/**
 * Payoneer payment links (card payments). Payoneer links need at least 50 €,
 * so these are multi-month packages. Payoneer doesn't tell the site about a payment:
 * Dalila sees it in Payoneer and activates the member in Admin.
 * A plan without a link shows no Payoneer option.
 */
export const PAYONEER: Record<PlanId, { link: string; months: number; price: number } | null> = {
  "Strong-and-Toned": { link: "https://link.payoneer.com/Token?t=70D557FE8109463AB67F20E5FEC03440&src=pl", months: 5, price: 55 },
  "VIP-1-1": { link: "https://link.payoneer.com/Token?t=D43AC440A4844C55851FB1CD0CE4E8B2&src=pl", months: 4, price: 60 },
};
