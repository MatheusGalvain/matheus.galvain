"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/lang";
import type { Tpl } from "@/data/templates";

/** A showcase: one big framed card, small cards beside it that swap in, and a link to the full gallery.
 *  It turns by itself every few seconds while on screen, until someone picks one. */
export function TplShowcase({ items, total }: { items: Tpl[]; total: number }) {
  const { t } = useLang();
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const DUR = 5200;

  const go = (i: number) => { if (i === cur) return; setPrev(cur); setCur(i); };
  const pick = (i: number) => { setAuto(false); go(i); };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => { setPrev(cur); setCur((cur + 1) % items.length); }, DUR);
    return () => clearTimeout(id);
  }, [auto, seen, cur, items.length]);

  const p = items[cur];
  return (
    <div className={`tshow${auto && seen ? " run" : ""}`} ref={box} style={{ ["--dur" as string]: `${DUR}ms` }}>
      <a className="tmain" href={`/templates/${p.slug}/index.html`} target="_blank" rel="noreferrer" onPointerEnter={() => setAuto(false)}>
        <div className="win"><div className="fbar" aria-hidden="true"><i /><i /><i /><span>templates/{p.slug}</span><em>{p.n} / {String(total).padStart(2, "0")}</em></div>
          <div className="shot">
            {items.map((x, i) => (
              <img key={x.slug} src={x.img} alt={i === cur ? t(x.alt) : ""} aria-hidden={i !== cur} loading="lazy" width={x.w} height={x.h}
                className={i === cur ? "on" : i === prev ? "was" : ""} />
            ))}
          </div>
        </div>
        <div className="tmeta" key={p.slug}>
          <span className="lab">{t(p.lab)}</span>
          <h4>{p.name}</h4>
          <p className="m-hide">{t(p.desc)}</p>
          <span className="more">{t("Ver ao vivo")} <span>↗</span></span>
        </div>
      </a>
      <div className="tside" role="tablist" aria-label={t("Templates")}>
        {items.map((x, i) => (
          <button key={x.slug} type="button" role="tab" aria-selected={i === cur} className="tmini" onClick={() => pick(i)}>
            <span className="tth"><img src={x.img} alt="" loading="lazy" width={x.w} height={x.h} /></span>
            <span className="ttx"><b>{x.name}</b><span>{t(x.niche)}</span></span>
            <i className="tbar" aria-hidden="true" />
          </button>
        ))}
        <a className="tall2" href="/templates">
          <span>{t("Ver todos os templates")}</span><span className="lab">{total} {t("sites ao vivo")}</span><i aria-hidden="true">→</i>
        </a>
      </div>
    </div>
  );
}
