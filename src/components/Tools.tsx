"use client";
import { useLang } from "@/i18n/lang";
import { BlurRead } from "./BlurRead";

const GROUPS: [string, [string, string][]][] = [
  ["Front-end", [["React", "diário"], ["Next.js", "diário"], ["TypeScript", "diário"], ["Tailwind CSS", "diário"], ["GSAP", "animação"]]],
  ["Back-end", [["PHP e Laravel", "atual"], ["Node.js", "APIs REST"], ["MySQL", "dados"], ["Python", "scripts"], ["Postman", "testes de API"]]],
  ["Processo", [["Figma", "protótipos"], ["UX/UI", "interfaces"], ["Git e GitHub", "versão"], ["Google Tag Manager", "medição"], ["Scrum", "times ágeis"]]],
];

export function Tools() {
  const { t } = useLang();
  return (
    <section className="s g" id="ferramentas" style={{ paddingTop: 0 }}>
      <span className="lab"><b>04</b>{t("Ferramentas")}</span>
      <BlurRead text="O que eu uso no dia a dia." style={{ margin: "22px 0 0", fontSize: "clamp(40px,5vw,78px)", maxWidth: "16ch" }} />
      <div className="tools">
        {GROUPS.map(([name, items]) => (
          <div className="tg" key={name}>
            <span className="lab">{t(name)}</span>
            <ul>{items.map(([a, b]) => <li key={a}><span>{t(a)}</span><span>{t(b)}</span></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
