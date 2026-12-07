import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Dumbbell, Footprints, Pause, Play, RotateCcw, Sparkles, X, Zap, Droplets, Layers, SlidersHorizontal, Home as HomeIcon, Building2, Trophy } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ALL_EXERCISES } from "@/data/exercisesExtra";
import { QUIZ } from "@/data/quizText";
import { itemText } from "@/components/PersonalPlan";
import type { Answers, Session, Item } from "@/lib/plan";
import coachBubble from "@/assets/coach-bubble.webp";

type Lang = "en" | "de" | "sr" | "sq";

export const WT = {
  en: { special: "Made for you", trainWith: "Train with", needs: "What you'll need", start: "Start workout", adapt: "Make my own workout", exercises: "Exercises", rounds: "rounds", sets: "sets",
    intensity: { strength: "Strength", circuit: "Circuit", hiit: "High intensity", cardio: "Cardio", mobility: "Recovery", fortime: "For time", max: "MAX test" },
    eq: { mat: "Mat", db: "Dumbbells", bar: "Pull-up bar", shoes: "Sneakers", water: "Water" },
    rest: "Rest", next: "Next", done: "Done", skip: "Skip", round: "Round", set: "Set", of: "of", go: "Go", pause: "Pause",
    finishTitle: "Well done!", finishSub: "Workout finished. Proud of you.", save: "Save as done", close: "Close", hold: "Hold as long as you can",
    custom: { title: "Make your own workout", sub: "What would you like to do today?", where: "Location", home: "Home", gym: "Gym, with dumbbells", type: "Workout type", strength: "Strength", hiit: "HIIT", recovery: "Recovery", time: "Time", target: "Target", legs: "Legs and glutes", upper: "Upper body", core: "Belly and core", full: "Full body", create: "Create workout", name: "My workout" } },
  de: { special: "Für dich gemacht", trainWith: "Trainiere mit", needs: "Das brauchst du", start: "Training starten", adapt: "Eigenes Training erstellen", exercises: "Übungen", rounds: "Runden", sets: "Sätze",
    intensity: { strength: "Kraft", circuit: "Zirkel", hiit: "Hohe Intensität", cardio: "Ausdauer", mobility: "Erholung", fortime: "Auf Zeit", max: "MAX-Test" },
    eq: { mat: "Matte", db: "Kurzhanteln", bar: "Klimmzugstange", shoes: "Turnschuhe", water: "Wasser" },
    rest: "Pause", next: "Weiter", done: "Fertig", skip: "Überspringen", round: "Runde", set: "Satz", of: "von", go: "Los", pause: "Pause",
    finishTitle: "Super gemacht!", finishSub: "Training geschafft. Ich bin stolz auf dich.", save: "Als erledigt speichern", close: "Schließen", hold: "So lange halten, wie du kannst",
    custom: { title: "Eigenes Training erstellen", sub: "Was möchtest du heute machen?", where: "Ort", home: "Zuhause", gym: "Studio, mit Kurzhanteln", type: "Trainingsart", strength: "Kraft", hiit: "HIIT", recovery: "Erholung", time: "Zeit", target: "Fokus", legs: "Beine und Po", upper: "Oberkörper", core: "Bauch und Rumpf", full: "Ganzkörper", create: "Training erstellen", name: "Mein Training" } },
  sr: { special: "Posebno za tebe", trainWith: "Treniraj sa", needs: "Šta ti treba", start: "Kreni sa treningom", adapt: "Napravi svoj trening", exercises: "Vežbe", rounds: "kruga", sets: "serije",
    intensity: { strength: "Snaga", circuit: "Kružni", hiit: "Visok intenzitet", cardio: "Kardio", mobility: "Oporavak", fortime: "Na vreme", max: "MAX test" },
    eq: { mat: "Prostirka", db: "Tegovi", bar: "Šipka", shoes: "Patike", water: "Voda" },
    rest: "Odmor", next: "Dalje", done: "Gotovo", skip: "Preskoči", round: "Krug", set: "Serija", of: "od", go: "Kreni", pause: "Pauza",
    finishTitle: "Bravo!", finishSub: "Trening je gotov. Ponosna sam na tebe.", save: "Sačuvaj kao urađeno", close: "Zatvori", hold: "Drži koliko možeš",
    custom: { title: "Napravi svoj trening", sub: "Šta želiš danas da radiš?", where: "Lokacija", home: "Kod kuće", gym: "Teretana, sa tegovima", type: "Vrsta treninga", strength: "Snaga", hiit: "HIIT", recovery: "Oporavak", time: "Vreme", target: "Fokus", legs: "Noge i gluteus", upper: "Gornji deo", core: "Stomak", full: "Celo telo", create: "Napravi trening", name: "Moj trening" } },
  sq: { special: "Posaçërisht për ty", trainWith: "Stërvitu me", needs: "Çfarë të duhet", start: "Fillo stërvitjen", adapt: "Krijo stërvitjen tënde", exercises: "Ushtrime", rounds: "raunde", sets: "seri",
    intensity: { strength: "Forcë", circuit: "Qarkore", hiit: "Intensitet i lartë", cardio: "Kardio", mobility: "Rikuperim", fortime: "Me kohë", max: "Test MAX" },
    eq: { mat: "Dyshek", db: "Pesha", bar: "Shufër", shoes: "Atlete", water: "Ujë" },
    rest: "Pushim", next: "Tjetër", done: "Gati", skip: "Kapërce", round: "Raund", set: "Seri", of: "nga", go: "Fillo", pause: "Pauzë",
    finishTitle: "Bravo!", finishSub: "Stërvitja mbaroi. Jam krenare për ty.", save: "Ruaje si të kryer", close: "Mbyll", hold: "Mbaje sa të mundesh",
    custom: { title: "Krijo stërvitjen tënde", sub: "Çfarë dëshiron të bësh sot?", where: "Vendi", home: "Në shtëpi", gym: "Palestër, me pesha", type: "Lloji i stërvitjes", strength: "Forcë", hiit: "HIIT", recovery: "Rikuperim", time: "Koha", target: "Fokusi", legs: "Këmbë dhe gluteus", upper: "Pjesa e sipërme", core: "Bark", full: "Gjithë trupi", create: "Krijo stërvitjen", name: "Stërvitja ime" } },
};

