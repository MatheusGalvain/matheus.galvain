/**
 * "Como eu trabalho": one field of points that walks four stations as you scroll.
 *   0 Ideia       scattered points around a ring
 *   1 Esboço      a wireframe: nav, heading bars, image box, three cards, a redline
 *   2 Código      the React component that renders that page
 *   3 Tela acesa  the finished site (public/img/site.jpg, drawn on the same grid as the wireframe) in halftone
 * Each stage is painted on a hidden canvas and read back as a grid of cells.
 * Particles are matched across stages by their order along x, so moving between stages
 * reads as points flowing across the frame. s goes 0 → 3 with the scroll.
 */
export type Flow = { draw(s: number, t: number, mx: number, my: number, hot: boolean): void; destroy(): void };

const FCOL = ["#3a3a3a", "#68736b", "#ededed", "#fd9968", "#ffd6c1", "#9c5a3c"];
const KW = /^("|import$|from$|export$|default$|function$|const$|return$|true$|false$)/;
const CODE = [
  'import { useState, useEffect } from "react"',
  "",
  "export default function Home() {",
  "  const [on, setOn] = useState(false)",
  "  useEffect(() => setOn(true), [])",
  "",
  "  return (",
  '    <main className="tela">',
  '      <Hero title="Tela acesa" />',
  "      <Grid items={projetos} />",
  "      <Footer />",
  "    </main>",
  "  )",
  "}",
];

export function createFlow(canvas: HTMLCanvasElement, shot: HTMLImageElement, reduce: boolean): Flow {
  const small = innerWidth < 700, GX = small ? 100 : 150, GY = small ? 62 : 94, S = 4, W0 = GX * S, H0 = GY * S;
  const oc = document.createElement("canvas");
  oc.width = W0; oc.height = H0;
  const x = oc.getContext("2d", { willReadFrequently: true })!;
  const R = "rgb(255,0,0)", G = "rgb(0,255,0)", B = "rgb(0,0,255)"; // red = strong line, green = quiet fill, blue = accent
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  type Cell = [number, number, number, number, number?];
  const stage = (paint: () => void, img = false): Cell[] => {
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalCompositeOperation = "source-over";
    x.fillStyle = "#000"; x.fillRect(0, 0, W0, H0);
    x.setTransform(W0 / 1000, 0, 0, H0 / 625, 0, 0);
    x.globalCompositeOperation = img ? "source-over" : "lighter";
    paint();
    const d = x.getImageData(0, 0, W0, H0).data, out: Cell[] = [], n = S * S * 255;
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      let r = 0, g = 0, b = 0;
      for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) {
        const k = ((j * S + v) * W0 + i * S + u) * 4;
        r += d[k]; g += d[k + 1]; b += d[k + 2];
      }
      r /= n; g /= n; b /= n;
      let cov: number, c: number;
      if (img) {
        const l = r * 0.3 + g * 0.59 + b * 0.11, sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (l < 0.09) continue;
        cov = Math.min(1, l * 1.4); c = l > 0.55 && sat < 0.18 ? 2 : l > 0.62 ? 4 : l > 0.3 ? 3 : 5; // whites stay white, light turns beige/orange
      } else {
        cov = Math.max(r, g, b);
        if (cov < 0.12) continue;
        c = b >= r && b >= g ? 3 : r >= g ? 2 : 1;
      }
      out.push([(i + 0.5) / GX, (j + 0.5) / GY, 0.1 + 0.38 * Math.min(1, cov * 1.3), c]);
    }
    return out;
  };

  const idea = () => {
    for (let k = 0; k < 110; k++) { x.fillStyle = k % 11 ? G : R; x.beginPath(); x.arc(rnd() * 1000, rnd() * 625, 2 + rnd() * 4.5, 0, 7); x.fill(); }
    x.fillStyle = R;
    for (let k = 0; k < 52; k++) { const a = (k / 52) * Math.PI * 2; x.beginPath(); x.arc(500 + Math.cos(a) * 190, 312 + Math.sin(a) * 190, k % 4 ? 3.6 : 6.5, 0, 7); x.fill(); }
    x.fillStyle = B; x.beginPath(); x.arc(500, 312, 13, 0, 7); x.fill();
  };
  const sketch = () => {
    x.lineWidth = 5; x.strokeStyle = R; x.fillStyle = G;
    x.strokeRect(40, 28, 920, 54); x.beginPath(); x.arc(74, 55, 11, 0, 7); x.stroke();
    [700, 760, 820].forEach((a) => x.fillRect(a, 51, 40, 8)); x.strokeRect(880, 42, 60, 26);
    x.fillRect(60, 130, 420, 36); x.fillRect(60, 180, 330, 36);
    [400, 360, 380].forEach((w, k) => x.fillRect(60, 246 + k * 22, w, 9));
    x.strokeRect(60, 334, 160, 48);
    x.strokeRect(560, 120, 400, 280);
    x.beginPath(); x.moveTo(560, 120); x.lineTo(960, 400); x.moveTo(960, 120); x.lineTo(560, 400); x.stroke();
    [40, 360, 680].forEach((a) => { x.strokeRect(a, 440, 280, 150); x.fillRect(a + 20, 470, 140, 14); x.fillRect(a + 20, 502, 220, 8); x.fillRect(a + 20, 522, 190, 8); });
    x.strokeStyle = B; x.lineWidth = 3; x.beginPath();
    x.moveTo(60, 404); x.lineTo(220, 404); x.moveTo(60, 396); x.lineTo(60, 412); x.moveTo(220, 396); x.lineTo(220, 412); x.moveTo(244, 334); x.lineTo(244, 382);
    x.stroke();
  };
  const code = () => {
    x.font = "500 27px monospace"; x.textBaseline = "top";
    CODE.forEach((ln, j) => {
      let px = 40;
      ln.split(/("[^"]*"|\b(?:import|from|export|default|function|const|return|true|false)\b|<\/?[A-Za-z]+|\/?>|\s+)/).forEach((t) => {
        if (!t) return;
        x.fillStyle = KW.test(t) ? B : /^<|>$/.test(t) ? R : G;
        x.fillText(t, px, 34 + j * 41);
        px += x.measureText(t).width;
      });
    });
  };

  const ST = [stage(idea), stage(sketch), stage(code), stage(() => x.drawImage(shot, 0, 0, 1000, 625), true)];
  ST.forEach((a) => { a.forEach((p) => p.push(p[0] + rnd() * 0.12)); a.sort((p, q) => p[4]! - q[4]!); });
  const N = Math.max(...ST.map((a) => a.length));
  const X: Float32Array[] = [], Y: Float32Array[] = [], Hs: Float32Array[] = [], C: Uint8Array[] = [];
  const CU = new Float32Array(N), PH = new Float32Array(N);
  for (let i = 0; i < N; i++) { CU[i] = rnd() - 0.5; PH[i] = rnd() * 6.283; }
  ST.forEach((a) => {
    const L = a.length, xs = new Float32Array(N), ys = new Float32Array(N), hs = new Float32Array(N), cs = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      // spread every stage across all particles, so points travel across the whole frame
      const k = Math.floor((i * L) / N), live = i === 0 || k !== Math.floor(((i - 1) * L) / N), q = a[k];
      xs[i] = q[0]; ys[i] = q[1]; hs[i] = live ? q[2] : 0; cs[i] = q[3];
    }
    X.push(xs); Y.push(ys); Hs.push(hs); C.push(cs);
  });

  const g = canvas.getContext("2d", { alpha: false })!;
  let Wc = 0, Hc = 0;
  const size = () => {
    const k = Math.min(devicePixelRatio || 1, 2);
    Wc = canvas.clientWidth; Hc = canvas.clientHeight;
    canvas.width = Math.max(1, (Wc * k) | 0); canvas.height = Math.max(1, (Hc * k) | 0);
    g.setTransform(k, 0, 0, k, 0, 0);
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(canvas);

  return {
    draw(s, t, mx, my, hot) {
      g.fillStyle = "#050505"; g.fillRect(0, 0, Wc, Hc);
      const k = Math.min(2, Math.floor(s)), f = s - k, cell = Wc / GX, P = FCOL.map(() => new Path2D()), R2 = (Wc * 0.12) ** 2, w0 = Math.max(0, 1 - s);
      const Xa = X[k], Xb = X[k + 1], Ya = Y[k], Yb = Y[k + 1], Ha = Hs[k], Hb = Hs[k + 1], Ca = C[k], Cb = C[k + 1];
      for (let i = 0; i < N; i++) {
        let l = (f - Xb[i] * 0.4) / 0.6;
        l = l < 0 ? 0 : l > 1 ? 1 : l;
        const e = l < 0.5 ? 4 * l * l * l : 1 - Math.pow(-2 * l + 2, 3) / 2;
        let h = Ha[i] + (Hb[i] - Ha[i]) * e;
        if (h <= 0.02) continue;
        let px = (Xa[i] + (Xb[i] - Xa[i]) * e) * Wc;
        let py = (Ya[i] + (Yb[i] - Ya[i]) * e + Math.sin(l * Math.PI) * CU[i] * 0.2) * Hc;
        let c = l < 0.5 ? Ca[i] : Cb[i];
        if (w0 > 0) h *= 1 - w0 * 0.5 * (0.5 + 0.5 * Math.sin(t * 1.7 + PH[i])); // ideas flicker before they settle
        if (hot) {
          const dx = px - mx, dy = py - my, d2 = dx * dx + dy * dy;
          if (d2 < R2 * 4) {
            // the cursor pushes the points away, makes them tremble and lights them
            const p = Math.exp(-d2 / R2), dd = Math.sqrt(d2) + 0.01, j = reduce ? 0 : p * cell * 0.9;
            px += (dx / dd) * p * cell * 2.4 + (Math.random() - 0.5) * j;
            py += (dy / dd) * p * cell * 2.4 + (Math.random() - 0.5) * j;
            if (p > 0.4 && c < 3) c = 3;
          }
        }
        const r = h * cell;
        P[c].rect(px - r, py - r, r * 2, r * 2);
      }
      for (let i = 1; i < P.length; i++) { g.fillStyle = FCOL[i]; g.fill(P[i]); }
    },
    destroy() { ro.disconnect(); },
  };
}
