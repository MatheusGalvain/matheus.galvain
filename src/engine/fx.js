// Visual layer: painted scenes with depth (WebGL), foreground grass and branch, petals in the wind.
// Everything loads progressively in small steps so the page stays responsive.
import { gsap } from 'gsap';
import { U, SCENES, SCENE_TEX, reduced, hooks } from './state';

const IMG = { w: 1792, h: 1024 };
const narrow = () => innerWidth < 820;
// device pixels per CSS pixel used to pick image sizes (same cap as the high end of the canvas)
const pxr = () => Math.min(devicePixelRatio || 1, 2);
// widths available in public/img/scenes (add 2560/3840 here once they are generated)
const SCENE_W = [1152, 1792];
// the painting covers the screen at 1792:1024, so it is drawn at least as wide as the viewport and as 1.75× its height
function sceneWidth() {
  if (narrow()) return SCENE_W[0];
  const need = Math.max(innerWidth, innerHeight * (IMG.w / IMG.h)) * pxr();
  return SCENE_W.find(w => w >= need) || SCENE_W[SCENE_W.length - 1];
}
// foreground layers: the light (-m) version only when it still covers the size they are drawn at
const LAYER_M = { capim: 1100, galho: 760 };
function layerUrl(name) {
  const W = innerWidth, H = innerHeight, portrait = W < H;
  const drawn = name === 'capim' ? W * (portrait ? 1.9 : 1.14) : portrait ? H * 0.62 : Math.max(W * 0.5, H * 0.78);
  return `/img/fx/${name}${drawn * pxr() <= LAYER_M[name] ? '-m' : ''}.webp`;
}
const nextFrame = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));

let gl, cv, bg, lay, Lb, Ll, ready = false;
const tex = [], dep = [], pending = [];

// asImage: decode with <img> and let WebGL flip and premultiply on upload (UNPACK_* are ignored for ImageBitmap,
// and a browser that ignores the createImageBitmap options would not throw, so the layers use this path always)
async function bitmap(url, premultiply, asImage) {
  const res = await fetch(url);
  const blob = await res.blob();
  if (!asImage && 'createImageBitmap' in window) {
    try { return await createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: premultiply ? 'premultiply' : 'none' }); } catch (e) { /* fallback below */ }
  }
  const img = new Image(), src = URL.createObjectURL(blob); img.src = src;
  try { await img.decode(); } finally { URL.revokeObjectURL(src); }
  img._flip = true; return img;
}
function upload(src, premultiply) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  const isImg = !!src._flip;
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, isImg);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, isImg && !!premultiply);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(q => gl.texParameteri(gl.TEXTURE_2D, q, gl.LINEAR));
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(q => gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE));
  if (src.close) src.close();
  return t;
}
const SW = sceneWidth();
const sceneUrl = i => `/img/scenes/${SCENES[i]}-${SW}.webp`;
const depthUrl = i => `/img/scenes/${SCENES[i]}-d.webp`;

function ensure(i) {
  if (tex[i] && dep[i]) return Promise.resolve();
  if (!pending[i]) {
    pending[i] = Promise.all([bitmap(sceneUrl(i)), bitmap(depthUrl(i))]).then(async ([a, b]) => {
      await nextFrame(); tex[i] = upload(a);
      await nextFrame(); dep[i] = upload(b);
    });
  }
  return pending[i];
}

function sh(t, src) { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; }
function prog(v, f) {
  const p = gl.createProgram(), vs = sh(gl.VERTEX_SHADER, v), fs = sh(gl.FRAGMENT_SHADER, f);
  gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('shader: ' + (gl.getShaderInfoLog(vs) || '') + (gl.getShaderInfoLog(fs) || '') + gl.getProgramInfoLog(p));
  return p;
}

