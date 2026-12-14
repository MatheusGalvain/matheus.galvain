export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0 → 1 as v goes from a to b, clamped. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);
/** Progress 0 → 1 of a tall section while its sticky child is pinned. */
export const pinProgress = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - innerHeight));
};
