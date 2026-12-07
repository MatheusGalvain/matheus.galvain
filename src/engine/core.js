// Interface: scene changes, tools, projects, dialogs, contact form. Loaded after first paint.
import { gsap } from 'gsap';
import { U, MOOD, LT, PET, SCENE_TEX, SCENES, reduced, hooks } from './state';

const ORDER = ['inicio', 'sobre', 'oficio', 'projetos', 'contato'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ICON = {
  moon: '<path d="M14.5 2.5a9.5 9.5 0 1 0 7 15.8A8 8 0 0 1 14.5 2.5z"/>',
  rise: '<path d="M4 17a8 8 0 0 1 16 0z"/><rect x="2" y="18.5" width="20" height="1.6" rx=".8"/>',
  sun: '<circle cx="12" cy="12" r="5.2"/><path d="M11.2 1h1.6v3.6h-1.6zM11.2 19.4h1.6V23h-1.6zM1 11.2h3.6v1.6H1zM19.4 11.2H23v1.6h-3.6zM4.2 5.3l1.1-1.1 2.5 2.5-1.1 1.1zM16.2 17.3l1.1-1.1 2.5 2.5-1.1 1.1zM4.2 18.7l2.5-2.5 1.1 1.1-2.5 2.5zM16.2 6.7l2.5-2.5 1.1 1.1-2.5 2.5z"/>',
  set: '<path d="M5 14a7 7 0 0 1 14 0z"/><rect x="2" y="15.5" width="20" height="1.6" rx=".8"/><rect x="5" y="19" width="14" height="1.4" rx=".7"/>',
};
const SKY = { inicio: ['moon', '#cfe0ff'], sobre: ['rise', '#ffd9a0'], oficio: ['sun', '#fff1c2'], projetos: ['set', '#ffae6b'], contato: ['sun', '#ffe08a'] };

let D, state = 'inicio', busy = false, started = false;
const secs = {};
const d = () => (reduced ? 0.01 : 1);
const anyDialogOpen = () => !!$('dialog[open]');

export function start() {
  if (started) return;
  started = true;
  D = JSON.parse($('#mg-data').textContent);
  ORDER.forEach(k => (secs[k] = document.getElementById(k)));
  setupRail();
  setupTools();
  setupProjects();
  setupDialogs();
  setupCourses();
  setupForm();
  setupInput();
  setupLang();
  applyScene('inicio', true);
  const k = location.hash.slice(1);
  if (secs[k] && k !== 'inicio') go(k);
  // the painted valley, particles and petals come in when the browser is idle
  const idle = window.requestIdleCallback || (cb => setTimeout(cb, 300));
  hooks.fallback = noFx;
  idle(() => import('./fx').then(m => m.start()).catch(e => { if (/[?&]fx=/.test(location.search)) console.info('fx off:', e && e.message); noFx(); }), { timeout: 2000 });
}

function noFx() {
  hooks.noGL = true;
  $('#poster').dataset.scene = 'noite';
  posterFor(state);
}
// without WebGL (or on software rendering) the painted scene is shown as a still image that crossfades
function posterFor(k) {
  const el = $('#poster');
  if (!hooks.noGL || !el) return;
  const n = SCENES[SCENE_TEX[k]], set = [768, 1152, 1792].map(w => `/img/scenes/${n}-${w}.webp ${w}w`).join(', ');
  if (el.dataset.scene === n) return;
  el.dataset.scene = n;
  const img = new Image(); img.sizes = el.sizes; img.srcset = set;
  img.decode().catch(() => {}).then(() => {
    gsap.to(el, { opacity: 0, duration: 0.35 * d(), onComplete: () => { el.srcset = set; gsap.to(el, { opacity: 1, duration: 0.8 * d() }); } });
  });
}

// ---------- cenas ----------
function applyScene(k, first) {
  const s = D.scenes[k], tex = SCENE_TEX[k], b = document.body.classList;
  b.toggle('ini', k === 'inicio'); b.toggle('sob', k === 'sobre'); b.toggle('ofi', k === 'oficio'); b.toggle('proj', k === 'projetos'); b.toggle('cont', k === 'contato');
  const idx = ORDER.indexOf(k), pct = (idx / (ORDER.length - 1)) * 100 + '%';
  $('#railFill').style.height = pct;
  const orb = $('#railOrb');
  orb.style.top = pct; orb.style.setProperty('--oc', SKY[k][1]);
  orb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[SKY[k][0]] + '</svg>';
  railLabel = `<i>${s.n}</i>${s.t}`;
  const now = $('#railNow'); now.innerHTML = railLabel; now.style.opacity = '';
  $$('.rail a').forEach(a => { const on = a.dataset.go === k; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); });
  $$('header nav a').forEach(a => a.classList.toggle('on', a.dataset.go === k && !a.classList.contains('pill')));
  const m = MOOD[tex];
  if (first) {
    // first view: set values directly (no tweens, no style reads)
    $('#rays').style.opacity = m.rays; U.lt.splice(0, 3, ...LT[tex]); U.mist = k === 'projetos' ? 1 : 0;
  } else {
    gsap.to('#rays', { opacity: m.rays, duration: 1.6 });
    gsap.to(U.lt, { 0: LT[tex][0], 1: LT[tex][1], 2: LT[tex][2], duration: 1.6 });
    gsap.to(U, { mist: k === 'projetos' ? 1 : 0, duration: 1.1 * d() });
  }
  U.petals = PET[tex]; U.scene = k;
  if (k === 'oficio') toolsStart(); else toolsStop();
  if (k === 'projetos') { loadThumbs(); setGroup('c', true); }
  posterFor(k);
}

