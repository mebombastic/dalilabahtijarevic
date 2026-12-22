import { useState, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RESULTS_NOTE } from "@/data/disclaimer";
import { Check, X, Crown, Dumbbell, ArrowRight, Calculator, Clock, MapPin, Target, MessageCircle, ChevronDown, ShieldCheck, Zap, RefreshCcw, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/components/AuthDialog";
import { CookieBanner } from "@/components/CookieBanner";
import { SectionLabel, SiteFooter, SiteHeader, useHashScroll } from "@/components/SiteChrome";
import { Words } from "@/components/Words";
import { useReveal } from "@/hooks/use-reveal";
import { useLang } from "@/i18n";
import { useAuth, userPlan, isActive, type PlanId } from "@/hooks/use-auth";
import { PAYONEER, PRICES } from "@/data/payments";
import { openCardPayment, reportStarted } from "@/lib/cardPay";
import { PLANS_TEXT } from "@/data/plansText";
import workoutEn from "@/assets/plans/workout-en.webp";
import workoutDe from "@/assets/plans/workout-de.webp";
import workoutSr from "@/assets/plans/workout-sr.webp";
import calcEn from "@/assets/plans/calc-en.webp";
import calcDe from "@/assets/plans/calc-de.webp";
import calcSr from "@/assets/plans/calc-sr.webp";
import nutritionEn from "@/assets/plans/nutrition-en.webp";
import nutritionDe from "@/assets/plans/nutrition-de.webp";
import nutritionSr from "@/assets/plans/nutrition-sr.webp";
import checkinEn from "@/assets/plans/checkin-en.webp";
import checkinDe from "@/assets/plans/checkin-de.webp";
import checkinSr from "@/assets/plans/checkin-sr.webp";
import guideEn from "@/assets/plans/guide-en.webp";
import guideDe from "@/assets/plans/guide-de.webp";
import guideSr from "@/assets/plans/guide-sr.webp";
import habitsEn from "@/assets/plans/habits-en.webp";
import habitsDe from "@/assets/plans/habits-de.webp";
import habitsSr from "@/assets/plans/habits-sr.webp";
import homeEn from "@/assets/plans/home-en.webp";
import homeDe from "@/assets/plans/home-de.webp";
import homeSr from "@/assets/plans/home-sr.webp";
import homevipEn from "@/assets/plans/homevip-en.webp";
import homevipDe from "@/assets/plans/homevip-de.webp";
import homevipSr from "@/assets/plans/homevip-sr.webp";
import workoutSq from "@/assets/plans/workout-sq.webp";
import calcSq from "@/assets/plans/calc-sq.webp";
import nutritionSq from "@/assets/plans/nutrition-sq.webp";
import checkinSq from "@/assets/plans/checkin-sq.webp";
import guideSq from "@/assets/plans/guide-sq.webp";
import habitsSq from "@/assets/plans/habits-sq.webp";
import homeSq from "@/assets/plans/home-sq.webp";
import homevipSq from "@/assets/plans/homevip-sq.webp";

export const SCREENS: Record<string, Record<"en" | "de" | "sr" | "sq", string>> = { home: { en: homeEn, de: homeDe, sr: homeSr, sq: homeSq }, homevip: { en: homevipEn, de: homevipDe, sr: homevipSr, sq: homevipSq }, workout: { en: workoutEn, de: workoutDe, sr: workoutSr, sq: workoutSq }, calc: { en: calcEn, de: calcDe, sr: calcSr, sq: calcSq }, nutrition: { en: nutritionEn, de: nutritionDe, sr: nutritionSr, sq: nutritionSq }, checkin: { en: checkinEn, de: checkinDe, sr: checkinSr, sq: checkinSq }, guide: { en: guideEn, de: guideDe, sr: guideSr, sq: guideSq }, habits: { en: habitsEn, de: habitsDe, sr: habitsSr, sq: habitsSq } };

/** A tilted phone showing a real screen of the member area, on a coloured tile. */
export const PhoneTile = ({ screens, tone }: { screens: string[]; tone: "red" | "green" }) => (
  <div className={`relative h-56 md:h-60 overflow-hidden rounded-[1.4rem] ${tone === "red"
    ? "bg-[radial-gradient(80%_90%_at_70%_20%,hsl(5_80%_52%),hsl(355_70%_30%)_55%,hsl(350_60%_12%))]"
    : "bg-[radial-gradient(80%_90%_at_70%_20%,hsl(155_55%_32%),hsl(162_57%_14%)_55%,hsl(165_50%_6%))]"}`}>
    <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_30%_100%,rgba(255,255,255,0.12),transparent)]" />
    {screens.map((src, i) => (
      <div key={i} className="absolute w-[8.6rem] md:w-[9.2rem] rounded-[1.6rem] bg-[#0b0b0b] p-[5px] shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
        style={screens.length === 1 ? { left: "50%", top: 22, transform: "translateX(-46%) rotate(-9deg)" } : { left: i === 0 ? "14%" : "50%", top: i === 0 ? 34 : 16, transform: `rotate(${i === 0 ? -10 : 6}deg)`, zIndex: i }}>
        <div className="relative h-[17rem] overflow-hidden rounded-[1.3rem] bg-[#163028]">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 h-3 w-11 rounded-full bg-[#0b0b0b] z-10" />
          <img src={src} alt="" loading="lazy" className="w-full" />
        </div>
      </div>
    ))}
  </div>
);

