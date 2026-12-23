// ---------------- Secciones de la pagina ----------------
const track = (event, extra = {}) => { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event }, extra)); };
const toastEl = $('#toast');
let toastT = 0;
function toast(msg) {
  toastEl.textContent = msg; toastEl.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 4200);
}
const waReady = /^\d{8,15}$/.test(CFG.whatsapp || '');
const waLink = (msg) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg || CFG.mensajeWhatsapp || '')}`;

// --- WhatsApp: todos los botones con data-wa ---
$$('[data-wa]').forEach(a => {
  if (waReady) { a.href = waLink(a.dataset.wa || ''); a.target = '_blank'; a.rel = 'noopener'; }
  a.addEventListener('click', e => {
    track('contacto_whatsapp', { ubicacion: a.dataset.where || '' });
    if (!waReady) { e.preventDefault(); toast('El número de WhatsApp de PRAXIS está pendiente de configurar.'); }
  });
});

// --- menu en celular ---
const sheet = $('#sheet'), menuBtn = $('#menuBtn');
function setMenu(open) {
  sheet.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open);
  document.documentElement.classList.toggle('lock', open);
}
menuBtn.addEventListener('click', () => setMenu(!sheet.classList.contains('open')));
sheet.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// --- enlace activo en la navegacion ---
const navLinks = $$('.links a[href^="#"], .sheet a[href^="#"]');
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => io.observe(s));

// --- botones de la escena 3D ---
$$('[data-go]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.area) pickArea(b.dataset.area);
  go(b.dataset.go);
}));

// ---------------- Simulador: encuentra la restriccion ----------------
const SIM = {
  arrival: 6,
  base: [{ n: 'Corte', c: 6 }, { n: 'Ensamble', c: 5 }, { n: 'Pintura', c: 3 }, { n: 'Empaque', c: 5 }],
  moves: 3,
  secPerMin: 2         // segundos reales por cada minuto simulado
};
const simEl = $('#sim'), lineEl = $('#line'), feed = $('#feed');
const mProd = $('#mProd'), mWip = $('#mWip'), mMoves = $('#mMoves'), outN = $('#outN'), lesson = $('#lesson');
let st = [], movesLeft, simT, nextArr, done, outCount, simRun = false, finished = false;
const sysRate = caps => Math.min(SIM.arrival, ...caps);
function bestPossible() {
  let best = 0;
  const caps = SIM.base.map(s => s.c);
  const rec = (k, arr) => { if (!k) { best = Math.max(best, sysRate(arr)); return; } arr.forEach((_, i) => { const a = arr.slice(); a[i]++; rec(k - 1, a); }); };
  rec(SIM.moves, caps);
  return best;
}
const BEST = bestPossible();
const START = sysRate(SIM.base.map(s => s.c));

function buildLine() {
  lineEl.querySelectorAll('.st,.cv').forEach(n => n.remove());
  const out = lineEl.querySelector('.out');
  st = SIM.base.map((s, i) => {
    const cv = document.createElement('div'); cv.className = 'cv'; cv.setAttribute('aria-hidden', 'true');
    const b = document.createElement('button');
    b.className = 'st'; b.type = 'button';
    b.innerHTML = `<span class="q" aria-hidden="true"></span><span class="nm">${s.n}</span><span class="cap mono"><b>${s.c}</b><small> por min</small></span><span class="bar" aria-hidden="true"><i></i></span><span class="plus mono">+1 capacidad</span>`;
    b.addEventListener('click', () => improve(i));
    lineEl.insertBefore(cv, out); lineEl.insertBefore(b, out);
    return { n: s.n, c: s.c, q: 0, busy: 0, left: 0, el: b, qEl: b.querySelector('.q'), capEl: b.querySelector('.cap b'), bar: b.querySelector('.bar i'), shownQ: -1 };
  });
  const cvLast = document.createElement('div'); cvLast.className = 'cv'; cvLast.setAttribute('aria-hidden', 'true');
  lineEl.insertBefore(cvLast, out);
}
function resetSim() {
  buildLine();
  movesLeft = SIM.moves; simT = 0; nextArr = 0; done = []; outCount = 0; finished = false;
  feed.textContent = 'Toca una estación para darle una mejora.';
  lesson.hidden = true; simEl.classList.remove('end');
  updateLabels(true);
}
function stLabel(s) { return `${s.n}: ${s.c} piezas por minuto. Toca para mejorarla.`; }
function updateLabels(all) {
  st.forEach(s => { s.capEl.textContent = s.c; s.el.setAttribute('aria-label', stLabel(s)); s.el.disabled = movesLeft <= 0; });
  mMoves.textContent = movesLeft;
}
function improve(i) {
  if (movesLeft <= 0) return;
  const caps = st.map(s => s.c), before = sysRate(caps), wasMin = caps[i] === Math.min(...caps);
  st[i].c++; movesLeft--;
  const after = sysRate(st.map(s => s.c));
  const s = st[i];
  s.el.classList.remove('bump'); void s.el.offsetWidth; s.el.classList.add('bump');
  let msg;
  if (after > before) {
    const mins = st.filter(x => x.c === Math.min(...st.map(y => y.c))).map(x => x.n);
    const list = mins.length > 1 ? mins.slice(0, -1).join(', ') + ' y ' + mins[mins.length - 1] : mins[0];
    let next = '';
    if (after >= SIM.arrival) next = ' La línea ya va al ritmo de la entrada.';
    else if (mins.length === 1 && mins[0] === s.n) next = ` ${s.n} sigue siendo la estación más lenta.`;
    else if (mins.length > 1) next = ` Ahora ${list} van al mismo ritmo: para subir más, habría que mejorarlas todas.`;
    else next = ` Ahora la estación más lenta es ${list}.`;
    msg = `La producción sube de ${before} a ${after} piezas por minuto: ${s.n} era la restricción.` + next;
  } else if (wasMin) {
    msg = `${s.n} era una de las estaciones más lentas, pero no la única. La producción sigue en ${after} por minuto.`;
  } else {
    msg = `La producción sigue en ${after} piezas por minuto. ${s.n} no era la restricción: una línea va al ritmo de su estación más lenta.`;
  }
  if (movesLeft === 0) {
    finished = true;
    msg += ` Terminaste: de ${START} a ${after} piezas por minuto. Con tres mejoras, lo máximo posible era ${BEST}.`;
    lesson.hidden = false; simEl.classList.add('end');
    track('simulador_completado', { resultado: after, maximo: BEST });
  }
  feed.textContent = msg;
  updateLabels();
}
$('#simReset').addEventListener('click', resetSim);

function stepSim(dt) {
  simT += dt;
  while (nextArr <= simT) { st[0].q++; nextArr += 1 / SIM.arrival; }
  st.forEach((s, i) => {
    if (s.busy) {
      s.left -= dt;
      if (s.left <= 0) {
        s.busy = 0;
        if (i < st.length - 1) st[i + 1].q++; else { done.push(simT); outCount++; }
      }
    }
    if (!s.busy && s.q > 0) { s.q--; s.busy = 1; s.left = 1 / s.c; }
  });
  while (done.length && done[0] < simT - 3) done.shift();
}
function drawSim() {
  st.forEach(s => {
    s.bar.style.transform = `scaleX(${s.busy ? clamp(1 - s.left * s.c) : 0})`;
    const q = Math.min(s.q, 999);
    if (q !== s.shownQ) {
      // solo se agregan o quitan las piezas que cambian, para que la animacion no se reinicie
      const shown = Math.min(q, 18), extra = q - shown;
      let em = s.qEl.querySelector('em');
      const boxes = s.qEl.querySelectorAll('i');
      for (let k = boxes.length; k < shown; k++) s.qEl.insertBefore(document.createElement('i'), em);
      for (let k = boxes.length - 1; k >= shown; k--) boxes[k].remove();
      if (extra > 0) { if (!em) { em = document.createElement('em'); s.qEl.appendChild(em); } em.textContent = '+' + extra; }
      else if (em) em.remove();
      s.shownQ = q;
      s.el.classList.toggle('jam', q >= 8);
    }
  });
  const win = Math.min(simT, 3);
  mProd.textContent = simT < 1.5 ? '...' : Math.round(done.length / win);
  mWip.textContent = st.reduce((a, s) => a + s.q + s.busy, 0);
  outN.textContent = outCount;
}
let simLast = 0;
function simLoop(now) {
  if (!simRun) return;
  const dt = Math.min(.1, (now - (simLast || now)) / 1000); simLast = now;
  const sdt = dt / SIM.secPerMin;
  for (let k = 0; k < 4; k++) stepSim(sdt / 4);
  drawSim();
  requestAnimationFrame(simLoop);
}
new IntersectionObserver(([en]) => {
  if (en.isIntersecting && !simRun) { simRun = true; simLast = 0; requestAnimationFrame(simLoop); }
  else if (!en.isIntersecting) simRun = false;
}, { threshold: .15 }).observe(simEl);
resetSim();

// ---------------- Areas ----------------
const AREAS = [
  { id: 'strategy', n: 'Strategy', sub: 'Estrategia y toma de decisiones', q: '¿Qué debemos decidir?', f: ['Pensamiento estratégico', 'Resolución de problemas', 'Toma de decisiones', 'Pensamiento sistémico', 'Teoría de Restricciones', 'Gestión empresarial'] },
  { id: 'leadership', n: 'Leadership', sub: 'Liderazgo y gestión humana', q: '¿Cómo dirigimos a las personas?', f: ['Liderazgo de equipos', 'Dirección de personas', 'Comunicación', 'Gestión de supervisores', 'Resolución de conflictos', 'Capacidades directivas'] },
  { id: 'operations', n: 'Operations', sub: 'Productividad y excelencia operacional', q: '¿Cómo mejoramos el sistema?', f: ['Lean Manufacturing', 'Sistema de Producción Toyota', 'Mejora continua', 'Gestión de procesos', 'Identificación de desperdicios', 'Gestión de restricciones'] },
  { id: 'simulation', n: 'Simulation', sub: 'Simulación y experimentación', q: '¿Qué sucede cuando experimentamos?', f: ['Simuladores empresariales', 'Simulación de procesos productivos', 'Juegos de decisiones', 'Experimentos controlados', 'Escenarios de gestión', 'Aprendizaje basado en retos'] },
  { id: 'twins', n: 'Digital Twins', sub: 'Gemelos digitales y tecnologías aplicadas', q: '¿Cómo representamos y analizamos la realidad?', f: ['Representación digital de sistemas', 'Experimentación de escenarios', 'Análisis de comportamiento', 'Modelación de procesos', 'Evaluación de decisiones', 'Sistemas complejos'] }
];
// diagramas abstractos, uno por area (monocromaticos, sin iconografia literal)
const ART = {
  strategy: '<path d="M20 100h60M80 100l60-50M80 100l60 50M140 50h60M140 150h60M200 50l40-24M200 50l40 24"/><circle cx="20" cy="100" r="6" class="f"/><circle cx="240" cy="26" r="6" class="f"/>',
  leadership: '<circle cx="130" cy="100" r="14" class="f"/>' + [0, 1, 2, 3, 4, 5].map(k => { const a = k * Math.PI / 3, x = 130 + Math.cos(a) * 70, y = 100 + Math.sin(a) * 70; return `<path d="M130 100L${x.toFixed(1)} ${y.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8"/>`; }).join(''),
  operations: [0, 1, 2, 3].map(k => `<rect x="${14 + k * 62}" y="78" width="44" height="44"${k === 2 ? ' class="f"' : ''}/>${k < 3 ? `<path d="M${58 + k * 62} 100h18"/>` : ''}`).join('') + '<path d="M14 150h232" class="d"/>',
  simulation: '<path d="M20 100C80 100 90 40 150 40S230 60 250 30M20 100C80 100 100 100 150 100S230 110 250 100M20 100C80 100 90 160 150 160S230 150 250 172" /><circle cx="20" cy="100" r="6" class="f"/><circle cx="250" cy="100" r="6" class="f"/>',
  twins: [0, 1].map(s => [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${(s ? 150 : 20) + c * 30}" y="${55 + r * 30}" width="22" height="22"${s && r === 1 && c === 1 ? ' class="f"' : ''}${!s && r === 1 && c === 1 ? ' class="f"' : ''}/>`).join('')).join('')).join('') + '<path d="M118 100h24" class="d"/>'
};
const tabs = $('#areaTabs'), panel = $('#areaPanel');
AREAS.forEach((a, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab-' + a.id; b.className = 'tab';
  b.setAttribute('aria-controls', 'areaPanel');
  b.innerHTML = `<span class="mono">0${i + 1}</span><span class="exa">${a.n}</span>`;
  b.addEventListener('click', () => pickArea(a.id, true));
  tabs.appendChild(b);
});
tabs.addEventListener('keydown', e => {
  const list = $$('#areaTabs .tab'), i = list.indexOf(document.activeElement);
  if (i < 0) return;
  const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (k) { e.preventDefault(); const n = list[(i + k + list.length) % list.length]; n.focus(); n.click(); }
});
function pickArea(id, user) {
  const a = AREAS.find(x => x.id === id) || AREAS[2];
  $$('#areaTabs .tab').forEach(t => {
    const on = t.id === 'tab-' + a.id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    if (on && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: t.offsetLeft - tabs.offsetLeft - 20, behavior: user ? 'smooth' : 'auto' });
  });
  panel.setAttribute('aria-labelledby', 'tab-' + a.id);
  panel.innerHTML = `
    <div class="ap-top"><p class="lock exa">PRAXIS <i></i> ${a.n}</p><p class="ap-sub">${a.sub}</p></div>
    <svg class="ap-art" viewBox="0 0 260 200" aria-hidden="true">${ART[a.id]}</svg>
    <p class="ap-q exa">${a.q}</p>
    <ul class="ap-f">${a.f.map(x => `<li>${x}</li>`).join('')}</ul>
    <a class="b pri" href="#contacto" data-interes="${a.n}">Me interesa ${a.n}</a>`;
  panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  if (user) track('area_vista', { area: a.n });
}
pickArea('operations');