function go(k) {
  if (!secs[k] || k === state || busy) return;
  busy = true;
  const from = state, prev = secs[from], next = secs[k], t = d();
  const ready = hooks.ensure ? Promise.race([hooks.ensure(SCENE_TEX[k]), new Promise(r => setTimeout(r, 2500))]) : Promise.resolve();
  const moveFocus = document.activeElement && document.activeElement !== document.body && (prev.contains(document.activeElement) || document.activeElement.closest('[data-go]'));
  ready.then(() => {
    state = k;
    U.from = SCENE_TEX[from]; U.to = SCENE_TEX[k]; U.p = 0;
    history.replaceState(null, '', '#' + k);
    const tl = gsap.timeline({ onComplete: () => { busy = false; U.from = U.to; } });
    const outT = $$('.title .in', prev), outF = $$('.fx, .go', prev);
    if (outT.length) tl.to(outT, { yPercent: -110, skewY: -3, duration: 0.5 * t, ease: 'power3.in', stagger: 0.06 }, 0);
    if (outF.length) tl.to(outF, { opacity: 0, y: -8, duration: 0.35 * t }, 0);
    if (from === 'projetos') tl.to(prev, { opacity: 0, duration: 0.35 * t }, 0);
    tl.to(U, { p: 1, duration: 1.7 * t, ease: 'power2.inOut' }, 0.15)
      .to(U, { speed: 1, duration: 0.7 * t, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.15)
      .to(U, { push: 1, duration: 0.75 * t, ease: 'power2.in' }, 0).to(U, { push: 0, duration: 1.3 * t, ease: 'expo.out' }, 0.95 * t)
      .to(U, { gust: 1, duration: 0.35 * t, ease: 'power2.out' }, 0.05).to(U, { gust: 0, duration: 2.2 * t, ease: 'power2.out' }, 0.6 * t)
      .add(() => {
        prev.classList.remove('on'); prev.inert = true; gsap.set(prev, { clearProps: 'opacity' });
        next.classList.add('on'); next.inert = false;
        applyScene(k);
        if (moveFocus) { const h = $('h1, h2', next); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      }, 0.55 * t);
    if (k === 'projetos') {
      tl.fromTo(next, { opacity: 0 }, { opacity: 1, duration: 0.9 * t }, 0.6 * t)
        .fromTo('#feat', { opacity: 0, y: 24, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 1.1 * t, ease: 'expo.out' }, 0.7 * t)
        .fromTo('.pindex li:not([hidden])', { opacity: 0, x: -12 }, { opacity: 1, x: 0, stagger: 0.06, duration: 0.6 * t, ease: 'expo.out' }, 0.8 * t);
    } else {
      tl.fromTo($$('.title .in', next), { yPercent: 110, skewY: 3 }, { yPercent: 0, skewY: 0, duration: 1 * t, ease: 'expo.out', stagger: 0.12 }, 0.65 * t)
        .fromTo($$('.fx, .go', next), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9 * t, ease: 'expo.out', stagger: 0.08 }, 1 * t);
    }
  });
}
const step = dir => { const i = ORDER.indexOf(state); go(ORDER[(i + dir + ORDER.length) % ORDER.length]); };

// ---------- linha lateral ----------
let railLabel = '';
function setupRail() {
  $$('.rail a').forEach(a => {
    const show = () => { const s = D.scenes[a.dataset.go], el = $('#railNow'); el.innerHTML = `<i>${s.n}</i>${s.t}`; el.style.opacity = a.classList.contains('on') ? '' : '.6'; };
    const back = () => { const el = $('#railNow'); el.innerHTML = railLabel; el.style.opacity = ''; };
    a.addEventListener('pointerenter', show); a.addEventListener('focus', show);
    a.addEventListener('pointerleave', back); a.addEventListener('blur', back);
  });
}

// ---------- ofício: o título vira as ferramentas ----------
const DUR = 3000;
let pillBtns = [], tool = -1, toolTimer = null, toolHover = false, toolT = null, ofiOrig = null;
function setupTools() {
  pillBtns = $$('#oficio .pills button');
  const sec = secs.oficio;
  ofiOrig = { l: $$('.title .in', sec).map(x => x.innerHTML), cap: $('#ofiCap').textContent };
  document.documentElement.style.setProperty('--dur', DUR / 1000 + 's');
  pillBtns.forEach((p, i) => {
    p.addEventListener('pointerenter', () => { toolHover = true; clearInterval(toolTimer); if (tool !== i) setTool(i, false); pillBtns.forEach(q => q.classList.remove('run')); });
    p.addEventListener('pointerleave', () => { toolHover = false; pillBtns[tool]?.classList.add('run'); toolsSchedule(); });
    p.addEventListener('focus', () => setTool(i, true));
    p.addEventListener('click', () => setTool(i, true));
  });
}
function setTool(i, user) {
  const T = D.tools;
  i = (i + T.length) % T.length;
  if (i === tool && !user) return;
  tool = i;
  const [a, b, c] = T[i], sec = secs.oficio, [l1, l2] = $$('.title .in', sec), cap = $('#ofiCap');
  pillBtns.forEach((p, j) => { p.classList.toggle('on', j === i); p.classList.remove('run'); });
  if (!toolHover) { void pillBtns[i].offsetWidth; pillBtns[i].classList.add('run'); }
  if (busy) return;
  const t = d();
  gsap.timeline()
    .to([l1, l2], { yPercent: -110, skewY: -3, duration: 0.38 * t, ease: 'power3.in', stagger: 0.05, overwrite: true })
    .to(cap, { opacity: 0, duration: 0.25 * t }, 0)
    .add(() => { l1.innerHTML = `<i>${a}</i>`; l2.innerHTML = `<span class="up">${b.replace('&', '&amp;')}</span>`; cap.textContent = c; })
    .fromTo([l1, l2], { yPercent: 110, skewY: 3 }, { yPercent: 0, skewY: 0, duration: 0.8 * t, ease: 'expo.out', stagger: 0.09 })
    .to(cap, { opacity: 1, duration: 0.5 * t }, '-=.55');
  if (user) toolsSchedule();
}
function toolsSchedule() { clearInterval(toolTimer); if (reduced || toolHover) return; toolTimer = setInterval(() => { if (!busy && !toolHover && !document.hidden) setTool(tool + 1); }, DUR); }
function toolsStart() {
  const sec = secs.oficio, ls = $$('.title .in', sec);
  ls.forEach((x, i) => (x.innerHTML = ofiOrig.l[i])); $('#ofiCap').textContent = ofiOrig.cap;
  tool = -1; pillBtns.forEach(p => p.classList.remove('on', 'run'));
  clearTimeout(toolT); toolT = setTimeout(() => { if (state === 'oficio') { setTool(0); toolsSchedule(); } }, 2600);
}
function toolsStop() { clearTimeout(toolT); clearInterval(toolTimer); tool = -1; }

// ---------- projetos ----------
let feat = 0, pBtns = [], fImgs = [], fInfo = [];
function loadThumbs() { fImgs.forEach(img => { if (img.dataset.src && !img.src) img.src = img.dataset.src; }); }
function setupProjects() {
  pBtns = $$('.pindex button'); fImgs = $$('#feat .thumb img'); fInfo = $$('#feat .finfo');
  $$('.ptabs button').forEach(b => b.addEventListener('click', () => setGroup(b.dataset.g)));
  pBtns.forEach(b => {
    const i = +b.dataset.p;
    b.addEventListener('pointerenter', () => setFeat(i));
    b.addEventListener('focus', () => setFeat(i));
    b.addEventListener('click', () => { setFeat(i); openFeat(i); });
  });
  const card = $('#feat');
  card.addEventListener('click', () => openFeat(feat));
  card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); card.style.setProperty('--x', e.clientX - r.left + 'px'); card.style.setProperty('--y', e.clientY - r.top + 'px'); });
}
function setFeat(i) {
  feat = i;
  pBtns.forEach(x => x.classList.toggle('on', +x.dataset.p === i));
  fImgs.forEach(x => x.classList.toggle('on', +x.dataset.p === i));
  fInfo.forEach(x => x.classList.toggle('on', +x.dataset.p === i));
  $('#feat').setAttribute('aria-label', `${D.msg.open}: ${D.projects[i].name}`);
}
function setGroup(g, quiet) {
  $$('.ptabs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
  $$('.pindex li').forEach(li => (li.hidden = li.dataset.g !== g));
  setFeat(D.projects.findIndex(p => p.g === g));
  if (!quiet) gsap.fromTo('.pindex li:not([hidden])', { opacity: 0, x: -12 }, { opacity: 1, x: 0, stagger: 0.06, duration: 0.6 * d(), ease: 'expo.out' });
}
function openFeat(i) {
  const p = D.projects[i], R = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  $('#mr').textContent = `${R[i]} · ${p.kind}`;
  $('#mt').textContent = p.name;
  $('#mg').textContent = `${p.stack} · ${p.platforms}`;
  $('#mrole').textContent = D.role[p.g];
  $('#md').textContent = p.desc;
  const img = $('#mimg'); img.src = `/img/p/${p.img}.webp`; img.alt = p.name;
  const live = $('#mlive'); live.hidden = !p.live; live.href = p.live || '#';
  $('#mlink').href = D.drive[p.g];
  openDialog($('#pmodal'));
}

// ---------- janelas ----------
function openDialog(dlg) {
  $$('img[data-src]', dlg).forEach(img => { if (!img.src) img.src = img.dataset.src; });
  dlg.showModal();
  requestAnimationFrame(() => dlg.classList.add('open'));
}
function closeDialog(dlg) {
  if (!dlg.open) return;
  dlg.classList.remove('open');
  setTimeout(() => dlg.close(), reduced ? 0 : 320);
}
function setupDialogs() {
  $$('dialog').forEach(dlg => {
    dlg.addEventListener('cancel', e => { e.preventDefault(); closeDialog(dlg); });
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) closeDialog(dlg); });
  });
  $('#seal').addEventListener('click', () => openDialog($('#dip')));
}

