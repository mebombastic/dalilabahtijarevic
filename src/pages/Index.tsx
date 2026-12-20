import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Crown, Check, Trophy, Heart, Sparkles, ArrowRight, Camera, Dumbbell, ShieldCheck, UserPlus, ClipboardCheck } from "lucide-react";
import coachPhoto from "@/assets/coach-dalila.webp";
import coachBubble from "@/assets/coach-bubble.webp";
import heroGlow from "@/assets/hero-train-glow.jpg";
import heroGlowWide from "@/assets/hero-train-glow-wide.jpg";
import recordGlow from "@/assets/record-glow.jpg";
import stepCheck from "@/assets/step-check.webp";
import stepFood from "@/assets/step-food.webp";
import stepWorkout from "@/assets/step-workout.webp";
import { DailyRitual } from "@/components/DailyRitual";
import { AuthDialog } from "@/components/AuthDialog";
import { CookieBanner } from "@/components/CookieBanner";
import { SectionLabel, SiteFooter, SiteHeader, useHashScroll } from "@/components/SiteChrome";
import { useReveal } from "@/hooks/use-reveal";
import { useParallax } from "@/hooks/use-parallax";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { Words } from "@/components/Words";
import { useLang } from "@/i18n";
import { PhoneTile, SCREENS } from "@/pages/Plans";
import { IG_DM, IG_PROFILE, getProducts, getRitual } from "@/data/catalog";