const BG_FS = `precision mediump float;
uniform sampler2D t0,d0,t1,d1; uniform vec2 res,m; uniform float img,p,time,zoom,spd,mist,mob,mpx; varying vec2 v;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(q);q*=2.03;a*=.5;}return s;}
vec3 tap9(sampler2D t,vec2 uv,vec2 r){
  vec3 c=texture2D(t,clamp(uv,.002,.998)).rgb; float a0=h(v*res)*6.2832;
  for(int i=1;i<9;i++){float fi=float(i),an=fi*2.39996+a0; c+=texture2D(t,clamp(uv+vec2(cos(an),sin(an))*sqrt(fi/8.)*r,.002,.998)).rgb;}
  return c/9.;}
vec3 paint(sampler2D t,sampler2D d,vec2 uv,float extra,vec2 br){
  vec2 c=vec2(.5,.45); float z=texture2D(d,uv).r;
  uv=c+(uv-c)/(1.+(zoom+extra)*(.12+z*.38)); z=texture2D(d,uv).r;
  uv+=m*(z-.45)*.024; uv.x+=sin(time*.9+uv.y*10.)*.0018*z*smoothstep(.45,.85,uv.y);
  if(br.x>.00001) return tap9(t,uv,br);
  return texture2D(t,clamp(uv,.002,.998)).rgb;}
void main(){
  float sr=res.x/res.y; vec2 s=sr>img?vec2(1.,img/sr):vec2(sr/img,1.); vec2 uv=(v-.5)*s+.5;
  vec2 ca=vec2(spd*.004,0.);
  float band=mix(1.-smoothstep(.30,.60,v.x),1.,mob); vec2 br=mist*band*mpx*s/res;
  vec3 a=paint(t0,d0,uv,0.,br), b=paint(t1,d1,uv,(1.-p)*.25,br);
  float k=fbm(v*vec2(3.,2.2)+vec2(0.,time*.03))*.85+(1.-v.y)*.15;
  float mask=smoothstep(k-.07,k+.07,p*1.2-.1);
  vec3 col=mix(a,b,mask);
  col.r=mix(col.r,mix(paint(t0,d0,uv+ca,0.,vec2(0.)).r,paint(t1,d1,uv+ca,(1.-p)*.25,vec2(0.)).r,mask),min(spd,1.)*.6);
  col+=vec3(1.,.97,.9)*mask*(1.-mask)*.55;
  col*=1.-mist*.35*(1.-smoothstep(.38,.62,v.x))*(1.-mob);
  col+=(h(v*res+time)-.5)*.012;
  gl_FragColor=vec4(col,1.);}`;

const LAY_VS = 'attribute vec2 p;uniform vec4 rect;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(mix(rect.xy,rect.zw,uv),0.,1.);}';
const LAY_FS = `precision mediump float;
uniform sampler2D tex; uniform float time, wind, blur, kind; uniform vec3 tint; uniform vec2 texel, mouse; varying vec2 uv;
vec4 tap(vec2 q){return texture2D(tex,clamp(q,.001,.999));}
void main(){
  vec2 q=uv;
  if(kind<.5){
    float h=pow(q.y,1.7);
    float sway=sin(time*1.3+q.x*9.)*.006+sin(time*2.1+q.x*23.)*.003+wind*.035*(.65+.35*sin(q.x*17.+time*3.));
    float d=q.x-mouse.x; float near=smoothstep(.13,0.,abs(d))*step(0.,mouse.y);
    q.x-=h*(sway+sign(d)*near*.035);
  } else {
    vec2 pv=vec2(0.,1.); vec2 r=q-pv; float dist=length(r);
    float a=sin(time*.55)*.012+sin(time*1.3)*.004+wind*.03;
    r=mat2(cos(a),-sin(a),sin(a),cos(a))*r; q=pv+r;
    q+=vec2(sin(time*2.2+q.y*34.),cos(time*1.8+q.x*28.))*.0018*dist*(1.+wind*2.);
  }
  vec4 c=tap(q)*.2;
  vec2 o=texel*blur;
  c+=(tap(q+vec2(o.x,0.))+tap(q-vec2(o.x,0.))+tap(q+vec2(0.,o.y))+tap(q-vec2(0.,o.y)))*.12;
  c+=(tap(q+o)+tap(q-o)+tap(q+vec2(o.x,-o.y))+tap(q-vec2(o.x,-o.y)))*.08;
  gl_FragColor=vec4(c.rgb*tint,c.a);
}`;

