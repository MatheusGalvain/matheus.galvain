"use client";
import { useRef } from "react";
import { useLang } from "@/i18n/lang";
import { BlurRead } from "./BlurRead";

const COURSES = [
  ["a65fe3c2-835d-4e2f-9d7b-a0adb9e92688", "NodeJS: crie uma API REST padronizada e escalável"],
  ["903b84af-25f3-41f6-ab97-5b4feaa61e02", "REST com NodeJS: API com Express e MySQL"],
  ["21a90c14-be37-47cb-a04a-24789324b32f", "Expressões regulares: capturando textos"],
  ["5f8d14b2-b44d-410e-91bb-641513cd9956", "JavaScript: explorando a linguagem"],
  ["3e1bd1ea-a2fb-40c3-a964-dd5719fc52e2", "JavaScript: objetos"],
  ["7cc2af2e-8856-439e-a9c6-74907866eeb7", "Fundamentos do JavaScript: arrays"],
  ["67d7ed89-c143-4192-866e-abfd4286d275", "Fundamentos do JavaScript: tipos, variáveis e funções"],
  ["16673a2f-6f32-4469-9b87-165ded2f4645", "Git e GitHub: controle e compartilhe seu código"],
  ["3b46ea37-eb76-4bc7-b2d7-af92718a2e5f", "HTTP: entendendo a web por baixo dos panos"],
  ["90133691-40b9-4a7b-a88f-2c616654c4e4", "Organização de equipes ágeis: os papéis em uma equipe"],
];

export function About() {
  const { t } = useLang();
  const dip = useRef<HTMLDialogElement>(null);
  const crs = useRef<HTMLDialogElement>(null);
  const open = (d: HTMLDialogElement | null) => { try { d?.showModal(); } catch { d?.setAttribute("open", ""); } };
  const backdropClose = (e: React.MouseEvent<HTMLDialogElement>) => { if (e.target === e.currentTarget) e.currentTarget.close(); };

  return (
    <section className="s g read alt" id="sobre">
      <span className="lab"><b>01</b>{t("Sobre")}</span>
      <BlurRead text="Gosto de interfaces que parecem vivas e de código que não trava." />
      <p className="lead">{t("Sou formado em Ciência da Computação. Comecei no back-end, com Node.js e Laravel, e hoje trabalho no front-end com React e Next.js, sempre desenhando no Figma antes de programar.")}</p>
      <div className="facts">
        <button type="button" className="fact" onClick={() => open(dip.current)}>
          <span className="lab">{t("Formação")}</span>
          <span className="fv">{t("Bacharel em Ciência da Computação")}</span>
          <span className="fm lab">URI · 2025 · <u>{t("ver diploma")}</u></span>
        </button>
        <button type="button" className="fact" onClick={() => open(crs.current)}>
          <span className="lab">{t("Cursos")}</span>
          <span className="fv">{t("10 cursos complementares")}</span>
          <span className="fm lab">Alura · <u>{t("ver lista")}</u></span>
        </button>
        <div className="fact q m-hide">
          <span className="lab">Carl Jung</span>
          <span className="fv">{t("“Quem olha para fora sonha, quem olha para dentro desperta.”")}</span>
        </div>
      </div>
      <dialog className="lb" ref={dip} onClick={backdropClose}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/diploma.jpg" alt={t("Diploma de Bacharel em Ciência da Computação pela URI")} width={800} height={566} />
        <form method="dialog"><button className="lab">{t("Fechar ✕")}</button></form>
      </dialog>
      <dialog className="lb lbl" ref={crs} onClick={backdropClose}>
        <span className="lab"><b>10</b>{t("Cursos complementares · Alura")}</span>
        <ol className="crsl">
          {COURSES.map(([id, name], i) => (
            <li key={id}>
              <a href={`https://cursos.alura.com.br/certificate/${id}`} target="_blank" rel="noreferrer">
                <span className="cn">{String(i + 1).padStart(2, "0")}</span>
                <span className="ct">{t(name)}</span>
                <span className="ca">Alura ↗</span>
              </a>
            </li>
          ))}
        </ol>
        <form method="dialog"><button className="lab">{t("Fechar ✕")}</button></form>
      </dialog>
    </section>
  );
}
