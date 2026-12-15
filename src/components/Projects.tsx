"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { useLang } from "@/i18n/lang";
import { getLenis, onTick, reduceMotion } from "@/lib/ticker";
import { TEMPLATES, HOME_TEMPLATES } from "@/data/templates";
import { TplShowcase } from "./TplList";

const DRIVE = "https://drive.google.com/drive/folders/19HMF2iYiOUb6LINh7k5WO_zzH3G9hGVB?usp=sharing";
const SITES = [
  { img: "/img/emp1.jpg", name: "Agroplace" },
  { img: "/img/emp2.jpg", name: "Smart Solution" },
  { img: "/img/emp3.jpg", name: "Air Perform" },
  { img: "/img/emp4.jpg", name: "Sommer" },
];

const PETS = [
  { img: "/img/pet-coelho.jpg", name: "Coelho", mood: "Foco" },
  { img: "/img/pet-gato.jpg", name: "Gato", mood: "Calma" },
  { img: "/img/pet-raposa.jpg", name: "Raposa", mood: "Energia" },
];

const CASE_FEATURES = [
  "Blocos do dia em três tipos, hábito, contador e tarefa, na ordem que fizer sentido e sem horário fixo.",
  "Sete pets que mudam de expressão conforme o dia e evoluem com os dias ativos.",
  "Troféus em quatro níveis e um cantinho que reflete a semana, na floresta ou no cosmos.",
  "Entrada sem senha, com um código enviado por e-mail.",
];
const CASE_STACK = ["React", "Vite", "Supabase", "Resend", "Vercel", "PWA"];
const CASE_SHOTS = [
  { src: "/img/hd-inicio.jpg", w: 1200, h: 1211, cap: "Início: o cantinho do pet e o resumo do dia" },
  { src: "/img/hd-hoje.jpg", w: 1200, h: 899, cap: "Hoje: os blocos na ordem do dia, com o pet ao lado" },
  { src: "/img/hd-rotinas.jpg", w: 1200, h: 1180, cap: "Rotinas: montar e reordenar os blocos" },
  { src: "/img/hd-pets.jpg", w: 1200, h: 1866, cap: "Pets: o favorito, a fase e o cantinho" },
  { src: "/img/hd-perfil.jpg", w: 730, h: 978, cap: "Perfil: dias ativos, sequências e a vitrine de troféus" },
  { src: "/img/habbitdo.jpg", w: 1247, h: 852, cap: "A página de apresentação do app" },
];

