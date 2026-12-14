"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/lang";
import { onTick, reduceMotion } from "@/lib/ticker";
import { createFlow, type Flow } from "@/lib/flow";
import { pinProgress } from "@/lib/math";
import { STATIONS } from "./Symbols";

const CAPTIONS = [
  "Tudo começa solto: uma referência, um rabisco, uma vontade.",
  "No Figma, a ideia ganha grade, hierarquia e medida.",
  "Componente por componente, em React e Next.js.",
  "No ar: leve, rápido e vivo em qualquer tela.",
];
const URLS = ["ideia.txt", "esboco.fig", "Home.tsx", "seusite.com.br"];
// scroll progress → stage (0..3), with holds so each station rests on screen
const KEY: [number, number][] = [[0, 0], [0.1, 0], [0.27, 1], [0.37, 1], [0.54, 2], [0.64, 2], [0.82, 3], [1, 3]];
const stageAt = (p: number) => {
  for (let i = 1; i < KEY.length; i++)
    if (p <= KEY[i][0]) { const [a, s0] = KEY[i - 1], [b, s1] = KEY[i]; return s0 + (s1 - s0) * ((p - a) / (b - a)); }
  return 3;
};

export function HowIWork() {
  const { t } = useLang();
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const reduce = reduceMotion();
    let F: Flow | null = null, on = false, fs = 0, cur = 0, mx = 0, my = 0, inside = false, clock = 0;
    const shot = new Image();
    shot.onload = () => { F = createFlow(cv.current!, shot, reduce); };
    shot.src = "/img/site.jpg";
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
    io.observe(sec.current!);
    const c = cv.current!;
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; inside = true; };
    const leave = () => (inside = false);
    c.addEventListener("pointermove", move, { passive: true });
    c.addEventListener("pointerleave", leave);
    const off = onTick((_, dt) => {
      clock += dt;
      if (!on || !F) return;
      const target = stageAt(pinProgress(sec.current!));
      fs += (target - fs) * (1 - Math.exp(-dt * (reduce ? 30 : 9)));
      if (Math.abs(target - fs) < 1e-4) fs = target;
      F.draw(fs, clock, mx, my, inside);
      const i = Math.min(3, Math.round(fs));
      if (i !== cur) { cur = i; setIdx(i); }
      list.current!.style.setProperty("--fp", (fs / 3).toFixed(4));
    });
    return () => { off(); io.disconnect(); c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); F?.destroy(); };
  }, []);

  return (
    <section className="flow" ref={sec} aria-label={t("Como eu trabalho")}>
      <div className="fpin g">
        <div className="ftxt">
          <span className="lab"><b>◇</b>{t("Como eu trabalho")}</span>
          <h2 className="fh">{t("Do rascunho")}<br />{t("à tela acesa.")}</h2>
          <ol className="fst" ref={list}>
            {STATIONS.map((s, i) => (
              <li key={s.n} className={i === idx ? "on" : i < idx ? "done" : ""}>
                <svg viewBox="0 0 13 13" aria-hidden="true">{s.mark}</svg>
                <b>{s.n}</b>
                <span className="fn">{t(s.name)}</span>
                <p>{t(CAPTIONS[i])}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure className="fscr">
          <div className="fbar" aria-hidden="true"><i /><i /><i /><span>{URLS[idx]}</span><em>{STATIONS[idx].n} / IV</em></div>
          <canvas ref={cv} aria-label={t("Pontos que passam de ideia a esboço, código e tela pronta conforme a rolagem")} />
        </figure>
      </div>
    </section>
  );
}
