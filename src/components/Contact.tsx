"use client";
import { useState, type FormEvent } from "react";
import { useLang } from "@/i18n/lang";
import { BlurRead } from "./BlurRead";

/**
 * Contact form through Web3Forms (web3forms.com): free, no backend, answers in about a second.
 * 1. Get an access key at https://web3forms.com (type your email, the key arrives by email).
 * 2. Put it in `.env.local` and in Vercel → Settings → Environment Variables:
 *      NEXT_PUBLIC_WEB3FORMS_KEY=your-key
 * The key is public by design: it only lets people send messages to you.
 */
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Status = { msg: string; kind: "" | "ok" | "err" };

export function Contact() {
  const { t } = useLang();
  const [v, setV] = useState({ name: "", email: "", message: "", botcheck: "" });
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>({ msg: "", kind: "" });
  const [sending, setSending] = useState(false);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV({ ...v, [k]: e.target.value });
    setBad({ ...bad, [k]: false });
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    const b = { name: !v.name.trim(), email: !EMAIL_RE.test(v.email.trim()), message: !v.message.trim() };
    setBad(b);
    if (b.name || b.email || b.message) return setStatus({ msg: "Preencha nome, um e-mail válido e a mensagem.", kind: "err" });
    if (v.botcheck) return; // a bot filled the hidden field
    if (!KEY) {
      console.error("Contact form: set NEXT_PUBLIC_WEB3FORMS_KEY (see src/components/Contact.tsx)");
      return setStatus({ msg: "Não deu para enviar agora. Escreva direto para matheusgalvain@gmail.com.", kind: "err" });
    }
    setSending(true);
    setStatus({ msg: "Enviando…", kind: "" });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000); // never leave the visitor stuck on "Enviando…"
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          access_key: KEY,
          subject: `Portfólio · nova mensagem de ${v.name.trim()}`,
          from_name: "Portfólio Tela Acesa",
          name: v.name.trim(),
          email: v.email.trim(),
          message: v.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "send failed");
      setV({ name: "", email: "", message: "", botcheck: "" });
      setStatus({ msg: "Mensagem enviada. Obrigado! Respondo em breve.", kind: "ok" });
    } catch (err) {
      console.error("Contact form:", err);
      setStatus({ msg: "Não deu para enviar agora. Escreva direto para matheusgalvain@gmail.com.", kind: "err" });
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  }

  return (
    <section className="s g alt" id="contato">
      <span className="lab"><b>05</b>{t("Contato")}</span>
      <BlurRead text="Vamos conversar." style={{ margin: "22px 0 0", fontSize: "clamp(40px,5vw,78px)", maxWidth: "16ch" }} />
      <div className="cgrid">
        <form className="cform" onSubmit={submit} noValidate>
          <div className="fr2">
            <label className={`fld${bad.name ? " bad" : ""}`}>
              <span className="lab">{t("Nome")}</span>
              <input id="cf-name" name="name" autoComplete="name" maxLength={120} value={v.name} onChange={set("name")} />
            </label>
            <label className={`fld${bad.email ? " bad" : ""}`}>
              <span className="lab">{t("E-mail")}</span>
              <input id="cf-email" name="email" type="email" autoComplete="email" maxLength={160} value={v.email} onChange={set("email")} />
            </label>
          </div>
          <label className={`fld${bad.message ? " bad" : ""}`}>
            <span className="lab">{t("Mensagem")}</span>
            <textarea id="cf-msg" name="message" rows={4} maxLength={4000} placeholder={t("Conte sobre o projeto, a vaga ou a ideia.")} value={v.message} onChange={set("message")} />
          </label>
          <input className="hp" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true"
            checked={!!v.botcheck} onChange={(e) => setV({ ...v, botcheck: e.target.checked ? "1" : "" })} />
          <div className="fsend">
            <button type="submit" className="send" disabled={sending}>
              <span>{t("Enviar mensagem")}</span> <i aria-hidden="true">→</i>
            </button>
            <p className={`fmsg lab ${status.kind}`} role="status">{status.msg && t(status.msg)}</p>
          </div>
        </form>
        <aside className="cside">
          <a className="cway" href="mailto:matheusgalvain@gmail.com"><span className="lab">{t("E-mail")}</span><span className="v">matheusgalvain@gmail.com</span></a>
          <a className="cway" href="https://www.linkedin.com/in/matheusgalvain" target="_blank" rel="noreferrer"><span className="lab">LinkedIn</span><span className="v">/in/matheusgalvain ↗</span></a>
          <p className="m-hide">{t("Respondo em português ou inglês, normalmente em até dois dias.")}</p>
        </aside>
      </div>
    </section>
  );
}
