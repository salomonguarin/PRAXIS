// ---------------- Portada: recorrido 3D guiado por scroll ----------------
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lin = (t, a, b) => clamp((t - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;
const easeOut = x => 1 - (1 - x) ** 3, easeIn = x => x ** 3;
const easeIO = x => x < .5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2;
function show(el, op, tr, blur) {
  el.style.opacity = op.toFixed(3);
  el.style.visibility = op < .01 ? 'hidden' : 'visible';
  el.style.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : 'none';
  if (tr != null) el.style.transform = tr;
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const go = (sel) => { const el = $(sel); if (el) el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); };

// Tiempo del recorrido (T, 0 a 9,8 s) a tiempo de camara (0 a 6,12 s): la camara se detiene en la estacion mientras pasan las tarjetas.
const KEYS = [[0, 0], [4.3, 3.62], [6.0, 3.95], [7.0, 4.3], [7.6, 4.45], [8.6, 5.96], [9.8, 6.12]];
function filmTime(T) {
  for (let i = 1; i < KEYS.length; i++) {
    const [a, fa] = KEYS[i - 1], [b, fb] = KEYS[i];
    if (T <= b) return mix(fa, fb, clamp((T - a) / (b - a)));
  }
  return 6.12;
}

const intro = $('#inicio'), pin = $('#pin');
const scene = $('#scene'), canvas = $('#film');
const els = { wall: $('#wall'), zone: $('#zone'), plans: $('#plans'), hero: $('#hero'), s1: $('#s1'), s2: $('#s2'), arrows: $('#arrows'), dots: $('#dots'), cue: $('#cue'), skip: $('#skipTour') };
const cards = $$('.plan');
const dotEls = $$('#dots i');
let S = 1, VW = 1600, VX0 = 0, narrow = false, tight = false;
const fx = (x, w, pad = 24) => Math.min(Math.max(x, VX0 + pad), VX0 + VW - w - pad);

// ---------------- Mundo 3D: una nave de aprendizaje ----------------
let R = null, cam = null, world = null, fade = [], fog = null, dirty = true;
const LOGO_SRC = $('#plate img').src;

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
function screenTex(seed) {
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return canvasTex(256, 144, (g, w, h) => {
    g.fillStyle = '#121213'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1;
    for (let x = 16; x < w; x += 24) { g.beginPath(); g.moveTo(x, 10); g.lineTo(x, h - 10); g.stroke(); }
    g.strokeStyle = '#E6E6E3'; g.lineWidth = 2; g.beginPath();
    let y = h * .6; g.moveTo(12, y);
    for (let x = 12; x < w - 12; x += 12) { y = clamp(y + (rnd() - .55) * 26, 20, h - 20); g.lineTo(x, y); }
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 6; i++) { const bh = 8 + rnd() * 40; g.fillRect(150 + i * 16, h - 14 - bh, 9, bh); }
  });
}
function flowTex() {
  return canvasTex(1024, 320, (g, w, h) => {
    g.fillStyle = '#101011'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#E6E6E3'; g.fillStyle = '#E6E6E3'; g.lineWidth = 3;
    g.font = '400 30px "Lexend Exa", sans-serif'; g.fillText('SIMULACIÓN DE LÍNEA', 40, 62);
    const xs = [60, 290, 520, 750];
    xs.forEach((x, i) => {
      g.strokeRect(x, 120, 190, 110);
      g.font = '400 22px "Lexend", sans-serif'; g.fillText(['Entrada', 'Proceso', 'Control', 'Salida'][i], x + 18, 185);
      if (i < 3) { g.beginPath(); g.moveTo(x + 200, 175); g.lineTo(x + 222, 175); g.stroke(); g.beginPath(); g.moveTo(x + 222, 168); g.lineTo(x + 230, 175); g.lineTo(x + 222, 182); g.fill(); }
    });
    g.fillStyle = 'rgba(255,255,255,.4)'; g.font = '400 20px "Lexend", sans-serif'; g.fillText('Tiempo de ciclo · Inventario en proceso · Restricción', 60, 280);
  });
}
function textTex(lines, size, w, h, weight = 400, alpha = 1) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = `rgba(255,255,255,${alpha})`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `${weight} ${size}px "Lexend Exa", sans-serif`;
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.06));
  });
}

