"use client";
import Lenis from "lenis";

/**
 * One requestAnimationFrame loop for the whole site.
 * Lenis smooths the scroll inside it, then every subscriber runs in the same frame,
 * so canvas, pinned sections and text never drift apart (fluid on 60 Hz and on 280 Hz screens alike).
 */
type Tick = (time: number, dt: number) => void;
const subs = new Set<Tick>();
let started = false;
let lenis: Lenis | null = null;

export const reduceMotion = () =>
  typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export function onTick(fn: Tick) {
  subs.add(fn);
  start();
  return () => {
    subs.delete(fn);
  };
}

export const getLenis = () => lenis;

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  if (!reduceMotion()) lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.12 });
  let last = 0;
  const frame = (now: number) => {
    requestAnimationFrame(frame);
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    lenis?.raf(now);
    subs.forEach((f) => f(now / 1000, dt));
  };
  requestAnimationFrame(frame);
}
