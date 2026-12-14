"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { useLang } from "@/i18n/lang";
import { reduceMotion } from "@/lib/ticker";

const DRIVE = "https://drive.google.com/drive/folders/19HMF2iYiOUb6LINh7k5WO_zzH3G9hGVB?usp=sharing";
const SITES = [
  { img: "/img/emp1.jpg", name: "Agroplace" },
  { img: "/img/emp2.jpg", name: "Smart Solution" },
  { img: "/img/emp3.jpg", name: "Air Perform" },
  { img: "/img/emp4.jpg", name: "Sommer" },
];

export function Projects() {
  const { t } = useLang();
  const reel = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const r = reel.current!, first = r.querySelector("a")!;
    r.scrollBy({ left: dir * (first.getBoundingClientRect().width + 16), behavior: reduceMotion() ? "auto" : "smooth" });
  };

  return (
    <section className="s g alt" id="projetos">
      <span className="lab"><b>03</b>{t("Projetos")}</span>
      <a className="feat2" href="https://qhiethus.com.br" target="_blank" rel="noreferrer">
        <div>
          <div className="meta lab"><span>{t("Projeto mais recente")}</span><span>{t("Pessoal")}</span><span>qhiethus.com.br</span></div>
          <h3 className="d">Qhiethus</h3>
          <p>{t("O último projeto em que atuei: uma plataforma de conteúdo esotérico em português que criei e mantenho, com transmissões abertas e premium.")}</p>
          <span className="more">{t("Visitar")} <span>→</span></span>
        </div>
        <div className="shot"><img src="/img/qhiethus.jpg" alt={t("Página inicial do Qhiethus")} width={1886} height={920} /></div>
      </a>

      <div className="reelh">
        <div><span className="lab">{t("Experiência")}</span><h3>{t("Sites que coloquei no ar")}</h3><p>{t("Projetos da empresa onde trabalhei, do banco de dados à versão mobile.")}</p></div>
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
        <div><span className="lab">{t("Templates e layouts")}</span><h3>{t("Design e layouts")}</h3><p>{t("Templates de sites que desenho e programo, cada um com um momento de scroll próprio. Novos nichos a caminho.")}</p></div>
      </div>
      <a className="solo tpl" href="/templates/cafe/index.html" target="_blank" rel="noreferrer">
        <div className="shot"><img src="/img/tpl-cafe.jpg" alt={t("Template Grão Torto: xícara de café em fundo escuro com o título Café torrado na terça")} loading="lazy" width={1200} height={750} /></div>
        <div>
          <span className="lab">{t("Template 01 · Cafeteria · landing de assinatura")}</span>
          <h4>Grão Torto</h4>
          <p>{t("Landing de assinatura em que os grãos torram do verde ao ponto conforme você rola e as fazendas passam de lado. GSAP, Lenis e imagens geradas com IA.")}</p>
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
