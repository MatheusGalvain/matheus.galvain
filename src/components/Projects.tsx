"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { useLang } from "@/i18n/lang";
import { getLenis, reduceMotion } from "@/lib/ticker";

const DRIVE = "https://drive.google.com/drive/folders/19HMF2iYiOUb6LINh7k5WO_zzH3G9hGVB?usp=sharing";
const SITES = [
  { img: "/img/emp1.jpg", name: "Agroplace" },
  { img: "/img/emp2.jpg", name: "Smart Solution" },
  { img: "/img/emp3.jpg", name: "Air Perform" },
  { img: "/img/emp4.jpg", name: "Sommer" },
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
  const openCase = () => { const d = caseRef.current; if (!d) return; try { d.showModal(); } catch { d.setAttribute("open", ""); } getLenis()?.stop(); }; // the page behind stays still while the case study is open
  const go = (dir: number) => {
    const r = reel.current!, first = r.querySelector("a")!;
    r.scrollBy({ left: dir * (first.getBoundingClientRect().width + 16), behavior: reduceMotion() ? "auto" : "smooth" });
  };

  return (
    <section className="s g alt" id="projetos">
      <span className="lab"><b>03</b>{t("Projetos")}</span>
      <button type="button" className="feat2" onClick={openCase} aria-haspopup="dialog">
        <div>
          <div className="meta lab"><span>{t("Projeto mais recente")}</span><span>{t("Pessoal")}</span><span>habbitdo.com.br</span></div>
          <h3 className="d">Habbit Do</h3>
          <p>{t("O último projeto em que atuei: um app de rotina com pets. Você monta os blocos do dia, marca o que fez e o bichinho reage, cresce e ganha troféus.")}</p>
          <span className="more">{t("Ver o projeto")} <span>→</span></span>
        </div>
        <div className="shot"><img src="/img/habbitdo.jpg" alt={t("Página inicial do Habbit Do")} width={1247} height={852} /></div>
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
        <div><span className="lab">{t("Experiência")}</span><h3>{t("Sites que coloquei no ar")}</h3><p className="m-hide">{t("Projetos da empresa onde trabalhei, do banco de dados à versão mobile.")}</p></div>
        <div className="nav2">
          <button type="button" aria-label={t("Anterior")} onClick={() => go(-1)}>←</button>
          <button type="button" aria-label={t("Próximo")} onClick={() => go(1)}>→</button>
        </div>
      </div>
      <div className="reel big" ref={reel} tabIndex={0} data-lenis-prevent-horizontal
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
        {SITES.map((s) => (
          <a key={s.name} href={DRIVE} target="_blank" rel="noreferrer">
            <div className="shot"><img src={s.img} alt={s.name} loading="lazy" width={801} height={651} /></div>
            <h4>{s.name}</h4>
            <span className="lab">{t("Site no ar · desktop e mobile")}</span>
          </a>
        ))}
      </div>

      <div className="reelh">
        <div><span className="lab">{t("Templates e layouts")}</span><h3>{t("Design e layouts")}</h3><p className="m-hide">{t("Templates de sites que desenho e programo, cada um com um momento de scroll próprio. Novos nichos a caminho.")}</p></div>
      </div>
      <a className="solo tpl" href="/templates/cafe/index.html" target="_blank" rel="noreferrer">
        <div className="shot">
          <img src="/img/tpl-cafe-v2.jpg" alt={t("Template Grão Torto: xícara de café em fundo escuro com o título Café torrado na terça")} loading="lazy" width={1400} height={685} />
          </div>
        <div>
          <span className="lab">{t("Template 01 · Cafeteria · landing de assinatura")}</span>
          <h4>Grão Torto</h4>
          <p className="m-hide">{t("Landing de assinatura em que os grãos torram do verde ao ponto conforme você rola e as fazendas passam de lado. GSAP, Lenis e imagens geradas com IA.")}</p>
          <span className="more">{t("Ver ao vivo")} <span>↗</span></span>
        </div>
      </a>
      <div className="list list2">
        <a className="row" href="https://drive.google.com/drive/folders/1Xl3_9R2OpqWQ7ZB7smbVKPn7WbiIILPA?usp=sharing" target="_blank" rel="noreferrer">
          <span className="n">↳</span><h4>{t("Interfaces mobile")}</h4><span className="c">{t("Mobile design")}</span><span className="y">{t("Ver ↗")}</span>
        </a>
      </div>
    </section>
  );
}
