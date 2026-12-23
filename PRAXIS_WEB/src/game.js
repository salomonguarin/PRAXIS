// ---------------- Simulador: mini fabrica 3D, encuentra la restriccion ----------------
// Linea generica de 4 estaciones. Cuando se tenga la descripcion de la linea fisica de PRAXIS,
// se cambian los nombres y capacidades en G.stations.
{
const G = {
  arrival: 6, goal: 5, moves: 3, maxCap: 9,
  stations: [{ n: 'Corte', c: 6 }, { n: 'Ensamble', c: 5 }, { n: 'Pintura', c: 3 }, { n: 'Empaque', c: 5 }],
  secPerMin: 2.4,     // segundos reales por cada minuto simulado
  travel: .25         // minutos simulados que tarda una pieza en la banda entre estaciones
};
const SRC = -7.4, OUT = 7.4, ST_U = [-4.5, -1.5, 1.5, 4.5], MW = 1.3, BELT_Y = .3;
const qU = i => ST_U[i] - 1.6;
const sysRate = caps => Math.min(G.arrival, ...caps);
const START = sysRate(G.stations.map(s => s.c));
const BEST = (() => {
  let best = 0;
  const rec = (k, arr) => { if (!k) { best = Math.max(best, sysRate(arr)); return; } arr.forEach((_, i) => { if (arr[i] < G.maxCap) { const a = arr.slice(); a[i]++; rec(k - 1, a); } }); };
  rec(G.moves, G.stations.map(s => s.c)); return best;
})();

const stage = $('#gStage'), cv = $('#gCanvas'), labels = $('#gLabels'), hint = $('#gHint');
const hProd = $('#gProd'), hGoal = $('#gGoal'), hPips = $('#gPips'), head = $('#gHead'), text = $('#gText');
const chart = $('#gChart'), endEl = $('#gEnd');

// ---- estado de la simulacion ----
let st = [], transit = [], movesLeft, simT, nextArr, outCount, series, marks, realT, ended, firstMove, endTimer = 0;

// ---- etiquetas HTML sobre la escena ----
function buildLabels() {
  labels.innerHTML = '';
  st = G.stations.map((s, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'gst';
    b.innerHTML = `<span class="gn">${s.n}</span><span class="gc"><b>${s.c}</b>piezas/min</span><span class="gp" aria-hidden="true">+1</span>`;
    b.addEventListener('click', () => improve(i));
    const q = document.createElement('span'); q.className = 'gq'; q.setAttribute('aria-hidden', 'true');
    if (flat()) labels.append(q, b); else labels.append(b, q);
    return { n: s.n, c: s.c, q: 0, busy: 0, left: 0, el: b, capEl: b.querySelector('.gc b'), qEl: q, shownQ: -1, w: 0, h: 0 };
  });
  const io = (cls, html) => { const d = document.createElement('div'); d.className = 'gio ' + cls; d.innerHTML = html; d.setAttribute('aria-hidden', 'true'); labels.appendChild(d); return d; };
  lab.src = io('src', `Entrada<b>${G.arrival}</b>por min`);
  if (flat()) labels.prepend(lab.src);
  lab.out = io('out', 'Salida<b>0</b>piezas');
  lab.outN = lab.out.querySelector('b');
}
const lab = {};
const flat = () => stage.classList.contains('flat');

function reset() {
  buildLabels();
  transit = []; movesLeft = G.moves; simT = 0; nextArr = 0; outCount = 0; realT = 0; ended = false; firstMove = false;
  series = [{ t: 0, r: START }]; marks = [];
  clearTimeout(endTimer);
  endEl.hidden = true;
  hint.classList.remove('off');
  head.textContent = `Tu meta: ${G.goal} piezas por minuto.`;
  text.textContent = 'Observa la línea unos segundos y decide dónde poner tu primera mejora.';
  updateHud(false); updateStations(); measure(); drawChart();
}

function updateHud(anim) {
  const r = sysRate(st.map(s => s.c));
  if (anim && +hProd.textContent !== r) { hProd.classList.remove('up'); void hProd.offsetWidth; hProd.classList.add('up'); }
  hProd.textContent = r;
  hGoal.classList.toggle('hit', r >= G.goal);
  [...hPips.children].forEach((p, k) => p.classList.toggle('used', k >= movesLeft));
  hPips.setAttribute('aria-label', `${movesLeft} ${movesLeft === 1 ? 'mejora disponible' : 'mejoras disponibles'}`);
}
function updateStations() {
  st.forEach(s => {
    s.capEl.textContent = s.c;
    s.el.disabled = movesLeft <= 0 || s.c >= G.maxCap;
    s.el.setAttribute('aria-label', `${s.n}: ${s.c} piezas por minuto. ${s.el.disabled ? '' : 'Toca para darle una mejora.'}`);
  });
}
const listY = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : a[0];

function improve(i) {
  if (movesLeft <= 0 || ended) return;
  const caps = st.map(s => s.c), before = sysRate(caps), wasMin = caps[i] === Math.min(...caps);
  const s = st[i];
  s.c++; movesLeft--;
  const after = sysRate(st.map(x => x.c));
  s.el.classList.remove('bump'); void s.el.offsetWidth; s.el.classList.add('bump');
  if (W3) W3.pulse(i);
  if (!firstMove) { firstMove = true; hint.classList.add('off'); }
  const mins = st.filter(x => x.c === Math.min(...st.map(y => y.c))).map(x => x.n);
  let h, t;
  if (after > before) {
    h = `¡Subió a ${after}!`;
    if (after >= G.arrival) t = `${s.n} frenaba la línea. Ahora la línea va al ritmo de la entrada.`;
    else if (mins.length === 1 && mins[0] === s.n) t = `${s.n} frenaba la línea, y todavía es la estación más lenta.`;
    else if (mins.length > 1) t = `${s.n} frenaba la línea. Ahora ${listY(mins)} van al mismo ritmo.`;
    else t = `${s.n} frenaba la línea. Ahora la más lenta es ${mins[0]}.`;
  } else if (wasMin) {
    h = 'Casi.';
    const others = mins.filter(n => n !== s.n);
    t = `${s.n} era lenta, pero no la única: ${listY(others)} ${others.length > 1 ? 'van' : 'va'} igual de ${others.length > 1 ? 'lentas' : 'lenta'}.`;
  } else {
    h = 'No cambió nada.';
    t = `${s.n} ya iba más rápido. La línea va al ritmo de su estación más lenta.`;
  }
  head.textContent = h; text.textContent = t;
  series.push({ t: realT, r: after });
  marks.push({ t: realT, r: after, n: s.n, up: after > before });
  updateHud(true); updateStations(); drawChart();
  if (movesLeft === 0) {
    ended = true;
    endTimer = setTimeout(() => {
      $('#gRes').textContent = `De ${START} a ${after} piezas/min`;
      $('#gLesson').innerHTML = 'Lo que acabas de descubrir: <strong>una línea siempre va al ritmo de su estación más lenta.</strong> Se llama Teoría de Restricciones.' +
        (after < BEST ? ` Con ${G.moves} mejoras se podía llegar a ${BEST}. ¿Lo intentas otra vez?` : '');
      endEl.hidden = false;
      track('simulador_completado', { resultado: after, maximo: BEST });
    }, 1400);
  }
}
$('#gReset').addEventListener('click', reset);
$('#gAgain').addEventListener('click', () => { reset(); stage.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' }); });

// ---- simulacion por eventos (unidades: minutos simulados) ----
function step(dt) {
  simT += dt;
  while (nextArr <= simT) { transit.push({ a: SRC + .6, b: qU(0) + .7, t0: nextArr, t1: nextArr + G.travel, to: 0 }); nextArr += 1 / G.arrival; }
  for (let k = transit.length - 1; k >= 0; k--) {
    const p = transit[k];
    if (p.t1 <= simT) { transit.splice(k, 1); if (p.to < st.length) st[p.to].q++; else { outCount++; } }
  }
  st.forEach((s, i) => {
    if (s.busy) {
      s.left -= dt;
      if (s.left <= 0) {
        s.busy = 0;
        const last = i === st.length - 1;
        transit.push({ a: ST_U[i] + MW / 2 + .05, b: last ? OUT - .4 : qU(i + 1) + .7, t0: simT, t1: simT + G.travel, to: i + 1 });
      }
    }
    if (!s.busy && s.q > 0) { s.q--; s.busy = 1; s.left = 1 / s.c; }
  });
}

// ---- grafica de produccion ----
const NS = 'http://www.w3.org/2000/svg';
function drawChart() {
  const w = chart.clientWidth || 600, h = 150, padL = 34, padR = 84, padT = 10, padB = 24;
  const span = Math.max(30, realT + 4), x = t => padL + (t / span) * (w - padL - padR), ymax = G.arrival;
  const y = r => padT + (1 - r / ymax) * (h - padT - padB);
  let d = `M${x(0)} ${y(series[0].r)}`;
  for (let k = 1; k < series.length; k++) d += `H${x(series[k].t)}V${y(series[k].r)}`;
  d += `H${x(realT)}`;
  const area = d + `V${y(0)}H${x(0)}Z`;
  let svg = `<line class="ax" x1="${padL}" x2="${w - padR}" y1="${y(0)}" y2="${y(0)}"/>`;
  svg += `<text x="${padL - 8}" y="${y(0) + 4}" text-anchor="end">0</text><text x="${padL - 8}" y="${y(ymax) + 4}" text-anchor="end">${ymax}</text>`;
  svg += `<line class="gl" x1="${padL}" x2="${w - padR}" y1="${y(G.goal)}" y2="${y(G.goal)}"/>`;
  if (sysRate(st.map(s => s.c)) < G.goal) svg += `<text x="${w - padR + 8}" y="${y(G.goal) + 4}">Meta ${G.goal}</text>`;
  svg += `<path class="ar" d="${area}"/><path class="ln" d="${d}"/>`;
  let lastX = -1e9;
  marks.forEach((m, k) => {
    const nx = marks[k + 1];
    svg += `<circle cx="${x(m.t)}" cy="${y(m.r)}" r="${m.up ? 5 : 3.5}"${m.up ? '' : ' style="fill:none;stroke:#8C8E90;stroke-width:1.5"'}/>`;
    const crowded = nx && nx.n === m.n && x(nx.t) - x(m.t) < 90;
    if (!crowded && x(m.t) - lastX > 70) {
      const same = marks.filter(o => o.n === m.n).length;
      svg += `<text x="${x(m.t) - 6}" y="${y(m.r) - 10}" text-anchor="end"${m.up ? ' class="k"' : ''}>${m.n}${same > 1 ? ' ×' + same : ''}</text>`;
      lastX = x(m.t);
    }
  });
  const cur = sysRate(st.map(s => s.c));
  if (cur >= G.goal) svg += `<text class="k" x="${w - padR + 8}" y="${y(G.goal) + 4}">Lograda</text>`;
  else svg += `<text class="k" x="${w - padR + 8}" y="${y(cur) + 4}">${cur}/min</text>`;
  chart.setAttribute('viewBox', `0 0 ${w} ${h}`);
  chart.innerHTML = svg;
}

// ---- mundo 3D ----
let W3 = null;
function initWorld() {
  if (!window.THREE) return null;
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); } catch (e) { return null; }
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x111112);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2a2c, 1.0));
  const sun = new THREE.DirectionalLight(0xffffff, .7); sun.position.set(-4, 10, 6); scene.add(sun);
  const M = c => new THREE.MeshLambertMaterial({ color: c });
  const root = new THREE.Group(); scene.add(root);
  let vertical = false;
  // mapeo: u = posicion a lo largo de la linea, v = de lado, y = altura
  const P = (u, y, v) => vertical ? new THREE.Vector3(v, y, u) : new THREE.Vector3(u, y, v);
  const parts = [];
  const add = (geo, mat, u, y, v, rotQuarter = false) => { const m = new THREE.Mesh(geo, mat); m.userData = { u, y, v, geo, rot: rotQuarter }; root.add(m); parts.push(m); return m; };
  const box = (lu, h, lv, mat, u, y, v) => add(new THREE.BoxGeometry(lu, h, lv), mat, u, y, v);

  box(60, .02, 60, new THREE.MeshBasicMaterial({ color: 0x141415 }), 0, -.01, 0);                               // piso
  box(17.2, BELT_Y, 1.0, M(0x0b0b0c), 0, BELT_Y / 2, 0);                    // banda
  [-.52, .52].forEach(v => box(17.2, .03, .05, new THREE.MeshBasicMaterial({ color: 0xd9d9d6 }), 0, BELT_Y + .01, v));
  // cinta de demarcacion en el piso
  [-1.5, 1.5].forEach(v => box(18.4, .01, .06, new THREE.MeshBasicMaterial({ color: 0x4a4a4c }), 0, .005, v));
  // cajas de entrada y salida
  [SRC, OUT].forEach(u => { box(1.3, .12, 1.3, M(0x2a2a2c), u, .06, 0); });
  // estaciones
  const machines = [], lights = [];
  ST_U.forEach((u, i) => {
    const g = box(MW, .95, 1.4, M(0x232325), u, .475, 0);
    g.userData.station = i; machines.push(g);
    box(MW + .04, .05, 1.44, M(0x4a4a4c), u, .975, 0);
    const l = box(MW * .9, .05, .12, new THREE.MeshBasicMaterial({ color: 0x2a2a2c }), u, 1.02, .62);
    lights.push(l);
  });
  // piezas: una sola malla instanciada
  const MAX = 420;
  const pieces = new THREE.InstancedMesh(new THREE.BoxGeometry(.2, .2, .2), M(0xf3f3f0), MAX);
  pieces.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(pieces);
  const dummy = new THREE.Object3D();
  const cam = new THREE.PerspectiveCamera(30, 2, .1, 200);
  const pulses = ST_U.map(() => 0);

  function place() {
    parts.forEach(m => {
      const { u, y, v, geo } = m.userData;
      m.position.copy(P(u, y, v));
      m.rotation.y = vertical ? Math.PI / 2 : 0;
    });
  }
  function fit() {
    const w = stage.clientWidth, h = stage.clientHeight;
    vertical = w < 860;
    place();
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    R.setSize(w, h, false);
    cam.aspect = w / h;
    const vf = cam.fov * Math.PI / 180;
    if (!vertical) {
      const hf = 2 * Math.atan(Math.tan(vf / 2) * cam.aspect);
      const d = (17.6 / 2) / Math.tan(hf / 2) * .96;
      const dir = new THREE.Vector3(0, 1.05, 1).normalize();
      const tgt = new THREE.Vector3(0, .2, .55);
      cam.position.copy(tgt.clone().addScaledVector(dir, d)); cam.lookAt(tgt);
      cam.setViewOffset(w, h, 0, -h * .15, w, h);       // baja la linea para dejar aire a las tarjetas
    } else {
      const d = (17.4 / 2) / Math.tan(vf / 2) * 1.02;
      const dir = new THREE.Vector3(0, 2.4, .55).normalize();
      const tgt = new THREE.Vector3(0, 0, 0);
      cam.position.copy(tgt.clone().addScaledVector(dir, d)); cam.lookAt(tgt);
      cam.setViewOffset(w, h, w * .27, 0, w, h);       // la linea a la izquierda, tarjetas a la derecha
    }
    cam.updateProjectionMatrix();
    measure();
  }
  const v3 = new THREE.Vector3();
  function toScreen(u, y, v) {
    v3.copy(P(u, y, v)).project(cam);
    return [(v3.x + 1) / 2 * stage.clientWidth, (1 - v3.y) / 2 * stage.clientHeight];
  }
  function pileSlot(k) {
    const col = k % 5, row = Math.floor(k / 5) % 3, layer = Math.floor(k / 15);
    return [col * .25 - .5, BELT_Y + .1 + layer * .23, row * .25 - .25];
  }
  function render(dt) {
    let n = 0;
    const put = (u, y, v, s = 1) => { if (n >= MAX) return; dummy.position.copy(P(u, y, v)); dummy.scale.setScalar(s); dummy.updateMatrix(); pieces.setMatrixAt(n++, dummy.matrix); };
    // pila de entrada (decorativa)
    for (let k = 0; k < 6; k++) put(SRC - .25 + (k % 3) * .25, .22 + Math.floor(k / 3) * .22, (k % 2) * .25 - .12);
    st.forEach((s, i) => {
      const show = Math.min(s.q, 45);
      for (let k = 0; k < show; k++) { const [du, y, dv] = pileSlot(k); put(qU(i) + du, y, dv); }
      if (s.busy) put(ST_U[i] - MW / 2 + .15 + clamp(1 - s.left * s.c) * (MW - .3), 1.11, .15);
      const busy = s.busy ? 1 : 0;
      lights[i].material.color.setHex(busy ? 0xffffff : 0x2a2a2c);
      pulses[i] = Math.max(0, pulses[i] - dt * 2.2);
      const sc = 1 + Math.sin(pulses[i] * Math.PI) * .12;
      machines[i].scale.set(1, sc, 1);
    });
    transit.forEach(p => { const k = clamp((simT - p.t0) / (p.t1 - p.t0)); put(mix(p.a, p.b, k), BELT_Y + .1, 0); });
    const outShow = Math.min(outCount, 30);
    for (let k = 0; k < outShow; k++) { const col = k % 4, row = Math.floor(k / 4) % 4, layer = Math.floor(k / 16); put(OUT - .38 + col * .25, .22 + layer * .22, row * .25 - .38); }
    pieces.count = n;
    pieces.instanceMatrix.needsUpdate = true;
    R.render(scene, cam);
  }
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, cam);
    const hit = ray.intersectObjects(machines)[0];
    if (hit) improve(hit.object.userData.station);
  });
  return { fit, render, toScreen, pulse: i => { pulses[i] = 1; }, isVertical: () => vertical };
}

