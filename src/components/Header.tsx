"use client";
import { useLang } from "@/i18n/lang";

export function Header({ base = "" }: { base?: string }) {
  const { t, lang, setLang } = useLang();
  return (
    <header className="top g">
      <a className="logo" href={base ? "/" : "#top"} aria-label="Tela Acesa">
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <path d="M9 1.5 16.5 9 9 16.5 1.5 9Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="9" cy="9" r="1.9" fill="#fd9968" />
        </svg>
        Tela Acesa
      </a>
      <nav className="nav" aria-label={t("Navegação")}>
        <a href={`${base}#sobre`}>{t("Sobre")}</a>
        <a href={`${base}#trajetoria`}>{t("Trajetória")}</a>
        <a href={`${base}#projetos`}>{t("Projetos")}</a>
        <a href={`${base}#contato`}>{t("Contato")}</a>
      </nav>
      <div className="lang" role="group" aria-label="Idioma / Language" data-l={lang}>
        {(["pt", "en"] as const).map((l) => (
          <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}
