"use client";
import { useEffect, useRef } from "react";
import { useLang } from "@/i18n/lang";
import { onTick } from "@/lib/ticker";
import { clamp } from "@/lib/math";
import { BlurRead } from "./BlurRead";

const STEPS = [
  { tag: "Início", role: "Estágio · Chatbot Take", text: "No programa de bolsas, criei e usei uma API em Node.js para um chatbot.", stack: ["Node.js", "REST"] },
  { tag: "Base", role: "Desenvolvedor Laravel", text: "Montei o banco de dados e a importação até o site ir ao ar; depois cuidei do suporte e do GTM.", stack: ["PHP", "Laravel", "MySQL"] },
  { tag: "Em paralelo", role: "Freelancer UX/UI", text: "Interfaces e sites para clientes, do protótipo no Figma ao código.", stack: ["Figma", "UX/UI"] },
  { tag: "Agora", role: "Desenvolvedor front-end", text: "Crio templates de sites, dou suporte e faço importação de veículos via API.", stack: ["React", "Next.js", "TS"] },
];

/** Four roles; the line above each draws itself as you scroll. Clicking a role holds it for a moment. */
export function Career() {
  const { t } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const hold = useRef<{ i: number; k: number; until: number } | null>(null);

  useEffect(() => {
    const steps = Array.from(wrap.current!.children) as HTMLElement[];
    return onTick((time, dt) => {
      let si: number, sk: number;
      const h = hold.current;
      if (h && time < h.until) { h.k = Math.min(1, h.k + dt / 1.2); si = h.i; sk = h.k; }
      else {
        hold.current = null;
        const r = wrap.current!.getBoundingClientRect();
        if (r.top > innerHeight * 1.5 || r.bottom < -innerHeight) return;
        const q = clamp((innerHeight * 0.92 - r.top) / (innerHeight * 0.6)) * steps.length;
        si = Math.min(steps.length - 1, Math.floor(q)); sk = Math.min(1, q - si);
      }
      steps.forEach((s, i) => { s.classList.toggle("on", i === si); s.style.setProperty("--k", String(i < si ? 1 : i === si ? sk : 0)); });
    });
  }, []);

  return (
    <section className="s g" id="trajetoria">
      <div className="ph">
        <div><span className="lab"><b>02</b>{t("Trajetória")}</span><BlurRead text="Por onde eu passei." /></div>
        <p className="m-hide">{t("Do primeiro endpoint em Node.js ao front-end que faço hoje.")}</p>
      </div>
      <div className="steps" ref={wrap}>
        {STEPS.map((s, i) => (
          <button key={s.role} className="step" type="button"
            onClick={() => (hold.current = { i, k: 0, until: performance.now() / 1000 + 6 })}>
            <span className="lab"><b>{String(i + 1).padStart(2, "0")}</b><span>{t(s.tag)}</span></span>
            <h3>{t(s.role)}</h3>
            <p className="m-hide">{t(s.text)}</p>
            <div className="stack">{s.stack.map((x) => <span key={x}>{x}</span>)}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
