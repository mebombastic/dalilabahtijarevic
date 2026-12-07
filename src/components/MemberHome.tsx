import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Calculator, Check, ClipboardList, Dumbbell, Flame, Lock, LogOut, MessageCircle, RefreshCw, Sparkles, TrendingUp, Utensils, Home, HeartPulse } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { doneKey, planPosition, training, type Answers, type Done } from "@/lib/plan";
import { QUIZ } from "@/data/quizText";
import { HABITS } from "@/data/coachText";
import { ALL_EXERCISES } from "@/data/exercisesExtra";
import { habitKeys, mondayOf } from "@/components/CoachTools";
import coachBubble from "@/assets/coach-bubble.webp";
import { WorkoutDetail, WorkoutPlayer, CustomBuilder, WT, MovingFigure } from "@/components/WorkoutScreens";
import { SlidersHorizontal, ChevronRight, BarChart3, MapPin, Clock3, CalendarDays, ArrowUp } from "lucide-react";
import type { Session } from "@/lib/plan";

type Prog = { d: string; w?: string; sq?: string; pu?: string; su?: string; pl?: string };
const G = {
  en: { custom: "Make your own workout", score: "MAX push-ups", scoreSq: "MAX squats", scoreNone: "Do your MAX test to see your progress", goal: "My goal", level: "Level", location: "Location", duration: "Duration", home: "Home", gym: "Gym", flex: "Flexible schedule", flexText: "You train {d} times a week. Missed a day? Just carry on with the next workout, your plan moves with you.", see: "See today's workout", later: "Change my answers",
    levels: ["Beginner", "Restart", "Regular", "Advanced"],
    goals: { lose: ["Lose body fat", "A leaner, lighter body with a plan that burns fat and keeps your muscles."], muscle: ["Build strength", "Stronger muscles and more power, step by step every week."], tone: ["Tone and shape", "Firmer legs, glutes and arms, with a plan made for shape."], fit: ["Get fitter", "More stamina and energy for every day."], eat: ["Eat healthier", "Better food habits with training that supports them."], energy: ["More energy", "Less stress and more energy with movement you enjoy."] } },
  de: { custom: "Eigenes Training erstellen", score: "MAX Liegestütze", scoreSq: "MAX Kniebeugen", scoreNone: "Mach deinen MAX-Test, um deinen Fortschritt zu sehen", goal: "Mein Ziel", level: "Niveau", location: "Ort", duration: "Dauer", home: "Zuhause", gym: "Studio", flex: "Flexibler Plan", flexText: "Du trainierst {d} Mal pro Woche. Einen Tag verpasst? Mach einfach mit dem nächsten Training weiter, dein Plan geht mit dir mit.", see: "Heutiges Training ansehen", later: "Antworten ändern",
    levels: ["Anfängerin", "Wiedereinstieg", "Regelmäßig", "Fortgeschritten"],
    goals: { lose: ["Körperfett verlieren", "Ein schlankerer, leichterer Körper mit einem Plan, der Fett verbrennt und Muskeln erhält."], muscle: ["Kraft aufbauen", "Stärkere Muskeln und mehr Kraft, jede Woche ein Stück."], tone: ["Straffen und formen", "Straffere Beine, Po und Arme, mit einem Plan für deine Form."], fit: ["Fitter werden", "Mehr Ausdauer und Energie für jeden Tag."], eat: ["Gesünder essen", "Bessere Essgewohnheiten mit passendem Training."], energy: ["Mehr Energie", "Weniger Stress und mehr Energie durch Bewegung, die Spaß macht."] } },
  sr: { custom: "Napravi svoj trening", score: "MAX sklekovi", scoreSq: "MAX čučnjevi", scoreNone: "Uradi MAX test da vidiš svoj napredak", goal: "Moj cilj", level: "Nivo", location: "Lokacija", duration: "Trajanje", home: "Kod kuće", gym: "Teretana", flex: "Fleksibilan raspored", flexText: "Treniraš {d} puta nedeljno. Propustila si dan? Samo nastavi sa sledećim treningom, plan ide uz tebe.", see: "Pogledaj današnji trening", later: "Promeni odgovore",
    levels: ["Početnica", "Povratak", "Redovno", "Napredno"],
    goals: { lose: ["Smanji masne naslage", "Vitkije i lakše telo, sa planom koji topi masnoću i čuva mišiće."], muscle: ["Izgradi snagu", "Jači mišići i više snage, korak po korak svake nedelje."], tone: ["Zategni i oblikuj", "Čvršće noge, gluteus i ruke, sa planom za oblik."], fit: ["Bolja kondicija", "Više izdržljivosti i energije za svaki dan."], eat: ["Zdravija ishrana", "Bolje navike u ishrani uz trening koji ih prati."], energy: ["Više energije", "Manje stresa i više energije kroz pokret koji voliš."] } },
  sq: { custom: "Krijo stërvitjen tënde", score: "MAX pompa", scoreSq: "MAX skuota", scoreNone: "Bëj testin MAX për të parë progresin tënd", goal: "Qëllimi im", level: "Niveli", location: "Vendi", duration: "Kohëzgjatja", home: "Në shtëpi", gym: "Palestër", flex: "Orar fleksibël", flexText: "Stërvitesh {d} herë në javë. E humbe një ditë? Thjesht vazhdo me stërvitjen tjetër, plani shkon me ty.", see: "Shiko stërvitjen e sotme", later: "Ndrysho përgjigjet",
    levels: ["Fillestare", "Rikthim", "Rregullisht", "E avancuar"],
    goals: { lose: ["Ul yndyrën e tepërt", "Trup më i hollë dhe më i lehtë, me plan që shkrin yndyrën dhe ruan muskujt."], muscle: ["Ndërto forcë", "Muskuj më të fortë dhe më shumë forcë, hap pas hapi çdo javë."], tone: ["Shtrëngo dhe formëso", "Këmbë, gluteus dhe krahë më të forta, me plan për formën."], fit: ["Kondicion më i mirë", "Më shumë qëndrueshmëri dhe energji për çdo ditë."], eat: ["Ushqim më i shëndetshëm", "Zakone më të mira ushqimore me stërvitje që i shoqëron."], energy: ["Më shumë energji", "Më pak stres dhe më shumë energji përmes lëvizjes që do."] } },
};

