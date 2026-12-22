import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, CreditCard, ExternalLink, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthDialog } from "@/components/AuthDialog";
import { useLang } from "@/i18n";
import { useAuth, PLAN_NAMES, type PlanId } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { PAYONEER, PRICES } from "@/data/payments";
import { SCREENS } from "@/pages/Plans";

const T = {
  en: { pay: "Pay DB FitLife", pack: "{m}-month package", once: "paid once, no automatic renewal", perMonth: "{x} a month", subtotal: "Subtotal", total: "Total due", contact: "Your details", email: "Email", name: "Full name", method: "Payment", fill: "Enter your email and name to pay.", btn: "Pay by card", secure: "Secure card payment. Use the same email as above.", activate: "I activate your plan by hand, usually within 24 hours after the payment arrives.", terms: "Terms", privacy: "Privacy", back: "Back to plans",
    feats: { "Strong-and-Toned": ["Personal training plan, new every 4 weeks", "Calories, protein and meal ideas", "Workout log and progress"], "VIP-1-1": ["Everything in Strong & Toned", "Smart Plate calculator", "Weekly check-in with Dalila"] },
    sentTitle: "Finish the payment", sentText: "The card payment opened in a new window. After the payment arrives, I activate your plan within 24 hours.", sentAccount: "Create your account with {email} so your plan is ready for you.", again: "Open the payment again", create: "Create my account", open: "Open my account" },
  de: { pay: "DB FitLife bezahlen", pack: "{m}-Monats-Paket", once: "einmal bezahlt, keine automatische Verlängerung", perMonth: "{x} pro Monat", subtotal: "Zwischensumme", total: "Gesamtbetrag", contact: "Deine Daten", email: "E-Mail", name: "Vollständiger Name", method: "Zahlung", fill: "Gib E-Mail und Name ein, um zu bezahlen.", btn: "Mit Karte zahlen", secure: "Sichere Kartenzahlung. Nutze dieselbe E-Mail wie oben.", activate: "Ich schalte deinen Plan von Hand frei, meist innerhalb von 24 Stunden nach Zahlungseingang.", terms: "AGB", privacy: "Datenschutz", back: "Zurück zu den Plänen",
    feats: { "Strong-and-Toned": ["Persönlicher Trainingsplan, alle 4 Wochen neu", "Kalorien, Eiweiß und Mahlzeiten", "Trainingslog und Fortschritt"], "VIP-1-1": ["Alles aus Strong & Toned", "Smart-Plate-Rechner", "Wöchentlicher Check-in mit Dalila"] },
    sentTitle: "Schließe die Zahlung ab", sentText: "Die Kartenzahlung wurde in einem neuen Fenster geöffnet. Nach Zahlungseingang schalte ich deinen Plan innerhalb von 24 Stunden frei.", sentAccount: "Erstelle dein Konto mit {email}, damit dein Plan für dich bereit ist.", again: "Zahlung erneut öffnen", create: "Konto erstellen", open: "Mein Konto öffnen" },
  sr: { pay: "Plati DB FitLife", pack: "Paket od {m} meseci", once: "plaća se jednom, bez automatskog produžavanja", perMonth: "{x} mesečno", subtotal: "Međuzbir", total: "Ukupno za plaćanje", contact: "Tvoji podaci", email: "Email", name: "Ime i prezime", method: "Plaćanje", fill: "Upiši email i ime da bi platila.", btn: "Plati karticom", secure: "Sigurno plaćanje karticom. Koristi isti email kao gore.", activate: "Plan ti aktiviram ručno, obično u roku od 24 sata kad uplata stigne.", terms: "Uslovi", privacy: "Privatnost", back: "Nazad na planove",
    feats: { "Strong-and-Toned": ["Lični plan treninga, nov na svake 4 nedelje", "Kalorije, proteini i ideje za obroke", "Evidencija treninga i napredak"], "VIP-1-1": ["Sve iz Strong & Toned", "Smart Plate kalkulator", "Nedeljni check-in sa Dalilom"] },
    sentTitle: "Završi plaćanje", sentText: "Plaćanje karticom se otvorilo u novom prozoru. Kad uplata stigne, plan ti aktiviram u roku od 24 sata.", sentAccount: "Napravi nalog sa {email} da te plan čeka spreman.", again: "Otvori plaćanje ponovo", create: "Napravi nalog", open: "Otvori moj nalog" },
  sq: { pay: "Paguaj DB FitLife", pack: "Paketë {m}-mujore", once: "paguhet një herë, pa rinovim automatik", perMonth: "{x} në muaj", subtotal: "Nëntotali", total: "Totali për pagesë", contact: "Të dhënat e tua", email: "Email", name: "Emri dhe mbiemri", method: "Pagesa", fill: "Shkruaj emailin dhe emrin për të paguar.", btn: "Paguaj me kartë", secure: "Pagesë e sigurt me kartë. Përdor të njëjtin email si më lart.", activate: "Planin ta aktivizoj vetë, zakonisht brenda 24 orëve pasi të arrijë pagesa.", terms: "Kushtet", privacy: "Privatësia", back: "Kthehu te planet",
    feats: { "Strong-and-Toned": ["Plan personal stërvitjeje, i ri çdo 4 javë", "Kalori, proteina dhe ide për vakte", "Regjistrim stërvitjesh dhe progres"], "VIP-1-1": ["Gjithçka nga Strong & Toned", "Kalkulatori Smart Plate", "Check-in javor me Dalilën"] },
    sentTitle: "Përfundo pagesën", sentText: "Pagesa me kartë u hap në një dritare të re. Pasi të arrijë pagesa, planin ta aktivizoj brenda 24 orëve.", sentAccount: "Krijo llogari me {email} që plani të të presë gati.", again: "Hap pagesën përsëri", create: "Krijo llogari", open: "Hap llogarinë time" },
};

