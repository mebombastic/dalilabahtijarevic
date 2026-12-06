// DB FitLife: check a PayPal payment with PayPal and activate the membership.
// Supabase -> Edge Functions -> paypal-activate. Secrets needed: PAYPAL_CLIENT_ID, PAYPAL_SECRET.
// Turn OFF "Verify JWT" for this function (people without an account can pay too).
import { createClient } from "npm:@supabase/supabase-js@2";

const PRICES: Record<string, number> = { "Strong-and-Toned": 11.7, "VIP-1-1": 15.6 };
const DAYS = 30;
const PAYPAL_API = "https://api-m.paypal.com"; // live
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const day = (d: Date) => d.toISOString().slice(0, 10);

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

async function paypalOrder(id: string) {
  const auth = btoa(`${Deno.env.get("PAYPAL_CLIENT_ID")}:${Deno.env.get("PAYPAL_SECRET")}`);
  const t = await fetch(`${PAYPAL_API}/v1/oauth2/token`, { method: "POST", headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=client_credentials" });
  if (!t.ok) throw new Error("paypal auth failed");
  const { access_token } = await t.json();
  const r = await fetch(`${PAYPAL_API}/v2/checkout/orders/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${access_token}` } });
  if (!r.ok) throw new Error("order not found");
  return await r.json();
}

// Activate (or extend) a member for 30 days.
async function activate(userId: string, plan: string) {
  const { data } = await admin.auth.admin.getUserById(userId);
  const u = data.user!;
  const app = u.app_metadata || {};
  const today = new Date();
  const from = app.paid_until && new Date(app.paid_until) > today ? new Date(app.paid_until) : today;
  const until = new Date(from.getTime() + DAYS * 864e5);
  await admin.auth.admin.updateUserById(userId, {
    app_metadata: { ...app, membership: "active", paid_plan: plan, activated_at: app.membership === "active" && app.activated_at ? app.activated_at : day(today), paid_until: day(until) },
    user_metadata: { ...(u.user_metadata || {}), plan },
  });
  return day(until);
}

// Activate any verified payments for this user's (confirmed) email that are not linked yet.
async function claimFor(userId: string, email: string) {
  const { data: rows } = await admin.from("payments").select("id, plan").eq("email", email.toLowerCase()).eq("verified", true).is("claimed_by", null).order("created_at");
  let until: string | null = null, plan: string | null = null;
  for (const p of rows || []) {
    until = await activate(userId, p.plan); plan = p.plan;
    await admin.from("payments").update({ claimed_by: userId, user_id: userId }).eq("id", p.id);
  }
  return { until, plan };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const body = await req.json().catch(() => ({}));
    // logged-in user (optional)
    const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    let user: { id: string; email?: string; email_confirmed_at?: string | null } | null = null;
    if (jwt && jwt.split(".").length === 3) {
      const { data } = await admin.auth.getUser(jwt);
      user = data.user ?? null;
    }

    // 1) "claim": a member opens her account; activate payments made before she had an account
    if (body.claim) {
      if (!user?.email || !user.email_confirmed_at) return json({ activated: false });
      const r = await claimFor(user.id, user.email);
      return json({ activated: !!r.until, plan: r.plan, paid_until: r.until });
    }

    // 2) a new payment: check it with PayPal
    const orderId = String(body.orderId || "");
    if (!/^[A-Z0-9]{8,30}$/i.test(orderId)) return json({ error: "bad order" }, 400);
    const o = await paypalOrder(orderId);
    const pu = o.purchase_units?.[0];
    const cap = pu?.payments?.captures?.[0];
    const [plan, payEmail] = String(pu?.custom_id || "").split("|");
    const value = Number(pu?.amount?.value);
    if (o.status !== "COMPLETED" || cap?.status !== "COMPLETED") return json({ error: "not completed" }, 400);
    if (!(plan in PRICES) || pu?.amount?.currency_code !== "EUR" || Math.abs(value - PRICES[plan]) > 0.001) return json({ error: "amount mismatch" }, 400);
    const email = (payEmail || o.payer?.email_address || "").toLowerCase();

    // one payment = one activation
    const { data: existing } = await admin.from("payments").select("id, claimed_by").eq("order_id", orderId).maybeSingle();
    if (existing?.claimed_by) return json({ activated: false, already: true });
    if (existing) await admin.from("payments").update({ verified: true, status: "COMPLETED" }).eq("id", existing.id);
    else await admin.from("payments").insert({ order_id: orderId, email, name: o.payer?.name ? `${o.payer.name.given_name ?? ""} ${o.payer.name.surname ?? ""}`.trim() : null, plan, amount: value, currency: "EUR", status: "COMPLETED", verified: true });

    if (user) {
      const until = await activate(user.id, plan);
      await admin.from("payments").update({ claimed_by: user.id, user_id: user.id }).eq("order_id", orderId);
      return json({ activated: true, plan, paid_until: until });
    }
    return json({ activated: false, pending: true, plan });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