// ---------- cursos ----------
let ci = 0, papers = [];
function setupCourses() {
  papers = $$('#papers .paper');
  $('#crsBtn').addEventListener('click', () => { showPaper(0); openDialog($('#crs')); });
  $('#crsPrev').addEventListener('click', () => crsGo(-1));
  $('#crsNext').addEventListener('click', () => crsGo(1));
  const dlg = $('#crs');
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') crsGo(1); if (e.key === 'ArrowLeft') crsGo(-1); });
  let x0 = null;
  dlg.addEventListener('touchstart', e => (x0 = e.touches[0].clientX), { passive: true });
  dlg.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) crsGo(dx < 0 ? 1 : -1); x0 = null; });
}
function showPaper(i) {
  ci = i;
  papers.forEach((p, j) => { p.classList.toggle('on', j === i); j === i ? p.removeAttribute('aria-hidden') : p.setAttribute('aria-hidden', 'true'); gsap.set(p, { clearProps: 'opacity,transform' }); });
  $('#crsCount').textContent = `${String(i + 1).padStart(2, '0')} / ${String(papers.length).padStart(2, '0')}`;
  $('#crsLink').href = papers[i].dataset.url;
}
function crsGo(dir) {
  const t = d(), cur = papers[ci], n = (ci + dir + papers.length) % papers.length;
  gsap.timeline()
    .to(cur, { opacity: 0, x: -24 * dir, rotate: -1.2 * dir, duration: 0.28 * t, ease: 'power2.in' })
    .add(() => showPaper(n))
    .fromTo(papers[n], { opacity: 0, x: 24 * dir, rotate: 1.2 * dir }, { opacity: 1, x: 0, rotate: 0, duration: 0.6 * t, ease: 'expo.out' });
}

