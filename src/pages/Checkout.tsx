import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Instagram, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/components/AuthDialog";
import { useLang } from "@/i18n";
import { useAuth, PLAN_NAMES, type PlanId } from "@/hooks/use-auth";
import { PRICES } from "@/data/payments";
import { IG_DM } from "@/data/catalog";
import { openInstagramApp } from "@/lib/instagram";
import { PhoneTile, SCREENS } from "@/pages/Plans";

const T = {
  en: { month: "Monthly membership", qty: "1 month", subtotal: "Subtotal", total: "Total", terms: "Terms", privacy: "Privacy", back: "Back to plans",
    feats: { "Strong-and-Toned": ["Personal training plan for 4 weeks", "Calories, protein and meal ideas", "Workout log and progress"], "VIP-1-1": ["Everything in Strong & Toned", "Smart Plate calculator", "Weekly check-in with Dalila"] },
    title: "How to join", sub: "Card payment on the website is coming soon. Until then, you join with a message:", steps: ["Message me on Instagram and tell me your plan: {plan}", "We agree on the payment, I send you all the details", "I unlock your plan the same day"], ig: "Message me on Instagram", acct: "Create your account now", acctSub: "Create your account with the email you send me, so I can unlock your plan right away.", open: "Open my account" },
  de: { month: "Monatliche Mitgliedschaft", qty: "1 Monat", subtotal: "Zwischensumme", total: "Gesamt", terms: "AGB", privacy: "Datenschutz", back: "Zurück zu den Plänen",
    feats: { "Strong-and-Toned": ["Persönlicher Trainingsplan für 4 Wochen", "Kalorien, Eiweiß und Mahlzeiten", "Trainingslog und Fortschritt"], "VIP-1-1": ["Alles aus Strong & Toned", "Smart-Plate-Rechner", "Wöchentlicher Check-in mit Dalila"] },
    title: "So wirst du Mitglied", sub: "Kartenzahlung auf der Website kommt bald. Bis dahin meldest du dich per Nachricht an:", steps: ["Schreib mir auf Instagram, welchen Plan du willst: {plan}", "Wir klären die Zahlung, ich schicke dir alle Details", "Ich schalte deinen Plan noch am selben Tag frei"], ig: "Schreib mir auf Instagram", acct: "Jetzt Konto erstellen", acctSub: "Erstelle dein Konto mit der E-Mail, die du mir schickst, dann schalte ich deinen Plan sofort frei.", open: "Mein Konto öffnen" },
  sr: { month: "Mesečno članstvo", qty: "1 mesec", subtotal: "Međuzbir", total: "Ukupno", terms: "Uslovi", privacy: "Privatnost", back: "Nazad na planove",
    feats: { "Strong-and-Toned": ["Lični plan treninga za 4 nedelje", "Kalorije, proteini i ideje za obroke", "Evidencija treninga i napredak"], "VIP-1-1": ["Sve iz Strong & Toned", "Smart Plate kalkulator", "Nedeljni check-in sa Dalilom"] },
    title: "Kako da se učlaniš", sub: "Plaćanje karticom na sajtu stiže uskoro. Do tada se učlaniš preko poruke:", steps: ["Piši mi na Instagram i napiši koji plan želiš: {plan}", "Dogovorimo plaćanje, pošaljem ti sve podatke", "Otključam ti plan isti dan"], ig: "Piši mi na Instagram", acct: "Napravi nalog odmah", acctSub: "Napravi nalog sa emailom koji mi pošalješ, pa ti plan otključam odmah.", open: "Otvori moj nalog" },
  sq: { month: "Anëtarësim mujor", qty: "1 muaj", subtotal: "Nëntotali", total: "Totali", terms: "Kushtet", privacy: "Privatësia", back: "Kthehu te planet",
    feats: { "Strong-and-Toned": ["Plan personal stërvitjeje për 4 javë", "Kalori, proteina dhe ide për vakte", "Regjistrim stërvitjesh dhe progres"], "VIP-1-1": ["Gjithçka nga Strong & Toned", "Kalkulatori Smart Plate", "Check-in javor me Dalilën"] },
    title: "Si të anëtarësohesh", sub: "Pagesa me kartë në faqe vjen së shpejti. Deri atëherë anëtarësohesh me mesazh:", steps: ["Më shkruaj në Instagram cilin plan dëshiron: {plan}", "Biem dakord për pagesën, të dërgoj të gjitha të dhënat", "Ta hap planin në të njëjtën ditë"], ig: "Më shkruaj në Instagram", acct: "Krijo llogari tani", acctSub: "Krijo llogari me emailin që më dërgon, dhe ta hap planin menjëherë.", open: "Hap llogarinë time" },
};

