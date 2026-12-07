import { useEffect, useRef, useState } from "react";
import { CheckCircle2, FlaskConical, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PAYPAL, PRICES } from "@/data/payments";
import { PLAN_NAMES, type PlanId } from "@/hooks/use-auth";

type Lang = "en" | "de" | "sr" | "sq";
const T = {
  en: { title: "Pay by card or PayPal", per: "per month", test: "Test mode: no real money is charged.", ok: "Payment received! I'll activate your membership shortly.", err: "The payment didn't go through. Please try again or message me on Instagram.", loading: "Loading payment…" },
  de: { title: "Mit Karte oder PayPal bezahlen", per: "pro Monat", test: "Testmodus: es wird kein echtes Geld abgebucht.", ok: "Zahlung erhalten! Ich schalte deine Mitgliedschaft in Kürze frei.", err: "Die Zahlung hat nicht geklappt. Versuche es noch einmal oder schreib mir auf Instagram.", loading: "Zahlung wird geladen…" },
  sr: { title: "Plati karticom ili PayPal-om", per: "mesečno", test: "Test način: ne naplaćuje se pravi novac.", ok: "Plaćanje je primljeno! Uskoro ću aktivirati tvoje članstvo.", err: "Plaćanje nije uspelo. Pokušaj ponovo ili mi piši na Instagramu.", loading: "Učitavam plaćanje…" },
  sq: { title: "Paguaj me kartë ose PayPal", per: "në muaj", test: "Mënyrë testimi: nuk tërhiqen para të vërteta.", ok: "Pagesa u mor! Së shpejti do ta aktivizoj anëtarësimin tënd.", err: "Pagesa nuk u krye. Provo përsëri ose më shkruaj në Instagram.", loading: "Po ngarkoj pagesën…" },
};

// Minimal types for the PayPal JS SDK
export type PayPalActions = { order: { create: (o: unknown) => Promise<string>; capture: () => Promise<{ id: string; status: string; payer?: { email_address?: string } }> } };
export type PayPalButtons = { render: (el: HTMLElement) => Promise<void>; close: () => Promise<void>; isEligible: () => boolean };
declare global { interface Window { paypal?: { Buttons: (o: unknown) => PayPalButtons } } }

let sdk: Promise<void> | null = null;
export const loadSdk = () => {
  if (window.paypal) return Promise.resolve();
  if (!sdk) sdk = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(PAYPAL.clientId)}&currency=${PAYPAL.currency}&intent=capture&components=buttons&disable-funding=credit,paylater,sepa`;
    s.onload = () => res(); s.onerror = () => { sdk = null; rej(new Error("PayPal SDK failed to load")); };
    document.head.appendChild(s);
  });
  return sdk;
};

export const PayPalPay = ({ plan, lang, userId, email, onPaid }: { plan: PlanId; lang: Lang; userId: string; email?: string; onPaid: () => Promise<void> }) => {
  const c = T[lang];
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "done" | "error">("loading");
  const [detail, setDetail] = useState("");
  const price = PRICES[plan];

  useEffect(() => {
    let buttons: PayPalButtons | null = null; let live = true;
    setState("loading");
    loadSdk().then(() => {
      if (!live || !ref.current || !window.paypal) return;
      ref.current.innerHTML = "";
      buttons = window.paypal.Buttons({
        style: { layout: "vertical", shape: "pill", color: "gold", label: "pay", height: 48 },
        createOrder: (_d: unknown, actions: PayPalActions) => actions.order.create({
          intent: "CAPTURE",
          purchase_units: [{
            description: `DB FitLife ${PLAN_NAMES[plan]}, 1 month`,
            custom_id: `${userId}|${plan}`,
            amount: { currency_code: PAYPAL.currency, value: price.toFixed(2) },
          }],
          application_context: { brand_name: "DB FitLife", shipping_preference: "NO_SHIPPING" },
        }),
        onApprove: async (_d: unknown, actions: PayPalActions) => {
          let r: Awaited<ReturnType<PayPalActions["order"]["capture"]>>;
          try { r = await actions.order.capture(); }
          catch (e) { setDetail(String((e as Error)?.message || e).slice(0, 300)); setState("error"); return; }
          await supabase.auth.updateUser({ data: {
            payment_reported: new Date().toISOString(),
            payment: { provider: "paypal", id: r.id, status: r.status, amount: price, currency: PAYPAL.currency, plan, payer: r.payer?.email_address || email || "", test: PAYPAL.sandbox, at: new Date().toISOString() },
          } });
          setState("done");
          await onPaid();
        },
        onError: (e: unknown) => { setDetail(String((e as Error)?.message || e).slice(0, 300)); setState("error"); },
        onCancel: () => setState("ready"),
      });
      buttons.render(ref.current).then(() => live && setState("ready")).catch(() => live && setState("error"));
    }).catch(() => live && setState("error"));
    return () => { live = false; buttons?.close().catch(() => {}); };
  }, [plan]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="rounded-2xl border border-border bg-background p-4 sm:p-5 max-w-md">
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <span className="font-body text-[10px] tracking-luxe uppercase text-gold">{c.title}</span>
        <span className="font-body text-sm"><b className="font-display text-3xl font-normal">{price.toLocaleString(lang === "en" ? "en" : "de", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</b> <span className="text-muted-foreground">{c.per}</span></span>
      </div>
      <div className="font-body text-xs text-muted-foreground mb-4">{PLAN_NAMES[plan]}</div>
      {PAYPAL.sandbox && <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-gold/15 text-gold px-3 py-1 font-body text-[11px]"><FlaskConical className="h-3.5 w-3.5" /> {c.test}</p>}
      {state === "done" ? (
        <p className="font-body text-sm inline-flex items-start gap-2 text-foreground"><CheckCircle2 className="h-5 w-5 text-[hsl(var(--vermilion))] shrink-0" /> {c.ok}</p>
      ) : (
        <>
          {state === "loading" && <p className="font-body text-xs text-muted-foreground inline-flex items-center gap-2 mb-2"><Loader2 className="h-4 w-4 animate-spin" /> {c.loading}</p>}
          {state === "error" && <div role="alert" className="font-body text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-3 mb-2">{c.err}{detail && <span className="block mt-1 text-[11px] opacity-80 break-all">PayPal: {detail}</span>}</div>}
          <div ref={ref} className="min-h-[50px]" />
        </>
      )}
    </div>
  );
};