const exName = (k: string, lang: Lang) => ALL_EXERCISES[k]?.[lang].title || k;
const frames = (k: string) => ALL_EXERCISES[k]?.frames || [];

/** A figure that moves through its frames, like a short animation. */
export const MovingFigure = ({ ex, className = "" }: { ex: string; className?: string }) => {
  const f = frames(ex);
  const [i, setI] = useState(0);
  useEffect(() => { if (f.length < 2) return; const id = setInterval(() => setI((x) => (x + 1) % f.length), 900); return () => clearInterval(id); }, [ex, f.length]);
  if (!f.length) { const I = ["walk", "walkrun", "run", "intervals", "sprint"].includes(ex) ? Footprints : Dumbbell; return <div className={`flex items-center justify-center ${className}`}><I className="h-1/3 max-h-16 min-h-5 w-auto text-[hsl(var(--vermilion))]" /></div>; }
  return <div className={`[&>svg]:w-full [&>svg]:h-full ${className}`} dangerouslySetInnerHTML={{ __html: f[i].svg }} />;
};

function equipment(s: Session) {
  const ex = s.items.map((x) => x.ex);
  const out: (keyof typeof WT.en.eq)[] = [];
  if (ex.some((k) => k.startsWith("db") || k === "goblet")) out.push("db");
  if (ex.includes("pullup")) out.push("bar");
  if (ex.some((k) => !["walk", "walkrun", "run", "intervals", "sprint", "pullup"].includes(k))) out.push("mat");
  if (ex.some((k) => ["walk", "walkrun", "run", "intervals", "sprint", "sqjump", "highjump", "burpee", "jack"].includes(k))) out.push("shoes");
  out.push("water");
  return out;
}
const EQ_ICON = { mat: Layers, db: Dumbbell, bar: SlidersHorizontal, shoes: Footprints, water: Droplets };

