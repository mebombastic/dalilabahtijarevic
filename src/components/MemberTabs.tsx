import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, Crown, Flame, Instagram, Loader2, LogOut, Plus, RefreshCw, Scale, Timer, Trophy, Dumbbell, Sparkles, Target, Lock } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { planPosition, training, type Answers, type Done } from "@/lib/plan";
import { ALL_EXERCISES } from "@/data/exercisesExtra";
import { MovingFigure } from "@/components/WorkoutScreens";

type Lang = "en" | "de" | "sr" | "sq";
export type Entry = { d: string; w?: string; wa?: string; sq?: string; pu?: string; su?: string; pl?: string };

const TX = {
  en: { title: "Progress", sub: "Everything about your progress in one place.", weight: "Weight", start: "Start", change: "Change", add: "Add", addTitle: "Add your numbers", addSub: "Fill in only what you measured today.", save: "Save", saved: "Saved",
    journal: "Training journal", thisWeek: "This week", min: "min", workouts: "workouts", days: ["M", "T", "W", "T", "F", "S", "S"],
    muscles: "Muscle recovery", musclesSub: "Based on the workouts you finished in the last 3 days.", fresh: "Fresh muscle groups", ready: "Ready", recovering: "Recovering",
    groups: { legs: "Legs", glutes: "Glutes", core: "Core", chest: "Chest", back: "Back", shoulders: "Shoulders", arms: "Arms" },
    score: "Strength test", scoreSub: "5 min · test your strength in 4 exercises", scoreNone: "No test yet. Do your MAX test and add the results.", addResult: "Add results",
    tests: { pu: "Push-ups", sq: "Squats", su: "Sit-ups", pl: "Plank (s)" },
    pers: "Personalisation", persLevel: "Your plan level", persText: "Finish workouts and send check-ins so your plan fits you better.",
    history: "All entries", date: "Date", waist: "Waist", none: "No entries yet.",
    fc: { title: "Forecast", sub: "Calculated from your weigh-ins and your plan.", goal: "Goal weight", setGoal: "Set your goal weight", setGoalSub: "Pick the weight you want to reach. You can change it any time.", left: "to go", reach: "You'll reach it around", weeks: "weeks", pace: "Your pace", perWeek: "kg / week", planned: "Planned pace", noTrend: "Add your weight at least twice, one week apart, to see your real pace. Until then this uses the planned pace.", wrongWay: "Your weight is moving away from your goal right now. Stick to the plan this week and it will turn.", reached: "You reached your goal! 🎉 Talk to Dalila about your next goal.", tip: "Every finished workout and logged habit makes this date come closer.", edit: "Change", save: "Save goal", from: "Start" },
    fields: { d: "Date", w: "Weight (kg)", wa: "Waist (cm)", sq: "Squats", pu: "Push-ups", su: "Sit-ups", pl: "Plank (s)" } },
  de: { title: "Fortschritt", sub: "Alles über deinen Fortschritt an einem Ort.", weight: "Gewicht", start: "Start", change: "Veränderung", add: "Eintragen", addTitle: "Werte eintragen", addSub: "Füll nur aus, was du heute gemessen hast.", save: "Speichern", saved: "Gespeichert",
    journal: "Trainingstagebuch", thisWeek: "Diese Woche", min: "Min", workouts: "Trainings", days: ["M", "D", "M", "D", "F", "S", "S"],
    muscles: "Muskelerholung", musclesSub: "Basierend auf deinen Trainings der letzten 3 Tage.", fresh: "Erholte Muskelgruppen", ready: "Bereit", recovering: "Erholt sich",
    groups: { legs: "Beine", glutes: "Po", core: "Bauch", chest: "Brust", back: "Rücken", shoulders: "Schultern", arms: "Arme" },
    score: "Krafttest", scoreSub: "5 Min · teste deine Kraft in 4 Übungen", scoreNone: "Noch kein Test. Mach deinen MAX-Test und trag die Werte ein.", addResult: "Werte eintragen",
    tests: { pu: "Liegestütze", sq: "Kniebeugen", su: "Sit-ups", pl: "Plank (s)" },
    pers: "Personalisierung", persLevel: "Dein Plan-Level", persText: "Schließ Trainings ab und sende Check-ins, damit dein Plan noch besser passt.",
    history: "Alle Einträge", date: "Datum", waist: "Taille", none: "Noch keine Einträge.",
    fc: { title: "Prognose", sub: "Berechnet aus deinen Wiegungen und deinem Plan.", goal: "Zielgewicht", setGoal: "Setz dein Zielgewicht", setGoalSub: "Wähl das Gewicht, das du erreichen willst. Du kannst es jederzeit ändern.", left: "noch", reach: "Du erreichst es etwa am", weeks: "Wochen", pace: "Dein Tempo", perWeek: "kg / Woche", planned: "Geplantes Tempo", noTrend: "Trag dein Gewicht mindestens zweimal im Abstand von einer Woche ein, um dein echtes Tempo zu sehen. Bis dahin gilt das geplante Tempo.", wrongWay: "Dein Gewicht bewegt sich gerade weg von deinem Ziel. Halte dich diese Woche an den Plan, dann dreht es sich.", reached: "Du hast dein Ziel erreicht! 🎉 Sprich mit Dalila über dein nächstes Ziel.", tip: "Jedes Training und jede Gewohnheit bringt dieses Datum näher.", edit: "Ändern", save: "Ziel speichern", from: "Start" },
    fields: { d: "Datum", w: "Gewicht (kg)", wa: "Taille (cm)", sq: "Kniebeugen", pu: "Liegestütze", su: "Sit-ups", pl: "Plank (s)" } },
  sr: { title: "Napredak", sub: "Sve o tvom napretku na jednom mestu.", weight: "Težina", start: "Početak", change: "Promena", add: "Upiši", addTitle: "Upiši svoje brojeve", addSub: "Popuni samo ono što si danas izmerila.", save: "Sačuvaj", saved: "Sačuvano",
    journal: "Dnevnik treninga", thisWeek: "Ove nedelje", min: "min", workouts: "treninga", days: ["P", "U", "S", "Č", "P", "S", "N"],
    muscles: "Oporavak mišića", musclesSub: "Na osnovu treninga koje si završila u poslednja 3 dana.", fresh: "Odmorne mišićne grupe", ready: "Spremno", recovering: "Oporavlja se",
    groups: { legs: "Noge", glutes: "Gluteus", core: "Stomak", chest: "Grudi", back: "Leđa", shoulders: "Ramena", arms: "Ruke" },
    score: "Test snage", scoreSub: "5 min · testiraj snagu u 4 vežbe", scoreNone: "Još nema testa. Uradi MAX test i upiši rezultate.", addResult: "Upiši rezultate",
    tests: { pu: "Sklekovi", sq: "Čučnjevi", su: "Trbušnjaci", pl: "Plank (s)" },
    pers: "Personalizacija", persLevel: "Nivo tvog plana", persText: "Završavaj treninge i šalji check-in da ti plan još bolje odgovara.",
    history: "Svi unosi", date: "Datum", waist: "Struk", none: "Još nema unosa.",
    fc: { title: "Prognoza", sub: "Izračunato iz tvojih merenja i tvog plana.", goal: "Ciljna težina", setGoal: "Postavi ciljnu težinu", setGoalSub: "Izaberi težinu do koje želiš da stigneš. Možeš je promeniti kad god hoćeš.", left: "još", reach: "Stižeš do cilja oko", weeks: "nedelja", pace: "Tvoj tempo", perWeek: "kg / nedeljno", planned: "Planirani tempo", noTrend: "Upiši težinu bar dva puta, u razmaku od nedelju dana, da vidiš svoj pravi tempo. Do tada se koristi planirani tempo.", wrongWay: "Tvoja težina se trenutno udaljava od cilja. Drži se plana ove nedelje i okrenuće se.", reached: "Stigla si do cilja! 🎉 Dogovori sa Dalilom sledeći cilj.", tip: "Svaki završen trening i upisana navika približava ovaj datum.", edit: "Promeni", save: "Sačuvaj cilj", from: "Početak" },
    fields: { d: "Datum", w: "Težina (kg)", wa: "Struk (cm)", sq: "Čučnjevi", pu: "Sklekovi", su: "Trbušnjaci", pl: "Plank (s)" } },
  sq: { title: "Progresi", sub: "Gjithçka për progresin tënd në një vend.", weight: "Pesha", start: "Fillimi", change: "Ndryshimi", add: "Shëno", addTitle: "Shëno numrat e tu", addSub: "Plotëso vetëm atë që mate sot.", save: "Ruaj", saved: "U ruajt",
    journal: "Ditari i stërvitjes", thisWeek: "Këtë javë", min: "min", workouts: "stërvitje", days: ["H", "M", "M", "E", "P", "Sh", "D"],
    muscles: "Rikuperimi i muskujve", musclesSub: "Bazuar në stërvitjet që ke përfunduar në 3 ditët e fundit.", fresh: "Grupe muskujsh të pushuar", ready: "Gati", recovering: "Po rikuperohet",
    groups: { legs: "Këmbët", glutes: "Gluteus", core: "Bark", chest: "Gjoksi", back: "Shpina", shoulders: "Shpatullat", arms: "Krahët" },
    score: "Testi i forcës", scoreSub: "5 min · testo forcën në 4 ushtrime", scoreNone: "Ende nuk ka test. Bëj testin MAX dhe shëno rezultatet.", addResult: "Shëno rezultatet",
    tests: { pu: "Pompa", sq: "Skuota", su: "Barku", pl: "Plank (s)" },
    pers: "Personalizimi", persLevel: "Niveli i planit tënd", persText: "Përfundo stërvitjet dhe dërgo check-in që plani të të përshtatet edhe më mirë.",
    history: "Të gjitha shënimet", date: "Data", waist: "Beli", none: "Ende nuk ka shënime.",
    fc: { title: "Parashikimi", sub: "Llogaritur nga matjet dhe plani yt.", goal: "Pesha e synuar", setGoal: "Vendos peshën e synuar", setGoalSub: "Zgjidh peshën që dëshiron të arrish. Mund ta ndryshosh kur të duash.", left: "edhe", reach: "Arrin qëllimin rreth", weeks: "javë", pace: "Ritmi yt", perWeek: "kg / javë", planned: "Ritmi i planifikuar", noTrend: "Shëno peshën të paktën dy herë, me një javë diferencë, për të parë ritmin tënd të vërtetë. Deri atëherë përdoret ritmi i planifikuar.", wrongWay: "Pesha jote po largohet nga qëllimi për momentin. Mbaju planit këtë javë dhe do të kthehet.", reached: "E arrite qëllimin! 🎉 Bisedo me Dalilën për qëllimin e radhës.", tip: "Çdo stërvitje e përfunduar dhe zakon i shënuar e afron këtë datë.", edit: "Ndrysho", save: "Ruaj qëllimin", from: "Fillimi" },
    fields: { d: "Data", w: "Pesha (kg)", wa: "Beli (cm)", sq: "Skuota", pu: "Pompa", su: "Barku", pl: "Plank (s)" } },
};