function buildWorld() {
  world = new THREE.Scene();
  world.background = new THREE.Color(0x0b0b0c);
  fog = new THREE.FogExp2(0x0b0b0c, .022); world.fog = fog;
  world.add(new THREE.HemisphereLight(0xffffff, 0x202022, .38));
  const M = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));
  const B = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c }, o));
  const box = (w, h, d, m, x, y, z, parent = world) => { const k = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); k.position.set(x, y, z); parent.add(k); return k; };
  const plane = (w, h, m, x, y, z, rx = 0, ry = 0, parent = world) => { const k = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); k.position.set(x, y, z); k.rotation.set(rx, ry, 0); parent.add(k); return k; };
  const L = 12, Z0 = 56, Z1 = -68, H = 7, len = Z0 - Z1, zc = (Z0 + Z1) / 2;

  // suelo, pista central y cinta blanca de demarcacion
  plane(2 * L, len, M(0x19191a), 0, 0, zc, -Math.PI / 2);
  // terreno exterior: evita el vacio negro alrededor de la nave en la vista aerea
  plane(400, 400, M(0x121213), 0, -.02, zc, -Math.PI / 2);
  plane(4, len, M(0x0f0f10), 0, .005, zc, -Math.PI / 2);
  const tape = B(0xd9d9d6);
  [-2.1, 2.1].forEach(x => plane(.07, len, tape, x, .01, zc, -Math.PI / 2));
  // muros y techo
  const wallM = M(0x1c1c1e, { side: THREE.DoubleSide });
  plane(len, H, wallM, -L, H / 2, zc, 0, Math.PI / 2);
  plane(len, H, wallM, L, H / 2, zc, 0, -Math.PI / 2);
  plane(2 * L, H, wallM, 0, H / 2, Z1, 0, 0);
  const ceilM = M(0x141415, { transparent: true });
  const ceil = plane(2 * L, len, ceilM, 0, H, zc, Math.PI / 2);
  fade.push(ceilM);
  // pilares y juntas de muro
  const pil = M(0x232325);
  for (let z = 48; z > Z1; z -= 12) { box(.6, H, .6, pil, -L + .3, H / 2, z); box(.6, H, .6, pil, L - .3, H / 2, z); }
  // luces lineales colgantes
  const lightM = B(0xffffff, { transparent: true });
  fade.push(lightM);
  for (let z = 50; z > Z1 + 4; z -= 10) [-6, 0, 6].forEach(x => box(.14, .05, 7.2, lightM, x, 6.55, z - 3.6));
  for (let z = 44; z > Z1; z -= 18) { const p = new THREE.PointLight(0xffffff, .95, 30, 2); p.position.set(0, 6.2, z); world.add(p); }
  [-7, 7].forEach(x => { for (let z = 40; z > Z1; z -= 24) { const p = new THREE.PointLight(0xffffff, .45, 18, 2); p.position.set(x, 5.5, z); world.add(p); } });

  // estaciones de trabajo a ambos lados
  const body = M(0x2a2a2c), top = M(0xe6e6e3), frame = M(0x0c0c0d), cube = M(0xf3f3f0);
  let seed = 7;
  for (let z = 44; z > -42; z -= 12) {
    // izquierda: mesas con monitores hacia el pasillo
    box(1.5, .06, 3.4, top, -8, .78, z);
    box(1.3, .74, .08, body, -8, .38, z - 1.5); box(1.3, .74, .08, body, -8, .38, z + 1.5);
    [-1, 1].forEach(dz => {
      box(.05, .8, 1.3, frame, -8.5, 1.32, z + dz);
      plane(1.18, .68, B(0xffffff, { map: screenTex(seed++) }), -8.47, 1.32, z + dz, 0, Math.PI / 2);
    });
    // derecha: modulos de simulacion con pantalla grande
    [-1.6, 1.6].forEach(dz => box(.12, 2.6, .12, body, 9.5, 1.3, z + dz));
    box(1.6, .08, 3.5, body, 9, 2.6, z);
    box(1.4, .06, 3.2, top, 8.4, .9, z); box(1.2, .84, .08, body, 8.4, .45, z);
    box(.06, 1.2, 2.2, frame, 9.45, 1.7, z);
    plane(2.05, 1.08, B(0xffffff, { map: screenTex(seed++) }), 9.41, 1.7, z, 0, -Math.PI / 2);
    for (let i = 0; i < 3; i++) box(.28, .28, .28, cube, 8.3, 1.07, z - .8 + i * .8);
  }
  // pantalla de gemelo digital en el muro derecho
  plane(9, 3.2, B(0xffffff, { map: screenTex(99) }), L - .05, 3.8, -18, 0, -Math.PI / 2);

  // estacion del giro: simulador de linea (PRAXIS Operations)
  const st = new THREE.Group(); world.add(st);
  box(2.4, .86, 13, body, -8.6, .43, -58, st);
  box(2.6, .06, 13.2, top, -8.6, .89, -58, st);
  box(1, .07, 12.4, M(0x0a0a0b), -8.6, .95, -58, st);
  for (let i = 0; i < 12; i++) box(.48, .48, .48, cube, -8.6, 1.22, -63.6 + i * 1.02, st);
  [-62, -58, -54].forEach(z => { box(.08, 1.5, .08, frame, -9.7, 1.65, z, st); box(.05, .5, .8, frame, -9.7, 2.5, z, st); plane(.72, .42, B(0xffffff, { map: screenTex(z + 300) }), -9.67, 2.5, z, 0, Math.PI / 2, st); });
  plane(9.5, 3, B(0xffffff, { map: flowTex() }), -L + .06, 4.3, -58, 0, Math.PI / 2, st);
  // demarcacion de la estacion
  const rect = (x0, x1, z0, z1, m) => { plane(x1 - x0, .08, m, (x0 + x1) / 2, .012, z0, -Math.PI / 2); plane(x1 - x0, .08, m, (x0 + x1) / 2, .012, z1, -Math.PI / 2); plane(.08, Math.abs(z1 - z0), m, x0, .012, (z0 + z1) / 2, -Math.PI / 2); plane(.08, Math.abs(z1 - z0), m, x1, .012, (z0 + z1) / 2, -Math.PI / 2); };

  // areas demarcadas en el piso, con su nombre (se leen desde la vista aerea)
  const zones = [['STRATEGY', -1, 46, 24], ['LEADERSHIP', -1, 18, -6], ['OPERATIONS', -1, -46, -66], ['SIMULATION', 1, 46, 14], ['DIGITAL TWINS', 1, 4, -36]];
  const zoneM = B(0xffffff, { transparent: true, opacity: .55 });
  const labels = [];
  zones.forEach(([name, side, z0, z1]) => {
    const x0 = side < 0 ? -L + .8 : 2.9, x1 = side < 0 ? -2.9 : L - .8;
    rect(x0, x1, z0, z1, zoneM);
    const tex = textTex([name], 92, 1024, 160, 400, 1);
    const m = B(0xffffff, { map: tex, transparent: true, opacity: .2, depthWrite: false });
    const g = new THREE.Group(); g.position.set(side * 4.1, .03, (z0 + z1) / 2); g.rotation.y = Math.PI / 2; world.add(g);
    plane(11, 1.72, m, 0, 0, 0, -Math.PI / 2, 0, g);
    labels.push(m);
  });

  // letreros colgantes
  const signs = {};
  const img = new Image();
  img.onload = () => {
    const t = canvasTex(1124, 502, (g, w, h) => g.drawImage(img, 0, 0, w, h));
    signs.a.material.map = t; signs.a.material.needsUpdate = true; dirty = true;
  };
  img.src = LOGO_SRC;
  signs.a = plane(7.4, 3.3, B(0xffffff, { transparent: true, opacity: 0, depthWrite: false }), 0, 5.05, 8);
  signs.b = plane(8.4, 3.2, B(0xffffff, { transparent: true, depthWrite: false }), 0, 5.1, -30);
  document.fonts.load('400 64px "Lexend Exa"').then(() => {
    signs.b.material.map = textTex(['APRENDER', 'HACIENDO.'], 150, 1100, 420, 400); signs.b.material.needsUpdate = true;
    st.children.forEach(c => { if (c.material && c.material.map && c.geometry.parameters.width === 9.5) { c.material.map = flowTex(); c.material.needsUpdate = true; } });
    labels.forEach((m, i) => { m.map = textTex([zones[i][0]], 92, 1024, 160, 400, 1); m.needsUpdate = true; });
    dirty = true;
  });
  return { signs, labels, lightM, ceilM, zoneM };
}

