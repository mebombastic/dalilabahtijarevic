import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import type { PlanId } from "@/hooks/use-auth";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Lock, Eye, EyeOff, X, Globe, User, Check, ArrowRight, Loader2 } from "lucide-react";
import glowImg from "@/assets/hero-train-glow.jpg";

type Lang = "en" | "de" | "sr" | "sq";
type Mode = "register" | "login";

const t = {
  en: {
    planLabel: "Your plan",
    strongDesc: "4 workouts a week",
    vipDesc: "1:1 with Dalila",
    checkEmail: "Almost done! Check your email and click the link to confirm your account, then sign in.",
    resetSent: "We sent you an email with a link to set a new password.",
    resetNeedEmail: "Type your email above first.",
    errLogin: "Wrong email or password.",
    errShort: "Password must have at least 6 characters.",
    errExists: "An account with this email already exists, please sign in.",
    errConfirm: "Please confirm your email first, check your inbox.",
    errGeneric: "Something went wrong. Please try again.",
    errMail: "We couldn't send the confirmation email right now. Please try again in an hour, or text Dalila on Instagram.",
    welcome: "Welcome",
    tagline: "Your transformation begins here",
    subline: "One decision. One discipline. One you.",
    email: "Email",
    emailPh: "you@example.com",
    password: "Password",
    firstName: "Your name",
    firstNamePh: "What should we call you?",
    joinAs: "Joining as",
    client: "Client",
    clientDesc: "Train with Dalila",
    coach: "Coach",
    coachDesc: "Lead a community",
    create: "Begin My Journey",
    signIn: "Continue",
    signInTitle: "Welcome Back",
    signInSub: "Pick up right where you left off.",
    hasAccount: "Already with us?",
    noAccount: "First time here?",
    signInLink: "Sign in",
    signUpLink: "Create an account",
    forgot: "Forgot password?",
    terms: "By continuing you accept our Terms & Privacy.",
    or: "or",
    google: "Continue with Google",
  },
  de: {
    planLabel: "Dein Plan",
    strongDesc: "4 Workouts pro Woche",
    vipDesc: "1:1 mit Dalila",
    checkEmail: "Fast geschafft! Prüfe deine E-Mails und bestätige dein Konto über den Link, dann melde dich an.",
    resetSent: "Wir haben dir eine E-Mail mit einem Link zum Zurücksetzen des Passworts geschickt.",
    resetNeedEmail: "Gib zuerst oben deine E-Mail ein.",
    errLogin: "E-Mail oder Passwort ist falsch.",
    errShort: "Das Passwort muss mindestens 6 Zeichen haben.",
    errExists: "Mit dieser E-Mail gibt es schon ein Konto, bitte melde dich an.",
    errConfirm: "Bitte bestätige zuerst deine E-Mail, schau in dein Postfach.",
    errGeneric: "Etwas ist schiefgelaufen. Bitte versuche es noch einmal.",
    errMail: "Die Bestätigungs-E-Mail konnte gerade nicht gesendet werden. Versuche es in einer Stunde noch einmal oder schreib Dalila auf Instagram.",
    welcome: "Willkommen",
    tagline: "Hier beginnt deine Transformation",
    subline: "Eine Entscheidung. Eine Disziplin. Ein Du.",
    email: "E-Mail",
    emailPh: "du@beispiel.com",
    password: "Passwort",
    firstName: "Dein Name",
    firstNamePh: "Wie sollen wir dich nennen?",
    joinAs: "Ich starte als",
    client: "Kundin",
    clientDesc: "Trainiere mit Dalila",
    coach: "Coach",
    coachDesc: "Führe eine Community",
    create: "Reise beginnen",
    signIn: "Weiter",
    signInTitle: "Willkommen zurück",
    signInSub: "Mach genau dort weiter, wo du aufgehört hast.",
    hasAccount: "Schon dabei?",
    noAccount: "Zum ersten Mal hier?",
    signInLink: "Anmelden",
    signUpLink: "Konto erstellen",
    forgot: "Passwort vergessen?",
    terms: "Mit der Fortsetzung akzeptierst du unsere AGB & Datenschutz.",
    or: "oder",
    google: "Weiter mit Google",
  },
  sr: {
    planLabel: "Tvoj plan",
    strongDesc: "4 treninga nedeljno",
    vipDesc: "1:1 sa Dalilom",
    checkEmail: "Skoro gotovo! Proveri email i klikni na link da potvrdiš nalog, pa se prijavi.",
    resetSent: "Poslali smo ti email sa linkom za novu lozinku.",
    resetNeedEmail: "Prvo upiši svoj email iznad.",
    errLogin: "Pogrešan email ili lozinka.",
    errShort: "Lozinka mora imati bar 6 karaktera.",
    errExists: "Nalog sa ovim emailom već postoji, prijavi se.",
    errConfirm: "Prvo potvrdi email, proveri inbox.",
    errGeneric: "Nešto nije u redu. Pokušaj ponovo.",
    errMail: "Trenutno ne možemo da pošaljemo email za potvrdu. Pokušaj ponovo za sat vremena ili piši Dalili na Instagramu.",
    welcome: "Dobrodošla",
    tagline: "Tvoja transformacija počinje ovde",
    subline: "Jedna odluka. Jedna disciplina. Jedna ti.",
    email: "Email",
    emailPh: "ti@primer.com",
    password: "Lozinka",
    firstName: "Tvoje ime",
    firstNamePh: "Kako da te zovemo?",
    joinAs: "Pridružujem se kao",
    client: "Klijent",
    clientDesc: "Treniraj sa Dalilom",
    coach: "Trener",
    coachDesc: "Vodi zajednicu",
    create: "Započni put",
    signIn: "Nastavi",
    signInTitle: "Dobrodošla nazad",
    signInSub: "Nastavi tačno tamo gde si stala.",
    hasAccount: "Već imaš nalog?",
    noAccount: "Prvi put ovde?",
    signInLink: "Prijavi se",
    signUpLink: "Napravi nalog",
    forgot: "Zaboravljena lozinka?",
    terms: "Nastavkom prihvataš naše Uslove i Privatnost.",
    or: "ili",
    google: "Nastavi sa Google",
  },
  sq: {
    planLabel: "Plani yt",
    strongDesc: "4 stërvitje në javë",
    vipDesc: "1:1 me Dalilën",
    checkEmail: "Pothuajse gati! Kontrollo emailin dhe kliko lidhjen për të konfirmuar llogarinë, pastaj hyr.",
    resetSent: "Të dërguam një email me lidhje për fjalëkalim të ri.",
    resetNeedEmail: "Fillimisht shkruaj emailin tënd më lart.",
    errLogin: "Email ose fjalëkalim i gabuar.",
    errShort: "Fjalëkalimi duhet të ketë të paktën 6 karaktere.",
    errExists: "Ekziston tashmë një llogari me këtë email, hyr.",
    errConfirm: "Fillimisht konfirmo emailin, kontrollo inbox-in.",
    errGeneric: "Diçka nuk shkoi mirë. Provo përsëri.",
    errMail: "Për momentin nuk mund të dërgojmë emailin e konfirmimit. Provo përsëri pas një ore ose shkruaji Dalilës në Instagram.",
    welcome: "Mirë se erdhe",
    tagline: "Transformimi yt fillon këtu",
    subline: "Një vendim. Një disiplinë. Një ti.",
    email: "Email",
    emailPh: "ti@shembull.com",
    password: "Fjalëkalimi",
    firstName: "Emri yt",
    firstNamePh: "Si të të thërrasim?",
    joinAs: "Bashkohem si",
    client: "Kliente",
    clientDesc: "Stërvitu me Dalilën",
    coach: "Trajnere",
    coachDesc: "Udhëheq komunitetin",
    create: "Fillo rrugëtimin",
    signIn: "Vazhdo",
    signInTitle: "Mirë se u ktheve",
    signInSub: "Vazhdo pikërisht aty ku e le.",
    hasAccount: "Ke tashmë llogari?",
    noAccount: "Hera e parë këtu?",
    signInLink: "Hyr",
    signUpLink: "Krijo llogari",
    forgot: "Ke harruar fjalëkalimin?",
    terms: "Duke vazhduar, pranon Kushtet dhe Privatësinë tonë.",
    or: "ose",
    google: "Vazhdo me Google",
  },
};