// Copy for the redesigned sections (hero chips, numbers, record card).
const NX = {
  en: { chip1: ["2.70 €", "a week, personal plan"], chip2: ["30+", "exercises with a guide"], nums: [["30+", "exercises with a guide and pictures"], ["250+", "foods in Smart Plate"], ["4", "weeks of a personal plan, from your answers"], ["1:1", "weekly check-in with me"], ["15'", "shortest workout, up to 45 minutes"], ["4", "languages: EN, DE, SR, SQ"]], swipe: "Swipe", prodBtn: "Text me for prices", rec: ["Every record", "gets celebrated."], bravo: ["Bravo!", "Workout done."], ex: "Example from the account", streak: "Streak: 5 days in a row" },
  de: { chip1: ["2,70 €", "pro Woche, persönlicher Plan"], chip2: ["30+", "Übungen mit Anleitung"], nums: [["30+", "Übungen mit Anleitung und Bildern"], ["250+", "Lebensmittel in Smart Plate"], ["4", "Wochen persönlicher Plan, aus deinen Antworten"], ["1:1", "wöchentlicher Check-in mit mir"], ["15'", "kürzestes Training, bis 45 Minuten"], ["4", "Sprachen: EN, DE, SR, SQ"]], swipe: "Wischen", prodBtn: "Schreib mir für Preise", rec: ["Jeder Rekord", "wird gefeiert."], bravo: ["Bravo!", "Training geschafft."], ex: "Beispiel aus dem Konto", streak: "Serie: 5 Tage am Stück" },
  sr: { chip1: ["2,70 €", "nedeljno, lični plan"], chip2: ["30+", "vežbi sa uputstvom"], nums: [["30+", "vežbi sa uputstvom i slikama"], ["250+", "namirnica u Smart Plate"], ["4", "nedelje lični plan, po tvojim odgovorima"], ["1:1", "nedeljni check-in sa mnom"], ["15'", "najkraći trening, do 45 minuta"], ["4", "jezika: SR, EN, DE, SQ"]], swipe: "Prevuci", prodBtn: "Piši mi za cene", rec: ["Svaki rekord", "se slavi."], bravo: ["Bravo!", "Trening završen."], ex: "Primer iz naloga", streak: "Niz: 5 dana zaredom" },
  sq: { chip1: ["2,70 €", "në javë, plan personal"], chip2: ["30+", "ushtrime me udhëzim"], nums: [["30+", "ushtrime me udhëzim dhe foto"], ["250+", "ushqime në Smart Plate"], ["4", "javë plan personal, nga përgjigjet e tua"], ["1:1", "check-in javor me mua"], ["15'", "stërvitja më e shkurtër, deri në 45 minuta"], ["4", "gjuhë: SQ, EN, DE, SR"]], swipe: "Rrëshqit", prodBtn: "Më shkruaj për çmimet", rec: ["Çdo rekord", "festohet."], bravo: ["Bravo!", "Stërvitja përfundoi."], ex: "Shembull nga llogaria", streak: "Seri: 5 ditë rresht" },
};
// Method section tabs: what each part of the method gives you.
const MT = {
  en: { tabs: [{ name: "Training", points: ["A plan made from your answers", "Exercises with pictures and a timer", "Missed a day? Your plan moves with you"] }, { name: "Food", points: ["Your calories and protein, worked out for you", "Smart Plate: log your food in seconds", "A protein shake breakfast that keeps you full"] }, { name: "Mindset", points: ["Small daily habits you can tick off", "Weekly check-in with your numbers", "Me by your side, every week"] }] },
  de: { tabs: [{ name: "Training", points: ["Ein Plan aus deinen Antworten", "Übungen mit Bildern und Timer", "Einen Tag verpasst? Dein Plan geht mit"] }, { name: "Ernährung", points: ["Deine Kalorien und dein Protein, für dich berechnet", "Smart Plate: Essen in Sekunden eintragen", "Ein Protein-Shake-Frühstück, das satt macht"] }, { name: "Mindset", points: ["Kleine tägliche Gewohnheiten zum Abhaken", "Wöchentlicher Check-in mit deinen Werten", "Ich an deiner Seite, jede Woche"] }] },
  sr: { tabs: [{ name: "Trening", points: ["Plan po tvojim odgovorima", "Vežbe sa slikama i tajmerom", "Propustila si dan? Plan ide uz tebe"] }, { name: "Ishrana", points: ["Tvoje kalorije i proteini, izračunati za tebe", "Smart Plate: upiši hranu za par sekundi", "Doručak sa proteinskim šejkom koji drži sitost"] }, { name: "Stav", points: ["Male dnevne navike koje štikliraš", "Nedeljni check-in sa tvojim brojevima", "Ja uz tebe, svake nedelje"] }] },
  sq: { tabs: [{ name: "Stërvitja", points: ["Plan nga përgjigjet e tua", "Ushtrime me foto dhe kohëmatës", "E humbe një ditë? Plani shkon me ty"] }, { name: "Ushqimi", points: ["Kaloritë dhe proteinat e tua, të llogaritura për ty", "Smart Plate: shëno ushqimin në pak sekonda", "Mëngjes me shejk proteinik që të mban të ngopur"] }, { name: "Qëndrimi", points: ["Zakone të vogla ditore që i shënon", "Check-in javor me numrat e tu", "Unë pranë teje, çdo javë"] }] },
};
const methodShots = [stepWorkout, stepFood, stepCheck];
const stepShots = [stepCheck, stepFood, stepWorkout];
const stepTone = ["bg-stage text-[hsl(37_40%_90%)]", "bg-vermilion text-white", "bg-secondary text-foreground"];
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const PV = {
  en: { btn: "See the plans", label: "Plans", h2a: "Choose", h2b: "your plan", sub: "A personal plan for training and food, made from your answers. Unlocks right after payment.", month: "per month", week: "about {x} a week", strong: "Your plan, workouts with pictures, calories and habits.", vip: "Everything in Strong & Toned, plus me personally, every week.", all: "See all plans", bar: "Plans from 2.70 € a week" },
  de: { btn: "Pläne ansehen", label: "Pläne", h2a: "Wähl", h2b: "deinen Plan", sub: "Ein persönlicher Trainings- und Ernährungsplan aus deinen Antworten. Sofort nach der Zahlung freigeschaltet.", month: "monatlich", week: "etwa {x} pro Woche", strong: "Dein Plan, Übungen mit Bildern, Kalorien und Gewohnheiten.", vip: "Alles aus Strong & Toned, plus ich persönlich, jede Woche.", all: "Alle Pläne ansehen", bar: "Pläne ab 2,70 € pro Woche" },
  sr: { btn: "Pogledaj planove", label: "Planovi", h2a: "Izaberi", h2b: "svoj plan", sub: "Lični plan treninga i ishrane, napravljen od tvojih odgovora. Otključava se odmah posle uplate.", month: "mesečno", week: "oko {x} nedeljno", strong: "Tvoj plan, vežbe sa slikama, kalorije i navike.", vip: "Sve iz Strong & Toned, plus ja lično, svake nedelje.", all: "Pogledaj sve planove", bar: "Planovi od 2,70 € nedeljno" },
  sq: { btn: "Shiko planet", label: "Planet", h2a: "Zgjidh", h2b: "planin tënd", sub: "Plan personal stërvitjeje dhe ushqimi, i krijuar nga përgjigjet e tua. Hapet menjëherë pas pagesës.", month: "në muaj", week: "rreth {x} në javë", strong: "Plani yt, ushtrime me foto, kalori dhe zakone.", vip: "Gjithçka nga Strong & Toned, plus unë personalisht, çdo javë.", all: "Shiko të gjitha planet", bar: "Planet nga 2,70 € në javë" },
};

