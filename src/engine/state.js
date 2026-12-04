// Shared state between the interface (core.js) and the visual layer (fx.js).
export const SCENES = ['amanhecer', 'campo', 'atelie', 'entardecer', 'noite'];
export const SCENE_TEX = { inicio: 4, sobre: 0, oficio: 2, projetos: 3, contato: 1 };
// força dos raios por cena
export const MOOD = [
  { rays: .6 },
  { rays: .75 },
  { rays: .35 },
  { rays: 0 },
  { rays: 0 },
];
// tom das camadas da frente (capim e galho) por cena
export const LT = [[.92, .86, .72], [1, .98, .88], [.95, 1, .95], [.42, .38, .62], [.32, .4, .62]];
// quantidade de pétalas por cena
export const PET = [1, 1, .6, .45, .35];

export const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const U = {
  push: 0, gust: 0, lt: [...LT[4]], from: 4, to: 4, p: 1, mx: 9, my: 9, smx: 0, smy: 0, t: 0,
  speed: 0, mist: 0, petals: PET[4], scene: 'inicio',
};

/** Set by fx.js once it is running. */
export const hooks = { ensure: null, muffle: null, toggleSound: null, fallback: null, noGL: false };