// ---------------- Formulario ----------------
const form = $('#form'), chips = $('#chips');
['Strategy', 'Leadership', 'Operations', 'Simulation', 'Digital Twins', 'Aún no sé'].forEach(n => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'chip'; b.textContent = n; b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
  chips.appendChild(b);
});
function preselect(n) {
  $$('#chips .chip').forEach(c => { if (c.textContent === n) c.setAttribute('aria-pressed', 'true'); });
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-interes]');
  if (a) preselect(a.dataset.interes);
});
const fields = { nombre: $('#fNombre'), contacto: $('#fContacto'), empresa: $('#fEmpresa'), datos: $('#fDatos') };
function setErr(input, msg) {
  const box = input.closest('.fl');
  box.classList.toggle('bad', !!msg);
  box.querySelector('.err').textContent = msg || '';
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
}
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = v => (v.replace(/[\s()+.-]/g, '').match(/^\d{7,15}$/) || false);
function validate() {
  let ok = true;
  const n = fields.nombre.value.trim(), c = fields.contacto.value.trim();
  if (n.length < 2) { setErr(fields.nombre, 'Escribe tu nombre.'); ok = false; } else setErr(fields.nombre);
  if (!isEmail(c) && !isPhone(c)) { setErr(fields.contacto, 'Escribe un correo o un número de WhatsApp válido.'); ok = false; } else setErr(fields.contacto);
  if (!fields.datos.checked) { setErr(fields.datos, 'Necesitamos tu autorización para responderte.'); ok = false; } else setErr(fields.datos);
  return ok;
}
Object.values(fields).forEach(f => f.addEventListener(f.type === 'checkbox' ? 'change' : 'blur', () => { if (form.classList.contains('tried')) validate(); }));
form.addEventListener('submit', async e => {
  e.preventDefault();
  form.classList.add('tried');
  if (!validate()) { form.querySelector('[aria-invalid="true"]').focus(); return; }
  const interes = $$('#chips .chip[aria-pressed="true"]').map(c => c.textContent);
  const data = { nombre: fields.nombre.value.trim(), contacto: fields.contacto.value.trim(), empresa: fields.empresa.value.trim(), interes: interes.join(', '), autorizacion_datos: 'sí' };
  const msg = `Hola PRAXIS, quiero agendar una visita.\nNombre: ${data.nombre}\nContacto: ${data.contacto}` + (data.empresa ? `\nEmpresa: ${data.empresa}` : '') + (data.interes ? `\nMe interesa: ${data.interes}` : '');
  const btn = form.querySelector('[type=submit]'); btn.disabled = true;
  const res = $('#formOk');
  try {
    let how;
    if (CFG.formEndpoint) {
      const r = await fetch(CFG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error('envio');
      how = 'form';
    } else if (waReady) {
      open(waLink(msg), '_blank', 'noopener'); how = 'wa';
    } else if (CFG.correo) {
      location.href = `mailto:${CFG.correo}?subject=${encodeURIComponent('Visita a PRAXIS')}&body=${encodeURIComponent(msg)}`; how = 'mail';
    } else how = 'none';
    track('contacto_formulario', { via: how, interes: data.interes });
    if (how === 'none') { toast('El formulario está listo, pero falta configurar a dónde se envía.'); btn.disabled = false; return; }
    res.querySelector('p').textContent = how === 'form'
      ? `Gracias, ${data.nombre.split(' ')[0]}. Recibimos tu solicitud y te vamos a contactar para coordinar la visita.`
      : `Listo, ${data.nombre.split(' ')[0]}. Abrimos tu mensaje para que lo envíes; así nos llega con todos tus datos.`;
    form.hidden = true; res.hidden = false; res.focus();
  } catch (err) {
    toast('No pudimos enviar el formulario. Intenta de nuevo o escríbenos por WhatsApp.');
    btn.disabled = false;
  }
});
$('#formAgain').addEventListener('click', () => { form.reset(); $$('#chips .chip').forEach(c => c.setAttribute('aria-pressed', 'false')); form.classList.remove('tried'); form.querySelector('[type=submit]').disabled = false; form.hidden = false; $('#formOk').hidden = true; fields.nombre.focus(); });

// ---------------- Politica de datos ----------------
const dlg = $('#politica');
const pend = v => v ? v : '[pendiente]';
$$('[data-cfg]').forEach(el => { el.textContent = pend(CFG[el.dataset.cfg]); });
$$('[data-open-politica]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }));
$('#politicaClose').addEventListener('click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open'));
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

// ---------------- Pie de pagina ----------------
$('#year').textContent = new Date().getFullYear();
const fc = $('#footContact');
if (CFG.correo) { const a = document.createElement('a'); a.href = 'mailto:' + CFG.correo; a.textContent = CFG.correo; fc.appendChild(a); }
if (CFG.direccion || CFG.ciudad) { const s = document.createElement('span'); s.textContent = [CFG.direccion, CFG.ciudad].filter(Boolean).join(', '); fc.appendChild(s); }

// el boton flotante se oculta cuando el pie (que ya tiene WhatsApp) esta a la vista
new IntersectionObserver(([en]) => $('#waFab').classList.toggle('away', en.isIntersecting), { threshold: .2 }).observe($('footer'));