export async function start() {
  cv = document.getElementById('gl');
  // failIfMajorPerformanceCaveat: no GPU (software rendering) means the still painting is the better experience
  // ?fx=force skips the check (useful for testing on machines without a GPU)
  const force = /[?&]fx=force/.test(location.search);
  gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !force });
  if (!gl) throw new Error('no webgl');
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  if (!force && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) throw new Error('software webgl');
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; document.documentElement.classList.remove('gl-on'); });

  // 1 · cena atual primeiro
  const first = SCENE_TEX[U.scene];
  const firstLoad = ensure(first);
  await nextFrame();
  bg = prog('attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}', BG_FS);
  const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  bg.quad = quad; bg.loc = gl.getAttribLocation(bg, 'p');
  gl.useProgram(bg); const ub = x => gl.getUniformLocation(bg, x);
  Lb = { res: ub('res'), m: ub('m'), img: ub('img'), p: ub('p'), time: ub('time'), zoom: ub('zoom'), spd: ub('spd'), mist: ub('mist'), mob: ub('mob'), mpx: ub('mpx') };
  ['t0', 'd0', 't1', 'd1'].forEach((x, i) => gl.uniform1i(ub(x), i)); gl.uniform1f(Lb.img, IMG.w / IMG.h);

  await nextFrame();
  lay = prog(LAY_VS, LAY_FS);
  lay.loc = gl.getAttribLocation(lay, 'p'); const ul = x => gl.getUniformLocation(lay, x);
  Ll = { rect: ul('rect'), time: ul('time'), wind: ul('wind'), blur: ul('blur'), kind: ul('kind'), tint: ul('tint'), texel: ul('texel'), mouse: ul('mouse'), tex: ul('tex') };

  await firstLoad;
  U.from = U.to = first;
  ready = true;
  hooks.ensure = ensure;
  gsap.ticker.add(tick);
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('gl-on')));

  // 2 · camadas da frente, pétalas e as outras cenas, sem pressa
  const [g, b] = await Promise.all([bitmap(layerUrl('capim'), true, true), bitmap(layerUrl('galho'), true, true)]);
  await nextFrame(); lay.grass = { t: upload(g, true), w: g.naturalWidth, h: g.naturalHeight };
  await nextFrame(); lay.branch = { t: upload(b, true), w: b.naturalWidth, h: b.naturalHeight };
  startPetals();
  const order = [0, 2, 3, 1, 4].filter(i => i !== first);
  for (const i of order) { await ensure(i); await nextFrame(); }
}

