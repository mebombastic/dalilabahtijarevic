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

/** Monthly prices in euros. */
export const PRICES: Record<PlanId, number> = {
  "Strong-and-Toned": 11.7,
  "VIP-1-1": 15.6,
};