const PX = {
  en: { member: "Member since", streak: "Week streak", minutes: "Workout minutes", completed: "Workouts done", membership: "Membership", active: "Active", until: "Valid until", renew: "Renew", plan: "My workout plan", planDetails: "Plan details", answers: "Change my answers", coach: "Your coach", coachText: "Questions about training or food? Write to me on Instagram.", write: "Write to Dalila", logout: "Log out", legend: ["Done", "Training day"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], wd: ["M", "T", "W", "T", "F", "S", "S"] },
  de: { member: "Mitglied seit", streak: "Wochen am Stück", minutes: "Trainingsminuten", completed: "Trainings erledigt", membership: "Mitgliedschaft", active: "Aktiv", until: "Gültig bis", renew: "Verlängern", plan: "Mein Trainingsplan", planDetails: "Plan ansehen", answers: "Antworten ändern", coach: "Deine Trainerin", coachText: "Fragen zu Training oder Ernährung? Schreib mir auf Instagram.", write: "Dalila schreiben", logout: "Abmelden", legend: ["Erledigt", "Trainingstag"],
    months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], wd: ["M", "D", "M", "D", "F", "S", "S"] },
  sr: { member: "Članica od", streak: "Nedelja zaredom", minutes: "Minuta treninga", completed: "Urađenih treninga", membership: "Članstvo", active: "Aktivno", until: "Važi do", renew: "Produži", plan: "Moj plan treninga", planDetails: "Detalji plana", answers: "Promeni odgovore", coach: "Tvoj trener", coachText: "Pitanja o treningu ili ishrani? Piši mi na Instagramu.", write: "Piši Dalili", logout: "Odjava", legend: ["Urađeno", "Dan treninga"],
    months: ["Januar", "Februar", "Mart", "April", "Maj", "Jun", "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"], wd: ["P", "U", "S", "Č", "P", "S", "N"] },
  sq: { member: "Anëtare që nga", streak: "Javë radhazi", minutes: "Minuta stërvitje", completed: "Stërvitje të kryera", membership: "Anëtarësimi", active: "Aktiv", until: "Vlen deri më", renew: "Zgjat", plan: "Plani im i stërvitjes", planDetails: "Detajet e planit", answers: "Ndrysho përgjigjet", coach: "Trajnerja jote", coachText: "Pyetje për stërvitjen apo ushqimin? Më shkruaj në Instagram.", write: "Shkruaji Dalilës", logout: "Dil", legend: ["Kryer", "Ditë stërvitjeje"],
    months: ["Janar", "Shkurt", "Mars", "Prill", "Maj", "Qershor", "Korrik", "Gusht", "Shtator", "Tetor", "Nëntor", "Dhjetor"], wd: ["H", "M", "M", "E", "P", "Sh", "D"] },
};