const Plans = () => {
  const { lang, setLang, t } = useLang();
  const p = PLANS_TEXT[lang];
  const { user } = useAuth();
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"register" | "login">("register");
  const [plan, setPlan] = useState<PlanId>("Strong-and-Toned");
  const [allQ, setAllQ] = useState(false);
  const openAuth = (mode: "register" | "login", pl?: PlanId) => { if (pl) setPlan(pl); setAuthMode(mode); setAuthOpen(true); };
  useReveal();
  useHashScroll();
  const mine = user && isActive(user) ? userPlan(user) : null;
  const money = (n: number) => n.toLocaleString(lang === "en" ? "en" : "de", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  const PACK = { en: "{t} for {m} months, paid once", de: "{t} für {m} Monate, einmal bezahlt", sr: "{t} za {m} meseci, plaća se jednom", sq: "{t} për {m} muaj, paguhet një herë" }[lang];
  const packLine = (id: PlanId) => { const k = PAYONEER[id]; return k ? PACK.replace("{t}", money(k.price)).replace("{m}", String(k.months)) : ""; };
  /** One tap: the card payment opens, and this tab shows what to do next. */
  const goPay = (e: MouseEvent, id: PlanId) => {
    const po = PAYONEER[id]; if (!po) return;
    e.preventDefault();
    openCardPayment(po.link);
    if (user) reportStarted(id, user.email || "");
    navigate(`/checkout?plan=${id}&sent=1`);
  };
  const packPrice = (id: PlanId) => money(PAYONEER[id]?.price ?? PRICES[id]);

  const cards = [
    { id: "Strong-and-Toned" as PlanId, name: "Strong &", em: "Toned", tag: t.plans.strongTag, badge: p.popular, forYou: p.strongFor, feats: p.strong, no: p.strongNo, icon: Dumbbell, dark: false, screens: [SCREENS.home[lang]], tone: "red" as const },
    { id: "VIP-1-1" as PlanId, name: "VIP", em: "1:1", tag: t.plans.vipTag, badge: p.best, forYou: p.vipFor, feats: p.vip, no: [] as string[], icon: Crown, dark: true, screens: [SCREENS.calc[lang], SCREENS.homevip[lang]], tone: "green" as const },
  ];
  const trustIcons = [ShieldCheck, Zap, RefreshCcw, Globe];
  const lifeIcons = [Clock, MapPin, Target, MessageCircle];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader onAuth={openAuth} />

      {/* Hero */}
      <section className="pt-28 md:pt-40 pb-10 text-center">
        <div className="container mx-auto" key={lang}>
          <div className="animate-blur-up"><SectionLabel>{t.plans.label}</SectionLabel></div>
          <h1 className="words-in font-display text-5xl sm:text-6xl md:text-7xl leading-[0.95]">
            <Words text={p.h1a} start={0.1} /> <em className="font-normal"><Words text={p.h1b} className="gold-text" start={0.25} /></em>
          </h1>
          <p className="animate-blur-up font-body text-muted-foreground max-w-xl mx-auto mt-6 leading-relaxed" style={{ animationDelay: "0.5s" }}>{p.intro}</p>
          <div className="animate-blur-up mt-7 flex flex-wrap justify-center gap-2" style={{ animationDelay: "0.65s" }}>
            {p.trust.map((x, i) => { const I = trustIcons[i]; return (
              <span key={x} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-body text-[11px]"><I className="h-3.5 w-3.5 text-[hsl(var(--vermilion))]" /> {x}</span>
            ); })}
          </div>
        </div>
      </section>

      {/* Plan cards */}
      <section id="choose" className="pb-16 scroll-mt-24">
        <div className="container mx-auto grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl">
          {cards.map((c, i) => {
            const Icon = c.icon;
            const isMine = mine === c.id;
            return (
              <article key={c.id} data-reveal data-reveal-delay={String(i + 1)}
                className={`relative rounded-[2rem] overflow-hidden flex flex-col border p-3 ${c.dark ? "bg-stage text-[hsl(37_40%_90%)] border-transparent shadow-gold" : "bg-card border-border"}`}>
                <span className={`absolute top-6 right-6 z-10 rounded-full px-3 py-1 font-body text-[9px] tracking-luxe uppercase ${c.dark ? "bg-vermilion text-white" : "bg-white/90 text-[hsl(var(--vermilion))]"}`}>{c.badge}</span>
                <PhoneTile screens={c.screens} tone={c.tone} />
                <div className="px-4 pt-6 pb-4 md:px-6 md:pb-6 flex-1 flex flex-col">
                  <div className={`font-body text-[10px] tracking-luxe uppercase mb-2 inline-flex items-center gap-2 ${c.dark ? "text-[hsl(var(--vermilion))]" : "text-gold"}`}><Icon className="h-3.5 w-3.5" /> {c.tag}</div>
                  <h2 className="font-display text-5xl leading-none mb-4">{c.name} <em className={c.dark ? "text-[hsl(var(--vermilion))]" : "gold-text"}>{c.em}</em></h2>
                  <p className="font-body"><span className="font-display text-4xl">{money(PRICES[c.id])}</span> <span className={`text-sm ${c.dark ? "text-[hsl(37_40%_90%/0.7)]" : "text-muted-foreground"}`}>{p.perMonth}</span></p>
                  <p className={`font-body text-xs mt-1 mb-6 ${c.dark ? "text-[hsl(37_40%_90%/0.6)]" : "text-muted-foreground"}`}>{packLine(c.id)}</p>
                  <div className={`mb-6 rounded-2xl p-4 ${c.dark ? "bg-[hsl(37_40%_90%/0.06)]" : "bg-secondary/60"}`}>
                    <div className="font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))] mb-2">{p.forYou}</div>
                    <ul className="space-y-1.5">{c.forYou.map((f) => <li key={f} className="flex gap-2 font-body text-[13px] leading-snug"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--vermilion))]" />{f}</li>)}</ul>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {c.feats.map((f) => (
                      <li key={f} className="flex gap-3 font-body text-sm leading-snug"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[hsl(var(--vermilion))]" /> {f}</li>
                    ))}
                    {c.no.map((f) => (
                      <li key={f} className="flex gap-3 font-body text-sm leading-snug text-muted-foreground/70"><X className="h-4 w-4 shrink-0 mt-0.5" /> <span className="line-through decoration-1">{f}</span></li>
                    ))}
                  </ul>
                  {c.dark && (
                    <div className="relative mb-8 rounded-2xl border border-[hsl(var(--vermilion)/0.5)] bg-[hsl(37_40%_90%/0.06)] p-5 overflow-hidden">
                      <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[radial-gradient(closest-side,hsl(var(--vermilion)/0.35),transparent)]" />
                      <div className="relative flex items-center gap-3 mb-3">
                        <span className="h-10 w-10 shrink-0 rounded-xl bg-vermilion text-white flex items-center justify-center"><Calculator className="h-5 w-5" /></span>
                        <div>
                          <div className="font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{t.plans.tool.tag}</div>
                          <div className="font-display text-2xl leading-tight">{t.plans.tool.name}</div>
                        </div>
                      </div>
                      <p className="relative font-body text-[13px] leading-relaxed text-[hsl(37_40%_90%/0.8)] mb-3">{t.plans.tool.text}</p>
                      <div className="relative flex flex-wrap gap-1.5">
                        {t.plans.tool.chips.map((x) => <span key={x} className="rounded-full border border-[hsl(37_40%_90%/0.25)] px-2.5 py-1 font-body text-[9px] tracking-wide-2 uppercase">{x}</span>)}
                      </div>
                    </div>
                  )}
                  <div className="mt-auto">
                    {isMine ? (
                      <Button asChild className="w-full h-12 rounded-full bg-vermilion text-white hover:bg-vermilion/90 font-body text-[11px] tracking-luxe uppercase">
                        <Link to="/account">{t.plans.goAccount} <ArrowRight className="ml-2 h-3.5 w-3.5" /></Link>
                      </Button>
                    ) : (
                      <Button asChild className={`w-full h-12 rounded-full font-body text-[11px] tracking-luxe uppercase ${c.dark ? "bg-vermilion text-white hover:bg-vermilion/90" : "bg-primary text-primary-foreground"}`}>
                        <a href={PAYONEER[c.id]?.link ?? `/checkout?plan=${c.id}`} onClick={(e) => goPay(e, c.id)}>{t.plans.join} · {packPrice(c.id)} <ArrowRight className="ml-2 h-3.5 w-3.5" /></a>
                      </Button>
                    )}
                    {!isMine && <p className={`text-center font-body text-[11px] mt-3 ${c.dark ? "text-[hsl(37_40%_90%/0.6)]" : "text-muted-foreground"}`}>{p.note}</p>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>


      <p className="container mx-auto max-w-3xl -mt-8 mb-14 text-center font-body text-[11px] leading-relaxed text-muted-foreground">{RESULTS_NOTE[lang]}</p>

      {/* Look inside: real screens, swipe */}
      <section className="pb-16">
        <div className="container mx-auto max-w-5xl">
          <h2 className="font-display text-4xl md:text-5xl leading-tight mb-3" data-reveal>{p.insideTitle} <em className="gold-text">{p.insideEm}</em></h2>
          <p className="font-body text-sm text-muted-foreground mb-7 max-w-xl" data-reveal>{p.insideSub}</p>
        </div>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ paddingInline: "max(1rem, calc((100vw - 64rem) / 2 + 1rem))", scrollPaddingInline: "max(1rem, calc((100vw - 64rem) / 2 + 1rem))" }}>
          {p.inside.map(([k, h, x, tag], i) => (
            <div key={k} className="snap-start shrink-0 w-[78%] sm:w-[19rem]">
              <PhoneTile screens={[SCREENS[k][lang]]} tone={i % 2 === 0 ? "green" : "red"} />
              <div className="pt-4 px-1">
                <h3 className="font-display text-2xl leading-tight flex items-center gap-2">{h}{tag && <span className="rounded-full bg-vermilion text-white px-2 py-0.5 font-body text-[9px] tracking-luxe">{tag}</span>}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-1">{x}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-stage text-[hsl(37_40%_90%)] py-14">
        <div className="container mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-y-8" data-reveal>
          {p.stats.map(([n, l], i) => (
            <div key={l} className={`text-center px-3 ${i % 2 === 1 ? "border-l border-[hsl(37_40%_90%/0.15)]" : ""} ${i === 2 ? "md:border-l" : ""}`}>
              <div className="font-display text-5xl md:text-6xl leading-none">{n}</div>
              <div className="font-body text-[10px] tracking-luxe uppercase text-[hsl(var(--vermilion))] mt-3 leading-relaxed">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Compare */}
      <section className="pt-16 md:pt-20">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-8" data-reveal>{p.compareTitle}</h2>
          <div className="rounded-3xl border border-border bg-card overflow-hidden" data-reveal>
            <div className="grid grid-cols-[1fr_5.5rem_5.5rem] sm:grid-cols-[1fr_8rem_8rem] items-end">
              <div />
              <div className="text-center py-4 font-display text-lg sm:text-xl leading-tight">Strong &amp; <em className="gold-text">Toned</em></div>
              <div className="text-center py-4 font-display text-lg sm:text-xl bg-primary text-[hsl(37_40%_90%)] rounded-t-2xl">VIP <em className="text-[hsl(var(--vermilion))]">1:1</em></div>
            </div>
            {p.compare.map(([l, a, b]) => (
              <div key={l} className="grid grid-cols-[1fr_5.5rem_5.5rem] sm:grid-cols-[1fr_8rem_8rem] border-t border-border">
                <div className="py-3.5 pl-5 pr-2 font-body text-[13px] sm:text-sm">{l}</div>
                <div className="flex items-center justify-center">{a ? <Check className="h-4 w-4 text-[hsl(var(--vermilion))]" /> : <X className="h-4 w-4 text-muted-foreground/50" />}</div>
                <div className="flex items-center justify-center bg-primary"><Check className="h-4 w-4 text-[hsl(var(--vermilion))]" /></div>
              </div>
            ))}
            <div className="grid grid-cols-[1fr_5.5rem_5.5rem] sm:grid-cols-[1fr_8rem_8rem] border-t border-border">
              <div className="py-4 pl-5 pr-2 font-body text-[13px] sm:text-sm font-medium">{p.priceRow}</div>
              <div className="flex items-center justify-center font-display text-lg sm:text-xl">{money(PRICES["Strong-and-Toned"])}</div>
              <div className="flex items-center justify-center font-display text-lg sm:text-xl bg-primary text-[hsl(37_40%_90%)] rounded-b-2xl">{money(PRICES["VIP-1-1"])}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Made for real life */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-5xl">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-10" data-reveal>{p.lifeTitle}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {p.life.map(([h, x], i) => { const I = lifeIcons[i]; return (
              <div key={h} data-reveal className="rounded-3xl border border-border bg-card p-6 md:p-7">
                <span className="h-11 w-11 rounded-2xl bg-primary text-primary-foreground inline-flex items-center justify-center mb-4"><I className="h-5 w-5" /></span>
                <h3 className="font-display text-2xl leading-tight mb-2">{h}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{x}</p>
              </div>
            ); })}
          </div>

          {/* How joining works */}
          <div className="mt-10 rounded-3xl border border-border bg-card p-7 md:p-9" data-reveal>
            <div className="font-body text-[10px] tracking-luxe uppercase text-gold mb-5">{p.stepsTitle}</div>
            <ol className="grid md:grid-cols-3 gap-5">
              {p.steps.map((s, i) => (
                <li key={s} className="flex gap-4 items-start">
                  <span className="h-10 w-10 shrink-0 rounded-full bg-primary text-primary-foreground font-display text-xl inline-flex items-center justify-center">{i + 1}</span>
                  <span className="font-body text-sm leading-relaxed pt-2">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-16 md:pb-20">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-display text-4xl md:text-5xl text-center mb-8" data-reveal>{p.faqTitle}</h2>
          <div className="divide-y divide-border border-y border-border">
            {(allQ ? p.faq : p.faq.slice(0, 5)).map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-body text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                  {q}<ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-3 pr-8">{a}</p>
              </details>
            ))}
          </div>
          {!allQ && p.faq.length > 5 && (
            <button onClick={() => setAllQ(true)} className="mx-auto mt-6 flex items-center gap-1.5 font-body text-sm underline underline-offset-4">{p.moreQ} <ChevronDown className="h-4 w-4" /></button>
          )}
        </div>
      </section>

      {/* Start today */}
      <section className="bg-stage text-[hsl(37_40%_90%)] py-16 md:py-20 text-center">
        <div className="container mx-auto max-w-2xl" data-reveal>
          <h2 className="font-display text-5xl md:text-6xl leading-[1]"><em className="text-[hsl(var(--vermilion))]">{p.finalA}</em><br />{p.finalB}</h2>
          <p className="font-body text-sm text-[hsl(37_40%_90%/0.75)] mt-5 mb-8">{p.finalSub}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a href={PAYONEER["Strong-and-Toned"]?.link} onClick={(e) => goPay(e, "Strong-and-Toned")} className="rounded-full border border-[hsl(37_40%_90%/0.35)] px-6 py-3.5 font-body text-[11px] tracking-luxe uppercase hover:bg-[hsl(37_40%_90%/0.08)]">Strong &amp; Toned · {packPrice("Strong-and-Toned")}</a>
            <a href={PAYONEER["VIP-1-1"]?.link} onClick={(e) => goPay(e, "VIP-1-1")} className="rounded-full bg-vermilion text-white px-6 py-3.5 font-body text-[11px] tracking-luxe uppercase">VIP 1:1 · {packPrice("VIP-1-1")}</a>
          </div>
        </div>
      </section>

      {/* Sticky button on phones */}
      {!mine && (
        <div className="md:hidden fixed bottom-4 inset-x-4 z-40">
          <a href="#choose" className="flex h-13 py-4 items-center justify-center gap-2 rounded-full bg-vermilion text-white shadow-[0_12px_30px_rgba(232,57,43,0.4)] font-body text-[11px] tracking-luxe uppercase">
            {p.sticky} <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      <SiteFooter onAuth={openAuth} />
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} defaultMode={authMode} defaultPlan={plan} lang={lang} onLangChange={setLang} />
      <CookieBanner lang={lang} />
    </div>
  );
};

export default Plans;
