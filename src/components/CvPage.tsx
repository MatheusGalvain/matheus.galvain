"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { useLang, type Lang } from "@/i18n/lang";

/** Both résumés, one A4 page each. The preview is an image so it reads the same on every phone. */
const CV: Record<Lang, { pdf: string; file: string; img: string; alt: string; size: string }> = {
  pt: { pdf: "/cv/matheus-galvain-curriculo-pt.pdf", file: "Matheus-Galvain-Curriculo-PT.pdf", img: "/cv/cv-pt.webp", alt: "Prévia do currículo em português de Matheus Galvain, desenvolvedor full stack", size: "933 KB" },
  en: { pdf: "/cv/matheus-galvain-resume-en.pdf", file: "Matheus-Galvain-Resume-EN.pdf", img: "/cv/cv-en.webp", alt: "Preview of Matheus Galvain's résumé in English, full stack developer", size: "887 KB" },
};

export function CvPage() {
  const { t, lang } = useLang();
  const [cv, setCv] = useState<Lang>(lang);
  useEffect(() => setCv(lang), [lang]);
  const c = CV[cv];
  return (
    <section className="s g tpage cvpage" id="top">
      <div className="cvtext">
        <a className="back lab" href="/">← {t("Voltar ao portfólio")}</a>
        <span className="lab" style={{ display: "block", marginTop: 40 }}><b>PDF</b>{t("A4 · uma página")}</span>
        <h1 className="d">{t("Currículo")}</h1>
        <p className="intro">{t("Desenvolvedor full stack com foco em front-end. Escolha o idioma, abra o PDF no navegador ou baixe para enviar ao seu time.")}</p>

        <div className="cvlang" role="group" aria-label={t("Idioma do currículo")} data-l={cv}>
          <button type="button" aria-pressed={cv === "pt"} onClick={() => setCv("pt")}>Português</button>
          <button type="button" aria-pressed={cv === "en"} onClick={() => setCv("en")}>English</button>
        </div>

        <div className="cvact">
          <a className="cvbtn on" href={c.pdf} target="_blank" rel="noreferrer">{t("Abrir PDF")} <span aria-hidden="true">↗</span></a>
          <a className="cvbtn" href={c.pdf} download={c.file}>{t("Baixar PDF")} <span aria-hidden="true">↓</span></a>
        </div>
        <p className="lab cvmeta">{c.file} · {c.size}</p>
      </div>

      <a className="cvpaper" href={c.pdf} target="_blank" rel="noreferrer" aria-label={t("Abrir o currículo em PDF")}>
        <img key={cv} src={c.img} alt={c.alt} width={1241} height={1755} />
      </a>
    </section>
  );
}