const money = (n: number, lang: string) => n.toLocaleString(lang === "en" ? "en" : "de", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const validEmail = (e: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.trim());

const Checkout = () => {
  const { lang, setLang } = useLang();
  const c = T[lang];
  const [params] = useSearchParams();
  const plan: PlanId = params.get("plan") === "Strong-and-Toned" ? "Strong-and-Toned" : "VIP-1-1";
  const po = PAYONEER[plan];
  const { user, refresh } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const ok = validEmail(email) && name.trim().length >= 2;

  useEffect(() => {
    if (user) { setEmail((e) => e || user.email || ""); setName((n) => n || (user.user_metadata?.name as string) || ""); }
  }, [user]);

  const pay = () => {
    if (!po || !ok) return;
    const em = email.trim().toLowerCase(), nm = name.trim(), at = new Date().toISOString();
    window.open(po.link, "_blank", "noopener");
    setSent(true);
    window.scrollTo(0, 0);
    // let Dalila see who went to pay; she activates the plan in Admin once the money arrives
    (supabase.rpc as unknown as (fn: string, args: object) => PromiseLike<unknown>)("record_payment", {
      p_order: `card-${Date.now()}`, p_email: em, p_name: nm, p_plan: plan, p_amount: po.price, p_currency: "EUR", p_status: `CARD_STARTED_${po.months}M`, p_test: false,
    }).then(undefined, () => {});
    if (user) supabase.auth.updateUser({ data: { plan, payment_reported: at, payment: { provider: "payoneer", id: `${po.months} months`, status: "STARTED", amount: po.price, currency: "EUR", plan, payer: em, test: false, at } } }).then(() => refresh(), () => {});
  };

  const img = (plan === "VIP-1-1" ? SCREENS.homevip : SCREENS.home)[lang];
  const total = po ? po.price : PRICES[plan];
  const pack = po ? c.pack.replace("{m}", String(po.months)) : "";

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-2">
      {/* left: summary */}
      <aside className="bg-background lg:flex lg:justify-end">
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:mr-16 px-5 pt-8 pb-8 lg:pt-20">
          <div className="flex items-center gap-3 mb-10">
            <Link to="/plans" aria-label={c.back} className="h-9 w-9 -ml-2 inline-flex items-center justify-center rounded-full hover:bg-secondary"><ArrowLeft className="h-4 w-4" /></Link>
            <span className="h-9 w-9 rounded-full bg-[#0F372B] inline-flex items-center justify-center font-display text-[15px] leading-none"><span className="text-[#E8392B]">D</span><span className="text-[#EFE7DA]/50 italic">/</span><span className="text-[#EFE7DA] italic">B</span></span>
            <span className="font-body text-sm font-medium">DB FitLife</span>
          </div>
          <p className="font-body text-sm text-muted-foreground">{c.pay}</p>
          <p className="font-body text-4xl font-semibold tracking-tight mt-1">{money(total, lang)}</p>
          {po && <p className="font-body text-xs text-muted-foreground mt-1 mb-8">{pack} · {c.perMonth.replace("{x}", money(po.price / po.months, lang))}</p>}
          <div className="flex gap-4 items-start">
            <span className="relative h-[4.6rem] w-[2.6rem] shrink-0 rounded-[0.7rem] bg-[#0b0b0b] p-[3px] shadow-[0_8px_18px_rgba(0,0,0,0.35)] -rotate-6"><img src={img} alt="" className="h-full w-full rounded-[0.5rem] object-cover object-top" /></span>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between gap-3 font-body text-sm"><span className="font-medium">{PLAN_NAMES[plan]}</span><span className="font-medium">{money(total, lang)}</span></div>
              <p className="font-body text-xs text-muted-foreground mt-0.5">{pack} · {c.once}</p>
              <ul className="mt-2 space-y-0.5">{c.feats[plan].map((f) => <li key={f} className="font-body text-xs text-muted-foreground">✓ {f}</li>)}</ul>
            </div>
          </div>
          <div className="ml-[4.5rem] mt-6 border-t border-border pt-4 space-y-3 font-body text-sm">
            <div className="flex justify-between"><span className="font-medium">{c.subtotal}</span><span>{money(total, lang)}</span></div>
            <div className="flex justify-between border-t border-border pt-3"><span className="font-medium">{c.total}</span><span className="font-semibold">{money(total, lang)}</span></div>
          </div>
          <div className="hidden lg:flex gap-4 mt-24 font-body text-xs text-muted-foreground">
            <Link to="/terms" className="hover:text-foreground">{c.terms}</Link><Link to="/privacy" className="hover:text-foreground">{c.privacy}</Link>
          </div>
        </div>
      </aside>

      {/* right: payment */}
      <main className="bg-card lg:shadow-[-12px_0_30px_-20px_rgba(0,0,0,0.25)] border-t lg:border-t-0 border-border">
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-16 px-5 pt-8 pb-12 lg:pt-20">
          {sent && po ? (
            <div className="text-center py-10">
              <CheckCircle2 className="h-14 w-14 mx-auto text-[hsl(var(--vermilion))] mb-4" />
              <h1 className="font-display text-4xl mb-3">{c.sentTitle}</h1>
              <p className="font-body text-sm text-muted-foreground mb-4">{c.sentText}</p>
              <a href={po.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-body text-sm underline underline-offset-4">{c.again} <ExternalLink className="h-3.5 w-3.5" /></a>
              {user ? (
                <Button onClick={() => navigate("/account")} className="mt-8 w-full h-12 rounded-lg bg-primary text-primary-foreground font-body text-sm">{c.open}</Button>
              ) : (
                <>
                  <p className="font-body text-sm mt-8 mb-4">{c.sentAccount.replace("{email}", email.trim())}</p>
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
              {!ok && <p className="mb-3 font-body text-xs text-muted-foreground">{c.fill}</p>}
              <Button type="button" onClick={pay} disabled={!ok || !po} className="w-full h-12 rounded-lg bg-[hsl(var(--vermilion))] text-white hover:bg-[hsl(var(--vermilion)/0.9)] font-body text-sm inline-flex items-center justify-center gap-2"><CreditCard className="h-4 w-4" /> {c.btn} · {money(total, lang)}</Button>
              <p className="mt-4 font-body text-xs text-muted-foreground inline-flex items-start gap-1.5"><Lock className="h-3.5 w-3.5 shrink-0 mt-px" /> {c.secure}</p>
              <p className="mt-2 font-body text-xs text-muted-foreground inline-flex items-start gap-1.5"><ShieldCheck className="h-3.5 w-3.5 shrink-0 mt-px" /> Visa · Mastercard</p>
              <p className="mt-4 font-body text-xs text-muted-foreground leading-relaxed">{c.activate}</p>
              <div className="flex lg:hidden gap-4 mt-8 font-body text-xs text-muted-foreground">
                <Link to="/terms">{c.terms}</Link><Link to="/privacy">{c.privacy}</Link>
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