const langLabel: Record<Lang, string> = { en: "EN", de: "DE", sr: "SR", sq: "SQ" };

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultMode?: Mode;
  defaultEmail?: string;
  defaultName?: string;
  defaultPlan?: PlanId;
  lang: Lang;
  onLangChange: (l: Lang) => void;
}

export const AuthDialog = ({ open, onOpenChange, defaultMode = "register", lang, onLangChange, defaultEmail, defaultName }: AuthDialogProps) => {
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const navigate = useNavigate();
  useEffect(() => { if (open) { setMode(defaultMode); setError(""); setInfo(""); if (defaultEmail) setEmail(defaultEmail); if (defaultName) setName(defaultName); } }, [open, defaultMode]); // eslint-disable-line react-hooks/exhaustive-deps
  const [showPw, setShowPw] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const c = t[lang];
  const isRegister = mode === "register";
  const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL}account`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(""); setInfo("");
    if (password.length < 6) { setError(c.errShort); return; }
    setBusy(true);
    try {
      if (isRegister) {
        const { data, error: err } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { emailRedirectTo: redirectTo, data: { name: name.trim(), lang } },
        });
        if (err) { console.error("sign-up", err.status, err.message); setError(/registered|exists/i.test(err.message) ? c.errExists : /email|rate limit/i.test(err.message) || err.status === 429 ? c.errMail : c.errGeneric); return; }
        if (data.user && data.user.identities && data.user.identities.length === 0) { setError(c.errExists); return; }
        if (!data.session) { setInfo(c.checkEmail); return; }
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (err) { setError(/confirm/i.test(err.message) ? c.errConfirm : /invalid/i.test(err.message) ? c.errLogin : c.errGeneric); return; }
      }
      onOpenChange(false);
      navigate(isRegister ? "/start" : "/account");
    } catch {
      setError(c.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError(""); setInfo("");
    const { error: err } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
    if (err) setError(c.errGeneric);
  };

  const forgot = async () => {
    setError(""); setInfo("");
    if (!email.trim()) { setError(c.resetNeedEmail); return; }
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
    if (err) setError(c.errGeneric); else setInfo(c.resetSent);
  };

  const field = "pl-11 h-12 rounded-xl bg-white/10 border-white/25 text-white placeholder:text-white/55 focus-visible:border-white/70 focus-visible:ring-0 font-body backdrop-blur-sm";
  const icon = "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/70";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-lg max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain p-0 gap-0 border-0 bg-transparent shadow-none rounded-[28px] [&>button]:hidden">
        <DialogTitle className="sr-only">{isRegister ? c.create : c.signIn}</DialogTitle>
        <DialogDescription className="sr-only">{c.tagline}</DialogDescription>

        {/* Glass login: blurred green photo behind a frosted card */}
        <div className="relative overflow-hidden rounded-[28px] p-3 sm:p-5 text-white">
          <img src={glowImg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-[50%_30%] scale-110 blur-[2px]" />
          <div className="absolute inset-0 bg-[#0b2219]/45" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,220,170,0.25),transparent_65%)]" />

          {/* Top controls */}
          <div className="relative flex items-center justify-between mb-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 hover:bg-white/20 font-body text-[10px] tracking-luxe uppercase transition-colors"
              >
                <Globe className="h-3 w-3" /> {langLabel[lang]}
              </button>
              {langOpen && (
                <div className="absolute left-0 top-full mt-1 z-10 rounded-xl overflow-hidden bg-[#0b2219]/90 backdrop-blur-md border border-white/20 min-w-[80px]">
                  {(Object.keys(langLabel) as Lang[]).map((l) => (
                    <button key={l} onClick={() => { onLangChange(l); setLangOpen(false); }}
                      className={`w-full text-left px-3 py-2 font-body text-[10px] tracking-luxe uppercase hover:bg-white/10 transition-colors ${l === lang ? "text-[hsl(var(--vermilion))]" : ""}`}>
                      {langLabel[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 inline-flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/25 hover:bg-white/20 transition-colors"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Frosted card */}
          <div className="relative rounded-3xl bg-white/[0.08] backdrop-blur-xl border border-white/25 shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] px-5 py-7 sm:px-9 sm:py-9">
            <div className="text-center mb-6">
              <div className="font-display text-3xl inline-flex items-center">
                <span>D</span><span className="mx-0.5 text-white/50 italic font-light">/</span><span className="italic">B</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl mt-3">
                {isRegister ? c.welcome : c.signInTitle}
              </h2>
              <p className="font-body text-sm text-white/75 mt-1.5">
                {isRegister ? c.tagline : c.signInSub}
              </p>
            </div>

            {/* Mode switch */}
            <div className="flex p-1 rounded-full bg-white/10 border border-white/20 mb-6">
              {(["register", "login"] as Mode[]).map((m) => (
                <button key={m} type="button" onClick={() => setMode(m)}
                  className={`flex-1 py-2.5 px-2 rounded-full font-body text-[10px] tracking-[0.14em] whitespace-nowrap uppercase transition-colors ${
                    mode === m ? "bg-white text-[#0b2219]" : "text-white/75 hover:text-white"
                  }`}>
                  {m === "register" ? c.signUpLink : c.signInLink}
                </button>
              ))}
            </div>

            <button type="button" onClick={google}
              className="w-full h-12 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm inline-flex items-center justify-center gap-3 font-body text-sm font-medium transition-colors">
              <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.5z"/>
                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.5z"/>
              </svg>
              {c.google}
            </button>
            <div className="flex items-center gap-3 my-5 font-body text-[11px] uppercase tracking-[0.2em] text-white/60">
              <span className="h-px flex-1 bg-white/20" />{c.or}<span className="h-px flex-1 bg-white/20" />
            </div>

            <form onSubmit={submit} className="space-y-3.5">
              {isRegister && (
                <div className="relative">
                  <User className={icon} />
                  <Input type="text" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder={c.firstName} aria-label={c.firstName} className={field} />
                </div>
              )}

              <div className="relative">
                <Mail className={icon} />
                <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder={c.email} aria-label={c.email} className={field} />
              </div>

              <div className="relative">
                <Lock className={icon} />
                <Input type={showPw ? "text" : "password"} required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={isRegister ? "new-password" : "current-password"} placeholder={c.password} aria-label={c.password}
                  className={`${field} pr-11`} />
                <button type="button" onClick={() => setShowPw((v) => !v)} aria-label="Show password"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors">
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {!isRegister && (
                <div className="flex justify-end">
                  <button type="button" onClick={forgot} className="font-body text-xs text-white/80 hover:text-white hover:underline underline-offset-4">
                    {c.forgot}
                  </button>
                </div>
              )}

              {error && <p role="alert" className="font-body text-sm text-white bg-red-500/25 border border-red-300/40 rounded-xl px-4 py-3">{error}</p>}
              {info && <p role="status" className="font-body text-sm text-white bg-white/15 border border-white/30 rounded-xl px-4 py-3">{info}</p>}

              <Button type="submit" disabled={busy}
                className="group relative w-full h-12 mt-2 rounded-xl bg-white text-[#0b2219] hover:bg-white/90 font-body text-sm font-semibold transition-all">
                {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                <span>{isRegister ? c.create : c.signIn}</span>
                <ArrowRight className="absolute right-4 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>

            <p className="font-body text-sm text-white/75 text-center mt-6">
              {isRegister ? c.hasAccount : c.noAccount}{" "}
              <button type="button" onClick={() => setMode(isRegister ? "login" : "register")} className="font-semibold text-white hover:underline underline-offset-4">
                {isRegister ? c.signInLink : c.signUpLink}
              </button>
            </p>
            {isRegister && (
              <p className="text-[10px] text-white/60 text-center font-body leading-relaxed mt-3">{c.terms}</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
