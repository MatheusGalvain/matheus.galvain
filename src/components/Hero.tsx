"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/lang";
import { onTick, reduceMotion } from "@/lib/ticker";
import { createMarble, type Marble } from "@/lib/marble";
import { clamp, ease, pinProgress, range } from "@/lib/math";
import { STATIONS } from "./Symbols";

/**
 * The banner. A living halftone marble lights orange around the cursor.
 * The section is 270svh tall and the banner stays pinned while you scroll:
 * the name splits apart, the camera dives into the marble, it floods orange,
 * then every point shrinks away until one orange point is left under
 * "Cada tela começa num ponto."
 */
export function Hero() {
  const { t, lang } = useLang();
  const dive = useRef<HTMLElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const path = useRef<HTMLOListElement>(null);
  const foot = useRef<HTMLDivElement>(null);
  const s1 = useRef<HTMLSpanElement>(null);
  const s2 = useRef<HTMLSpanElement>(null);
  const [station, setStation] = useState(0);
  const [inView, setIn] = useState(false);

  // the four stations light up one after another
  useEffect(() => {
    if (reduceMotion()) { setStation(4); return; }
    const id = setInterval(() => setStation((s) => (s + 1) % (STATIONS.length + 1)), 1700);
    return () => clearInterval(id);
  }, []);

  // title letters come out of the blur on first paint
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setIn(true)));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const reduce = reduceMotion();
    let M: Marble | null = null, on = true, inside = false;
    let hx = 0, hy = 0, tx = 0, ty = 0, dp = 0, clock = 0;
    const img = new Image();
    img.onload = () => { M = createMarble(cv.current!, img, { fade: [0.16, 0.42] }); };
    img.src = "/img/e-marmore.jpg";
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
    io.observe(hero.current!);
    const h = hero.current!;
    const move = (e: PointerEvent) => { const r = h.getBoundingClientRect(); inside = true; tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const leave = () => (inside = false);
    h.addEventListener("pointermove", move, { passive: true });
    h.addEventListener("pointerleave", leave);

    const off = onTick((_, dt) => {
      clock += dt * (reduce ? 0.15 : 1);
      if (!on || !M) return;
      if (!inside) { tx = M.W * (0.7 + 0.14 * Math.sin(clock * 0.5)); ty = M.H * (0.42 + 0.2 * Math.sin(clock * 0.8 + 1)); } // with no cursor, a slow light wanders on its own
      const k = 1 - Math.exp(-dt * (inside ? 10 : 2.5));
      hx += (tx - hx) * k; hy += (ty - hy) * k;

      const target = pinProgress(dive.current!);
      dp += (target - dp) * (1 - Math.exp(-dt * 14));
      if (Math.abs(target - dp) < 1e-4) dp = target;
      const a = ease(range(dp, 0, 0.4));
      const zoom = 1 + 3.4 * ease(range(dp, 0, 0.75));
      const heat = 0.9 * Math.sin(Math.PI * range(dp, 0.05, 0.85));
      const thin = ease(range(dp, 0.55, 0.92));
      M.draw(clock, hx, hy, zoom, heat, thin, a);
      if (thin > 0) {
        // the one point everything collapses into
        const kk = ease(range(dp, 0.72, 1)), s = (4 + 10 * kk) * (M.W > 700 ? 1 : 0.7);
        M.ctx.fillStyle = "#fd9968"; M.ctx.globalAlpha = kk;
        M.ctx.fillRect(M.W / 2 - s / 2, M.H * 0.64 - s / 2, s, s);
        M.ctx.globalAlpha = 1;
      }
      const lines = title.current ? (Array.from(title.current.children) as HTMLElement[]) : [];
      lines.forEach((l, i) => {
        const kk = i === 2 ? range(dp, 0, 0.18) : a;
        l.style.transform = i === 2 ? "" : `translate3d(${(i ? 1 : -1) * kk * 55}vw,0,0)`;
        l.style.opacity = String(1 - kk);
        l.style.filter = kk > 0.01 ? `blur(${(kk * 12).toFixed(1)}px)` : "none";
      });
      const fo = 1 - range(dp, 0, 0.15);
      path.current!.style.opacity = String(fo);
      foot.current!.style.opacity = String(fo);
      foot.current!.style.transform = `translate3d(0,${(1 - fo) * 30}px,0)`;
      ([[s1.current!, 0.3, 0.5], [s2.current!, 0.4, 0.6]] as const).forEach(([el, a0, a1]) => {
        const kk = ease(range(dp, a0, a1));
        el.style.opacity = String(kk);
        el.style.filter = kk < 0.99 ? `blur(${((1 - kk) * 16).toFixed(1)}px)` : "none";
        el.style.transform = `translate3d(0,${clamp(1 - kk) * 0.25}em,0)`;
      });
    });
    return () => { off(); io.disconnect(); h.removeEventListener("pointermove", move); h.removeEventListener("pointerleave", leave); M?.destroy(); };
  }, []);

  // letters animate one by one, but each word stays whole so it never breaks mid-word
  let n = 0;
  const split = (txt: string, li: number) =>
    txt.split(" ").map((w, wi) => (
      <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap", marginRight: ".25em" }}>
        {[...w].map((c, ci) => (
          <span key={ci} className="ch" style={{ ["--d" as string]: `${(li * 0.35 + n++ * 0.035).toFixed(3)}s` }}>{c}</span>
        ))}
      </span>
    ));

  return (
    <section className="dive" id="top" ref={dive}>
      <div className="hero g" ref={hero}>
        <canvas className="field" ref={cv} aria-hidden="true" />
        <ol className="path" ref={path} aria-label={t("Como eu trabalho")}>
          {STATIONS.map((s, i) => (
            <li key={s.n} className={station === 4 || i === station ? "on" : i < station ? "done" : ""}>
              <svg viewBox="0 0 13 13" aria-hidden="true">{s.mark}</svg>
              <b>{s.n}</b>
              <span>{t(s.name)}</span>
            </li>
          ))}
        </ol>
        <h1 className={`title${inView ? " in" : ""}`} ref={title} aria-label={t("Matheus Galvain, desenvolvedor front-end")} key={lang}>
          <span className="t1" aria-hidden="true">{split("Matheus", 0)}</span>
          <span className="t1" aria-hidden="true">{split("Galvain", 1)}</span>
          <span className="t2" aria-hidden="true">{split(t("desenvolvedor front-end"), 2)}</span>
        </h1>
        <div className="hfoot" ref={foot}>
          <p>
            <b>{t("Front-end e full stack, formado em Ciência da Computação.")}</b>{" "}
            <span className="m-hide">{t("Hoje crio templates de sites em React e Next.js, com cuidado em cada detalhe da tela.")}</span>
          </p>
          <a className="down lab" href="#sobre">{t("Descer")} <i aria-hidden="true" /></a>
        </div>
        <p className="dsay" aria-hidden="true">
          <span ref={s1}>{t("Cada tela")}</span>
          <span ref={s2}>{t("começa num ponto.")}</span>
        </p>
      </div>
    </section>
  );
}