type Lang = "en" | "de" | "sr" | "sq";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

const T = {
  en: { days: ["M", "T", "W", "T", "F", "S", "S"], today: "Today", ready: "Ready, {n}?", readyNo: "Ready?", sub: "Let's do today's workout!", rest: "Rest day today. Take a walk and stretch.", easy: "Easy day today, move a little.", special: "Made for you", rounds: "rounds", doneToday: "Done today", workouts: "workouts",
    quick: [["Smart Plate", "Log your food"], ["My answers", "Change your plan"]], tasks: "Today's tasks",
    t: { coach: ["Question for Dalila", "Ask me anything"], food: ["Nutrition", "Log your food"], habits: ["Habits", "done today"], checkin: ["Check-in", "Sent this week", "Not sent yet"], progress: ["Progress", "Last weight", "Add your numbers"] },
    nav: ["Home", "Training", "Food", "Progress", "Check-in"], logout: "Log out", vip: "VIP" },
  de: { days: ["M", "D", "M", "D", "F", "S", "S"], today: "Heute", ready: "Bereit, {n}?", readyNo: "Bereit?", sub: "Lass uns das heutige Training machen!", rest: "Heute ist Ruhetag. Geh spazieren und dehn dich.", easy: "Heute ein lockerer Tag, beweg dich ein bisschen.", special: "Für dich gemacht", rounds: "Runden", doneToday: "Heute erledigt", workouts: "Trainings",
    quick: [["Smart Plate", "Essen eintragen"], ["Meine Antworten", "Plan ändern"]], tasks: "Heutige Aufgaben",
    t: { coach: ["Frage an Dalila", "Frag mich alles"], food: ["Ernährung", "Essen eintragen"], habits: ["Gewohnheiten", "heute erledigt"], checkin: ["Check-in", "Diese Woche gesendet", "Noch nicht gesendet"], progress: ["Fortschritt", "Letztes Gewicht", "Werte eintragen"] },
    nav: ["Start", "Training", "Essen", "Fortschritt", "Check-in"], logout: "Abmelden", vip: "VIP" },
  sr: { days: ["P", "U", "S", "Č", "P", "S", "N"], today: "Danas", ready: "Spremna, {n}?", readyNo: "Spremna?", sub: "Hajde da uradimo današnji trening!", rest: "Danas je dan odmora. Prošetaj i istegni se.", easy: "Danas lagan dan, malo se pokreni.", special: "Posebno za tebe", rounds: "kruga", doneToday: "Urađeno danas", workouts: "treninga",
    quick: [["Smart Plate", "Upiši hranu"], ["Moji odgovori", "Promeni plan"]], tasks: "Današnji zadaci",
    t: { coach: ["Pitanje za Dalilu", "Pitaj me bilo šta"], food: ["Ishrana", "Upiši hranu"], habits: ["Navike", "urađeno danas"], checkin: ["Check-in", "Poslat ove nedelje", "Još nije poslat"], progress: ["Napredak", "Poslednja težina", "Upiši svoje brojeve"] },
    nav: ["Početna", "Trening", "Ishrana", "Napredak", "Check-in"], logout: "Odjava", vip: "VIP" },
  sq: { days: ["H", "M", "M", "E", "P", "Sh", "D"], today: "Sot", ready: "E gatshme, {n}?", readyNo: "E gatshme?", sub: "Hajde ta bëjmë stërvitjen e sotme!", rest: "Sot është ditë pushimi. Shëtit pak dhe zgjatu.", easy: "Sot ditë e lehtë, lëviz pak.", special: "Posaçërisht për ty", rounds: "raunde", doneToday: "Kryer sot", workouts: "stërvitje",
    quick: [["Smart Plate", "Shëno ushqimin"], ["Përgjigjet e mia", "Ndrysho planin"]], tasks: "Detyrat e sotme",
    t: { coach: ["Pyetje për Dalilën", "Më pyet çfarëdo"], food: ["Ushqimi", "Shëno ushqimin"], habits: ["Zakonet", "kryer sot"], checkin: ["Check-in", "Dërguar këtë javë", "Ende i padërguar"], progress: ["Progresi", "Pesha e fundit", "Shëno numrat e tu"] },
    nav: ["Kreu", "Stërvitja", "Ushqimi", "Progresi", "Check-in"], logout: "Dil", vip: "VIP" },
};


