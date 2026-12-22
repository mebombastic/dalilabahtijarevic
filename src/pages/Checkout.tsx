import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, CreditCard, ExternalLink, Loader2, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthDialog } from "@/components/AuthDialog";
import { loadSdk, type PayPalActions, type PayPalButtons } from "@/components/PayPalPay";
import { useLang } from "@/i18n";
import { useAuth, PLAN_NAMES, type PlanId } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { PAYONEER, PAYPAL, PRICES } from "@/data/payments";
import pKit from "@/assets/p-kit.webp";
import pShaker from "@/assets/p-shaker.webp";

const T = {
  en: { po: { or: "or", title: "{m}-month package", save: "you save {s}", text: "Pay by card through Payoneer. Use the same email as above. I activate your plan by hand, usually within 24 hours.", btn: "Pay by card (Payoneer)", sent: "Finish the payment in the Payoneer window. Your plan will be activated within 24 hours after the payment arrives." }, pay: "Pay DB FitLife", month: "Monthly membership", qty: "1 month", subtotal: "Subtotal", total: "Total due", contact: "Your details", email: "Email", name: "Full name", method: "Payment", fill: "Enter your email and name to pay.", secure: "Secure payment by PayPal. Card or PayPal account.", terms: "Terms", privacy: "Privacy", powered: "Powered by", back: "Back to plans",
    feats: { "Strong-and-Toned": ["Personal training plan for 4 weeks", "Calories, protein and meal ideas", "Workout log and progress"], "VIP-1-1": ["Everything in Strong & Toned", "Smart Plate calculator", "Weekly check-in with Dalila"] },
    okActive: "Your plan is active now. Enjoy!", okPending: "As soon as you create your account with the same email and confirm it, your plan unlocks automatically.", okTitle: "Payment received!", okText: "Thank you! Your membership will be activated within 24 hours.", okAccount: "Create your account with {email} to get your plan.", create: "Create my account", open: "Open my account", err: "The payment didn't go through. Please try again or message me on Instagram.", loading: "Loading payment…", test: "Test mode: no real money is charged." },
  de: { po: { or: "oder", title: "{m}-Monats-Paket", save: "du sparst {s}", text: "Zahlung per Karte über Payoneer. Nutze dieselbe E-Mail wie oben. Ich schalte deinen Plan von Hand frei, meist innerhalb von 24 Stunden.", btn: "Mit Karte zahlen (Payoneer)", sent: "Schließe die Zahlung im Payoneer-Fenster ab. Dein Plan wird innerhalb von 24 Stunden nach Zahlungseingang freigeschaltet." }, pay: "DB FitLife bezahlen", month: "Monatliche Mitgliedschaft", qty: "1 Monat", subtotal: "Zwischensumme", total: "Gesamtbetrag", contact: "Deine Daten", email: "E-Mail", name: "Vollständiger Name", method: "Zahlung", fill: "Gib E-Mail und Name ein, um zu bezahlen.", secure: "Sichere Zahlung über PayPal. Karte oder PayPal-Konto.", terms: "AGB", privacy: "Datenschutz", powered: "Powered by", back: "Zurück zu den Plänen",
    feats: { "Strong-and-Toned": ["Persönlicher Trainingsplan für 4 Wochen", "Kalorien, Eiweiß und Mahlzeiten", "Trainingslog und Fortschritt"], "VIP-1-1": ["Alles aus Strong & Toned", "Smart-Plate-Rechner", "Wöchentlicher Check-in mit Dalila"] },
    okActive: "Dein Plan ist jetzt aktiv. Viel Spaß!", okPending: "Sobald du dein Konto mit derselben E-Mail erstellst und bestätigst, wird dein Plan automatisch freigeschaltet.", okTitle: "Zahlung erhalten!", okText: "Danke! Deine Mitgliedschaft wird innerhalb von 24 Stunden freigeschaltet.", okAccount: "Erstelle dein Konto mit {email}, um deinen Plan zu bekommen.", create: "Konto erstellen", open: "Mein Konto öffnen", err: "Die Zahlung hat nicht geklappt. Versuche es noch einmal oder schreib mir auf Instagram.", loading: "Zahlung wird geladen…", test: "Testmodus: es wird kein echtes Geld abgebucht." },
  sr: { po: { or: "ili", title: "Paket od {m} meseci", save: "uštediš {s}", text: "Plaćanje karticom preko Payoneera. Koristi isti email kao gore. Plan ti aktiviram ručno, obično u roku od 24 sata.", btn: "Plati karticom (Payoneer)", sent: "Završi plaćanje u Payoneer prozoru. Plan će ti biti aktiviran u roku od 24 sata kad uplata stigne." }, pay: "Plati DB FitLife", month: "Mesečno članstvo", qty: "1 mesec", subtotal: "Međuzbir", total: "Ukupno za plaćanje", contact: "Tvoji podaci", email: "Email", name: "Ime i prezime", method: "Plaćanje", fill: "Upiši email i ime da bi platila.", secure: "Sigurno plaćanje preko PayPal-a. Kartica ili PayPal nalog.", terms: "Uslovi", privacy: "Privatnost", powered: "Powered by", back: "Nazad na planove",
    feats: { "Strong-and-Toned": ["Lični plan treninga za 4 nedelje", "Kalorije, proteini i ideje za obroke", "Evidencija treninga i napredak"], "VIP-1-1": ["Sve iz Strong & Toned", "Smart Plate kalkulator", "Nedeljni check-in sa Dalilom"] },
    okActive: "Tvoj plan je sada aktivan. Uživaj!", okPending: "Čim napraviš nalog sa istim emailom i potvrdiš ga, tvoj plan se automatski otključava.", okTitle: "Plaćanje je primljeno!", okText: "Hvala! Tvoje članstvo će biti aktivirano u roku od 24 sata.", okAccount: "Napravi nalog sa {email} da dobiješ svoj plan.", create: "Napravi nalog", open: "Otvori moj nalog", err: "Plaćanje nije uspelo. Pokušaj ponovo ili mi piši na Instagramu.", loading: "Učitavam plaćanje…", test: "Test način: ne naplaćuje se pravi novac." },
  sq: { po: { or: "ose", title: "Paketë {m}-mujore", save: "kursen {s}", text: "Pagesë me kartë përmes Payoneer. Përdor të njëjtin email si më lart. Planin ta aktivizoj vetë, zakonisht brenda 24 orëve.", btn: "Paguaj me kartë (Payoneer)", sent: "Përfundo pagesën në dritaren e Payoneer. Plani yt aktivizohet brenda 24 orëve pasi të arrijë pagesa." }, pay: "Paguaj DB FitLife", month: "Anëtarësim mujor", qty: "1 muaj", subtotal: "Nëntotali", total: "Totali për pagesë", contact: "Të dhënat e tua", email: "Email", name: "Emri dhe mbiemri", method: "Pagesa", fill: "Shkruaj emailin dhe emrin për të paguar.", secure: "Pagesë e sigurt përmes PayPal. Kartë ose llogari PayPal.", terms: "Kushtet", privacy: "Privatësia", powered: "Powered by", back: "Kthehu te planet",
    feats: { "Strong-and-Toned": ["Plan personal stërvitjeje për 4 javë", "Kalori, proteina dhe ide për vakte", "Regjistrim stërvitjesh dhe progres"], "VIP-1-1": ["Gjithçka nga Strong & Toned", "Kalkulatori Smart Plate", "Check-in javor me Dalilën"] },
    okActive: "Plani yt tani është aktiv. Shijoje!", okPending: "Sapo të krijosh llogari me të njëjtin email dhe ta konfirmosh, plani yt hapet automatikisht.", okTitle: "Pagesa u mor!", okText: "Faleminderit! Anëtarësimi yt do të aktivizohet brenda 24 orëve.", okAccount: "Krijo llogari me {email} për të marrë planin tënd.", create: "Krijo llogari", open: "Hap llogarinë time", err: "Pagesa nuk u krye. Provo përsëri ose më shkruaj në Instagram.", loading: "Po ngarkoj pagesën…", test: "Mënyrë testimi: nuk tërhiqen para të vërteta." },
};