// Camara: vuelo por el pasillo, giro a la izquierda hacia el simulador, pausa y ascenso a la vista aerea.
const V = (x, y, z) => new THREE.Vector3(x, y, z);
let Q = null;
function placeCamera(f, w) {
  if (!Q) {
    // vista final: aerea en tres cuartos, con el pasillo de izquierda a derecha y las areas a ambos lados
    Q = { st: V(-1.6, 1.62, -58), top: V(15, 21.5, -6), topLook: V(-1.2, 0, -6) };
  }
  const u = lin(f, 0, 2.7), g = u * u * (3 - 2 * u) * .7 + easeIn(u) * .3;
  const fly = V(0, 1.72, mix(50, -50, g));
  const r = easeIO(lin(f, 2.5, 3.6));
  const yaw = r * Math.PI / 2;
  const pos = fly.clone().lerp(Q.st, r);
  pos.x += -lin(f, 3.6, 4.45) * .35;                       // leve acercamiento durante la pausa
  const look = pos.clone().add(V(-Math.sin(yaw) * 10, mix(-.05, -.37, r), -Math.cos(yaw) * 10));
  // ascenso: el ojo y el punto de mira se desplazan juntos; el vector "arriba" pasa de vertical a -x
  const e = easeIO(lin(f, 4.45, 5.95));
  const eye = pos.clone().lerp(Q.top, e), aim = look.clone().lerp(Q.topLook, e);
  cam.position.copy(eye);
  cam.up.copy(V(0, 1, 0).lerp(V(-1, 0, 0), easeIO(lin(e, .1, .9))).normalize());
  cam.lookAt(aim);
  // corte: el techo, las luces y los letreros desaparecen al subir
  const cut = 1 - lin(e, .04, .3);
  w.ceilM.opacity = cut; w.ceilM.visible = cut > .01;
  w.lightM.opacity = cut; w.lightM.visible = cut > .01;
  fog.density = mix(.022, .0035, e);
  w.labels.forEach(m => m.opacity = mix(.2, .9, lin(e, .3, .9)));
  w.zoneM.opacity = mix(.4, .85, e);
  const sa = w.signs.a.material, sb = w.signs.b.material;
  sa.opacity = cut * (sa.map ? 1 : 0); sa.visible = sa.opacity > .01;
  sb.opacity = cut * lin(f, 1.2, 1.6); sb.visible = sb.opacity > .01;
}

