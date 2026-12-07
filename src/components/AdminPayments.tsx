import { useEffect, useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Lang = "en" | "de" | "sr" | "sq";
type Payment = { id: number; created_at: string; order_id: string; email: string; name: string | null; plan: string; amount: number; currency: string; status: string | null; test: boolean };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as unknown as { from: (t: string) => any };
const T = {
  en: { title: "Payments", none: "No payments yet.", account: "has account", noAccount: "no account yet", setup: "Payments list is not set up yet (run setup-payments.sql)." },
  de: { title: "Zahlungen", none: "Noch keine Zahlungen.", account: "hat Konto", noAccount: "noch kein Konto", setup: "Zahlungsliste ist noch nicht eingerichtet (setup-payments.sql ausführen)." },
  sr: { title: "Uplate", none: "Još nema uplata.", account: "ima nalog", noAccount: "još nema nalog", setup: "Lista uplata još nije podešena (pusti setup-payments.sql)." },
  sq: { title: "Pagesat", none: "Ende nuk ka pagesa.", account: "ka llogari", noAccount: "ende nuk ka llogari", setup: "Lista e pagesave ende nuk është rregulluar (ekzekuto setup-payments.sql)." },
};

/** Admin: latest payments from the checkout, matched to member emails. */
export const AdminPayments = ({ lang, memberEmails }: { lang: Lang; memberEmails: Set<string> }) => {
  const c = T[lang];
  const [rows, setRows] = useState<Payment[] | null>(null);
  const [setup, setSetup] = useState(false);
  useEffect(() => {
    db.from("payments").select("*").order("created_at", { ascending: false }).limit(20).then(({ data, error }: { data: Payment[] | null; error: { code?: string; message?: string } | null }) => {
      if (error && (error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message || ""))) setSetup(true);
      setRows(data || []);
    });
  }, []);
  return (
    <div className="rounded-2xl border border-border bg-card p-4 md:p-5 mb-6">
      <div className="font-body text-[10px] tracking-luxe uppercase text-gold mb-3 inline-flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5" /> {c.title}</div>
      {setup ? <p className="font-body text-sm text-muted-foreground">{c.setup}</p>
        : rows === null ? <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        : rows.length === 0 ? <p className="font-body text-sm text-muted-foreground">{c.none}</p>
        : <ul className="divide-y divide-border">{rows.map((p) => {
            const has = memberEmails.has(p.email.toLowerCase());
            return (
              <li key={p.id} className="py-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-body text-sm">
                <span className="min-w-0"><b className="font-medium">{p.name || p.email}</b> <span className="text-muted-foreground text-xs break-all">{p.email}</span>
                  <span className={`ml-2 rounded-full px-2 py-0.5 text-[10px] ${has ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{has ? c.account : c.noAccount}</span></span>
                <span className="text-right"><b className="font-medium">{Number(p.amount).toFixed(2)} {p.currency}</b> · {p.plan === "VIP-1-1" ? "VIP 1:1" : "Strong & Toned"}{p.test ? " · TEST" : ""}
                  <span className="block text-[11px] text-muted-foreground">{new Date(p.created_at).toLocaleString(lang === "sr" ? "sr-Latn" : lang)} · {p.status} · {p.order_id}</span></span>
              </li>
            );
          })}</ul>}
    </div>
  );
};