/* ---------- workout detail ---------- */
export const WorkoutDetail = ({ open, onOpenChange, session, title, lang, onStart, onAdapt }: {
  open: boolean; onOpenChange: (v: boolean) => void; session: Session | null; title: string; lang: Lang; onStart: () => void; onAdapt?: () => void;
}) => {
  const t = WT[lang];
  if (!session) return null;
  const eq = equipment(session);
  const uniq = Array.from(new Map(session.items.map((x) => [x.ex, x])).values());
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1rem)] max-w-md max-h-[calc(100dvh-1rem)] overflow-y-auto p-0 gap-0 rounded-[2rem] border-0 bg-background [&>button]:hidden">
        <div className="relative text-white px-6 pt-6 pb-7 bg-[radial-gradient(90%_90%_at_80%_0%,hsl(6_85%_55%),hsl(355_72%_36%)_55%,hsl(345_60%_16%))]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[hsl(355_72%_36%)] px-3 py-1 font-body text-[10px] font-medium"><Sparkles className="h-3 w-3" /> {t.special}</span>
            <button onClick={() => onOpenChange(false)} className="h-10 w-10 rounded-full bg-white/15 inline-flex items-center justify-center" aria-label={t.close}><X className="h-4 w-4" /></button>
          </div>
          <div className="font-display text-6xl leading-none mt-6">{session.minutes} <span className="text-2xl">min</span></div>
          <DialogTitle className="font-display text-3xl font-normal mt-2">{title}</DialogTitle>
          <DialogDescription className="sr-only">{title}</DialogDescription>
          <div className="mt-3 space-y-1 font-body text-sm text-white/85">
            <div className="flex items-center gap-2"><Zap className="h-4 w-4" /> {t.intensity[session.kind]}</div>
            <div className="flex items-center gap-2"><RotateCcw className="h-4 w-4" /> {session.rounds} {session.kind === "strength" ? t.sets : t.rounds} · {uniq.length} {t.exercises.toLowerCase()}</div>
          </div>
        </div>
        <div className="px-6 py-5 space-y-5">
          <div className="flex items-center gap-3 border-b border-border pb-5">
            <img src={coachBubble} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-[hsl(var(--vermilion))]" />
            <div className="flex-1"><div className="font-body text-[10px] tracking-luxe uppercase text-muted-foreground">{t.trainWith}</div><div className="font-display text-2xl leading-none">Dalila</div></div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
          <div>
            <div className="font-body text-[10px] tracking-luxe uppercase text-muted-foreground mb-2">{t.needs} ({eq.length})</div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto -mx-6 px-6">
              {eq.map((k) => { const I = EQ_ICON[k]; return <span key={k} className="shrink-0 inline-flex items-center gap-2 rounded-2xl bg-secondary px-4 py-3 font-body text-sm"><I className="h-4 w-4 text-[hsl(var(--vermilion))]" /> {t.eq[k]}</span>; })}
            </div>
          </div>
          <div>
            <div className="font-body text-[10px] tracking-luxe uppercase text-muted-foreground mb-2">{t.exercises}</div>
            <ul className="divide-y divide-border">
              {uniq.map((it) => (
                <li key={it.ex} className="flex items-center gap-3 py-2">
                  <MovingFigure ex={it.ex} className="h-12 w-16 shrink-0 rounded-xl bg-secondary/70" />
                  <span className="flex-1 font-body text-sm">{exName(it.ex, lang)}</span>
                  <span className="font-body text-xs text-muted-foreground text-right">{itemText(session, it, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2 pt-1 sticky bottom-0 bg-background pb-1">
            <button onClick={onStart} className="w-full h-13 py-4 rounded-2xl bg-[hsl(var(--vermilion))] text-white font-body text-sm font-medium inline-flex items-center justify-center gap-2"><Play className="h-4 w-4" /> {t.start}</button>
            {onAdapt && <button onClick={onAdapt} className="w-full py-4 rounded-2xl bg-secondary font-body text-sm font-medium">{t.adapt}</button>}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

/* ---------- guided player ---------- */
type Step = { type: "work"; ex: string; reps?: number; secs?: number; side?: boolean; hold?: boolean; label: string } | { type: "rest"; secs: number; label: string };

function buildSteps(s: Session, lang: Lang): Step[] {
  const t = WT[lang]; const p = QUIZ[lang].plan;
  const steps: Step[] = [];
  const work = (it: Item, label: string, reps?: number): Step => {
    if (s.kind === "hiit") return { type: "work", ex: it.ex, secs: s.work || 30, label };
    if (s.kind === "max") return it.secs ? { type: "work", ex: it.ex, secs: it.secs, label } : { type: "work", ex: it.ex, hold: true, label };
    if (it.secs) return { type: "work", ex: it.ex, secs: it.secs, label };
    return { type: "work", ex: it.ex, reps: reps ?? it.reps, side: it.side, label };
  };
  const restS = (n: number, label: string) => steps.push({ type: "rest", secs: n, label });
  if (s.kind === "strength") {
    s.items.forEach((it, i) => { for (let r = 0; r < s.rounds; r++) { steps.push(work(it, `${t.set} ${r + 1} ${t.of} ${s.rounds}`)); if (!(i === s.items.length - 1 && r === s.rounds - 1)) restS(60, t.rest); } });
  } else if (s.items.some((x) => x.ladder)) {
    const n = Math.max(...s.items.map((x) => x.ladder?.length || 1));
    for (let r = 0; r < n; r++) s.items.forEach((it) => steps.push(work(it, `${t.round} ${r + 1} ${t.of} ${n}`, it.ladder ? it.ladder[r] : it.reps)));
  } else {
    for (let r = 0; r < s.rounds; r++) {
      s.items.forEach((it, i) => { steps.push(work(it, s.rounds > 1 ? `${t.round} ${r + 1} ${t.of} ${s.rounds}` : "")); if (s.kind === "hiit" && s.rest) restS(s.rest, t.rest); else if (s.kind === "max" && i < s.items.length - 1) restS(60, t.rest); });
      if (s.kind !== "hiit" && s.kind !== "max" && r < s.rounds - 1) restS(60, t.rest);
    }
  }
  void p;
  return steps;
}

export const WorkoutPlayer = ({ open, onOpenChange, session, title, lang, onFinish }: {
  open: boolean; onOpenChange: (v: boolean) => void; session: Session | null; title: string; lang: Lang; onFinish?: () => Promise<void> | void;
}) => {
  const t = WT[lang]; const p = QUIZ[lang].plan;
  const steps = useMemo(() => (session ? buildSteps(session, lang) : []), [session, lang]);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [run, setRun] = useState(false);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const step = steps[i];
  useEffect(() => { if (open) { setI(0); setFinished(false); } }, [open]);
  useEffect(() => { if (!step) return; const secs = step.type === "rest" ? step.secs : step.secs || 0; setLeft(secs); setRun(step.type === "rest"); }, [i, step]);
  useEffect(() => {
    if (!run || left <= 0) return;
    const id = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [run, left]);
  const next = () => { if (i >= steps.length - 1) setFinished(true); else setI(i + 1); };
  useEffect(() => { if (run && left === 0 && step && (step.type === "rest" || step.secs)) { try { navigator.vibrate?.(200); } catch { /* ignore */ } next(); } }, [left, run]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!session) return null;
  const nextWork = steps.slice(i + 1).find((x) => x.type === "work") as Extract<Step, { type: "work" }> | undefined;
  const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-md h-[100dvh] sm:h-[90dvh] p-0 gap-0 rounded-none sm:rounded-[2rem] border-0 bg-background flex flex-col [&>button]:hidden">
        <DialogTitle className="sr-only">{title}</DialogTitle><DialogDescription className="sr-only">{title}</DialogDescription>
        <div className="px-5 pt-5">
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => onOpenChange(false)} className="h-10 w-10 rounded-full bg-secondary inline-flex items-center justify-center" aria-label={t.close}><X className="h-4 w-4" /></button>
            <div className="font-body text-xs text-muted-foreground">{finished ? "" : `${i + 1} / ${steps.length}`}</div>
            <div className="w-10" />
          </div>
          <div className="h-1.5 rounded-full bg-secondary overflow-hidden"><div className="h-full bg-[hsl(var(--vermilion))] transition-all" style={{ width: `${finished ? 100 : (i / steps.length) * 100}%` }} /></div>
        </div>
        {finished ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
            <span className="h-20 w-20 rounded-full bg-[hsl(var(--vermilion))] text-white inline-flex items-center justify-center mb-6"><Trophy className="h-9 w-9" /></span>
            <h2 className="font-display text-5xl mb-2">{t.finishTitle}</h2>
            <p className="font-body text-sm text-muted-foreground mb-8">{t.finishSub}</p>
            {onFinish && <button disabled={saving} onClick={async () => { setSaving(true); await onFinish(); setSaving(false); onOpenChange(false); }} className="w-full py-4 rounded-2xl bg-[hsl(var(--vermilion))] text-white font-body text-sm font-medium inline-flex items-center justify-center gap-2"><Check className="h-4 w-4" /> {t.save}</button>}
            <button onClick={() => onOpenChange(false)} className="w-full py-4 mt-2 rounded-2xl bg-secondary font-body text-sm font-medium">{t.close}</button>
          </div>
        ) : step && (
          <>
            <div className="flex-1 flex flex-col px-5 pt-4 min-h-0">
              {step.type === "rest" ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center rounded-[2rem] bg-stage text-[hsl(37_40%_90%)]">
                  <div className="font-body text-[10px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{t.rest}</div>
                  <div className="font-display text-8xl leading-none my-3">{mmss(left)}</div>
                  {nextWork && <div className="font-body text-sm opacity-80">{t.next}: {exName(nextWork.ex, lang)}</div>}
                </div>
              ) : (
                <>
                  <div className="font-body text-[10px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{step.label}</div>
                  <h2 className="font-display text-4xl leading-tight mt-1">{exName(step.ex, lang)}</h2>
                  <MovingFigure ex={step.ex} className="flex-1 min-h-0 my-4 rounded-[2rem] bg-secondary/70 p-4" />
                  <div className="text-center">
                    {step.hold ? <div className="font-display text-3xl">{t.hold}</div>
                      : step.secs ? <div className="font-display text-7xl leading-none">{mmss(left)}</div>
                      : <div className="font-display text-7xl leading-none">{step.reps}<span className="text-2xl"> {p.reps}{step.side ? ` ${p.each}` : ""}</span></div>}
                  </div>
                </>
              )}
            </div>
            <div className="px-5 py-5 grid grid-cols-[3.5rem_1fr] gap-2">
              <button disabled={i === 0} onClick={() => setI(Math.max(0, i - 1))} className="h-14 rounded-2xl bg-secondary inline-flex items-center justify-center disabled:opacity-40" aria-label="back"><ArrowLeft className="h-5 w-5" /></button>
              {step.type === "work" && step.secs && !run ? (
                <button onClick={() => setRun(true)} className="h-14 rounded-2xl bg-[hsl(var(--vermilion))] text-white font-body text-sm font-medium inline-flex items-center justify-center gap-2"><Play className="h-4 w-4" /> {t.go}</button>
              ) : step.type === "work" && step.secs && run ? (
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setRun(false)} className="h-14 rounded-2xl bg-secondary font-body text-sm font-medium inline-flex items-center justify-center gap-2"><Pause className="h-4 w-4" /> {t.pause}</button>
                  <button onClick={next} className="h-14 rounded-2xl bg-primary text-primary-foreground font-body text-sm font-medium">{t.skip}</button>
                </div>
              ) : (
                <button onClick={next} className={`h-14 rounded-2xl font-body text-sm font-medium inline-flex items-center justify-center gap-2 ${step.type === "rest" ? "bg-primary text-primary-foreground" : "bg-[hsl(var(--vermilion))] text-white"}`}>{step.type === "rest" ? t.skip : t.done} <ArrowRight className="h-4 w-4" /></button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

/* ---------- custom workout builder ---------- */
const POOL = {
  legs: { body: ["squat", "lunge", "sumo", "bridge", "wall", "sqjump", "deepsquat"], db: ["goblet", "dblunge", "dbrdl", "dbthrust"] },
  upper: { body: ["push", "kneepush", "pike", "climber", "plank"], db: ["dbchest", "dbrow", "dbpress"] },
  core: { body: ["plank", "situp", "legraise", "climber", "jackknife", "bridge"], db: [] as string[] },
  full: { body: ["burpee", "jack", "squat", "push", "lunge", "climber", "sqjump"], db: ["goblet", "dbrow", "dbpress", "dbthrust"] },
};
const HOLD = ["plank", "wall"]; const SIDE = ["lunge", "dblunge", "dbrow"];
type Target = keyof typeof POOL;

export function makeCustom(o: { gym: boolean; type: "strength" | "hiit" | "recovery"; minutes: 15 | 30 | 45; target: Target }, a: Answers | null): Session {
  const lvl = a?.level ?? 1;
  const base = [8, 10, 12, 15][lvl];
  const n = { 15: 4, 30: 5, 45: 6 }[o.minutes];
  const rounds = { 15: 2, 30: 3, 45: 4 }[o.minutes];
  if (o.type === "recovery") {
    return { kind: "circuit", title: "custom", rounds: Math.max(1, rounds - 1), minutes: o.minutes, items: [
      { ex: "deepsquat", reps: 8 }, { ex: "bridge", reps: 12 }, { ex: "plank", secs: 20 }, { ex: "legraise", reps: 8 }, { ex: "stretch", secs: 300 }].slice(0, n) };
  }
  const pool = [...(o.gym ? POOL[o.target].db : []), ...POOL[o.target].body].filter((k) => !(lvl === 0 && ["pike", "sqjump", "burpee", "jackknife"].includes(k)) && !(lvl > 0 && k === "kneepush"));
  const pick = [...pool].sort(() => Math.random() - 0.5).slice(0, n);
  if (o.type === "hiit") {
    const work = [20, 30, 40, 45][lvl], rest = [40, 30, 20, 15][lvl];
    return { kind: "hiit", title: "custom", rounds: Math.max(2, Math.round((o.minutes * 60) / ((work + rest) * pick.length))), work, rest, minutes: o.minutes, items: pick.map((ex) => ({ ex })) };
  }
  return { kind: "strength", title: "custom", rounds: Math.min(4, rounds), minutes: o.minutes, items: pick.map((ex) => HOLD.includes(ex) ? { ex, secs: 20 + 10 * lvl } : { ex, reps: ex === "climber" ? base * 2 : base, side: SIDE.includes(ex) }) };
}

export const CustomBuilder = ({ open, onOpenChange, lang, answers, onCreate }: {
  open: boolean; onOpenChange: (v: boolean) => void; lang: Lang; answers: Answers | null; onCreate: (s: Session) => void;
}) => {
  const t = WT[lang].custom;
  const [gym, setGym] = useState(!!answers?.equip.includes("db"));
  const [type, setType] = useState<"strength" | "hiit" | "recovery">("strength");
  const [minutes, setMinutes] = useState<15 | 30 | 45>((answers?.minutes as 15 | 30 | 45) || 30);
  const [target, setTarget] = useState<Target>("full");
  const Chip = ({ on, onClick, children, wide }: { on: boolean; onClick: () => void; children: React.ReactNode; wide?: boolean }) => (
    <button onClick={onClick} className={`rounded-2xl py-3.5 px-3 font-body text-sm font-medium transition-colors ${wide ? "flex-1" : ""} ${on ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/80"}`}>{children}</button>
  );
  const Label = ({ children }: { children: React.ReactNode }) => <div className="font-body text-[10px] tracking-luxe uppercase text-muted-foreground mb-2 mt-6">{children}</div>;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1rem)] max-w-md max-h-[calc(100dvh-1rem)] overflow-y-auto p-6 gap-0 rounded-[2rem] border-0 bg-background [&>button]:hidden">
        <div className="flex justify-end"><button onClick={() => onOpenChange(false)} className="h-10 w-10 rounded-full bg-secondary inline-flex items-center justify-center" aria-label="close"><X className="h-4 w-4" /></button></div>
        <DialogTitle className="font-display text-4xl font-normal">{t.title}</DialogTitle>
        <DialogDescription className="font-body text-sm text-muted-foreground mt-1">{t.sub}</DialogDescription>
        <Label>{t.where}</Label>
        <div className="flex gap-2"><Chip wide on={!gym} onClick={() => setGym(false)}><HomeIcon className="inline h-4 w-4 mr-1.5 -mt-0.5" />{t.home}</Chip><Chip wide on={gym} onClick={() => setGym(true)}><Building2 className="inline h-4 w-4 mr-1.5 -mt-0.5" />{t.gym}</Chip></div>
        <Label>{t.type}</Label>
        <div className="grid grid-cols-3 gap-2">{(["strength", "hiit", "recovery"] as const).map((k) => <Chip key={k} on={type === k} onClick={() => setType(k)}>{t[k]}</Chip>)}</div>
        <Label>{t.time}</Label>
        <div className="grid grid-cols-3 gap-2">{([15, 30, 45] as const).map((m) => <Chip key={m} on={minutes === m} onClick={() => setMinutes(m)}>{m} min</Chip>)}</div>
        {type !== "recovery" && <>
          <Label>{t.target}</Label>
          <div className="grid grid-cols-2 gap-2">{(["legs", "upper", "core", "full"] as const).map((k) => <Chip key={k} on={target === k} onClick={() => setTarget(k)}>{t[k]}</Chip>)}</div>
        </>}
        <div className="sticky bottom-0 -mx-6 -mb-6 mt-6 px-6 pb-6 pt-3 bg-background"><button onClick={() => onCreate(makeCustom({ gym, type, minutes, target }, answers))} className="w-full py-4 rounded-2xl bg-[hsl(var(--vermilion))] text-white font-body text-sm font-medium">{t.create}</button></div>
      </DialogContent>
    </Dialog>
  );
};