const money = (n: number, lang: string) => n.toLocaleString(lang === "en" ? "en" : "de", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

const Checkout = () => {
  const { lang, setLang } = useLang();
  const c = T[lang];
  const [params] = useSearchParams();
  const plan: PlanId = params.get("plan") === "Strong-and-Toned" ? "Strong-and-Toned" : "VIP-1-1";
  const price = PRICES[plan];
  const { user } = useAuth();
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const vipPlan = plan === "VIP-1-1";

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
          <div className="mb-6"><PhoneTile screens={vipPlan ? [SCREENS.calc[lang], SCREENS.homevip[lang]] : [SCREENS.home[lang]]} tone={vipPlan ? "green" : "red"} /></div>
          <p className="font-body text-sm text-muted-foreground">{PLAN_NAMES[plan]}</p>
          <p className="font-body text-4xl font-semibold tracking-tight mt-1 mb-8">{money(price, lang)}</p>
          <div className="flex gap-4 items-start">
            <span className={`h-14 w-14 rounded-lg shrink-0 inline-flex items-center justify-center font-display text-lg text-white ${vipPlan ? "bg-[hsl(162_57%_18%)]" : "bg-[hsl(var(--vermilion))]"}`}>{vipPlan ? "VIP" : "S&T"}</span>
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
            <Link to="/terms" className="hover:text-foreground">{c.terms}</Link><Link to="/privacy" className="hover:text-foreground">{c.privacy}</Link>
          </div>
        </div>
      </aside>

      {/* right: how to join (no online payment for now) */}
      <main className="bg-card lg:shadow-[-12px_0_30px_-20px_rgba(0,0,0,0.25)] border-t lg:border-t-0 border-border">
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-16 px-5 pt-8 pb-12 lg:pt-20">
          <h1 className="font-display text-4xl leading-tight">{c.title}</h1>
          <p className="font-body text-sm text-muted-foreground mt-2">{c.sub}</p>
          <ol className="mt-6 space-y-4">
            {c.steps.map((st, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className="h-8 w-8 shrink-0 rounded-full bg-[hsl(var(--vermilion))] text-white inline-flex items-center justify-center font-body text-sm font-semibold">{i + 1}</span>
                <span className="font-body text-sm pt-1.5">{st.split("{plan}")[0]}{st.includes("{plan}") && <b className="font-semibold">{PLAN_NAMES[plan]}</b>}{st.split("{plan}")[1]}</span>
              </li>
            ))}
          </ol>
          <a href={IG_DM} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (openInstagramApp()) e.preventDefault(); }}
            className="mt-8 w-full h-12 rounded-xl bg-[hsl(var(--vermilion))] text-white hover:bg-[hsl(var(--vermilion)/0.9)] inline-flex items-center justify-center gap-2 font-body text-sm font-medium">
            <Instagram className="h-4 w-4" /> {c.ig}
          </a>

          <div className="mt-8 rounded-2xl border border-border bg-background p-5">
            {user ? (
              <Button onClick={() => navigate("/account")} variant="outline" className="w-full h-12 rounded-xl font-body text-sm">{c.open}</Button>
            ) : (
              <>
                <p className="font-body text-sm text-muted-foreground mb-4">{c.acctSub}</p>
                <Button onClick={() => setAuthOpen(true)} variant="outline" className="w-full h-12 rounded-xl font-body text-sm gap-2"><UserPlus className="h-4 w-4" /> {c.acct}</Button>
              </>
            )}
          </div>
          <div className="flex lg:hidden gap-4 mt-8 font-body text-xs text-muted-foreground">
            <Link to="/terms">{c.terms}</Link><Link to="/privacy">{c.privacy}</Link>
          </div>
        </div>
      </main>
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} defaultMode="register" lang={lang} onLangChange={setLang} />
    </div>
  );
};

export default Checkout;