const MUSCLES: Record<string, (keyof typeof TX.en.groups)[]> = {
  squat: ["legs", "glutes"], sumo: ["legs", "glutes"], goblet: ["legs", "glutes"], deepsquat: ["legs", "glutes"], wall: ["legs"], lunge: ["legs", "glutes"], dblunge: ["legs", "glutes"],
  sqjump: ["legs", "glutes", "core"], highjump: ["legs", "glutes", "core"], bridge: ["glutes", "core"], dbthrust: ["glutes", "core"], dbrdl: ["glutes", "legs", "back"],
  push: ["chest", "arms", "shoulders"], kneepush: ["chest", "arms", "shoulders"], dbchest: ["chest", "arms"], pike: ["shoulders", "arms"], hspush: ["shoulders", "arms"], dbpress: ["shoulders", "arms"],
  dbrow: ["back", "arms"], pullup: ["back", "arms"], plank: ["core", "shoulders"], situp: ["core"], legraise: ["core"], jackknife: ["core"], climber: ["core", "shoulders"],
  burpee: ["legs", "chest", "core", "shoulders"], jack: ["legs", "shoulders"], walk: ["legs"], walkrun: ["legs"], run: ["legs"], intervals: ["legs"], sprint: ["legs", "glutes"],
};

const num = (v?: string) => { const n = parseFloat(String(v ?? "").replace(",", ".")); return isFinite(n) ? n : null; };
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const card = "rounded-[1.8rem] border border-border bg-card";

/** Looks up the session behind a saved "done" key. */
function useDoneSessions(profile: Answers, done: Done[]) {
  return useMemo(() => { const byCycle = new Map<number, ReturnType<typeof training>>(); const plan = (c: number) => { if (!byCycle.has(c)) byCycle.set(c, training(profile, c)); return byCycle.get(c)!; };
    return done.map((x) => {
    const m = /^c(\d+)w(\d+)d(\d+)$/.exec(x.k);
    const s = m ? plan(+m[1])[+m[2]]?.[+m[3]]?.session : undefined;
    return { d: x.d, minutes: s?.minutes ?? profile.minutes, exs: s ? Array.from(new Set(s.items.map((i) => i.ex))) : [] };
  }); }, [profile, done]);
}