const PV2 = {
  en: { strip: "Personal plans from 2.70 € a week", see: "See", fab: "Plans", card: "Your personal plan", month: "/ month", pocket: ["Your coach", "in your pocket"], feats: ["Training plan made from your answers", "Calories, protein and Smart Plate", "Weekly check-in with me"], from: "from 11.70 € a month" },
  de: { strip: "Persönliche Pläne ab 2,70 € pro Woche", see: "Ansehen", fab: "Pläne", card: "Dein persönlicher Plan", month: "/ Monat", pocket: ["Deine Trainerin", "in der Tasche"], feats: ["Trainingsplan aus deinen Antworten", "Kalorien, Protein und Smart Plate", "Wöchentlicher Check-in mit mir"], from: "ab 11,70 € pro Monat" },
  sr: { strip: "Lični planovi od 2,70 € nedeljno", see: "Pogledaj", fab: "Planovi", card: "Tvoj lični plan", month: "/ mesečno", pocket: ["Tvoj trener", "u džepu"], feats: ["Plan treninga napravljen od tvojih odgovora", "Kalorije, proteini i Smart Plate", "Nedeljni check-in sa mnom"], from: "od 11,70 € mesečno" },
  sq: { strip: "Plane personale nga 2,70 € në javë", see: "Shiko", fab: "Planet", card: "Plani yt personal", month: "/ në muaj", pocket: ["Trajnerja jote", "në xhep"], feats: ["Plan stërvitjeje i krijuar nga përgjigjet e tua", "Kalori, proteina dhe Smart Plate", "Check-in javor me mua"], from: "nga 11,70 € në muaj" },
};