export const MemberHome = ({ lang, name, userId, profile, startFallback, done, vip, lastWeight, progress = [], onRedo, onLogout, onMarkDone, onGo }: {
  lang: Lang; name: string; userId: string; profile: Answers; startFallback?: string; done: Done[]; vip: boolean; lastWeight?: string; progress?: Prog[]; onRedo: () => void; onLogout: () => void; onMarkDone?: (key: string) => Promise<void>; onGo: (id: string) => void;
}) => {
  const go = onGo;
  const t = T[lang]; const q = QUIZ[lang]; const g = G[lang];
  const [detail, setDetail] = useState<{ s: Session; title: string; today: boolean } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [builder, setBuilder] = useState(false);
  const weeks = useMemo(() => training(profile), [profile]);
  const pos = useMemo(() => planPosition(profile, startFallback), [profile, startFallback]);
  const week = weeks[pos.week];
  const today = week[pos.day];
  const isDone = (i: number) => done.some((x) => x.k === doneKey(pos.cycle, pos.week, i));
  const s = today.session;
  const title = s ? q.sessions[s.title as keyof typeof q.sessions] : today.type === "rest" ? q.plan.rest : q.plan.active;
  const exKeys = s ? Array.from(new Set(s.items.map((x) => x.ex))).filter((k) => ALL_EXERCISES[k]?.frames.length).slice(0, 5) : [];

  const [habitsToday, setHabitsToday] = useState<number | null>(null);
  const [checkinSent, setCheckinSent] = useState<boolean | null>(null);
  useEffect(() => {
    const d = new Date(); const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    db.from("habits").select("done").eq("user_id", userId).eq("day", day).then(({ data }: { data: { done: string[] }[] | null }) => setHabitsToday(habitKeys(data?.[0]?.done as never).length));
    db.from("checkins").select("id").eq("user_id", userId).eq("week_start", mondayOf()).limit(1).then(({ data }: { data: unknown[] | null }) => setCheckinSent(!!data?.length));
  }, [userId]);

  const tile = "snap-start shrink-0 w-[9.5rem] h-[10.5rem] rounded-[1.4rem] p-4 flex flex-col text-left transition-transform active:scale-[0.98]";
  const pct = habitsToday === null ? 0 : habitsToday / HABITS.length;

  return (
    <div className="space-y-6">
      {/* hero card */}
      <section className="relative overflow-hidden rounded-[2rem] text-white p-5 sm:p-7 bg-[radial-gradient(90%_80%_at_80%_0%,hsl(6_85%_55%),hsl(355_72%_36%)_50%,hsl(345_60%_16%))] shadow-[0_30px_60px_-30px_hsl(350_70%_30%/0.8)]">
        <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)]" />
        <div className="relative flex items-center justify-between">
          <span className="font-display text-3xl italic leading-none">D<span className="opacity-60">/</span>B</span>
          <div className="flex items-center gap-2">
            {vip && <span className="rounded-full bg-white/15 px-2.5 py-1 font-body text-[9px] tracking-luxe">{t.vip}</span>}
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 font-body text-xs"><Flame className="h-3.5 w-3.5" /> {done.length}</span>
            <button onClick={onLogout} aria-label={t.logout} className="h-8 w-8 rounded-full bg-white/15 inline-flex items-center justify-center"><LogOut className="h-3.5 w-3.5" /></button>
          </div>
        </div>

        {/* week strip */}
        <div className="relative grid grid-cols-7 gap-1 mt-5 text-center">
          {week.map((d, i) => {
            const isToday = i === pos.day; const ok = isDone(i); const train = d.type === "train";
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <span className={`font-body text-[10px] ${isToday ? "font-semibold" : "opacity-70"}`}>{isToday ? t.today.toUpperCase().slice(0, 5) : t.days[i]}</span>
                <span className={`h-8 w-8 rounded-full inline-flex items-center justify-center font-body text-[11px] ${ok ? "bg-white text-[hsl(355_72%_36%)]" : isToday ? "ring-2 ring-white bg-white/15" : train ? "bg-white/15" : "border border-white/20"}`}>
                  {ok ? <Check className="h-4 w-4" /> : train ? <Dumbbell className="h-3.5 w-3.5 opacity-80" /> : <span className="h-1 w-1 rounded-full bg-white/50" />}
                </span>
              </div>
            );
          })}
        </div>

        <h1 className="relative mt-6 font-display text-[2.4rem] sm:text-5xl leading-[1.05]"><em>{name ? t.ready.replace("{n}", name) : t.readyNo}</em></h1>
        <p className="relative font-body text-sm text-white/80 mt-1">{s ? t.sub : today.type === "rest" ? t.rest : t.easy}</p>

        <span className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-white text-[hsl(355_72%_36%)] px-3 py-1 font-body text-[10px] font-medium"><Sparkles className="h-3 w-3" /> {t.special}</span>
        <div className="relative mt-3 flex items-end justify-between gap-3">
          <div>
            <div className="font-display text-5xl leading-none">{s ? s.minutes : today.type === "rest" ? 0 : 20} <span className="text-2xl">min</span></div>
            <div className="font-body text-sm text-white/85 mt-1">{title}{s && s.rounds > 1 ? ` · ${s.rounds} ${t.rounds}` : ""}</div>
          </div>
          {isDone(pos.day) && <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 font-body text-[11px]"><Check className="h-3.5 w-3.5" /> {t.doneToday}</span>}
        </div>
        <div className="relative mt-4 flex items-center gap-2">
          <div className="flex-1 flex gap-2 overflow-hidden">
            {exKeys.map((k) => (
              <span key={k} className="h-14 w-16 shrink-0 rounded-2xl bg-[hsl(37_40%_93%)] p-1 [&>svg]:w-full [&>svg]:h-full" dangerouslySetInnerHTML={{ __html: ALL_EXERCISES[k].frames[Math.min(1, ALL_EXERCISES[k].frames.length - 1)].svg }} />
            ))}
            {!exKeys.length && <span className="h-14 flex-1 rounded-2xl bg-white/10 inline-flex items-center justify-center"><HeartPulse className="h-5 w-5 opacity-80" /></span>}
          </div>
          <button onClick={() => (s ? setDetail({ s, title, today: true }) : go("plan"))} aria-label="Start" className="h-14 w-14 shrink-0 rounded-2xl bg-white text-[hsl(355_72%_36%)] inline-flex items-center justify-center shadow-lg"><ArrowRight className="h-5 w-5" /></button>
        </div>
        <button onClick={() => setBuilder(true)} className="relative mt-4 w-full flex items-center gap-3 rounded-2xl border border-white/25 bg-white/10 p-3 text-left">
          <span className="h-10 w-10 rounded-xl bg-white/20 inline-flex items-center justify-center"><SlidersHorizontal className="h-4 w-4" /></span>
          <span className="flex-1 font-body text-sm font-medium">{g.custom}</span><ChevronRight className="h-4 w-4 opacity-80" />
        </button>
      </section>

      {/* quick buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => go("food")} className="rounded-[1.4rem] border border-border bg-card p-4 flex items-center gap-3 text-left">
          <span className="h-10 w-10 shrink-0 rounded-xl bg-[hsl(var(--vermilion)/0.12)] text-[hsl(var(--vermilion))] inline-flex items-center justify-center">{vip ? <Calculator className="h-5 w-5" /> : <Lock className="h-4 w-4" />}</span>
          <span><span className="block font-body text-sm font-medium leading-tight">{t.quick[0][0]}</span><span className="block font-body text-[11px] text-muted-foreground">{t.quick[0][1]}</span></span>
        </button>
        <button onClick={onRedo} className="rounded-[1.4rem] border border-border bg-card p-4 flex items-center gap-3 text-left">
          <span className="h-10 w-10 shrink-0 rounded-xl bg-[hsl(var(--vermilion)/0.12)] text-[hsl(var(--vermilion))] inline-flex items-center justify-center"><RefreshCw className="h-4 w-4" /></span>
          <span><span className="block font-body text-sm font-medium leading-tight">{t.quick[1][0]}</span><span className="block font-body text-[11px] text-muted-foreground">{t.quick[1][1]}</span></span>
        </button>
      </div>

      {/* daily tasks */}
      <div>
        <h2 className="font-display text-3xl mb-3">{t.tasks}</h2>
        <div className="no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-3 overflow-x-auto snap-x pb-1">
          <button onClick={() => go("checkin")} className={`${tile} bg-card border border-border`}>
            <span className="font-body text-sm font-medium leading-tight">{t.t.coach[0]}</span>
            <span className="font-body text-[11px] text-muted-foreground mt-1">{t.t.coach[1]}</span>
            <span className="mt-auto flex items-end justify-between"><img src={coachBubble} alt="" className="h-11 w-11 rounded-full object-cover ring-2 ring-[hsl(var(--vermilion))]" /><MessageCircle className="h-4 w-4 text-[hsl(var(--vermilion))]" /></span>
          </button>
          <button onClick={() => go("food")} className={`${tile} bg-[hsl(var(--vermilion)/0.08)] border-2 border-[hsl(var(--vermilion)/0.35)]`}>
            <span className="font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{t.t.food[0]}</span>
            <span className="font-body text-sm font-medium leading-tight mt-1">{t.t.food[1]}</span>
            <span className="mt-auto mx-auto h-16 w-16 rounded-full bg-card border border-border inline-flex items-center justify-center">{vip ? <Utensils className="h-6 w-6 text-[hsl(var(--vermilion))]" /> : <Lock className="h-5 w-5 text-muted-foreground" />}</span>
          </button>
          <button onClick={() => go("habits")} className={`${tile} bg-stage text-[hsl(37_40%_90%)]`}>
            <span className="font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{t.t.habits[0]}</span>
            <span className="font-display text-3xl leading-none mt-1">{habitsToday ?? "-"}/{HABITS.length}</span>
            <span className="font-body text-[11px] opacity-70">{t.t.habits[1]}</span>
            <svg viewBox="0 0 36 36" className="mt-auto ml-auto h-12 w-12 -rotate-90"><circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="4" />{pct > 0 && <circle cx="18" cy="18" r="15" fill="none" stroke="hsl(var(--vermilion))" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${pct * 94.2} 94.2`} />}</svg>
          </button>
          <button onClick={() => go("checkin")} className={`${tile} bg-card border border-border`}>
            <span className="font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{t.t.checkin[0]}</span>
            <span className="font-body text-sm font-medium leading-tight mt-1">{checkinSent ? t.t.checkin[1] : t.t.checkin[2]}</span>
            <span className={`mt-auto ml-auto h-11 w-11 rounded-full inline-flex items-center justify-center ${checkinSent ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{checkinSent ? <Check className="h-5 w-5" /> : <ClipboardList className="h-5 w-5" />}</span>
          </button>
          <button onClick={() => go("progress")} className={`${tile} bg-card border border-border`}>
            <span className="font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{t.t.progress[0]}</span>
            {lastWeight ? <><span className="font-display text-3xl leading-none mt-1">{lastWeight} <span className="text-base">kg</span></span><span className="font-body text-[11px] text-muted-foreground">{t.t.progress[1]}</span></>
              : <span className="font-body text-sm font-medium leading-tight mt-1">{t.t.progress[2]}</span>}
            <TrendingUp className="mt-auto ml-auto h-6 w-6 text-[hsl(var(--vermilion))]" />
          </button>
        </div>
      </div>

      {/* strength score */}
      {(() => {
        const key = progress.some((x) => x.pu) ? "pu" : progress.some((x) => x.sq) ? "sq" : null;
        const vals = key ? progress.filter((x) => x[key as "pu"]).map((x) => parseFloat(String(x[key as "pu"]).replace(",", "."))).filter((n) => isFinite(n)) : [];
        const last = vals[vals.length - 1]; const diff = vals.length > 1 ? last - vals[0] : 0;
        const max = Math.max(...vals, 1), min = Math.min(...vals, 0);
        const pts = vals.map((v, i) => `${vals.length === 1 ? 50 : (i / (vals.length - 1)) * 100},${34 - ((v - min) / (max - min || 1)) * 28}`).join(" ");
        return (
          <button onClick={() => go("progress")} className="w-full rounded-[1.6rem] border border-border bg-card p-5 flex items-center gap-4 text-left">
            <span className="h-11 w-11 shrink-0 rounded-xl bg-[hsl(var(--vermilion)/0.12)] text-[hsl(var(--vermilion))] inline-flex items-center justify-center"><BarChart3 className="h-5 w-5" /></span>
            <span className="flex-1 min-w-0">
              <span className="block font-body text-sm">{key === "sq" ? g.scoreSq : g.score}</span>
              {vals.length ? <span className="flex items-baseline gap-2"><span className="font-display text-4xl leading-none">{last}</span>{diff > 0 && <span className="inline-flex items-center font-body text-sm text-[hsl(var(--vermilion))]"><ArrowUp className="h-3.5 w-3.5" />{diff}</span>}</span>
                : <span className="block font-body text-xs text-muted-foreground mt-1">{g.scoreNone}</span>}
            </span>
            {vals.length > 0 && <svg viewBox="0 0 100 40" className="h-14 w-24 shrink-0 rounded-xl bg-secondary/70 p-1.5"><polyline points={pts} fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />{vals.map((v, i) => <circle key={i} cx={vals.length === 1 ? 50 : (i / (vals.length - 1)) * 100} cy={34 - ((v - min) / (max - min || 1)) * 28} r="3" fill="hsl(var(--primary))" />)}</svg>}
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        );
      })()}

      {/* my goal */}
      <section className="overflow-hidden rounded-[2rem] border border-border bg-card">
        <div className="relative h-56 bg-[radial-gradient(70%_90%_at_50%_100%,hsl(36_40%_80%),hsl(37_40%_93%))] flex items-end justify-center overflow-hidden">
          <MovingFigure ex={profile.goals[0] === "lose" ? "jack" : profile.goals[0] === "muscle" ? "squat" : "lunge"} className="h-full w-full max-w-sm" />
          <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-body text-[9px] tracking-luxe uppercase text-[hsl(var(--vermilion))]">{g.goal}</span>
        </div>
        <div className="p-6">
          <h2 className="font-display text-4xl leading-tight">{g.goals[profile.goals[0] || "fit"][0]}</h2>
          <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">{g.goals[profile.goals[0] || "fit"][1]}</p>
          <div className="grid grid-cols-3 mt-6 text-center divide-x divide-border">
            {[[BarChart3, g.levels[profile.level] || g.levels[1], g.level], [MapPin, profile.equip.includes("db") ? g.gym : g.home, g.location], [Clock3, `${profile.minutes} min`, g.duration]].map(([I, v, l]) => { const Icon = I as typeof MapPin; return (
              <div key={l as string} className="px-1"><Icon className="h-4 w-4 mx-auto text-muted-foreground mb-1.5" /><div className="font-body text-sm font-medium">{v as string}</div><div className="font-body text-[10px] text-muted-foreground">{l as string}</div></div>
            ); })}
          </div>
          <h3 className="font-display text-2xl mt-7 flex items-center gap-2"><CalendarDays className="h-5 w-5 text-[hsl(var(--vermilion))]" /> {g.flex}</h3>
          <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">{g.flexText.replace("{d}", String(profile.days))}</p>
          <div className="mt-6 space-y-2">
            <button onClick={() => (s ? setDetail({ s, title, today: true }) : go("plan"))} className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-body text-sm font-medium">{g.see}</button>
            <button onClick={onRedo} className="w-full py-4 rounded-2xl bg-secondary font-body text-sm font-medium">{g.later}</button>
          </div>
        </div>
      </section>

      <WorkoutDetail open={!!detail && !playing} onOpenChange={(v) => { if (!v) setDetail(null); }} session={detail?.s || null} title={detail?.title || ""} lang={lang}
        onStart={() => setPlaying(true)} onAdapt={() => { setDetail(null); setBuilder(true); }} />
      <WorkoutPlayer open={playing} onOpenChange={(v) => { setPlaying(v); if (!v) setDetail(null); }} session={detail?.s || null} title={detail?.title || ""} lang={lang}
        onFinish={detail?.today && onMarkDone && !isDone(pos.day) ? () => onMarkDone(doneKey(pos.cycle, pos.week, pos.day)) : undefined} />
      <CustomBuilder open={builder} onOpenChange={setBuilder} lang={lang} answers={profile} onCreate={(cs) => { setBuilder(false); setDetail({ s: cs, title: WT[lang].custom.name, today: false }); }} />

    </div>
  );
};
