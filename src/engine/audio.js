// Ambient sound, synthesized: wind, birds by day, crickets at night. Loaded only when the visitor turns it on.
import { U, SCENE_TEX, hooks } from './state';

export function install() {
  let ctx = null, master, lp, on = false;
  function init() {
    const C = window.AudioContext || window.webkitAudioContext;
    ctx = new C();
    lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 18000;
    master = ctx.createGain(); master.gain.value = 0; lp.connect(master).connect(ctx.destination);
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; data[i] = last * 3.2; }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 420;
    const wg = ctx.createGain(); wg.gain.value = 0.3;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
    const lg = ctx.createGain(); lg.gain.value = 220; lfo.connect(lg).connect(wf.frequency);
    src.connect(wf).connect(wg).connect(lp); src.start(); lfo.start();
    const chirp = () => {
      if (on && ctx.state === 'running') {
        const night = SCENE_TEX[U.scene] === 4, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), pan = ctx.createStereoPanner();
        pan.pan.value = Math.random() * 2 - 1; o.connect(g).connect(pan).connect(lp); g.gain.value = 0;
        if (night) {
          o.frequency.value = 4200 + Math.random() * 900;
          const n = 3 + ((Math.random() * 3) | 0);
          for (let i = 0; i < n; i++) { const s = t + i * 0.055; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.02, s + 0.008); g.gain.linearRampToValueAtTime(0, s + 0.035); }
          o.start(t); o.stop(t + n * 0.055 + 0.05);
        } else {
          const f = 2400 + Math.random() * 1600;
          o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.08); o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 0.16);
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.025, t + 0.02); g.gain.linearRampToValueAtTime(0, t + 0.18);
          o.start(t); o.stop(t + 0.2);
        }
      }
      setTimeout(chirp, 600 + Math.random() * 1800);
    };
    chirp();
  }
  hooks.toggleSound = () => {
    if (!ctx) init();
    if (ctx.state === 'suspended') ctx.resume();
    on = !on;
    const g = master.gain;
    g.cancelScheduledValues(ctx.currentTime); g.setValueAtTime(g.value, ctx.currentTime); g.linearRampToValueAtTime(on ? 0.9 : 0, ctx.currentTime + 1);
    return on;
  };
  hooks.muffle = m => { if (ctx) lp.frequency.setTargetAtTime(m ? 520 : 18000, ctx.currentTime, 0.35); };
}