function render() {
  if (!ready || !tex[U.from] || !tex[U.to]) return;
  const dpr = Math.min(devicePixelRatio || 1, dprCap), w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
  gl.disable(gl.BLEND); gl.useProgram(bg);
  gl.bindBuffer(gl.ARRAY_BUFFER, bg.quad); gl.enableVertexAttribArray(bg.loc); gl.vertexAttribPointer(bg.loc, 2, gl.FLOAT, false, 0, 0);
  [tex[U.from], dep[U.from], tex[U.to], dep[U.to]].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
  gl.uniform2f(Lb.res, w, h); gl.uniform2f(Lb.m, U.smx, U.smy); gl.uniform1f(Lb.p, U.p); gl.uniform1f(Lb.time, U.t);
  gl.uniform1f(Lb.zoom, reduced ? 0 : 0.03 + Math.sin(U.t * 0.12) * 0.02); gl.uniform1f(Lb.spd, U.speed);
  gl.uniform1f(Lb.mist, U.mist); gl.uniform1f(Lb.mob, narrow() ? 1 : 0); gl.uniform1f(Lb.mpx, (narrow() ? 11 : 22) * dpr);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.disableVertexAttribArray(bg.loc);

  if (!lay.grass || !lay.branch) return;
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(lay);
  gl.bindBuffer(gl.ARRAY_BUFFER, bg.quad); gl.enableVertexAttribArray(lay.loc); gl.vertexAttribPointer(lay.loc, 2, gl.FLOAT, false, 0, 0);
  gl.activeTexture(gl.TEXTURE0); gl.uniform1i(Ll.tex, 0);
  const W = innerWidth, H = innerHeight, wind = reduced ? 0 : 0.25 + U.gust * 1.6, tt = reduced ? 0 : U.t, portrait = W < H;
  gl.uniform1f(Ll.time, tt); gl.uniform1f(Ll.wind, wind); gl.uniform3fv(Ll.tint, U.lt);
  const toN = (x0, y0, x1, y1) => [(x0 / W) * 2 - 1, 1 - (y1 / H) * 2, (x1 / W) * 2 - 1, 1 - (y0 / H) * 2];
  {
    const g = lay.grass, gw = W * (portrait ? 1.9 : 1.14), gh = (gw * g.h) / g.w, gx = (W - gw) / 2 - U.smx * W * 0.035, gy = H - gh * (portrait ? 0.8 : 0.92) + U.push * gh * 0.9 + U.smy * H * 0.012;
    gl.bindTexture(gl.TEXTURE_2D, g.t); gl.uniform4fv(Ll.rect, toN(gx, gy, gx + gw, gy + gh)); gl.uniform1f(Ll.kind, 0); gl.uniform1f(Ll.blur, 1.2);
    gl.uniform2f(Ll.texel, 1 / g.w, 1 / g.h);
    gl.uniform2f(Ll.mouse, U.mx > 5 ? -9 : (((U.mx + 1) / 2) * W - gx) / gw, U.my > 5 ? -1 : ((1 - U.my) / 2) * H > gy - 40 ? 1 : -1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  {
    const b = lay.branch, bw = portrait ? H * 0.62 : Math.max(W * 0.5, H * 0.78), bh = (bw * b.h) / b.w, k = 1 + U.push * 0.35, bx = -bw * 0.1 - U.smx * W * 0.05 - U.push * bw * 0.45, by = -bh * 0.12 + U.smy * H * 0.03 - U.push * bh * 0.4;
    gl.bindTexture(gl.TEXTURE_2D, b.t); gl.uniform4fv(Ll.rect, toN(bx, by, bx + bw * k, by + bh * k)); gl.uniform1f(Ll.kind, 1); gl.uniform1f(Ll.blur, 2.6);
    gl.uniform2f(Ll.texel, 1 / b.w, 1 / b.h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  gl.disableVertexAttribArray(lay.loc);
}

// ---------- pétalas e sementes ao vento ----------
let pc, px, petals = [], PW = 0, PH = 0, petalVis = 0;
function startPetals() {
  pc = document.getElementById('petals'); px = pc.getContext('2d');
  const SPR = ['p0', 'p1', 'w0', 'w1', 'w2', 'd0', 'd1', 'd2'].map(n => {
    const a = new Image(), b = new Image(); a.decoding = b.decoding = 'async';
    a.src = `/img/fx/${n}.webp`; b.src = `/img/fx/${n}b.webp`;
    return { a, b, seed: n[0] === 'd' };
  });
  const size = () => { const dd = Math.min(devicePixelRatio || 1, 1.5); PW = innerWidth; PH = innerHeight; pc.width = PW * dd; pc.height = PH * dd; px.setTransform(dd, 0, 0, dd, 0, 0); };
  size(); addEventListener('resize', size);
  let ps = 5; const prnd = () => (ps = (ps * 16807) % 2147483647) / 2147483647;
  petals = Array.from({ length: narrow() ? 14 : 24 }, (_, i) => ({ s: SPR[i % SPR.length], x: prnd(), y: prnd(), z: 0.35 + prnd() * 0.95, r: prnd() * 6.3, vr: (prnd() - 0.5) * 1.4, ph: prnd() * 6.3, vx: 0, vy: 0 }));
}
function drawPetals(dt) {
  if (!px) return;
  petalVis += (U.petals - petalVis) * (1 - Math.exp(-dt * 1.5));
  px.clearRect(0, 0, PW, PH);
  if (reduced) return;
  const wind = 0.3 + U.gust * 3.2, mxp = ((U.mx + 1) / 2) * PW, myp = ((1 - U.my) / 2) * PH;
  for (const p of petals) {
    const seed = p.s.seed, size = (seed ? 46 : 30) * p.z * (PH / 900 + 0.3);
    p.x += (((22 + 50 * p.z) * wind + Math.sin(U.t * 0.7 + p.ph) * 12) * dt) / PW;
    p.y += (((seed ? 6 : 16) * p.z + Math.cos(U.t * 0.9 + p.ph) * 10 - U.gust * 20) * dt) / PH;
    const dx = p.x * PW - mxp, dy = p.y * PH - myp, dd = Math.hypot(dx, dy);
    if (U.mx < 5 && dd < 140 && dd > 0) { p.vx += (dx / dd) * (140 - dd) * 3 * dt; p.vy += (dy / dd) * (140 - dd) * 3 * dt; }
    p.vx *= Math.pow(0.15, dt); p.vy *= Math.pow(0.15, dt); p.x += (p.vx * dt) / PW; p.y += (p.vy * dt) / PH;
    if (p.x > 1.08) { p.x = -0.08; p.y = Math.random() * 0.9; }
    if (p.y > 1.08) { p.y = -0.08; p.x = Math.random(); }
    if (p.y < -0.1) p.y = 1.05;
    p.r += p.vr * dt * (1 + U.gust * 3);
    const img = p.z > 1.05 ? p.s.b : p.s.a;
    if (!img.complete || !img.naturalWidth) continue;
    const flip = seed ? 1 : Math.cos(U.t * 1.6 + p.ph), mx = Math.max(img.width, img.height), w = (size * img.width) / mx, h = (size * img.height) / mx;
    px.save(); px.translate(p.x * PW, p.y * PH); px.rotate(seed ? Math.sin(U.t + p.ph) * 0.4 : p.r); px.scale(Math.max(0.15, Math.abs(flip)), 1);
    px.globalAlpha = petalVis * (seed ? 0.9 : 0.85) * Math.min(1, p.z + 0.2); px.drawImage(img, -w / 2, -h / 2, w, h); px.restore();
  }
}

const vig = document.getElementById('vig');
// if the device can't keep up, lower the resolution first, then fall back to the still painting
let slow = 0, frames = 0, dprCap = 1.75;
function watchdog(dms) {
  if (document.hidden || dms > 1000) return;
  frames++;
  slow = slow * 0.95 + (dms > 45 ? 1 : 0) * 0.05;
  if (frames < 60 || slow < 0.6) return;
  frames = 0; slow = 0;
  if (dprCap > 1) { dprCap = 1; return; }
  gsap.ticker.remove(tick); ready = false;
  document.documentElement.classList.remove('gl-on');
  if (px) px.clearRect(0, 0, PW, PH);
  hooks.fallback?.();
}
function tick(time, dms) {
  watchdog(dms);
  if (!ready) return;
  const dt = Math.min(dms / 1000, 0.1);
  if (!reduced) U.t += dt;
  const k = 1 - Math.exp(-dt * 2.5);
  U.smx += ((reduced || U.mx > 5 ? 0 : U.mx) - U.smx) * k;
  U.smy += ((reduced || U.my > 5 ? 0 : U.my) - U.smy) * k;
  vig.style.setProperty('--v', U.speed.toFixed(3));
  render();
  drawPetals(dt);
}