// ---------- contato ----------
function setupForm() {
  const f = $('#cform');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const n = f.elements.name, m = f.elements.email, t = f.elements.message, note = $('#cnote');
    let ok = true;
    [n, m, t].forEach(el => { const bad = !el.value.trim() || (el.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value)); el.setAttribute('aria-invalid', String(bad)); if (bad) ok = false; });
    if (!ok) { note.textContent = D.msg.invalid; return; }
    const body = `${t.value}\n\n— ${n.value} (${m.value})`;
    location.href = `mailto:${D.email}?subject=${encodeURIComponent(D.msg.subject + n.value)}&body=${encodeURIComponent(body)}`;
    note.textContent = D.msg.opening;
  });
  f.addEventListener('wheel', e => e.stopPropagation());
}

// ---------- idioma: mantém a cena ao trocar ----------
function setupLang() {
  $$('[data-lang]').forEach(a => a.addEventListener('click', e => {
    if (a.getAttribute('aria-current') === 'page') { e.preventDefault(); return; }
    e.preventDefault();
    location.href = a.getAttribute('href') + (state !== 'inicio' ? '#' + state : '');
  }));
}

// ---------- roda, teclado, toque, cursor ----------
function setupInput() {
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('[data-go]');
    if (a) { e.preventDefault(); go(a.dataset.go); }
  });
  $$('.go').forEach(g => {
    ['pointerenter', 'focus'].forEach(ev => g.addEventListener(ev, () => hooks.muffle?.(true)));
    ['pointerleave', 'blur'].forEach(ev => g.addEventListener(ev, () => hooks.muffle?.(false)));
  });
  let lock = 0;
  addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) < 20 || performance.now() < lock || anyDialogOpen()) return;
    if (e.target.closest && e.target.closest('.pwrap') && innerWidth < 820) return;
    lock = performance.now() + 1500; step(e.deltaY > 0 ? 1 : -1);
  }, { passive: true });
  addEventListener('keydown', e => {
    if (anyDialogOpen() || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('input,textarea,select')) return;
    if (state === 'oficio' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { setTool(tool + (e.key === 'ArrowRight' ? 1 : -1), true); return; }
    if (['ArrowDown', 'PageDown'].includes(e.key) || (e.key === 'ArrowRight' && !e.target.closest('.pills'))) { e.preventDefault(); step(1); }
    if (['ArrowUp', 'PageUp'].includes(e.key) || e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  // inside the scrollable project list a swipe changes scene only once the list sits at that edge
  let ty0 = null, edge = null;
  addEventListener('touchstart', e => {
    ty0 = e.touches[0].clientY;
    const w = e.target.closest && e.target.closest('.pwrap');
    edge = w ? { top: w.scrollTop <= 1, bottom: w.scrollTop + w.clientHeight >= w.scrollHeight - 1 } : null;
  }, { passive: true });
  addEventListener('touchend', e => {
    if (ty0 === null || anyDialogOpen() || (e.target.closest && e.target.closest('.pills,.cform'))) { ty0 = null; return; }
    const dy = ty0 - e.changedTouches[0].clientY; ty0 = null;
    if (Math.abs(dy) <= 60) return;
    if (edge && !(dy > 0 ? edge.bottom : edge.top)) return;
    step(dy > 0 ? 1 : -1);
  }, { passive: true });
  addEventListener('pointermove', e => { U.mx = (e.clientX / innerWidth) * 2 - 1; U.my = -((e.clientY / innerHeight) * 2 - 1); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { U.mx = 9; U.my = 9; });
  $('#sound').addEventListener('click', async e => {
    const btn = e.currentTarget;
    if (!hooks.toggleSound) { const m = await import('./audio'); m.install(); }
    btn.setAttribute('aria-pressed', String(hooks.toggleSound()));
  });
  addEventListener('hashchange', () => { const k = location.hash.slice(1); if (secs[k]) go(k); });
}
