/**
 * The marble: dark ribbons of halftone squares sampled from one image, drifting slowly.
 * Squares only appear in a band of mid luminance, so the image reads as veins, not as a photo.
 * Around the cursor the field swirls and lights orange.
 */
export type Marble = {
  readonly W: number;
  readonly H: number;
  ctx: CanvasRenderingContext2D;
  /** z zooms toward (fx,fy); heat floods the field orange in slow blobs; thin shrinks every square away; open removes the left fade. */
  draw(time: number, mx: number, my: number, z?: number, heat?: number, thin?: number, open?: number): void;
  destroy(): void;
};

type Opts = { fade?: [number, number]; cols?: number; dpr?: number; minCell?: number; base?: string; accent?: string; bg?: string; level?: boolean };

export function createMarble(canvas: HTMLCanvasElement, img: HTMLImageElement, o: Opts = {}): Marble {
  const g = canvas.getContext("2d", { alpha: false })!;
  let W = 0, H = 0, cell = 6;
  const gw = 96, gh = Math.round((gw * img.height) / img.width);
  const c = document.createElement("canvas");
  c.width = gw; c.height = gh;
  const cg = c.getContext("2d", { willReadFrequently: true })!;
  cg.filter = "blur(.6px)";
  cg.drawImage(img, 0, 0, gw, gh);
  const d = cg.getImageData(0, 0, gw, gh).data;
  const L = new Float32Array(gw * gh);
  for (let i = 0; i < L.length; i++) L[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
  const sorted = Float32Array.from(L).sort();
  const hi = Math.max(0.12, sorted[Math.floor(sorted.length * 0.985)]);
  for (let i = 0; i < L.length; i++) L[i] = Math.min(1, L[i] / hi);

  const samp = (u: number, v: number) => {
    u = ((u % gw) + gw) % gw; v = ((v % gh) + gh) % gh;
    const i = u | 0, j = v | 0, fx = u - i, fy = v - j, i1 = (i + 1) % gw, j1 = (j + 1) % gh;
    return (L[j * gw + i] * (1 - fx) + L[j * gw + i1] * fx) * (1 - fy) + (L[j1 * gw + i] * (1 - fx) + L[j1 * gw + i1] * fx) * fy;
  };

  const size = () => {
    const k = Math.min(devicePixelRatio || 1, o.dpr || 1.5);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.max(1, (W * k) | 0); canvas.height = Math.max(1, (H * k) | 0);
    g.setTransform(k, 0, 0, k, 0, 0);
    cell = Math.max(o.minCell || 6, W / (o.cols || 190));
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(canvas);

  return {
    get W() { return W; },
    get H() { return H; },
    ctx: g,
    draw(time, mx, my, z = 1, heat = 0, thin = 0, open = 0) {
      const R2 = (Math.min(W, 1400) * 0.17) ** 2, A = new Path2D(), O = new Path2D();
      const C = cell * z, cl = Math.ceil(W / C) + 1, rw = Math.ceil(H / C) + 1, fx = W * 0.62, fy = H * 0.46, ox = (fx - fx / z) % C;
      g.fillStyle = o.bg || "#000"; g.fillRect(0, 0, W, H);
      for (let j = 0; j < rw; j++) for (let i = 0; i < cl; i++) {
        const x = i * C - ox, y = j * C;
        const ff = o.fade && W > 700 ? Math.min(1, Math.max(0, (x / W - o.fade[0]) / o.fade[1])) : 1, f = ff + (1 - ff) * open;
        if (f <= 0) continue;
        const dx = x - mx, dy = y - my, p = Math.exp(-(dx * dx + dy * dy) / R2), a = p * 1.6, cs = Math.cos(a), sn = Math.sin(a);
        const rx = fx + (mx + dx * cs - dy * sn - fx) / z, ry = fy + (my + dx * sn + dy * cs - fy) / z;
        const l = samp(rx / W * gw * 0.8 + Math.sin(ry / H * 3 + time * 0.35) * 2.2 + time * 0.9, ry / H * gh * 0.55 + Math.cos(rx / W * 2.4 + time * 0.3) * 1.8);
        // level: squares grow with brightness, like a printed halftone; otherwise only a band of mid tones shows, as veins
        const band = o.level ? Math.min(1, Math.max(0, (l - 0.08) / 0.6)) ** 0.7 : Math.max(0, 1 - Math.abs(l - 0.42) / (0.2 + 0.14 * heat));
        if (band <= 0) continue;
        const r = C * 0.5 * band * (o.level ? 0.8 + 0.4 * p : 0.35 + 0.75 * Math.max(p, heat * 0.6)) * f * (1 - thin);
        if (r < 0.4) continue;
        const hot = heat > 0 && 0.5 + 0.5 * Math.sin(rx * 0.011 + time * 0.5) * Math.sin(ry * 0.014 - time * 0.35) < heat;
        (p > 0.3 || hot ? O : A).rect(x - r, y - r, r * 2, r * 2);
      }
      g.fillStyle = o.base || "#66766b"; g.fill(A);
      g.fillStyle = o.accent || "#fd9968"; g.fill(O);
    },
    destroy() { ro.disconnect(); },
  };
}
