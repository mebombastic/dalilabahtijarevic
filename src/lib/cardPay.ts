import { supabase } from "@/integrations/supabase/client";
import { PAYONEER } from "@/data/payments";
import type { PlanId } from "@/hooks/use-auth";

/** Opens the card payment page. If the browser blocks the new window (some in-app browsers), go there directly. */
export const openCardPayment = (link: string) => {
  // no "noopener" flag here: with it, window.open always returns null and we could not tell if it was blocked
  const w = window.open(link, "_blank");
  if (w) w.opener = null;
  else window.location.href = link;
};

/** Marks a logged-in member as "went to pay", so Dalila sees it in Admin. */
export const reportStarted = (plan: PlanId, email: string) => {
  const po = PAYONEER[plan]; if (!po) return;
  const at = new Date().toISOString();
  supabase.auth.updateUser({ data: { plan, payment_reported: at, payment: { provider: "payoneer", id: `${po.months} months`, status: "STARTED", amount: po.price, currency: "EUR", plan, payer: email, test: false, at } } }).then(undefined, () => {});
};