function initGL() {
  if (!window.THREE) return false;
  try {
    R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) { return false; }
  R.outputEncoding = THREE.sRGBEncoding;
  cam = new THREE.PerspectiveCamera(50, 16 / 9, .1, 400);
  return true;
}

// ---------------- Disposicion y diapositivas ----------------
function layout() {
  const w0 = pin.clientWidth || innerWidth, h0 = pin.clientHeight || innerHeight;
  S = Math.max(w0 / 1600, h0 / 900);
  VW = w0 / S; VX0 = 800 - VW / 2; narrow = VW < 760; tight = VW < 560;
  scene.style.transform = `translate(${-800 * S}px, ${-450 * S}px) scale(${S})`;
  cards.forEach((c, i) => { c.style.marginRight = tight ? '-150px' : '-14px'; c.style.zIndex = i === 2 ? 2 : (tight && i === 1 ? 1 : ''); });
  if (R) {
    const w = Math.round(1600 * S), h = Math.round(900 * S);
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5, 2600 / w));
    R.setSize(w, h, false);
  }
  dirty = true;
}
addEventListener('resize', () => { layout(); readScroll(); });

let slideManual = null, slideMix = 0;
$('#next').addEventListener('click', () => { slideManual = 1; });
$('#prev').addEventListener('click', () => { slideManual = 0; });
els.skip.addEventListener('click', () => go('#pruebalo'));
els.zone.addEventListener('mouseenter', () => els.zone.classList.add('open'));
els.zone.addEventListener('mouseleave', () => els.zone.classList.remove('open'));
cards[2].addEventListener('mouseenter', () => cards[2].classList.add('lift'));
cards[2].addEventListener('mouseleave', () => cards[2].classList.remove('lift'));

