import { useEffect, useRef, useState } from "react";
import { ArrowRight, Camera, Check, ChevronLeft, ChevronRight, ClipboardCheck, CupSoda, Droplets, Dumbbell, Flame, Footprints, Loader2, Lock, MessageCircle, Minus, Moon, Plus, Salad, Send, Sparkles, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import coachBubble from "@/assets/coach-bubble.webp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { COACH, HABITS } from "@/data/coachText";

type Lang = "en" | "de" | "sr" | "sq";
// The coach tables are not in the generated Supabase types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as unknown as { from: (t: string) => any };
type DbErr = { code?: string; message?: string } | null;
const missing = (e: DbErr) => !!e && (e.code === "42P01" || e.code === "PGRST205" || /does not exist|schema cache/i.test(e.message || ""));

export type Checkin = {
  id: number; user_id: string; week_start: string; weight: number | null; waist: number | null;
  energy: number | null; sleep: number | null; hunger: number | null; note: string | null; question: string | null;
  photo: string | null; reply: string | null; replied_at: string | null; created_at: string;
};

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const mondayOf = (d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); };
const fmt = (d: string, lang: Lang) => new Date(d + "T12:00:00").toLocaleDateString(lang === "sr" ? "sr-Latn" : lang, { day: "numeric", month: "short" });

