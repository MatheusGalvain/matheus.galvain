"use client";
/* eslint-disable @next/next/no-img-element */
import { useLang } from "@/i18n/lang";
import { TEMPLATES } from "@/data/templates";

/** The full gallery on /templates: every template as a framed card. */
export function TemplatesGallery() {
  const { t } = useLang();
  return (
    <section className="s g tpage" id="top">
      <a className="back lab" href="/#projetos">← {t("Voltar ao portfólio")}</a>
      <span className="lab" style={{ display: "block", marginTop: 40 }}><b>{String(TEMPLATES.length).padStart(2, "0")}</b>{t("Templates e layouts")}</span>
      <h1 className="d">{t("Design e layouts")}</h1>
      <p className="intro">{t("Templates de sites que desenho e programo, cada um de um nicho e com um momento de scroll próprio. Todos abrem ao vivo, no desktop e no celular.")}</p>
      <div className="tpls">
        {TEMPLATES.map((p) => (
          <a key={p.slug} href={`/templates/${p.slug}/index.html`} target="_blank" rel="noreferrer">
            <div className="win"><div className="fbar" aria-hidden="true"><i /><i /><i /><span>templates/{p.slug}</span></div><div className="shot"><img src={p.img} alt={t(p.alt)} loading="lazy" width={p.w} height={p.h} /></div></div>
            <span className="lab">{t(p.lab)}</span>
            <h4>{p.name}</h4>
            <p>{t(p.desc)}</p>
            <span className="more">{t("Ver ao vivo")} <span>↗</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