export function Projects() {
  const { t } = useLang();
  const reel = useRef<HTMLDivElement>(null);
  const caseRef = useRef<HTMLDialogElement>(null);
  const spot = useRef<HTMLButtonElement>(null);

  const pets = useRef<HTMLDivElement>(null);

  // Habbit Do's stage: three pets behind frosted glass. A lens follows the cursor and shows them sharp;
  // without a mouse it drifts on its own. Only runs while the card is on screen.
  useEffect(() => {
    const el = spot.current, box = pets.current;
    if (!el || !box) return;
    const reduce = reduceMotion();
    const labs = Array.from(box.querySelectorAll<HTMLElement>(".plabs span"));
    let on = false, inside = false, x = 0, y = 0, tx = 0, ty = 0, clock = 0, cur = -1;
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
    io.observe(el);
    const move = (e: PointerEvent) => { const r = box.getBoundingClientRect(); inside = true; tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const leave = () => (inside = false);
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    const off = onTick((_, dt) => {
      if (!on) return;
      const W = box.clientWidth, H = box.clientHeight;
      clock += dt * (reduce ? 0 : 1);
      if (!inside) { tx = W * (0.5 + 0.36 * Math.sin(clock * 0.32)); ty = H * (0.4 + 0.08 * Math.sin(clock * 0.7)); }
      const k = 1 - Math.exp(-dt * (inside ? 9 : 3));
      x += (tx - x) * k; y += (ty - y) * k;
      box.style.setProperty("--mx", x.toFixed(1) + "px");
      box.style.setProperty("--my", y.toFixed(1) + "px");
      const n = Math.max(0, Math.min(2, Math.floor((x / W) * 3)));
      if (n !== cur) { cur = n; labs.forEach((l, i) => l.classList.toggle("on", i === n)); }
    });
    return () => { off(); io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);
  const openCase = () => { const d = caseRef.current; if (!d) return; try { d.showModal(); } catch { d.setAttribute("open", ""); } getLenis()?.stop(); }; // the page behind stays still while the case study is open
  const go = (dir: number) => {
    const r = reel.current!, first = r.querySelector("a")!;
    r.scrollBy({ left: dir * (first.getBoundingClientRect().width + 16), behavior: reduceMotion() ? "auto" : "smooth" });
  };

  return (
    <section className="s g alt" id="projetos">
      <span className="lab"><b>03</b>{t("Projetos")}</span>
      <button type="button" className="feat2 spot" ref={spot} onClick={openCase} aria-haspopup="dialog">
        <div>
          <div className="meta lab"><span className="live">{t("Projeto mais recente")}</span><span>{t("Pessoal")}</span><span>habbitdo.com.br</span></div>
          <h3 className="d">Habbit Do</h3>
          <p>{t("O último projeto em que atuei: um app de rotina com pets. Você monta os blocos do dia, marca o que fez e o bichinho reage, cresce e ganha troféus.")}</p>
          <span className="more">{t("Ver o projeto")} <span>→</span></span>
        </div>
        <div className="pets" ref={pets} aria-hidden="true">
          <div className="pl blur">{PETS.map((p) => <img key={p.img} src={p.img} alt="" width={560} height={560} loading="lazy" />)}</div>
          <div className="pl sharp">{PETS.map((p) => <img key={p.img} src={p.img} alt="" width={560} height={560} loading="lazy" />)}</div>
          <span className="grain" />
          <span className="lens" />
          <div className="plabs">{PETS.map((p, i) => <span key={p.img}><b>{`0${i + 1}`}</b>{t(p.name)}<em>{t(p.mood)}</em></span>)}</div>
        </div>
      </button>

      <dialog className="case" ref={caseRef} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} aria-labelledby="caseTitle" onClose={() => getLenis()?.start()} data-lenis-prevent>
        <div className="case-in">
          <header className="case-top">
            <span className="lab">{t("Projeto pessoal")} · 2026</span>
            <form method="dialog"><button className="case-x" aria-label={t("Fechar")}>✕</button></form>
          </header>
          <div className="case-grid">
            <aside className="case-text">
              <h2 id="caseTitle" className="d">Habbit Do</h2>
              <p className="case-lead">{t("Um app de rotina com pets, no ar em habbitdo.com.br.")}</p>
              <a className="case-visit" href="https://habbitdo.com.br" target="_blank" rel="noreferrer">{t("Visitar o site")} <span>↗</span></a>
              <h3 className="lab">{t("Por que eu criei")}</h3>
              <p>{t("Eu queria organizar a minha própria rotina sem a cobrança dos apps de produtividade. Troquei a lista fria por um bichinho que acompanha o dia: ele comemora o que você fez e ajuda a voltar quando o dia sai do plano. Depois que algumas pessoas testaram e gostaram, abri o app com contas para mais gente.")}</p>
              <h3 className="lab">{t("O que ele faz")}</h3>
              <ul>
                {CASE_FEATURES.map((f) => <li key={f}>{t(f)}</li>)}
              </ul>
              <h3 className="lab">{t("Como foi feito")}</h3>
              <p>{t("Front-end em React com Vite, instalável no celular como app (PWA). Contas, banco de dados e login por código ficam no Supabase, os e-mails saem pelo Resend e o deploy é na Vercel.")}</p>
              <div className="stack">{CASE_STACK.map((x) => <span key={x}>{x}</span>)}</div>
            </aside>
            <div className="case-shots">
              {CASE_SHOTS.map((c) => (
                <figure key={c.src}>
                  <img src={c.src} alt={t(c.cap)} width={c.w} height={c.h} loading="lazy" />
                  <figcaption className="lab">{t(c.cap)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </dialog>

      <div className="reelh">
        <div><span className="lab">{t("Experiência")}</span><h3>{t("Projetos Colaborados")}</h3><p className="m-hide">{t("Projetos da empresa onde trabalhei, do banco de dados à versão mobile.")}</p></div>
        <div className="nav2">
          <button type="button" aria-label={t("Anterior")} onClick={() => go(-1)}>←</button>
          <button type="button" aria-label={t("Próximo")} onClick={() => go(1)}>→</button>
        </div>
      </div>
      <div className="reel big" ref={reel} tabIndex={0} data-lenis-prevent-horizontal
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
        {SITES.map((s) => (
          <a key={s.name} href={DRIVE} target="_blank" rel="noreferrer">
            <div className="win"><div className="fbar" aria-hidden="true"><i /><i /><i /><span>{s.name.toLowerCase().replace(/\s+/g, "")}</span></div><div className="shot"><img src={s.img} alt={s.name} loading="lazy" width={801} height={651} /></div></div>
            <h4>{s.name}</h4>
            <span className="lab">{t("Site no ar · desktop e mobile")}</span>
          </a>
        ))}
      </div>

      <div className="reelh">
        <div><span className="lab">{t("Templates e layouts")}</span><h3>{t("Design e layouts")}</h3><p className="m-hide">{t("Templates de sites que desenho e programo, cada um de um nicho e com um momento de scroll próprio.")}</p></div>
      </div>
      <TplShowcase items={HOME_TEMPLATES} total={TEMPLATES.length} />
yarn      <div className="list list2">
        <a className="row" href="https://drive.google.com/drive/folders/1Xl3_9R2OpqWQ7ZB7smbVKPn7WbiIILPA?usp=sharing" target="_blank" rel="noreferrer">
          <span className="n">↳</span><h4>{t("Interfaces mobile")}</h4><span className="c">{t("Mobile design")}</span><span className="y">{t("Ver ↗")}</span>
        </a>
      </div>
    </section>
  );
}