const Index = () => {
  const { lang, setLang, t } = useLang();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"register" | "login">("register");
  const openAuth = (mode: "register" | "login") => { setAuthMode(mode); setAuthOpen(true); };

  useReveal();
  useParallax();
  useScrollProgress();
  useHashScroll();

  const nx = NX[lang];
  const [methodTab, setMethodTab] = useState(0);
  const homeProducts = getProducts(lang).slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader onAuth={openAuth} />
      {/* HERO - Dalila blended into the green, text on top */}
      <section id="top" data-progress="through" className="bg-stage relative overflow-hidden min-h-[100svh] pt-24 flex flex-col text-[hsl(37_40%_90%)]">
        <picture>
          <source media="(min-width: 768px)" srcSet={heroGlowWide} />
          <img src={heroGlow} alt="" aria-hidden="true" className="hero-glow absolute inset-0 w-full h-full object-cover object-[50%_35%] pointer-events-none" />
        </picture>
        <div className="absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-[hsl(160_55%_9%)] via-[hsl(160_55%_9%/0.45)] to-transparent pointer-events-none" />
        <div className="container mx-auto relative z-10 mt-auto pb-14 md:pb-20 text-center">
          <p className="animate-blur-up font-body text-[11px] tracking-luxe uppercase text-[hsl(var(--vermilion))] md:text-[hsl(37_40%_90%/0.85)] mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" style={{ animationDelay: "0.4s" }}>Dalila Bahtijarevic · FitLife Coach</p>
          <h1 key={lang} className="words-in font-display leading-[0.95] text-[3.6rem] sm:text-7xl lg:text-[7rem] drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <Words text={`${t.hero.h1a} ${t.hero.h1b}`} start={0.6} /><br />
            <em className="font-normal"><Words text={t.hero.h1c} className="gold-text" start={0.8} /></em>
          </h1>
          <p className="animate-blur-up font-body text-base md:text-lg text-[hsl(37_40%_90%/0.8)] max-w-md mx-auto mt-5 leading-relaxed" style={{ animationDelay: "1.1s" }}>{t.hero.text}</p>
          <div className="animate-blur-up mt-7 flex flex-col sm:flex-row sm:justify-center sm:items-center gap-4" style={{ animationDelay: "1.25s" }}>
            <Button size="lg" onClick={() => openAuth("register")} className="btn-shine bg-vermilion text-white hover:bg-vermilion/90 rounded-full font-body text-xs tracking-luxe uppercase h-14 px-8 w-full sm:w-auto">
              {t.hero.start}
            </Button>
            <Link to="/products" className="inline-flex items-center justify-center gap-2 font-body text-[11px] tracking-luxe uppercase text-[hsl(37_40%_90%/0.8)] hover:text-gold">{t.hero.explore} <ArrowRight className="h-3 w-3" /></Link>
          </div>
        </div>
      </section>

      {/* QUOTE STRIP */}
      <section className="py-10 border-y border-border bg-secondary/40">
        <div className="container mx-auto text-center" data-reveal="scale">
          <p className="font-body text-xs md:text-sm tracking-luxe uppercase text-muted-foreground">
            {t.quote.a} <span className="text-foreground">{t.quote.b}</span> <span className="text-gold">{t.quote.c}</span>
          </p>
        </div>
      </section>

      {(
        <section id="plansD" className="bg-stage text-[hsl(37_40%_90%)] overflow-hidden">
          <div className="container mx-auto py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <SectionLabel>{PV[lang].label}</SectionLabel>
              <h2 className="font-display text-[2.8rem] leading-[1] md:text-6xl">{PV2[lang].pocket[0]} <em className="font-normal text-[hsl(var(--vermilion))]">{PV2[lang].pocket[1]}</em></h2>
              <ul className="mt-6 space-y-3">{PV2[lang].feats.map((f) => <li key={f} className="flex gap-3 font-body text-sm"><span className="h-5 w-5 shrink-0 rounded-full bg-vermilion inline-flex items-center justify-center"><Check className="h-3 w-3" strokeWidth={3} /></span>{f}</li>)}</ul>
              <div className="mt-8 flex items-center gap-4">
                <Button asChild size="lg" className="btn-shine bg-vermilion text-white hover:bg-vermilion/90 rounded-full font-body text-xs tracking-luxe uppercase h-14 px-8"><Link to="/plans">{PV[lang].btn} <ArrowRight className="ml-2 h-3.5 w-3.5" /></Link></Button>
                <span className="font-body text-xs opacity-70">{PV2[lang].from}</span>
              </div>
            </div>
            <div className="relative"><PhoneTile screens={[SCREENS.calc[lang], SCREENS.homevip[lang]]} tone="red" /></div>
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section id="how" className="py-20 md:py-28 bg-background scroll-mt-20">
        <div className="container mx-auto">
          <div className="text-center mb-12 md:mb-16" data-reveal="words" key={lang}>
            <SectionLabel>{t.how.label}</SectionLabel>
            <h2 className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl"><Words text={t.how.h2a} /> <br /><em className="font-normal"><Words text={t.how.h2b} className="gold-text" start={0.2} /></em></h2>
          </div>
          <ol className="no-scrollbar -mx-4 px-4 flex md:grid md:grid-cols-3 gap-4 md:gap-6 max-w-5xl md:mx-auto overflow-x-auto snap-x snap-mandatory pb-2">
            {t.how.steps.map((st, i) => (
              <li key={i} data-reveal data-reveal-delay={String(i + 1)} className={`snap-start shrink-0 w-[82%] sm:w-[60%] md:w-auto rounded-[2rem] overflow-hidden flex flex-col ${stepTone[i]}`}>
                <div className="p-7 pb-5">
                  <span className={`font-display text-6xl leading-none ${i === 1 ? "text-white" : "text-[hsl(var(--vermilion))]"}`}>{i + 1}</span>
                  <h3 className="font-display text-3xl leading-tight mt-3">{st.t}</h3>
                  <p className="font-body text-sm opacity-80 leading-relaxed mt-2">{st.d}</p>
                </div>
                <div className="mt-auto px-7 h-64 overflow-hidden">
                  <img src={stepShots[i]} alt="" loading="lazy" className="w-full rounded-t-[1.6rem] shadow-[0_-10px_40px_rgba(0,0,0,0.25)]" />
                </div>
              </li>
            ))}
          </ol>
          <div className="md:hidden flex items-center gap-2 mt-4 font-body text-[10px] tracking-luxe uppercase text-muted-foreground"><span className="h-1 w-8 rounded-full bg-vermilion" /><span className="h-1 w-4 rounded-full bg-border" /><span className="h-1 w-4 rounded-full bg-border" /> <span className="ml-2">{nx.swipe} →</span></div>
          <div className="text-center mt-10 md:mt-12" data-reveal>
            <Button size="lg" onClick={() => openAuth("register")} className="btn-shine bg-vermilion text-white hover:bg-vermilion/90 rounded-full font-body text-xs tracking-wide-2 sm:tracking-luxe uppercase h-auto min-h-14 py-4 px-7 sm:px-10 whitespace-normal max-w-full">
              {t.hero.start} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="font-body text-xs text-muted-foreground mt-4">{t.how.free}</p>
          </div>
        </div>
      </section>

      {/* MEET YOUR COACH */}
      <section id="coach" className="py-20 md:py-36 bg-background overflow-hidden scroll-mt-20">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 md:gap-20 items-center">
          <div className="relative max-w-md mx-auto w-full" data-reveal>
            <span className="absolute -top-8 -left-8 h-36 w-36 rounded-full border border-gold/40 animate-float" aria-hidden="true" />
            <div className="img-reveal relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-soft">
              <img src={coachPhoto} alt="Coach Dalila Bahtijarevic" loading="lazy" className="w-full h-full object-cover object-[center_30%]" />
            </div>
            <div className="absolute -bottom-6 right-2 md:-right-10" data-reveal="blur" data-reveal-delay="3">
              <div className="animate-bob rounded-2xl bg-background/90 backdrop-blur border border-gold/40 px-5 py-3 shadow-soft">
                <div className="font-script text-3xl text-gold leading-none">Dalila</div>
                <div className="font-body text-[9px] tracking-luxe uppercase text-muted-foreground mt-1">{t.coach.badge}</div>
              </div>
            </div>
          </div>

          <div>
            <div data-reveal="words" key={lang}>
              <SectionLabel>{t.coach.label}</SectionLabel>
              <h2 className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl mb-8">
                <Words text={t.coach.h2a} /> <em className="font-normal"><Words text={t.coach.h2b} className="gold-text" start={0.15} /></em>
              </h2>
            </div>
            <p className="font-body text-foreground/80 leading-relaxed mb-5" data-reveal="blur" data-reveal-delay="1">{t.coach.p1}</p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8" data-reveal="blur" data-reveal-delay="2">{t.coach.p2}</p>
            <ul className="space-y-3 mb-10" data-reveal data-reveal-delay="3">
              {t.coach.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3 font-body text-sm">
                  <span className="h-6 w-6 inline-flex items-center justify-center rounded-full bg-gold/15"><Check className="h-3.5 w-3.5 text-gold" /></span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4" data-reveal data-reveal-delay="4">
              <Button size="lg" onClick={() => openAuth("register")} className="btn-shine bg-gold text-primary-foreground hover:bg-gold/90 rounded-full font-body text-xs tracking-luxe uppercase h-14 px-8 shadow-gold">
                {t.coach.start}
              </Button>
              <Button asChild size="lg" variant="outline" className="border-foreground/30 hover:border-gold hover:text-gold rounded-full font-body text-xs tracking-luxe uppercase h-14 px-8 bg-transparent">
                <a href={IG_PROFILE} target="_blank" rel="noopener noreferrer"><Camera className="mr-2 h-3.5 w-3.5" /> Instagram</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* METHOD - tabs that switch between training, food and mindset, each with a real account screen */}
      <section className="py-20 md:py-32 bg-background overflow-hidden">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-8 md:text-center" data-reveal="words" key={lang}>
            <SectionLabel>{t.method.label}</SectionLabel>
            <h2 className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl">
              <Words text={t.method.h2a} /> <br className="hidden md:block" />
              <em className="font-normal"><Words text={t.method.h2b} className="gold-text" start={0.2} /></em>
            </h2>
          </div>
          <div role="tablist" className="flex gap-2 md:justify-center" data-reveal>
            {MT[lang].tabs.map((tab, i) => (
              <button key={i} role="tab" aria-selected={methodTab === i} onClick={() => setMethodTab(i)}
                className={`flex-1 md:flex-none md:px-10 py-3 rounded-full border font-body text-sm transition-colors ${methodTab === i ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/60"}`}>
                {tab.name}
              </button>
            ))}
          </div>
          <div key={methodTab} className="animate-fade-up mt-5 rounded-[2rem] bg-card border border-border overflow-hidden grid md:grid-cols-2 md:items-end">
            <div className="p-6 md:p-10 md:self-center">
              <h3 className="font-display text-3xl md:text-4xl">{MT[lang].tabs[methodTab].name}</h3>
              <ul className="mt-3">
                {MT[lang].tabs[methodTab].points.map((pt) => (
                  <li key={pt} className="flex gap-3 py-2.5 border-b border-border last:border-0 font-body text-sm text-muted-foreground"><Check className="h-4 w-4 shrink-0 mt-0.5 text-primary" />{pt}</li>
                ))}
              </ul>
            </div>
            <div className="h-72 md:h-[26rem] overflow-hidden px-8 md:px-12 pt-2">
              <img src={methodShots[methodTab]} alt="" loading="lazy" className="w-full max-w-xs mx-auto rounded-t-[1.6rem] shadow-[0_-10px_40px_rgba(0,0,0,0.35)]" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden scroll-mt-20">
        <div className="container mx-auto">
          <div className="text-center mb-12" data-reveal="words" key={lang}>
            <SectionLabel>{t.why.label}</SectionLabel>
            <h2 className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl"><Words text={t.why.h2a} /> <br /><em className="font-normal"><Words text={t.why.h2b} className="gold-text" start={0.25} /></em></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 max-w-4xl mx-auto">
            {nx.nums.map(([n, l], i) => (
              <div key={i} data-reveal data-reveal-delay={String((i % 3) + 1)} className={`rounded-[1.6rem] p-5 md:p-7 min-h-[9.5rem] flex flex-col justify-end ${i === 0 ? "bg-stage text-[hsl(37_40%_90%)]" : i === 3 ? "bg-vermilion text-white" : "bg-background border border-border"}`}>
                <div className="font-display text-5xl md:text-6xl leading-none">{n}</div>
                <div className="font-body text-xs md:text-sm mt-2 opacity-85 leading-snug">{l}</div>
              </div>
            ))}
          </div>
          <p className="text-center font-body text-sm text-muted-foreground mt-8">{t.why.features.map((f) => f.title).join(" · ")}</p>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section id="products" className="py-20 md:py-32 bg-secondary/30 scroll-mt-20">
        <div className="container mx-auto">
          <div className="text-center mb-10 md:mb-12" data-reveal="words" key={lang}>
            <SectionLabel>{t.products.label}</SectionLabel>
            <h2 className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl"><Words text={t.products.h2a} /> <em className="font-normal"><Words text={t.products.h2b} className="gold-text" start={0.1} /></em></h2>
            <p className="font-body text-muted-foreground mt-6 max-w-xl mx-auto">{t.products.p}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 max-w-5xl mx-auto">
            {homeProducts.map((p, i) => (
              <Link key={p.name} to="/products" data-reveal data-reveal-delay={String(i + 1)} className="group bg-stage text-[hsl(37_40%_90%)] rounded-[1.6rem] p-4 pt-5 flex flex-col items-center text-center aspect-[4/5.4] overflow-hidden">
                <span className="font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{p.badge || p.category}</span>
                <span className="flex-1 w-full flex items-center justify-center py-3 min-h-0"><img src={p.images[0]?.src} alt={p.name} loading="lazy" className="max-h-full max-w-[85%] object-contain drop-shadow-[0_18px_25px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105" /></span>
                <span className="font-body text-sm font-medium leading-tight">{p.name}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-5">
            <a href={IG_DM} target="_blank" rel="noopener noreferrer" className="font-body text-[11px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{nx.prodBtn} →</a>
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="btn-shine bg-gold text-primary-foreground hover:bg-gold/90 rounded-full font-body text-xs tracking-luxe uppercase h-14 px-10 shadow-gold">
              <Link to="/products">{t.products.seeAll} <ArrowRight className="ml-2 h-3.5 w-3.5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* DAILY RITUAL */}
      <section id="ritual" className="py-20 md:py-36 bg-background overflow-hidden scroll-mt-20">
        <div className="container mx-auto">
          <div className="text-center mb-16 md:mb-20" data-reveal="words" key={lang}>
            <SectionLabel>{t.ritual.label}</SectionLabel>
            <h2 className="font-display text-[2.6rem] leading-[1.05] sm:text-5xl md:text-6xl"><Words text={t.ritual.h2a} /> <em className="font-normal"><Words text={t.ritual.h2b} className="gold-text" start={0.15} /></em></h2>
            <p className="font-body text-muted-foreground mt-6 max-w-xl mx-auto">{t.ritual.p}</p>
          </div>
          <DailyRitual steps={getRitual(lang)} />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="py-10 md:py-14 overflow-hidden border-y border-border bg-background" aria-hidden="true">
        <div className="marquee-track font-display text-5xl md:text-8xl whitespace-nowrap leading-none">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center">
              {t.marquee.map((m, i) => (
                <span key={m} className="flex items-center">
                  <span className={i % 2 ? "italic gold-text pr-2" : ""}>{m}</span>
                  <span className="mx-8 md:mx-12 text-gold text-3xl md:text-5xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* CTA - every record gets celebrated */}
      <section className="relative overflow-hidden bg-[#0b2219] text-white">
        <img src={recordGlow} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover scale-110 blur-[6px] opacity-90" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,32,24,0.6),transparent_35%,transparent_60%,rgba(10,32,24,0.9))]" />
        <div className="relative container mx-auto max-w-xl py-20 md:py-28 min-h-[100svh] md:min-h-0 flex flex-col">
          <div className="text-center" data-reveal="words" key={lang}>
            <p className="font-body text-[11px] tracking-luxe uppercase text-white/80 mb-3">{t.cta.label}</p>
            <h2 className="font-display text-5xl md:text-7xl leading-[1]"><Words text={nx.rec[0]} /> <br /><em className="font-normal"><Words text={nx.rec[1]} start={0.2} /></em></h2>
          </div>
          <div data-reveal="blur" className="my-12 md:my-14 mx-2 rounded-[1.8rem] border border-white/25 bg-white/10 backdrop-blur-xl p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
            <p className="font-body font-bold text-3xl leading-[1.1]">{nx.bravo[0]}<br />{nx.bravo[1]}</p>
            <div className="mt-6 flex items-end justify-between">
              <p className="font-body text-[10px] tracking-luxe uppercase text-white/75 leading-relaxed">{nx.ex}<br />{nx.streak}</p>
              <span className="font-display text-2xl">D/B</span>
            </div>
          </div>
          <div className="mt-auto flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" onClick={() => openAuth("register")} className="bg-vermilion text-white hover:bg-vermilion/90 rounded-full font-body text-xs tracking-luxe uppercase h-14 px-10">{t.hero.start}</Button>
            <Button size="lg" onClick={() => openAuth("login")} variant="outline" className="border-white/70 text-white hover:bg-white/10 hover:text-white rounded-full font-body text-xs tracking-luxe uppercase h-14 px-10 bg-transparent">{t.nav.signIn}</Button>
          </div>
        </div>
      </section>

      <SiteFooter onAuth={openAuth} />
      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} defaultMode={authMode} lang={lang} onLangChange={setLang} />
      <CookieBanner lang={lang} />
    </div>
  );
};

export default Index;