const Ring = ({ pct, size = 64, stroke = 7, children }: { pct: number; size?: number; stroke?: number; children?: React.ReactNode }) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <span className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="hsl(var(--secondary))" strokeWidth={stroke} />
        {pct > 0 && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="hsl(var(--vermilion))" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${(Math.min(pct, 100) / 100) * c} ${c}`} />}</svg>
      <span className="absolute font-body text-sm font-semibold">{children}</span>
    </span>
  );
};

const Spark = ({ vals, className = "" }: { vals: number[]; className?: string }) => {
  if (vals.length < 2) return null;
  const W = 120, H = 48, max = Math.max(...vals), min = Math.min(...vals), span = max - min || 1;
  const p = vals.map((v, i) => [(i / (vals.length - 1)) * (W - 8) + 4, H - 6 - ((v - min) / span) * (H - 12)]);
  const d = p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className}>
      <defs><linearGradient id="spk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="hsl(var(--vermilion))" stopOpacity=".25" /><stop offset="1" stopColor="hsl(var(--vermilion))" stopOpacity="0" /></linearGradient></defs>
      <path d={`${d} L${p[p.length - 1][0]},${H} L${p[0][0]},${H} Z`} fill="url(#spk)" />
      <path d={d} fill="none" stroke="hsl(var(--vermilion))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={p[p.length - 1][0]} cy={p[p.length - 1][1]} r="3.5" fill="hsl(var(--vermilion))" />
    </svg>
  );
};

export const EntryDialog = ({ open, onOpenChange, lang, onSave }: { open: boolean; onOpenChange: (v: boolean) => void; lang: Lang; onSave: (e: Entry) => Promise<void> }) => {
  const t = TX[lang];
  const [form, setForm] = useState<Entry>({ d: iso(new Date()) });
  const [busy, setBusy] = useState(false);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-md rounded-[1.8rem] p-6">
        <DialogTitle className="font-display text-3xl font-normal">{t.addTitle}</DialogTitle>
        <DialogDescription className="font-body text-sm text-muted-foreground -mt-1">{t.addSub}</DialogDescription>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {(["d", "w", "wa", "pu", "sq", "su", "pl"] as const).map((k) => (
            <label key={k} className={k === "d" ? "col-span-2" : ""}>
              <span className="block font-body text-[11px] text-muted-foreground mb-1">{t.fields[k]}</span>
              <Input type={k === "d" ? "date" : "number"} inputMode={k === "d" ? undefined : "decimal"} value={form[k] ?? ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="h-12 rounded-2xl bg-secondary/50 border-0 text-base" />
            </label>
          ))}
        </div>
        <button disabled={busy} onClick={async () => { setBusy(true); await onSave(form); setBusy(false); setForm({ d: iso(new Date()) }); onOpenChange(false); }}
          className="mt-3 w-full h-13 py-4 rounded-2xl bg-[hsl(var(--vermilion))] text-white font-body text-sm font-medium inline-flex items-center justify-center gap-2">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} {t.save}
        </button>
      </DialogContent>
    </Dialog>
  );
};



/** Goal weight + when she gets there, from her weigh-ins (or the planned pace). */
const Forecast = ({ lang, profile, progress, goalWeight, onSaveGoal }: { lang: Lang; profile: Answers; progress: Entry[]; goalWeight?: number; onSaveGoal: (n: number) => Promise<void> }) => {
  const t = TX[lang].fc;
  const [edit, setEdit] = useState(false);
  const [busy, setBusy] = useState(false);
  const pts = progress.map((e) => ({ t: new Date(e.d + "T12:00").getTime(), w: num(e.w) })).filter((p): p is { t: number; w: number } => p.w !== null).sort((a, b) => a.t - b.t);
  const cur = pts.length ? pts[pts.length - 1].w : profile.weight;
  const start = pts.length ? pts[0].w : profile.weight;
  const suggest = useMemo(() => { const h = profile.height / 100; const bmi22 = Math.round(22 * h * h); const lose = profile.goals.includes("lose") || profile.goals.includes("tone"); return lose ? Math.max(bmi22, Math.round(profile.weight - 8)) : profile.goals.includes("muscle") ? Math.round(profile.weight + 2) : Math.round(profile.weight); }, [profile]);
  const [draft, setDraft] = useState(String(goalWeight ?? suggest));
  // real pace: least-squares slope over the last 10 weigh-ins, needs >= 7 days of data
  const recent = pts.slice(-10);
  let realPace: number | null = null;
  if (recent.length >= 2 && recent[recent.length - 1].t - recent[0].t >= 6 * 864e5) {
    const mx = recent.reduce((a, p) => a + p.t, 0) / recent.length, my = recent.reduce((a, p) => a + p.w, 0) / recent.length;
    const sl = recent.reduce((a, p) => a + (p.t - mx) * (p.w - my), 0) / (recent.reduce((a, p) => a + (p.t - mx) ** 2, 0) || 1);
    realPace = Math.round(sl * 7 * 864e5 * 100) / 100;
  }
  const goal = goalWeight;
  const plannedPace = goal === undefined ? 0 : goal < cur ? -Math.round(cur * 0.006 * 100) / 100 : Math.round(cur * 0.0025 * 100) / 100;
  const left = goal === undefined ? 0 : Math.round((goal - cur) * 10) / 10;
  const towards = realPace !== null && left !== 0 && Math.sign(realPace) === Math.sign(left) && Math.abs(realPace) >= 0.05;
  const pace = towards ? realPace! : plannedPace;
  const weeks = goal === undefined || left === 0 || !pace ? 0 : Math.max(1, Math.ceil(left / pace));
  const eta = new Date(Date.now() + weeks * 7 * 864e5);
  const reached = goal !== undefined && (start >= goal ? cur <= goal : cur >= goal) && pts.length > 0 && Math.abs(start - goal) > 0.2;
  const pct = goal === undefined || start === goal ? 0 : Math.max(0, Math.min(100, Math.round(((start - cur) / (start - goal)) * 100)));
  const f = (n: number) => String(n).replace(".", lang === "en" ? "." : ",");

  if (goal === undefined || edit) return (
    <section className={`${card} p-5`}>
      <h2 className="font-display text-2xl">{t.setGoal}</h2>
      <p className="font-body text-xs text-muted-foreground mt-1">{t.setGoalSub}</p>
      <div className="mt-4 flex items-center justify-between gap-2 rounded-[1.6rem] bg-secondary/60 p-4">
        <button onClick={() => setDraft(String(Math.round(((parseFloat(draft.replace(",", ".")) || suggest) - 0.5) * 10) / 10))} className="h-12 w-12 rounded-full bg-card border border-border text-2xl leading-none">−</button>
        <div className="flex items-baseline"><input inputMode="decimal" value={draft} onChange={(e) => setDraft(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))} className="w-28 bg-transparent text-center font-display text-5xl outline-none" /><span className="font-body text-sm text-muted-foreground">kg</span></div>
        <button onClick={() => setDraft(String(Math.round(((parseFloat(draft.replace(",", ".")) || suggest) + 0.5) * 10) / 10))} className="h-12 w-12 rounded-full bg-card border border-border text-2xl leading-none">+</button>
      </div>
      <button disabled={busy} onClick={async () => { const n = parseFloat(draft.replace(",", ".")); if (!isFinite(n) || n < 30 || n > 250) return; setBusy(true); await onSaveGoal(n); setBusy(false); setEdit(false); }}
        className="mt-3 w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-body text-sm font-medium inline-flex items-center justify-center gap-2">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Target className="h-4 w-4" />} {t.save}</button>
    </section>
  );

  return (
    <section className="overflow-hidden rounded-[1.8rem] text-white bg-[radial-gradient(90%_100%_at_85%_0%,hsl(6_85%_55%),hsl(355_72%_34%)_55%,hsl(345_60%_16%))]">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-body text-xs opacity-85"><Target className="h-4 w-4" /> {t.title}</span>
          <button onClick={() => { setDraft(String(goal)); setEdit(true); }} className="rounded-full bg-white/15 px-3 py-1.5 font-body text-xs">{t.edit}</button>
        </div>
        {reached ? <p className="font-display text-3xl leading-tight mt-4">{t.reached}</p> : <>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div><div className="font-display text-6xl leading-none">{f(Math.abs(left))}<span className="font-body text-base opacity-80 ml-1">kg</span></div><div className="font-body text-sm opacity-85 mt-1">{t.left} · {t.goal} {f(goal)} kg</div></div>
            <div className="text-right"><div className="font-display text-4xl leading-none">~{weeks}</div><div className="font-body text-xs opacity-85">{t.weeks}</div></div>
          </div>
          <div className="mt-5">
            <div className="h-2.5 rounded-full bg-white/20 overflow-hidden"><div className="h-full rounded-full bg-white transition-all" style={{ width: `${Math.max(4, pct)}%` }} /></div>
            <div className="mt-1.5 flex justify-between font-body text-[11px] opacity-80"><span>{t.from} {f(start)} kg</span><span>{pct}%</span><span>{f(goal)} kg</span></div>
          </div>
        </>}
      </div>
      {!reached && <div className="bg-black/15 p-5 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-white/10 p-3"><div className="font-body text-[11px] opacity-75">{t.reach}</div><div className="font-body text-sm font-semibold mt-0.5">{eta.toLocaleDateString(lang === "sr" ? "sr-Latn" : lang, { day: "numeric", month: "long", year: "numeric" })}</div></div>
          <div className="rounded-2xl bg-white/10 p-3"><div className="font-body text-[11px] opacity-75">{towards ? t.pace : t.planned}</div><div className="font-body text-sm font-semibold mt-0.5">{pace > 0 ? "+" : ""}{f(pace)} {t.perWeek}</div></div>
        </div>
        <p className="font-body text-xs opacity-85 leading-relaxed">{realPace === null ? t.noTrend : !towards && left !== 0 && Math.abs(realPace) >= 0.05 ? t.wrongWay : t.tip}</p>
      </div>}
    </section>
  );
};

/** "Napredak" tab: weight, training journal, muscle recovery, strength test, personalisation. */
export const ProgressTab = ({ lang, profile, done, progress, checkins, onSave, goalWeight, onSaveGoal, children }: {
  lang: Lang; profile: Answers; done: Done[]; progress: Entry[]; checkins?: number; onSave: (e: Entry) => Promise<void>; children?: React.ReactNode;
  goalWeight?: number; onSaveGoal: (n: number) => Promise<void>;
}) => {
  const t = TX[lang];
  const [add, setAdd] = useState(false);
  const [hist, setHist] = useState(false);
  const sessions = useDoneSessions(profile, done);

  const weights = progress.filter((e) => num(e.w) !== null).map((e) => num(e.w)!);
  const startW = weights.length ? weights[0] : profile.weight; const lastW = weights.length ? weights[weights.length - 1] : startW;
  const wDiff = Math.round((lastW - startW) * 10) / 10;

  const now = new Date(); const monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay() + 6) % 7)); monday.setHours(0, 0, 0, 0);
  const weekDays = Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(monday.getDate() + i); return iso(d); });
  const thisWeek = sessions.filter((s) => weekDays.includes(s.d));
  const weekMin = thisWeek.reduce((a, s) => a + s.minutes, 0);

  const groups = Object.keys(t.groups) as (keyof typeof t.groups)[];
  const lastWorked: Record<string, number> = {};
  sessions.forEach((s) => { const ts = new Date(s.d + "T18:00:00").getTime(); s.exs.forEach((ex) => (MUSCLES[ex] || []).forEach((g) => { lastWorked[g] = Math.max(lastWorked[g] || 0, ts); })); });
  const rec = (g: string) => (lastWorked[g] ? Math.max(0, Math.min(100, Math.round(((Date.now() - lastWorked[g]) / 36e5 / 48) * 100))) : 100);
  const freshN = groups.filter((g) => rec(g) >= 100).length;

  const tests = (["pu", "sq", "su", "pl"] as const).map((k) => {
    const vs = progress.map((e) => num(e[k])).filter((v): v is number => v !== null);
    return { k, last: vs[vs.length - 1], diff: vs.length > 1 ? Math.round((vs[vs.length - 1] - vs[0]) * 10) / 10 : 0 };
  });
  const anyTest = tests.some((x) => x.last !== undefined);
  const pers = Math.min(100, 40 + Math.min(done.length, 12) * 3 + (progress.length ? 8 : 0) + Math.min(checkins || 0, 4) * 4);

  return (
    <div className="space-y-5">
      <header className="pt-1">
        <h1 className="font-display text-5xl leading-none">{t.title}</h1>
        <p className="font-body text-sm text-muted-foreground mt-2">{t.sub}</p>
      </header>

      <Forecast lang={lang} profile={profile} progress={progress} goalWeight={goalWeight} onSaveGoal={onSaveGoal} />

      {/* weight */}
      <section className={`${card} p-5`}>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">{t.weight}</h2>
          <button onClick={() => setAdd(true)} className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--vermilion))] text-white px-3.5 py-2 font-body text-xs font-medium"><Plus className="h-3.5 w-3.5" /> {t.add}</button>
        </div>
        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <div className="font-display text-6xl leading-none">{String(lastW).replace(".", lang === "en" ? "." : ",")}<span className="font-body text-base text-muted-foreground ml-1">kg</span></div>
            <div className="mt-3 flex flex-wrap gap-2 font-body text-xs">
              <span className="rounded-full bg-secondary px-3 py-1.5">{t.start}: {startW} kg</span>
              {wDiff !== 0 && <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 ${wDiff < 0 ? "bg-[hsl(150_45%_40%/0.14)] text-[hsl(150_50%_28%)]" : "bg-[hsl(var(--vermilion)/0.12)] text-[hsl(var(--vermilion))]"}`}>{wDiff < 0 ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />}{Math.abs(wDiff)} kg</span>}
            </div>
          </div>
          {weights.length > 1 ? <Spark vals={weights} className="h-20 w-36" /> : <span className="h-20 w-20 rounded-2xl bg-secondary/70 inline-flex items-center justify-center"><Scale className="h-7 w-7 text-muted-foreground" /></span>}
        </div>
      </section>

      {/* journal */}
      <section className={`${card} p-5`}>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">{t.journal}</h2>
          <span className="font-body text-xs text-muted-foreground">{t.thisWeek}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-secondary/60 p-4"><Timer className="h-4 w-4 text-[hsl(var(--vermilion))]" /><div className="font-display text-4xl leading-none mt-2">{weekMin}</div><div className="font-body text-xs text-muted-foreground mt-1">{t.min}</div></div>
          <div className="rounded-2xl bg-secondary/60 p-4"><Dumbbell className="h-4 w-4 text-[hsl(var(--vermilion))]" /><div className="font-display text-4xl leading-none mt-2">{thisWeek.length}<span className="text-xl text-muted-foreground">/{profile.days}</span></div><div className="font-body text-xs text-muted-foreground mt-1">{t.workouts}</div></div>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
          {weekDays.map((d, i) => { const ok = thisWeek.some((s) => s.d === d); const isT = d === iso(now); return (
            <div key={d} className="flex flex-col items-center gap-1.5">
              <span className={`h-10 w-10 rounded-full inline-flex items-center justify-center ${ok ? "bg-[hsl(var(--vermilion))] text-white" : isT ? "ring-2 ring-[hsl(var(--vermilion))]" : "bg-secondary/70"}`}>{ok ? <Check className="h-4 w-4" /> : <span className="font-body text-xs">{new Date(d + "T12:00").getDate()}</span>}</span>
              <span className={`font-body text-[10px] ${isT ? "font-semibold" : "text-muted-foreground"}`}>{t.days[i]}</span>
            </div>
          ); })}
        </div>
      </section>

      {/* muscle recovery */}
      <section className={`${card} p-5`}>
        <h2 className="font-display text-2xl">{t.muscles}</h2>
        <p className="font-body text-xs text-muted-foreground mt-1">{t.musclesSub}</p>
        <div className="mt-4 flex items-center gap-4 rounded-2xl bg-stage text-[hsl(37_40%_90%)] p-4">
          <Ring pct={(freshN / groups.length) * 100} size={60} stroke={6}><span className="text-[hsl(37_40%_90%)]">{freshN}</span></Ring>
          <div><div className="font-body text-sm font-medium">{t.fresh}</div><div className="font-body text-xs opacity-70">{freshN} / {groups.length}</div></div>
        </div>
        <ul className="mt-4 space-y-3">
          {groups.map((g) => { const p = rec(g); return (
            <li key={g} className="flex items-center gap-3">
              <span className="w-20 shrink-0 font-body text-sm">{t.groups[g]}</span>
              <span className="flex-1 h-2.5 rounded-full bg-secondary overflow-hidden"><span className="block h-full rounded-full transition-all" style={{ width: `${p}%`, background: p >= 100 ? "hsl(150 45% 38%)" : "hsl(var(--vermilion))" }} /></span>
              <span className={`w-24 shrink-0 text-right font-body text-[11px] ${p >= 100 ? "text-[hsl(150_45%_32%)]" : "text-[hsl(var(--vermilion))]"}`}>{p >= 100 ? t.ready : `${t.recovering} ${p}%`}</span>
            </li>
          ); })}
        </ul>
      </section>

      {/* strength test */}
      <section className="overflow-hidden rounded-[1.8rem] bg-stage text-[hsl(37_40%_90%)]">
        <div className="relative p-5 pb-0 flex items-start justify-between gap-2">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--vermilion))] px-2.5 py-1 font-body text-[10px] font-medium text-white"><Trophy className="h-3 w-3" /> MAX</span>
            <h2 className="font-display text-4xl leading-none mt-3">{t.score}</h2>
            <p className="font-body text-xs opacity-75 mt-2 max-w-[11rem]">{t.scoreSub}</p>
          </div>
          {ALL_EXERCISES.squat?.frames.length ? <MovingFigure ex="squat" className="h-36 w-48 -mr-4 rounded-2xl bg-[hsl(37_40%_93%)]" /> : null}
        </div>
        <div className="p-5">
          {anyTest ? (
            <div className="grid grid-cols-2 gap-2.5">
              {tests.map((x) => (
                <div key={x.k} className="rounded-2xl bg-white/[0.07] p-3.5">
                  <div className="font-body text-[11px] opacity-70">{t.tests[x.k]}</div>
                  <div className="flex items-baseline gap-2 mt-1"><span className="font-display text-3xl leading-none">{x.last ?? "-"}</span>{x.diff > 0 && <span className="inline-flex items-center font-body text-xs text-[hsl(150_60%_70%)]"><ArrowUp className="h-3 w-3" />{x.diff}</span>}</div>
                </div>
              ))}
            </div>
          ) : <p className="font-body text-sm opacity-80">{t.scoreNone}</p>}
          <button onClick={() => setAdd(true)} className="mt-4 w-full py-3.5 rounded-2xl bg-[hsl(37_40%_93%)] text-[hsl(var(--primary))] font-body text-sm font-medium">{t.addResult}</button>
        </div>
      </section>

      {/* personalisation */}
      <section className={`${card} p-5`}>
        <h2 className="font-display text-2xl">{t.pers}</h2>
        <div className="mt-3 flex items-center gap-4">
          <div className="flex-1"><div className="font-body text-sm font-medium">{t.persLevel}</div><p className="font-body text-xs text-muted-foreground mt-1 leading-relaxed">{t.persText}</p></div>
          <Ring pct={pers} size={68}>{pers}%</Ring>
        </div>
      </section>

      {children}

      {/* history */}
      <section className={`${card} p-5`}>
        <button onClick={() => setHist(!hist)} className="w-full flex items-center justify-between"><h2 className="font-display text-2xl">{t.history}</h2><ChevronRight className={`h-4 w-4 transition-transform ${hist ? "rotate-90" : ""}`} /></button>
        {hist && (progress.length === 0 ? <p className="font-body text-sm text-muted-foreground mt-3">{t.none}</p> : (
          <ul className="mt-3 divide-y divide-border">
            {progress.slice().reverse().map((e, i) => (
              <li key={i} className="py-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-sm">
                <span className="w-24 text-muted-foreground text-xs">{new Date(e.d + "T12:00").toLocaleDateString(lang === "sr" ? "sr-Latn" : lang, { day: "numeric", month: "short", year: "numeric" })}</span>
                {e.w && <span>{e.w} kg</span>}{e.wa && <span>{t.waist} {e.wa}</span>}
                {(["pu", "sq", "su", "pl"] as const).filter((k) => e[k]).map((k) => <span key={k} className="text-muted-foreground">{t.tests[k]} <b className="font-medium text-foreground">{e[k]}</b></span>)}
              </li>
            ))}
          </ul>
        ))}
      </section>

      <EntryDialog open={add} onOpenChange={setAdd} lang={lang} onSave={onSave} />
    </div>
  );
};

