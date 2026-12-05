import type { PlanId } from "@/hooks/use-auth";

/** PayPal settings. The Client ID is public (safe in the website). Switch to the Live Client ID to take real payments. */
export const PAYPAL = {
  clientId: "BAAbRFXGf4Hqtuz3Id9Nq547ylnpX-v1u_2YNUcECcNI_zSNp8cXjutJsTEaR4a_0Fo_Gu3z04Xh8wIdOY",
  sandbox: true,          // true = test mode (fake money). Set to false together with the Live Client ID.
  currency: "EUR",
};

/** Monthly prices in euros. EXAMPLE PRICES: replace with Dalila's real prices. */
export const PRICES: Record<PlanId, number> = {
  "Strong-and-Toned": 29,
  "VIP-1-1": 59,
};