/** Shrink a photo to max 1280 px JPEG before upload. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const s = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas"); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return await new Promise((res) => c.toBlob((b) => res(b || file), "image/jpeg", 0.82));
}

export const PhotoThumb = ({ path, className = "" }: { path: string; className?: string }) => {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => { supabase.storage.from("progress").createSignedUrl(path, 3600).then(({ data }) => setUrl(data?.signedUrl ?? null)); }, [path]);
  return url ? <a href={url} target="_blank" rel="noopener noreferrer"><img src={url} alt="" className={`object-cover rounded-xl ${className}`} /></a> : <div className={`rounded-xl bg-secondary ${className}`} />;
};

const UI = {
  en: { start: "Start check-in", startSub: "Takes 2 minutes", stepsN: "5 steps", step: "Step", of: "of", next: "Next", back: "Back", skip: "Skip", steps: ["Your numbers", "How do you feel?", "Progress photo", "Your week", "Check & send"],
    stepSub: ["Weigh yourself in the morning, before breakfast.", "Tap the face that fits this week best.", "Same place, same light, every week. Only you and Dalila see it.", "Tell me how it went and ask me anything.", "Everything right? Send it to Dalila."],
    quick: ["Great week 💪", "Hard week", "Ate out a lot", "Little sleep", "Missed workouts", "Feeling stronger"], sent: "Sent", thisWeek: "This week", due: "Due this week", photoTap: "Tap to add a photo", photoTake: "Camera or gallery", typing: "Dalila is reading your check-in…", you: "You", empty: "Nothing filled in yet", kg: "kg", cm: "cm" },
  de: { start: "Check-in starten", startSub: "Dauert 2 Minuten", stepsN: "5 Schritte", step: "Schritt", of: "von", next: "Weiter", back: "Zurück", skip: "Überspringen", steps: ["Deine Werte", "Wie fühlst du dich?", "Fortschrittsfoto", "Deine Woche", "Prüfen & senden"],
    stepSub: ["Wieg dich morgens vor dem Frühstück.", "Tipp auf das Gesicht, das diese Woche am besten passt.", "Gleicher Ort, gleiches Licht, jede Woche. Nur du und Dalila seht es.", "Erzähl mir, wie es lief, und frag mich alles.", "Alles richtig? Schick es an Dalila."],
    quick: ["Super Woche 💪", "Schwere Woche", "Oft auswärts gegessen", "Wenig Schlaf", "Trainings verpasst", "Fühle mich stärker"], sent: "Gesendet", thisWeek: "Diese Woche", due: "Diese Woche fällig", photoTap: "Tippen, um ein Foto hinzuzufügen", photoTake: "Kamera oder Galerie", typing: "Dalila liest deinen Check-in…", you: "Du", empty: "Noch nichts ausgefüllt", kg: "kg", cm: "cm" },
  sr: { start: "Počni check-in", startSub: "Traje 2 minuta", stepsN: "5 koraka", step: "Korak", of: "od", next: "Dalje", back: "Nazad", skip: "Preskoči", steps: ["Tvoji brojevi", "Kako se osećaš?", "Slika napretka", "Tvoja nedelja", "Proveri i pošalji"],
    stepSub: ["Izmeri se ujutru, pre doručka.", "Dodirni lice koje najbolje opisuje ovu nedelju.", "Isto mesto, isto svetlo, svake nedelje. Vidite je samo ti i Dalila.", "Napiši kako je prošlo i pitaj me šta god želiš.", "Sve u redu? Pošalji Dalili."],
    quick: ["Odlična nedelja 💪", "Teška nedelja", "Često jela napolju", "Malo sna", "Propustila treninge", "Osećam se jače"], sent: "Poslato", thisWeek: "Ove nedelje", due: "Na redu ove nedelje", photoTap: "Dodirni da dodaš sliku", photoTake: "Kamera ili galerija", typing: "Dalila čita tvoj check-in…", you: "Ti", empty: "Još ništa nije popunjeno", kg: "kg", cm: "cm" },
  sq: { start: "Fillo check-in", startSub: "Zgjat 2 minuta", stepsN: "5 hapa", step: "Hapi", of: "nga", next: "Tjetër", back: "Mbrapa", skip: "Kapërce", steps: ["Numrat e tu", "Si ndihesh?", "Foto e progresit", "Java jote", "Kontrollo dhe dërgo"],
    stepSub: ["Matu në mëngjes, para mëngjesit.", "Prek fytyrën që e përshkruan më mirë këtë javë.", "I njëjti vend, e njëjta dritë, çdo javë. E shihni vetëm ti dhe Dalila.", "Shkruaj si shkoi dhe më pyet çfarë të duash.", "Gjithçka në rregull? Dërgoja Dalilës."],
    quick: ["Javë e shkëlqyer 💪", "Javë e vështirë", "Shpesh hëngra jashtë", "Pak gjumë", "Humba stërvitje", "Ndihem më e fortë"], sent: "U dërgua", thisWeek: "Këtë javë", due: "Në radhë këtë javë", photoTap: "Prek për të shtuar foto", photoTake: "Kamera ose galeria", typing: "Dalila po lexon check-in-in tënd…", you: "Ti", empty: "Ende asgjë e plotësuar", kg: "kg", cm: "cm" },
};
const FACES = ["😫", "😕", "😐", "🙂", "🤩"];
const HUNGER = ["😌", "🙂", "😐", "😋", "🤤"];

const Faces = ({ value, onChange, low, high, hunger }: { value?: number; onChange: (n: number) => void; low: string; high: string; hunger?: boolean }) => (
  <div>
    <div className="grid grid-cols-5 gap-2">{[1, 2, 3, 4, 5].map((n) => (
      <button key={n} type="button" onClick={() => onChange(n)} aria-label={String(n)}
        className={`aspect-square rounded-2xl text-[1.7rem] leading-none inline-flex items-center justify-center transition-all ${value === n ? "bg-[hsl(var(--vermilion))] scale-105 shadow-[0_10px_20px_-8px_hsl(var(--vermilion)/0.7)]" : "bg-secondary/70 grayscale-[0.4] hover:grayscale-0"}`}>{(hunger ? HUNGER : FACES)[n - 1]}</button>))}
    </div>
    <div className="flex justify-between font-body text-[11px] text-muted-foreground mt-1.5"><span>{low}</span><span>{high}</span></div>
  </div>
);

const Stepper = ({ label, unit, value, onChange, step }: { label: string; unit: string; value?: string; onChange: (v: string) => void; step: number }) => {
  const n = parseFloat((value || "").replace(",", "."));
  const bump = (d: number) => onChange(String(Math.round(((isFinite(n) ? n : 0) + d) * 10) / 10));
  return (
    <div className="rounded-[1.6rem] bg-secondary/60 p-4">
      <div className="font-body text-xs text-muted-foreground text-center">{label}</div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" onClick={() => bump(-step)} className="h-12 w-12 shrink-0 rounded-full bg-card border border-border inline-flex items-center justify-center"><Minus className="h-5 w-5" /></button>
        <div className="flex items-baseline justify-center min-w-0">
          <input inputMode="decimal" value={value ?? ""} placeholder="0" onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))}
            className="w-28 bg-transparent text-center font-display text-5xl leading-none outline-none placeholder:text-muted-foreground/40" />
          <span className="font-body text-sm text-muted-foreground">{unit}</span>
        </div>
        <button type="button" onClick={() => bump(step)} className="h-12 w-12 shrink-0 rounded-full bg-card border border-border inline-flex items-center justify-center"><Plus className="h-5 w-5" /></button>
      </div>
    </div>
  );
};

const Bubble = ({ who, children, mine }: { who: string; children: React.ReactNode; mine?: boolean }) => (
  <div className={`flex gap-2.5 ${mine ? "flex-row-reverse" : ""}`}>
    {mine ? <span className="h-9 w-9 shrink-0 rounded-full bg-secondary inline-flex items-center justify-center font-body text-xs font-medium">{who.charAt(0)}</span>
      : <img src={coachBubble} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[hsl(var(--vermilion))]" />}
    <div className={`max-w-[80%] rounded-[1.3rem] px-4 py-3 font-body text-sm leading-relaxed ${mine ? "rounded-tr-md bg-primary text-primary-foreground" : "rounded-tl-md bg-card border border-border"}`}>
      {!mine && <div className="font-body text-[11px] font-semibold text-[hsl(var(--vermilion))] mb-0.5">{who}</div>}
      {children}
    </div>
  </div>
);

/* ---------------- weekly check-in (member) ---------------- */
export const WeeklyCheckin = ({ lang, userId, onSaved }: { lang: Lang; userId: string; onSaved?: (w?: number, wa?: number) => Promise<void> }) => {
  const c = COACH[lang].ci; const u = UI[lang];
  const week = mondayOf();
  const [list, setList] = useState<Checkin[] | null>(null);
  const [setup, setSetup] = useState(false);
  const [f, setF] = useState<{ weight?: string; waist?: string; energy?: number; sleep?: number; hunger?: number; note?: string; question?: string }>({});
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [showOld, setShowOld] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => db.from("checkins").select("*").eq("user_id", userId).order("week_start", { ascending: false }).limit(26)
    .then(({ data, error }: { data: Checkin[] | null; error: DbErr }) => { if (missing(error)) setSetup(true); setList(data || []); });
  useEffect(() => { load(); }, [userId]); // eslint-disable-line react-hooks/exhaustive-deps

  const num = (v?: string) => { const n = parseFloat((v || "").replace(",", ".")); return isFinite(n) ? n : null; };
  const begin = () => {
    const last = (list || []).find((x) => x.weight || x.waist);
    setF((p) => ({ weight: p.weight ?? (last?.weight ? String(last.weight) : undefined), waist: p.waist ?? (last?.waist ? String(last.waist) : undefined), ...p }));
    setStep(0); setError(""); setOpen(true);
  };
  const send = async () => {
    setBusy(true); setError("");
    let photo: string | null = null;
    if (file) {
      const path = `${userId}/${week}-${Date.now()}.jpg`;
      const { error: upErr } = await supabase.storage.from("progress").upload(path, await shrink(file), { contentType: "image/jpeg", upsert: false });
      if (upErr) { setError(c.photoErr); setBusy(false); setFile(null); setPreview(null); return; }
      photo = path;
    }
    const row = { user_id: userId, week_start: week, weight: num(f.weight), waist: num(f.waist), energy: f.energy ?? null, sleep: f.sleep ?? null, hunger: f.hunger ?? null,
      note: f.note?.trim() || null, question: f.question?.trim() || null, photo };
    const { error: err } = await db.from("checkins").insert(row);
    if (err) { setError(missing(err) ? c.setup : c.error); setBusy(false); return; }
    if (onSaved && (row.weight || row.waist)) await onSaved(row.weight ?? undefined, row.waist ?? undefined);
    setF({}); setFile(null); setPreview(null); setBusy(false); setOpen(false); load();
  };

  const head = (
    <div className="flex items-start justify-between gap-3">
      <div><h2 className="font-display text-2xl leading-tight">{c.label}</h2><p className="font-body text-xs text-muted-foreground mt-1">{c.sub}</p></div>
      <span className="h-11 w-11 shrink-0 rounded-2xl bg-[hsl(var(--vermilion)/0.12)] text-[hsl(var(--vermilion))] inline-flex items-center justify-center"><ClipboardCheck className="h-5 w-5" /></span>
    </div>
  );
  if (setup) return <section className="rounded-[1.8rem] border border-border bg-card p-5 space-y-3">{head}<p className="font-body text-sm text-muted-foreground rounded-2xl bg-secondary/50 p-4">{c.setup}</p></section>;
  if (!list) return <section className="rounded-[1.8rem] border border-border bg-card p-5">{head}<div className="py-6 flex justify-center text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" /></div></section>;
  const current = list.find((x) => x.week_start === week);
  const older = list.filter((x) => x.week_start !== week);
  const mood = (x: Checkin) => [x.energy && `${FACES[x.energy - 1]} ${c.energy}`, x.sleep && `${FACES[x.sleep - 1]} ${c.sleep}`, x.hunger && `${HUNGER[x.hunger - 1]} ${c.hunger}`].filter(Boolean) as string[];

  const Thread = ({ x }: { x: Checkin }) => (
    <div className="space-y-3">
      <Bubble who={u.you} mine>
        <div className="flex flex-wrap gap-1.5">
          {x.weight && <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs">{x.weight} {u.kg}</span>}
          {x.waist && <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs">{x.waist} {u.cm}</span>}
          {mood(x).map((m) => <span key={m} className="rounded-full bg-white/15 px-2.5 py-1 text-xs">{m}</span>)}
        </div>
        {x.photo && <PhotoThumb path={x.photo} className="mt-2 h-36 w-28" />}
        {x.note && <p className="mt-2">{x.note}</p>}
        {x.question && <p className="mt-2 opacity-85"><MessageCircle className="inline h-3.5 w-3.5 mr-1" />{x.question}</p>}
      </Bubble>
      {x.reply ? <Bubble who="Dalila"><p className="whitespace-pre-line">{x.reply}</p></Bubble>
        : <Bubble who="Dalila"><span className="inline-flex items-center gap-2 text-muted-foreground">{u.typing}<span className="inline-flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--vermilion))] animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />)}</span></span></Bubble>}
    </div>
  );

  const filled = [f.weight && `${f.weight} ${u.kg}`, f.waist && `${f.waist} ${u.cm}`, f.energy && `${FACES[f.energy - 1]} ${c.energy}`, f.sleep && `${FACES[f.sleep - 1]} ${c.sleep}`, f.hunger && `${HUNGER[f.hunger - 1]} ${c.hunger}`].filter(Boolean) as string[];

  return (
    <section className="rounded-[1.8rem] border border-border bg-card p-5 space-y-4">
      {head}
      {current ? (
        <>
          <div className="inline-flex items-center gap-2 rounded-full bg-[hsl(150_45%_40%/0.14)] text-[hsl(150_50%_26%)] px-3 py-1.5 font-body text-xs font-medium"><Check className="h-3.5 w-3.5" /> {u.sent} · {u.thisWeek}</div>
          <div className="rounded-[1.4rem] bg-secondary/50 p-3 sm:p-4"><Thread x={current} /></div>
        </>
      ) : (
        <button onClick={begin} className="w-full text-left rounded-[1.6rem] p-5 text-white bg-[radial-gradient(90%_110%_at_85%_0%,hsl(155_45%_30%),hsl(162_57%_14%)_60%,hsl(165_50%_8%))] relative overflow-hidden">
          <span className="absolute -right-6 -bottom-8 h-32 w-32 rounded-full bg-white/[0.06]" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--vermilion))] px-2.5 py-1 font-body text-[10px] font-medium"><Sparkles className="h-3 w-3" /> {u.due}</span>
          <span className="block font-display text-3xl mt-3">{u.start}</span>
          <span className="block font-body text-xs opacity-75 mt-1">{u.startSub} · {u.stepsN}</span>
          <span className="mt-4 flex gap-1.5">{u.steps.map((_, i) => <span key={i} className="h-1.5 flex-1 rounded-full bg-white/20" />)}</span>
          <span className="absolute right-5 top-5 h-11 w-11 rounded-full bg-white text-[hsl(162_57%_14%)] inline-flex items-center justify-center"><ArrowRight className="h-5 w-5" /></span>
        </button>
      )}

      {older.length > 0 && (
        <div>
          <button onClick={() => setShowOld(!showOld)} className="w-full flex items-center justify-between rounded-2xl bg-secondary/50 px-4 py-3 font-body text-sm">
            <span>{c.history} <span className="text-muted-foreground">({older.length})</span></span><ChevronRight className={`h-4 w-4 transition-transform ${showOld ? "rotate-90" : ""}`} />
          </button>
          {showOld && <div className="mt-3 space-y-5">{older.map((x) => (
            <div key={x.id}><div className="text-center font-body text-[11px] text-muted-foreground mb-2">{c.week} {fmt(x.week_start, lang)}</div><Thread x={x} /></div>
          ))}</div>}
        </div>
      )}

      <Dialog open={open} onOpenChange={(v) => !busy && setOpen(v)}>
        <DialogContent className="w-[calc(100%-1rem)] max-w-md max-h-[calc(100dvh-1rem)] overflow-y-auto rounded-[2rem] p-0 gap-0 [&>button]:hidden">
          <div className="sticky top-0 z-10 bg-background/95 backdrop-blur px-5 pt-5 pb-3">
            <div className="flex items-center justify-between">
              <button onClick={() => (step ? setStep(step - 1) : setOpen(false))} className="h-10 w-10 rounded-full bg-secondary inline-flex items-center justify-center" aria-label={u.back}>{step ? <ChevronLeft className="h-5 w-5" /> : <X className="h-5 w-5" />}</button>
              <span className="font-body text-xs text-muted-foreground">{u.step} {step + 1} {u.of} {u.steps.length}</span>
              <span className="w-10" />
            </div>
            <div className="mt-3 flex gap-1.5">{u.steps.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-[hsl(var(--vermilion))]" : "bg-secondary"}`} />)}</div>
          </div>
          <div className="px-5 pb-5">
            <DialogTitle className="font-display text-4xl font-normal leading-tight mt-2">{u.steps[step]}</DialogTitle>
            <DialogDescription className="font-body text-sm text-muted-foreground mt-1">{u.stepSub[step]}</DialogDescription>
            <div className="mt-5 space-y-3">
              {step === 0 && <>
                <Stepper label={c.weight} unit={u.kg} value={f.weight} onChange={(v) => setF({ ...f, weight: v })} step={0.1} />
                <Stepper label={c.waist} unit={u.cm} value={f.waist} onChange={(v) => setF({ ...f, waist: v })} step={0.5} />
              </>}
              {step === 1 && (["energy", "sleep", "hunger"] as const).map((k) => (
                <div key={k} className="rounded-[1.6rem] bg-secondary/40 p-4">
                  <div className="font-body text-sm font-medium mb-3">{c[k]}</div>
                  <Faces hunger={k === "hunger"} value={f[k]} onChange={(n) => setF({ ...f, [k]: n })} low={k === "hunger" ? c.hungerLow : c.scaleLow} high={k === "hunger" ? c.hungerHigh : c.scaleHigh} />
                </div>
              ))}
              {step === 2 && <>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const fl = e.target.files?.[0] || null; setFile(fl); setPreview(fl ? URL.createObjectURL(fl) : null); }} />
                <button type="button" onClick={() => fileRef.current?.click()} className={`relative w-full aspect-[4/5] rounded-[1.6rem] overflow-hidden ${preview ? "" : "border-2 border-dashed border-border bg-secondary/40"} flex flex-col items-center justify-center gap-3`}>
                  {preview ? <><img src={preview} alt="" className="absolute inset-0 h-full w-full object-cover" /><span className="absolute bottom-3 inset-x-3 rounded-full bg-black/55 text-white py-2.5 font-body text-sm inline-flex items-center justify-center gap-2"><Camera className="h-4 w-4" /> {c.photoChange}</span></>
                    : <><span className="h-16 w-16 rounded-full bg-[hsl(var(--vermilion))] text-white inline-flex items-center justify-center"><Camera className="h-7 w-7" /></span><span className="font-body text-sm font-medium">{u.photoTap}</span><span className="font-body text-xs text-muted-foreground">{u.photoTake}</span></>}
                </button>
                <p className="font-body text-xs text-muted-foreground inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" /> {c.photoNote}</p>
              </>}
              {step === 3 && <>
                <div className="flex flex-wrap gap-2">{u.quick.map((q) => { const on = (f.note || "").includes(q); return (
                  <button key={q} type="button" onClick={() => setF({ ...f, note: on ? (f.note || "").replace(q, "").replace(/\s*·\s*·/g, " · ").replace(/^\s*·\s*|\s*·\s*$/g, "") : [f.note, q].filter(Boolean).join(" · ") })}
                    className={`rounded-full px-3.5 py-2 font-body text-xs transition-colors ${on ? "bg-primary text-primary-foreground" : "bg-secondary/70"}`}>{q}</button>); })}</div>
                <Textarea value={f.note ?? ""} onChange={(e) => setF({ ...f, note: e.target.value.slice(0, 1000) })} placeholder={c.notePh} rows={4} className="rounded-[1.3rem] bg-secondary/40 border-0 text-base" />
                <div className="font-body text-sm font-medium pt-1">{c.question}</div>
                <Textarea value={f.question ?? ""} onChange={(e) => setF({ ...f, question: e.target.value.slice(0, 1000) })} placeholder={c.questionPh} rows={2} className="rounded-[1.3rem] bg-secondary/40 border-0 text-base" />
              </>}
              {step === 4 && (
                <div className="rounded-[1.6rem] bg-secondary/40 p-4 space-y-3">
                  {filled.length || preview || f.note || f.question ? <>
                    {filled.length > 0 && <div className="flex flex-wrap gap-1.5">{filled.map((x) => <span key={x} className="rounded-full bg-card border border-border px-3 py-1.5 font-body text-xs">{x}</span>)}</div>}
                    {preview && <img src={preview} alt="" className="h-40 w-32 rounded-2xl object-cover" />}
                    {f.note && <p className="font-body text-sm">{f.note}</p>}
                    {f.question && <p className="font-body text-sm text-muted-foreground"><MessageCircle className="inline h-3.5 w-3.5 mr-1 text-[hsl(var(--vermilion))]" />{f.question}</p>}
                  </> : <p className="font-body text-sm text-muted-foreground">{u.empty}</p>}
                </div>
              )}
              {error && <p role="alert" className="font-body text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-3">{error}</p>}
            </div>
          </div>
          <div className="sticky bottom-0 bg-background/95 backdrop-blur px-5 pb-5 pt-2 flex gap-2">
            {step < 4 && step > 0 && <button onClick={() => setStep(step + 1)} className="h-14 px-5 rounded-2xl bg-secondary font-body text-sm">{u.skip}</button>}
            {step < 4 ? (
              <button onClick={() => setStep(step + 1)} className="flex-1 h-14 rounded-2xl bg-primary text-primary-foreground font-body text-sm font-medium inline-flex items-center justify-center gap-2">{u.next} <ArrowRight className="h-4 w-4" /></button>
            ) : (
              <button onClick={send} disabled={busy || !(f.weight || f.waist || f.note || f.question || file || f.energy || f.sleep || f.hunger)} className="flex-1 h-14 rounded-2xl bg-[hsl(var(--vermilion))] text-white font-body text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-50">
                {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> {c.sending}</> : <><Send className="h-4 w-4" /> {c.send}</>}
              </button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

/* ---------------- daily habits (member) ---------------- */
// habits.done holds the habit keys reached that day plus one {v: {...}} object with the exact amounts
type HabitVals = Partial<Record<(typeof HABITS)[number], number>>;
type HabitRow = { day: string; done: (string | { v: HabitVals })[] };
export const habitKeys = (done: HabitRow["done"] | undefined) => (done || []).filter((x): x is string => typeof x === "string");
export const habitVals = (done: HabitRow["done"] | undefined): HabitVals => ((done || []).find((x) => typeof x === "object" && x && "v" in x) as { v: HabitVals } | undefined)?.v || {};
export const habitStreak = (rows: HabitRow[]) => {
  const byDay = new Map(rows.map((r) => [r.day, habitKeys(r.done).length]));
  let n = 0; const d = new Date();
  if ((byDay.get(iso(d)) ?? 0) < 4) d.setDate(d.getDate() - 1); // today not finished yet doesn't break the streak
  while ((byDay.get(iso(d)) ?? 0) >= 4 && n < 366) { n++; d.setDate(d.getDate() - 1); }
  return n;
};

/** Personal daily targets and units for each habit. */
export const habitTargets = (weight?: number, minutes?: number) => ({
  water: { goal: Math.max(2, Math.round((weight || 60) * 0.033 * 4) / 4), step: 0.25, unit: "L" },
  steps: { goal: 8000, step: 500, unit: "" },
  sleep: { goal: 7, step: 0.5, unit: "h" },
  shake: { goal: 1, step: 1, unit: "×" },
  veg: { goal: 2, step: 1, unit: "×" },
  move: { goal: Math.max(20, minutes || 30), step: 5, unit: "min" },
});
const HABIT_NAME = {
  en: { water: "Water", steps: "Steps", sleep: "Sleep", shake: "Herbalife shake", veg: "Veggie meals", move: "Training / walk" },
  de: { water: "Wasser", steps: "Schritte", sleep: "Schlaf", shake: "Herbalife-Shake", veg: "Mahlzeiten mit Gemüse", move: "Training / Spaziergang" },
  sr: { water: "Voda", steps: "Koraci", sleep: "San", shake: "Herbalife šejk", veg: "Obroci sa povrćem", move: "Trening / šetnja" },
  sq: { water: "Ujë", steps: "Hapa", sleep: "Gjumi", shake: "Shejk Herbalife", veg: "Vakte me perime", move: "Stërvitje / shëtitje" },
};
const HABIT_SUB = { en: "Write in your real numbers for today. A habit counts when you reach the goal.", de: "Trag deine echten Zahlen von heute ein. Eine Gewohnheit zählt, wenn du das Ziel erreichst.", sr: "Upiši svoje prave brojeve za danas. Navika se računa kad stigneš do cilja.", sq: "Shëno numrat e tu të vërtetë për sot. Zakoni llogaritet kur arrin qëllimin." };
const fmtN = (n: number, lang: Lang) => n.toLocaleString(lang === "en" ? "en" : "de", { maximumFractionDigits: 2 });

const HABIT_ICON = { water: Droplets, steps: Footprints, sleep: Moon, shake: CupSoda, veg: Salad, move: Dumbbell };
const HABIT_TONE = { water: "188 38% 36%", steps: "20 68% 50%", sleep: "215 22% 34%", shake: "160 52% 22%", veg: "88 28% 38%", move: "6 78% 52%" };

export const Habits = ({ lang, userId, weight, minutes }: { lang: Lang; userId: string; weight?: number; minutes?: number }) => {
  const c = COACH[lang].hb;
  const today = iso(new Date());
  const T = habitTargets(weight, minutes);
  const [rows, setRows] = useState<HabitRow[] | null>(null);
  const [setup, setSetup] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [draft, setDraft] = useState<Partial<Record<string, string>>>({});
  useEffect(() => {
    const from = new Date(); from.setDate(from.getDate() - 60);
    db.from("habits").select("day, done").eq("user_id", userId).gte("day", iso(from)).then(({ data, error }: { data: HabitRow[] | null; error: DbErr }) => {
      if (missing(error)) setSetup(true); setRows(data || []);
    });
  }, [userId]);
  const head = (n?: number) => (
    <div className="flex items-start justify-between gap-3">
      <div><h2 className="font-display text-2xl leading-tight">{c.label}</h2><p className="font-body text-xs text-muted-foreground mt-1">{HABIT_SUB[lang]}</p></div>
      {n !== undefined && (() => { const r = 22, C = 2 * Math.PI * r, p = n / HABITS.length; return (
        <span className="relative h-14 w-14 shrink-0 inline-flex items-center justify-center">
          <svg width="56" height="56" className="-rotate-90"><circle cx="28" cy="28" r={r} fill="none" stroke="hsl(var(--secondary))" strokeWidth="6" />{p > 0 && <circle cx="28" cy="28" r={r} fill="none" stroke="hsl(var(--vermilion))" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${p * C} ${C}`} className="transition-all duration-500" />}</svg>
          <span className="absolute font-body text-xs font-semibold">{n}/{HABITS.length}</span>
        </span>
      ); })()}
    </div>
  );
  if (setup) return <section className="rounded-[1.8rem] border border-border bg-card p-5 space-y-3">{head()}<p className="font-body text-sm text-muted-foreground rounded-2xl bg-secondary/50 p-4">{COACH[lang].ci.setup}</p></section>;
  if (!rows) return <section className="rounded-[1.8rem] border border-border bg-card p-5">{head()}<div className="py-6 flex justify-center text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" /></div></section>;
  const todayRow = rows.find((r) => r.day === today);
  const keys = habitKeys(todayRow?.done);
  const vals = habitVals(todayRow?.done);
  // older days stored only ticks: show a ticked habit as reaching its goal
  const valueOf = (h: (typeof HABITS)[number]) => vals[h] ?? (keys.includes(h) ? T[h].goal : 0);
  const setValue = (h: (typeof HABITS)[number], v: number) => {
    const nv: HabitVals = {}; HABITS.forEach((k) => { const x = k === h ? v : valueOf(k); if (x > 0) nv[k] = Math.round(x * 100) / 100; });
    const reached = HABITS.filter((k) => (nv[k] || 0) >= T[k].goal);
    if (reached.includes(h) && !keys.includes(h)) try { navigator.vibrate?.(15); } catch { /* ignore */ }
    const done: HabitRow["done"] = [...reached, { v: nv }];
    setRows([...rows.filter((r) => r.day !== today), { day: today, done }]);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { db.from("habits").upsert({ user_id: userId, day: today, done }); }, 500);
  };
  const monday = new Date(mondayOf() + "T12:00:00");
  const weekDays = Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(d.getDate() + i); return iso(d); });
  const dayNames = { en: ["M", "T", "W", "T", "F", "S", "S"], de: ["M", "D", "M", "D", "F", "S", "S"], sr: ["P", "U", "S", "Č", "P", "S", "N"], sq: ["H", "M", "M", "E", "P", "Sh", "D"] }[lang];
  const streak = habitStreak(rows);
  return (
    <section className="rounded-[1.8rem] border border-border bg-card p-5 space-y-4">
      {head(keys.length)}
      <div className="space-y-2.5">
        {HABITS.map((h) => {
          const I = HABIT_ICON[h]; const tone = HABIT_TONE[h]; const t = T[h];
          const v = valueOf(h); const p = Math.min(1, v / t.goal); const on = v >= t.goal;
          return (
            <div key={h} className="rounded-[1.4rem] p-3 transition-colors" style={{ background: on ? `hsl(${tone} / 0.14)` : `hsl(${tone} / 0.06)` }}>
              <div className="flex items-center gap-3">
                <span className="relative h-12 w-12 shrink-0 inline-flex items-center justify-center rounded-2xl" style={{ background: on ? `hsl(${tone})` : `hsl(${tone} / 0.15)`, color: on ? "white" : `hsl(${tone})` }}>
                  {on ? <Check className="h-5 w-5" strokeWidth={3} /> : <I className="h-5 w-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-body text-[13px] font-medium leading-tight">{HABIT_NAME[lang][h]}</div>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <input inputMode="decimal" aria-label={HABIT_NAME[lang][h]} value={draft[h] ?? (v ? String(v).replace(".", lang === "en" ? "." : ",") : "")} placeholder="0"
                      onChange={(e) => { const raw = e.target.value.replace(/[^\d.,]/g, "").slice(0, 6); setDraft({ ...draft, [h]: raw }); const n = parseFloat(raw.replace(",", ".")); setValue(h, isFinite(n) ? Math.max(0, n) : 0); }}
                      onBlur={() => setDraft({ ...draft, [h]: undefined })}
                      className="w-[4.6rem] bg-transparent font-display text-2xl leading-none outline-none placeholder:text-muted-foreground/50" style={{ color: on ? `hsl(${tone})` : undefined }} />
                    <span className="font-body text-xs text-muted-foreground whitespace-nowrap">/ {fmtN(t.goal, lang)} {t.unit}</span>
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button type="button" aria-label="-" onClick={() => setValue(h, Math.max(0, v - t.step))} className="h-10 w-10 rounded-full bg-card border border-border inline-flex items-center justify-center"><Minus className="h-4 w-4" /></button>
                  <button type="button" aria-label="+" onClick={() => setValue(h, v + t.step)} className="h-10 w-10 rounded-full text-white inline-flex items-center justify-center" style={{ background: `hsl(${tone})` }}><Plus className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="mt-2.5 h-1.5 rounded-full overflow-hidden" style={{ background: `hsl(${tone} / 0.15)` }}><div className="h-full rounded-full transition-all duration-300" style={{ width: `${p * 100}%`, background: `hsl(${tone})` }} /></div>
            </div>
          );
        })}
      </div>
      <div className="rounded-[1.4rem] bg-secondary/50 p-4">
        <div className="flex items-center justify-between">
          <span className="font-body text-sm font-medium">{c.week}</span>
          {streak > 0 ? <span className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--vermilion))] text-white px-2.5 py-1 font-body text-[11px] font-medium"><Flame className="h-3.5 w-3.5" /> {streak} {c.streak}</span> : <span className="font-body text-[11px] text-muted-foreground">{c.streakHint}</span>}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1 text-center">
          {weekDays.map((d, i) => {
            const n = habitKeys(rows.find((r) => r.day === d)?.done).length; const future = d > today; const r = 15, C = 2 * Math.PI * r, p = Math.min(1, n / HABITS.length);
            return (
              <div key={d} className="flex flex-col items-center gap-1">
                <span className="relative h-9 w-9 inline-flex items-center justify-center">
                  <svg width="36" height="36" className="-rotate-90 absolute inset-0"><circle cx="18" cy="18" r={r} fill="none" stroke="hsl(var(--border))" strokeWidth="3.5" strokeDasharray={future ? "2 3" : undefined} />{!future && p > 0 && <circle cx="18" cy="18" r={r} fill="none" stroke={n >= 4 ? "hsl(var(--vermilion))" : "hsl(var(--primary) / 0.55)"} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${p * C} ${C}`} />}</svg>
                  {n >= 4 ? <Check className="h-3.5 w-3.5 text-[hsl(var(--vermilion))]" strokeWidth={3} /> : <span className="font-body text-[10px] text-muted-foreground">{future ? "" : n}</span>}
                </span>
                <span className={`font-body text-[10px] ${d === today ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{dayNames[i]}</span>
              </div>
            );
          })}
        </div>
        {streak > 0 && <p className="font-body text-[11px] text-muted-foreground mt-3">{c.streakHint}</p>}
      </div>
    </section>
  );
};

/* ---------------- admin: member check-ins + habits ---------------- */
export const AdminCoach = ({ userId, lang, onAnswered }: { userId: string; lang: Lang; onAnswered?: () => void }) => {
  const a = COACH[lang].ad; const c = COACH[lang].ci;
  const [list, setList] = useState<Checkin[] | null>(null);
  const [habits, setHabits] = useState<HabitRow[]>([]);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState<number | null>(null);
  const load = () => db.from("checkins").select("*").eq("user_id", userId).order("week_start", { ascending: false }).limit(12).then(({ data }: { data: Checkin[] | null }) => setList(data || []));
  useEffect(() => {
    load();
    const from = new Date(); from.setDate(from.getDate() - 6);
    db.from("habits").select("day, done").eq("user_id", userId).gte("day", iso(from)).then(({ data }: { data: HabitRow[] | null }) => setHabits(data || []));
  }, [userId]); // eslint-disable-line react-hooks/exhaustive-deps
  const send = async (id: number) => {
    const reply = (drafts[id] || "").trim(); if (!reply) return;
    setBusy(id);
    await db.from("checkins").update({ reply, replied_at: new Date().toISOString() }).eq("id", id);
    setBusy(null); setDrafts({ ...drafts, [id]: "" }); load(); onAnswered?.();
  };
  const pct = Math.round((habits.reduce((s, r) => s + habitKeys(r.done).length, 0) / (7 * HABITS.length)) * 100);
  const days7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return iso(d); });
  return (
    <div className="space-y-3">
      <div className="font-body text-[9px] tracking-luxe uppercase text-gold">{a.habits7}: <span className="text-foreground normal-case tracking-normal text-sm">{pct}%</span></div>
      {habits.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[460px] font-body text-xs">
            <thead><tr className="text-muted-foreground"><th className="text-left font-normal p-2"></th>{days7.map((d) => <th key={d} className="font-normal p-2">{new Date(d + "T12:00").toLocaleDateString(lang === "sr" ? "sr-Latn" : lang, { weekday: "short", day: "numeric" })}</th>)}</tr></thead>
            <tbody>{HABITS.map((h) => (
              <tr key={h} className="border-t border-border">
                <td className="p-2 whitespace-nowrap">{HABIT_NAME[lang][h]}</td>
                {days7.map((d) => { const row = habits.find((r) => r.day === d); const v = habitVals(row?.done)[h]; const ok = habitKeys(row?.done).includes(h); return (
                  <td key={d} className={`p-2 text-center ${ok ? "text-[hsl(var(--vermilion))] font-semibold" : "text-muted-foreground"}`}>{v !== undefined ? fmtN(v, lang) : ok ? "✓" : "-"}</td>
                ); })}
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      <div className="font-body text-[9px] tracking-luxe uppercase text-gold">{a.checkins}</div>
      {list === null ? <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" /> : list.length === 0 ? <p className="font-body text-sm text-muted-foreground">{a.noCheckins}</p> : list.map((x) => (
        <div key={x.id} className={`rounded-2xl border p-4 space-y-2 ${x.reply ? "border-border" : "border-[hsl(var(--vermilion)/0.5)]"}`}>
          <div className="flex flex-wrap justify-between gap-2 font-body text-xs"><b className="font-medium">{c.week} {x.week_start}</b><span className="text-muted-foreground">{[x.weight && `${x.weight} kg`, x.waist && `${x.waist} cm`].filter(Boolean).join(" · ")}</span></div>
          <div className="flex gap-3">
            {x.photo && <PhotoThumb path={x.photo} className="h-28 w-24 shrink-0" />}
            <div className="font-body text-sm space-y-1 min-w-0">
              <p className="text-xs text-muted-foreground">{a.energy} {x.energy ?? "-"}/5 · {a.sleep} {x.sleep ?? "-"}/5 · {a.hunger} {x.hunger ?? "-"}/5</p>
              {x.note && <p>{x.note}</p>}
              {x.question && <p><b className="font-medium text-[hsl(var(--vermilion))]">{a.question}:</b> {x.question}</p>}
            </div>
          </div>
          {x.reply ? <p className="font-body text-sm rounded-xl bg-secondary/60 p-3 whitespace-pre-line"><b className="font-medium">{a.answered}:</b> {x.reply}</p> : (
            <div className="flex flex-col sm:flex-row gap-2">
              <Textarea value={drafts[x.id] || ""} onChange={(e) => setDrafts({ ...drafts, [x.id]: e.target.value })} placeholder={a.replyPh} rows={2} className="rounded-xl" />
              <Button onClick={() => send(x.id)} disabled={busy === x.id || !(drafts[x.id] || "").trim()} className="rounded-xl h-auto sm:w-40 py-3 bg-[hsl(var(--vermilion))] text-white font-body text-[10px] tracking-luxe uppercase">
                {busy === x.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Send className="mr-1.5 h-4 w-4" /> {a.sendReply}</>}
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/** Admin: ids of members with an unanswered check-in. */
export const useUnanswered = () => {
  const [ids, setIds] = useState<Set<string>>(new Set());
  const load = () => db.from("checkins").select("user_id").is("reply", null).then(({ data }: { data: { user_id: string }[] | null }) => setIds(new Set((data || []).map((x) => x.user_id))));
  useEffect(() => { load(); }, []);
  return { ids, reload: load };
};