/** "Profil" tab: stats, membership, plan calendar, coach, log out. */
export const ProfileTab = ({ lang, name, email, since, profile, startFallback, done, planName, until, onRenew, onPlan, onRedo, onLogout, igHref, children }: {
  lang: Lang; name: string; email?: string; since?: string; profile: Answers; startFallback?: string; done: Done[]; planName: string; until?: string | null;
  onRenew: () => void; onPlan: () => void; onRedo: () => void; onLogout: () => void; igHref: string; children?: React.ReactNode;
}) => {
  const t = PX[lang];
  const sessions = useDoneSessions(profile, done);
  const minutes = sessions.reduce((a, s) => a + s.minutes, 0);
  // consecutive weeks (ending this or last week) with at least one finished workout
  const streak = useMemo(() => {
    const wk = (d: string) => { const x = new Date(d + "T12:00"); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
    const set = new Set(sessions.map((s) => wk(s.d)));
    let n = 0; const cur = new Date(); cur.setDate(cur.getDate() - ((cur.getDay() + 6) % 7));
    if (!set.has(iso(cur))) cur.setDate(cur.getDate() - 7);
    while (set.has(iso(cur))) { n++; cur.setDate(cur.getDate() - 7); }
    return n;
  }, [sessions]);

  const pos = useMemo(() => planPosition(profile, startFallback), [profile, startFallback]);
  const weeks = useMemo(() => training(profile, pos.cycle), [profile, pos.cycle]);
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const todayIdx = pos.week * 7 + pos.day; const today0 = new Date(); today0.setHours(12, 0, 0, 0);
  const trainOn = (d: Date) => { const off = Math.round((d.getTime() - today0.getTime()) / 864e5); const i = (((todayIdx + off) % 28) + 28) % 28; return weeks[Math.floor(i / 7)][i % 7].type === "train"; };
  const doneDays = new Set(done.map((x) => x.d));
  const first = (month.getDay() + 6) % 7; const dim = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: dim }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1, 12))];
  const fmt = (d: string) => new Date(d + (d.length === 10 ? "T12:00" : "")).toLocaleDateString(lang === "sr" ? "sr-Latn" : lang, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="space-y-5">
      <section className="text-center pt-2">
        <span className="mx-auto h-24 w-24 rounded-full bg-[radial-gradient(circle_at_30%_25%,hsl(6_85%_58%),hsl(355_72%_32%))] text-white inline-flex items-center justify-center font-display text-5xl italic shadow-[0_18px_40px_-16px_hsl(350_70%_30%/0.7)]">{(name || email || "?").charAt(0).toUpperCase()}</span>
        <h1 className="font-display text-4xl mt-4">{name || email}</h1>
        {since && <p className="font-body text-xs text-muted-foreground mt-1">{t.member} {fmt(since.slice(0, 10))}</p>}
        <div className="mt-6 grid grid-cols-3 divide-x divide-border rounded-[1.6rem] border border-border bg-card py-4">
          {([[Flame, streak, t.streak], [Timer, minutes, t.minutes], [Dumbbell, done.length, t.completed]] as const).map(([I, v, l]) => (
            <div key={l} className="px-2"><I className="h-4 w-4 mx-auto text-[hsl(var(--vermilion))]" /><div className="font-display text-3xl leading-none mt-2">{v}</div><div className="font-body text-[10px] text-muted-foreground mt-1">{l}</div></div>
          ))}
        </div>
      </section>

      <section className="rounded-[1.8rem] p-5 text-white bg-[radial-gradient(90%_100%_at_85%_0%,hsl(6_85%_55%),hsl(355_72%_34%)_55%,hsl(345_60%_16%))]">
        <div className="flex items-center justify-between">
          <span className="font-body text-[10px] tracking-luxe uppercase opacity-80">{t.membership}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 font-body text-[11px]"><Check className="h-3 w-3" /> {t.active}</span>
        </div>
        <div className="mt-3 flex items-center gap-2 font-display text-3xl"><Crown className="h-6 w-6" /> {planName}</div>
        {until && <p className="font-body text-sm opacity-85 mt-1">{t.until} {fmt(until)}</p>}
        <button onClick={onRenew} className="mt-4 w-full py-3.5 rounded-2xl bg-white text-[hsl(355_72%_34%)] font-body text-sm font-medium">{t.renew}</button>
      </section>

      <section className={`${card} p-5`}>
        <h2 className="font-display text-2xl">{t.plan}</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={onPlan} className="py-3 rounded-2xl border border-border font-body text-sm font-medium inline-flex items-center justify-center gap-1.5"><Sparkles className="h-4 w-4 text-[hsl(var(--vermilion))]" /> {t.planDetails}</button>
          <button onClick={onRedo} className="py-3 rounded-2xl border border-border font-body text-sm font-medium inline-flex items-center justify-center gap-1.5"><RefreshCw className="h-4 w-4 text-[hsl(var(--vermilion))]" /> {t.answers}</button>
        </div>
        <div className="mt-5 rounded-2xl bg-secondary/50 p-4">
          <div className="flex items-center justify-between">
            <button aria-label="prev" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="h-9 w-9 rounded-full bg-card inline-flex items-center justify-center"><ChevronLeft className="h-4 w-4" /></button>
            <span className="font-display text-2xl">{t.months[month.getMonth()]} {month.getFullYear()}</span>
            <button aria-label="next" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="h-9 w-9 rounded-full bg-card inline-flex items-center justify-center"><ChevronRight className="h-4 w-4" /></button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-y-1.5 text-center">
            {t.wd.map((w, i) => <span key={i} className="font-body text-[10px] text-muted-foreground pb-1">{w}</span>)}
            {cells.map((d, i) => { if (!d) return <span key={i} />; const k = iso(d); const ok = doneDays.has(k); const isT = k === iso(new Date()); const tr = trainOn(d); return (
              <span key={i} className="flex flex-col items-center">
                <span className={`h-9 w-9 rounded-full inline-flex items-center justify-center font-body text-sm ${ok ? "bg-[hsl(var(--vermilion))] text-white" : isT ? "ring-2 ring-[hsl(var(--vermilion))] font-semibold" : ""}`}>{d.getDate()}</span>
                <span className={`mt-0.5 h-1 w-1 rounded-full ${tr && !ok ? "bg-[hsl(var(--primary))]" : "bg-transparent"}`} />
              </span>
            ); })}
          </div>
          <div className="mt-3 flex justify-center gap-4 font-body text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--vermilion))]" />{t.legend[0]}</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" />{t.legend[1]}</span>
          </div>
        </div>
      </section>

      <section className={`${card} p-5`}>
        <h2 className="font-display text-2xl">{t.coach}</h2>
        <p className="font-body text-sm text-muted-foreground mt-1">{t.coachText}</p>
        <a href={igHref} target="_blank" rel="noopener noreferrer" className="mt-4 w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-body text-sm font-medium inline-flex items-center justify-center gap-2"><Instagram className="h-4 w-4" /> {t.write}</a>
      </section>

      {children}

      <button onClick={onLogout} className="w-full py-4 rounded-2xl border border-border bg-card font-body text-sm font-medium inline-flex items-center justify-center gap-2 text-[hsl(var(--vermilion))]"><LogOut className="h-4 w-4" /> {t.logout}</button>
    </div>
  );
};