function beats(T) {
  // indicacion de scroll y boton para saltar el recorrido
  show(els.cue, 1 - lin(T, .05, .5), null, 0);
  const so = 1 - lin(T, 8.9, 9.3);
  show(els.skip, so, null, 0);
  els.skip.style.pointerEvents = so > .5 ? 'auto' : 'none';

  // titular de portada: se va antes de que llegue la tarjeta de la estacion
  const hOut = lin(T, 3.1, 3.7);
  show(els.hero, 1 - hOut, `translateX(${-hOut * 40}px)`, hOut * 8);

  // frase en el muro
  const wIn = easeOut(lin(T, 3.3, 4.2)), wOut = easeIn(lin(T, 6.0, 6.6));
  show(els.wall, wIn * (1 - wOut) * .92, `translate(${fx(1040, els.wall.offsetWidth) - wOut * 420 + (1 - wIn) * 260}px, 175px) perspective(900px) rotateY(-10deg)`, (1 - wIn) * 6 + wOut * 8);

  // tarjeta de vidrio
  const zIn = easeOut(lin(T, 3.95, 4.3)), zOut = lin(T, 5.95, 6.3), zo = zIn * (1 - zOut);
  show(els.zone, zo, `translate(${fx(170, 330) - zOut * 160}px, ${narrow ? 390 : 330}px) perspective(1000px) rotateY(16deg) scale(${.94 + .06 * zIn})`, (1 - zIn) * 10 + zOut * 12);
  els.zone.style.pointerEvents = zo > .5 ? 'auto' : 'none';
  if (zo < .5) els.zone.classList.remove('open');

  // tarjetas de formatos
  const pOut = easeIn(lin(T, 7.35, 7.95)), pw = tight ? 440 : 692, pfit = Math.min(1, (VW - 100) / pw);
  els.plans.style.transform = `translate(${fx(250, pw * pfit, 20) - pOut * 40}px, ${250 + pOut * 60 + (1 - pfit) * 120}px) scale(${pfit * (1 - pOut * .45)})`;
  [6.15, 6.35, 6.75].forEach((t0, i) => {
    const k = easeOut(lin(T, t0, t0 + .3)), sc = [.78, .89, 1][i];
    show(cards[i], k * (1 - lin(T, 7.6, 7.95)), `perspective(1200px) rotateY(-16deg) translateY(${(1 - k) * 30}px) scale(${sc})`, (1 - k) * 12);
  });
  const live = T > 6.4 && T < 7.4;
  els.plans.style.pointerEvents = live ? 'auto' : 'none';
  if (!live) cards[2].classList.remove('lift');

  // diapositivas sobre la vista aerea
  const oIn = easeOut(lin(T, 7.7, 8.1)), autoSlide = lin(T, 8.85, 9.3);
  if (T < 8.8) slideManual = null;
  const goal = slideManual ?? autoSlide;
  slideMix += (goal - slideMix) * (slideManual === null ? 1 : .12);
  const sm = slideMix;
  show(els.s1, oIn * (1 - sm), `translateY(-50%) scale(${1.25 - .25 * oIn})`, (1 - oIn) * 14 + sm * 10);
  show(els.s2, oIn * sm, 'translateY(-50%)', (1 - sm) * 10);
  els.s1.querySelector('a').style.pointerEvents = oIn * (1 - sm) > .5 ? 'auto' : 'none';
  els.s2.querySelector('a').style.pointerEvents = oIn * sm > .5 ? 'auto' : 'none';
  els.s1.querySelector('a').tabIndex = oIn * (1 - sm) > .5 ? 0 : -1;
  els.s2.querySelector('a').tabIndex = oIn * sm > .5 ? 0 : -1;
  const ao = lin(T, 8.75, 9.0);
  els.arrows.style.opacity = ao; els.arrows.style.visibility = ao < .01 ? 'hidden' : 'visible';
  els.dots.style.opacity = oIn;
  dotEls[0].classList.toggle('on', sm < .5); dotEls[1].classList.toggle('on', sm >= .5);
}

// ---------------- Scroll -> tiempo del recorrido ----------------
const nav = $('#nav'), prog = $('#prog'), fab = $('#waFab');
let target = 0, p = 0, last = performance.now(), lastF = -1, heroOn = true, lastT = -1;
function readScroll() {
  const r = intro.getBoundingClientRect();
  const m = intro.offsetHeight - pin.offsetHeight;
  target = m > 0 ? clamp(-r.top / m) : 0;
  heroOn = r.bottom > 0;
  const past = r.bottom <= nav.offsetHeight + 1;
  nav.classList.toggle('solid', past);
  prog.style.transform = `scaleX(${past ? 0 : target})`;
  const fabOn = r.bottom < innerHeight * .4;
  fab.classList.toggle('on', fabOn);
  fab.tabIndex = fabOn ? 0 : -1;
}
addEventListener('scroll', readScroll, { passive: true });

let W = null;
if (initGL()) { W = buildWorld(); }
layout(); readScroll(); p = target;

function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  p = reduce.matches ? target : p + (target - p) * (1 - Math.exp(-dt * 7));
  if (Math.abs(target - p) < 1e-5) p = target;
  const T = p * 9.8;
  if (heroOn || T !== lastT) {
    if (Math.abs(T - lastT) > 1e-5 || slideManual !== null) beats(T);
    lastT = T;
    if (R && W && heroOn) {
      const f = filmTime(T);
      if (dirty || Math.abs(f - lastF) > 1e-4) {
        placeCamera(f, W); R.render(world, cam); lastF = f; dirty = false;
        if (!canvas.classList.contains('on')) {
          canvas.classList.add('on');
          canvas.addEventListener('transitionend', () => { $('#plate').style.display = 'none'; }, { once: true });
        }
      }
    }
  }
  requestAnimationFrame(frame);
}
beats(p * 9.8);
requestAnimationFrame(frame);