// ---- posicion de las etiquetas ----
function measure() {
  st.forEach(s => { s.w = s.el.offsetWidth; s.h = s.el.offsetHeight; });
}
function placeLabels() {
  if (!W3) return;
  const vert = W3.isVertical();
  st.forEach((s, i) => {
    if (!vert) {
      const [x, y] = W3.toScreen(ST_U[i], 1.75, 0);
      s.el.style.transform = `translate(${(x - s.w / 2).toFixed(1)}px, ${(y - s.h - 6).toFixed(1)}px)`;
      const [qx, qy] = W3.toScreen(qU(i), 0, 1.05);
      s.qEl.style.transform = `translate(${(qx - s.qEl.offsetWidth / 2).toFixed(1)}px, ${(qy + 4).toFixed(1)}px)`;
    } else {
      const [x, y] = W3.toScreen(ST_U[i], .95, .75);
      s.el.style.transform = `translate(${(x + 14).toFixed(1)}px, ${(y - s.h / 2).toFixed(1)}px)`;
      const [qx, qy] = W3.toScreen(qU(i), .3, .6);
      s.qEl.style.transform = `translate(${(qx + 14).toFixed(1)}px, ${(qy - s.qEl.offsetHeight / 2).toFixed(1)}px)`;
    }
  });
  const pos = (el, u, y, v, side) => {
    const [x, yy] = W3.toScreen(u, y, v);
    el.style.transform = side ? `translate(${(x + 14).toFixed(1)}px, ${(yy - el.offsetHeight / 2).toFixed(1)}px)` : `translate(${(x - el.offsetWidth / 2).toFixed(1)}px, ${(yy - el.offsetHeight - 6).toFixed(1)}px)`;
  };
  if (!vert) { pos(lab.src, SRC, .9, 0); pos(lab.out, OUT, .9, 0); }
  else { pos(lab.src, SRC, .3, .7, true); pos(lab.out, OUT, .3, .7, true); }
}
function updateQueues() {
  st.forEach(s => {
    if (s.q === s.shownQ) return;
    s.shownQ = s.q;
    const jam = s.q >= 6;
    if (s.q > 0) s.qEl.textContent = jam ? `Atasco · ${s.q} esperando` : `${s.q} esperando`;
    s.qEl.classList.toggle('on', s.q > 0);
    s.qEl.classList.toggle('jam', jam);
    s.el.classList.toggle('jam', jam);
  });
  lab.outN.textContent = outCount;
}

// ---- ciclo ----
let run = false, last = 0, chartAcc = 0;
function loop(now) {
  if (!run) return;
  const dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
  realT += dt;
  const sdt = dt / G.secPerMin;
  for (let k = 0; k < 4; k++) step(sdt / 4);
  updateQueues();
  if (W3) { W3.render(dt); placeLabels(); }
  chartAcc += dt; if (chartAcc > .25) { chartAcc = 0; drawChart(); }
  requestAnimationFrame(loop);
}
W3 = initWorld();
if (!W3) stage.classList.add('flat');
reset();
if (W3) { W3.fit(); new ResizeObserver(() => { W3.fit(); placeLabels(); drawChart(); }).observe(stage); }
new IntersectionObserver(([en]) => {
  if (en.isIntersecting && !run) { run = true; last = 0; requestAnimationFrame(loop); }
  else if (!en.isIntersecting) run = false;
}, { threshold: .1 }).observe(stage);
}
