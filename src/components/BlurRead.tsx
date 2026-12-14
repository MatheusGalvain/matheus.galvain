"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { useLang } from "@/i18n/lang";
import { onTick, reduceMotion } from "@/lib/ticker";
import { range } from "@/lib/math";

/** A heading whose words sharpen out of a blur as they climb past the reading line. */
export function BlurRead({ text, className = "", style }: { text: string; className?: string; style?: CSSProperties }) {
  const { t } = useLang();
  const ref = useRef<HTMLHeadingElement>(null);
  const txt = t(text);
  useEffect(() => {
    const el = ref.current!;
    const words = Array.from(el.children) as HTMLElement[];
    const reduce = reduceMotion();
    return onTick(() => {
      const H = innerHeight, box = el.getBoundingClientRect();
      if (box.bottom < -H || box.top > H * 2) return;
      for (const w of words) {
        const k = reduce ? 1 : range(H * 0.92 - w.getBoundingClientRect().top, 0, H * 0.3);
        w.style.opacity = String(0.18 + 0.82 * k);
        w.style.filter = k < 0.99 ? `blur(${((1 - k) * 9).toFixed(1)}px)` : "none";
      }
    });
  }, [txt]);
  return (
    <h2 ref={ref} className={`d blurread ${className}`} style={style} aria-label={txt}>
      {txt.split(/\s+/).map((w, i) => (
        <span key={i} aria-hidden="true" style={{ display: "inline-block", marginRight: ".22em" }}>{w}</span>
      ))}
    </h2>
  );
}