const money = (n: number, lang: string) => n.toLocaleString(lang === "en" ? "en" : "de", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const validEmail = (e: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.trim());

const Checkout = () => {
  const { lang, setLang } = useLang();
  const c = T[lang];
  const [params] = useSearchParams();
  const plan: PlanId = params.get("plan") === "Strong-and-Toned" ? "Strong-and-Toned" : "VIP-1-1";
  const price = PRICES[plan];
  const { user, refresh } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState<"loading" | "ready" | "done" | "error">("loading");
  const [detail, setDetail] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [auto, setAuto] = useState<"" | "active" | "pending">("");
  const ref = useRef<HTMLDivElement>(null);
  const live = useRef({ email, name });
  live.current = { email, name };
  const ok = validEmail(email) && name.trim().length >= 2;
  const po = PAYONEER[plan];
  const [poSent, setPoSent] = useState(false);
  const payPayoneer = () => {
    if (!po || !ok) return;
    const em = email.trim().toLowerCase(), nm = name.trim(), at = new Date().toISOString();
    window.open(po.link, "_blank", "noopener");
    setPoSent(true);
    // let Dalila see who went to pay; activation stays manual in Admin
    (supabase.rpc as unknown as (fn: string, args: object) => PromiseLike<unknown>)("record_payment", {
      p_order: `payoneer-${Date.now()}`, p_email: em, p_name: nm, p_plan: plan, p_amount: po.price, p_currency: "EUR", p_status: `PAYONEER_STARTED_${po.months}M`, p_test: false,
    }).then(undefined, () => {});
    if (user) supabase.auth.updateUser({ data: { plan, payment_reported: at, payment: { provider: "payoneer", id: `${po.months} months`, status: "STARTED", amount: po.price, currency: "EUR", plan, payer: em, test: false, at } } }).then(() => refresh(), () => {});
  };

  useEffect(() => {
    if (user) { setEmail((e) => e || user.email || ""); setName((n) => n || (user.user_metadata?.name as string) || ""); }
  }, [user]);

  useEffect(() => {
    let buttons: PayPalButtons | null = null; let alive = true;
    setState("loading");
    loadSdk().then(() => {
      if (!alive || !ref.current || !window.paypal) return;
      ref.current.innerHTML = "";
      buttons = window.paypal.Buttons({
        style: { layout: "vertical", shape: "rect", color: "black", label: "pay", height: 48 },
        onClick: (_d: unknown, actions: { reject: () => void; resolve: () => void }) => {
          if (!(validEmail(live.current.email) && live.current.name.trim().length >= 2)) { setDetail(""); setState("ready"); return actions.reject(); }
          return actions.resolve();
        },
        createOrder: (_d: unknown, actions: PayPalActions) => actions.order.create({
          intent: "CAPTURE",
          purchase_units: [{
            description: `DB FitLife ${PLAN_NAMES[plan]}, 1 month`,
            custom_id: `${plan}|${live.current.email.trim().toLowerCase()}`.slice(0, 127),
            amount: { currency_code: PAYPAL.currency, value: price.toFixed(2) },
          }],
          application_context: { brand_name: "DB FitLife", shipping_preference: "NO_SHIPPING" },
        }),
        onApprove: async (_d: unknown, actions: PayPalActions) => {
          let r: Awaited<ReturnType<PayPalActions["order"]["capture"]>>;
          try { r = await actions.order.capture(); }
          catch (e) { setDetail(String((e as Error)?.message || e).slice(0, 300)); setState("error"); return; }
          const em = live.current.email.trim().toLowerCase(), nm = live.current.name.trim();
          try {
            await (supabase.rpc as unknown as (fn: string, args: object) => PromiseLike<unknown>)("record_payment", {
              p_order: r.id, p_email: em, p_name: nm, p_plan: plan, p_amount: price, p_currency: PAYPAL.currency, p_status: r.status, p_test: PAYPAL.sandbox,
            });
          } catch { /* the payment itself succeeded; the record is a convenience */ }
          try { localStorage.setItem("paid-plan", JSON.stringify({ plan, id: r.id, amount: price, status: r.status, email: em, at: new Date().toISOString() })); } catch { /* ignore */ }
          if (user) {
            try { localStorage.removeItem("paid-plan"); } catch { /* ignore */ }
            await supabase.auth.updateUser({ data: { plan, payment_reported: new Date().toISOString(), payment: { provider: "paypal", id: r.id, status: r.status, amount: price, currency: PAYPAL.currency, plan, payer: r.payer?.email_address || em, test: PAYPAL.sandbox, at: new Date().toISOString() } } });
            await refresh();
          }
          try {
            const { data } = await supabase.functions.invoke("paypal-activate", { body: { orderId: r.id } });
            if (data?.activated) { setAuto("active"); try { localStorage.removeItem("paid-plan"); } catch { /* ignore */ } await refresh(); }
            else if (data?.pending) setAuto("pending");
          } catch { /* manual activation still works */ }
          setState("done");
          window.scrollTo(0, 0);
        },
        onCancel: () => setState("ready"),
        onError: (e: unknown) => { setDetail(String((e as Error)?.message || e).slice(0, 300)); setState("error"); },
      });
      buttons.render(ref.current).then(() => alive && setState("ready")).catch(() => alive && setState("error"));
    }).catch(() => alive && setState("error"));
    return () => { alive = false; buttons?.close().catch(() => {}); };
  }, [plan]); // eslint-disable-line react-hooks/exhaustive-deps

  const img = plan === "VIP-1-1" ? pKit : pShaker;

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-2">
      {/* left: summary */}
      <aside className="bg-background lg:flex lg:justify-end">
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:mr-16 px-5 pt-8 pb-8 lg:pt-20">
          <div className="flex items-center gap-3 mb-10">
            <Link to="/plans" aria-label={c.back} className="h-9 w-9 -ml-2 inline-flex items-center justify-center rounded-full hover:bg-secondary"><ArrowLeft className="h-4 w-4" /></Link>
            <span className="h-9 w-9 rounded-full bg-[#0F372B] inline-flex items-center justify-center font-display text-[15px] leading-none"><span className="text-[#E8392B]">D</span><span className="text-[#EFE7DA]/50 italic">/</span><span className="text-[#EFE7DA] italic">B</span></span>
            <span className="font-body text-sm font-medium">DB FitLife</span>
            {PAYPAL.sandbox && <span className="rounded bg-amber-200 text-amber-900 px-1.5 py-0.5 font-body text-[10px] font-semibold uppercase">Test mode</span>}
          </div>
          <p className="font-body text-sm text-muted-foreground">{c.pay}</p>
          <p className="font-body text-4xl font-semibold tracking-tight mt-1 mb-8">{money(price, lang)}</p>
          <div className="flex gap-4 items-start">
            <img src={img} alt="" className="h-14 w-14 rounded-lg object-contain bg-secondary p-1 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between gap-3 font-body text-sm"><span className="font-medium">{PLAN_NAMES[plan]}</span><span className="font-medium">{money(price, lang)}</span></div>
              <p className="font-body text-xs text-muted-foreground mt-0.5">{c.month} · {c.qty}</p>
              <ul className="mt-2 space-y-0.5">{c.feats[plan].map((f) => <li key={f} className="font-body text-xs text-muted-foreground">✓ {f}</li>)}</ul>
            </div>
          </div>
          <div className="ml-[4.5rem] mt-6 border-t border-border pt-4 space-y-3 font-body text-sm">
            <div className="flex justify-between"><span className="font-medium">{c.subtotal}</span><span>{money(price, lang)}</span></div>
            <div className="flex justify-between border-t border-border pt-3"><span className="font-medium">{c.total}</span><span className="font-semibold">{money(price, lang)}</span></div>
          </div>
          <div className="hidden lg:flex gap-4 mt-24 font-body text-xs text-muted-foreground">
            <span>{c.powered} <b className="font-semibold">PayPal</b></span><Link to="/terms" className="hover:text-foreground">{c.terms}</Link><Link to="/privacy" className="hover:text-foreground">{c.privacy}</Link>
          </div>
        </div>
      </aside>

      {/* right: payment */}
      <main className="bg-card lg:shadow-[-12px_0_30px_-20px_rgba(0,0,0,0.25)] border-t lg:border-t-0 border-border">
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-16 px-5 pt-8 pb-12 lg:pt-20">
          {state === "done" ? (
            <div className="text-center py-10">
              <CheckCircle2 className="h-14 w-14 mx-auto text-[hsl(var(--vermilion))] mb-4" />
              <h1 className="font-display text-4xl mb-3">{c.okTitle}</h1>
              <p className="font-body text-sm text-muted-foreground mb-2">{auto === "active" ? c.okActive : auto === "pending" ? c.okPending : c.okText}</p>
              {user ? (
                <Button onClick={() => navigate("/account")} className="mt-6 w-full h-12 rounded-lg bg-primary text-primary-foreground font-body text-sm">{c.open}</Button>
              ) : (
                <>
                  <p className="font-body text-sm mb-6">{c.okAccount.replace("{email}", email.trim())}</p>
                  <Button onClick={() => setAuthOpen(true)} className="w-full h-12 rounded-lg bg-[hsl(var(--vermilion))] text-white hover:bg-[hsl(var(--vermilion)/0.9)] font-body text-sm">{c.create}</Button>
                </>
              )}
            </div>
          ) : (
            <>
              <h2 className="font-body text-base font-semibold mb-3">{c.contact}</h2>
              <label className="block font-body text-sm text-muted-foreground mb-1.5">{c.email}</label>
              <Input type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 rounded-lg bg-background mb-4" />
              <label className="block font-body text-sm text-muted-foreground mb-1.5">{c.name}</label>
              <Input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="h-11 rounded-lg bg-background mb-7" />

              <h2 className="font-body text-base font-semibold mb-3">{c.method}</h2>
              {PAYPAL.sandbox && <p className="mb-3 font-body text-xs text-amber-700">{c.test}</p>}
              {!ok && <p className="mb-3 font-body text-xs text-muted-foreground">{c.fill}</p>}
              {state === "loading" && <p className="font-body text-xs text-muted-foreground inline-flex items-center gap-2 mb-2"><Loader2 className="h-4 w-4 animate-spin" /> {c.loading}</p>}
              {state === "error" && <div role="alert" className="font-body text-sm text-destructive bg-destructive/10 rounded-lg px-4 py-3 mb-3">{c.err}{detail && <span className="block mt-1 text-[11px] opacity-80 break-all">PayPal: {detail}</span>}</div>}
              <div className={`transition-opacity ${ok ? "" : "opacity-50"}`}><div ref={ref} className="min-h-[110px]" /></div>
              <p className="mt-4 font-body text-xs text-muted-foreground inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" /> {c.secure}</p>
              <p className="mt-2 font-body text-xs text-muted-foreground inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" /> Visa · Mastercard · PayPal</p>
              {po && (
                <>
                  <div className="flex items-center gap-3 my-6 font-body text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />{c.po.or}<span className="h-px flex-1 bg-border" /></div>
                  <div className="rounded-xl border border-border bg-background p-4">
                    <div className="flex items-baseline justify-between gap-3 font-body">
                      <span className="text-sm font-semibold">{c.po.title.replace("{m}", String(po.months))}</span>
                      <span className="text-lg font-semibold">{money(po.price, lang)}</span>
                    </div>
                    {price * po.months > po.price && <p className="font-body text-xs text-[hsl(var(--vermilion))] mt-0.5 text-right">{c.po.save.replace("{s}", money(price * po.months - po.price, lang))}</p>}
                    <p className="font-body text-xs text-muted-foreground mt-2 leading-relaxed">{c.po.text}</p>
                    {!ok && <p className="mt-2 font-body text-xs text-muted-foreground">{c.fill}</p>}
                    <Button type="button" onClick={payPayoneer} disabled={!ok} className="mt-3 w-full h-12 rounded-lg bg-primary text-primary-foreground font-body text-sm inline-flex items-center justify-center gap-2"><CreditCard className="h-4 w-4" /> {c.po.btn} <ExternalLink className="h-3.5 w-3.5 opacity-70" /></Button>
                    {poSent && <p role="status" className="mt-3 font-body text-xs text-foreground bg-secondary rounded-lg px-3 py-2">{c.po.sent}</p>}
                  </div>
                </>
              )}
              <div className="flex lg:hidden gap-4 mt-8 font-body text-xs text-muted-foreground">
                <span>{c.powered} <b className="font-semibold">PayPal</b></span><Link to="/terms">{c.terms}</Link><Link to="/privacy">{c.privacy}</Link>
              </div>
            </>
          )}
        </div>
      </main>
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} defaultMode="register" lang={lang} onLangChange={setLang} defaultEmail={email.trim()} defaultName={name.trim()} />
    </div>
  );
};

export default Checkout;
