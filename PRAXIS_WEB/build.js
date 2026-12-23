// Arma PRAXIS_WEB/index.html (un solo archivo) a partir de src/: template.html, hero.js, page.js y config.json.
// Incrusta las fuentes en base64, los SVG oficiales del logo, el favicon y las ilustraciones de los formatos.
// Uso: node PRAXIS_WEB/build.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', 'PRAXIS_MANUAL_DE_MARCA');
const fonts = path.join(ROOT, '_fuente', 'fonts');
const logos = path.join(ROOT, '02_Etapa_2_Identidad_Visual', 'logotipo_v1', 'svg');

const b64 = f => fs.readFileSync(f).toString('base64');
const svgUri = f => 'data:image/svg+xml;base64,' + b64(path.join(logos, f));
const artUri = s => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');

// Ilustraciones monocromaticas para Lab, Simulation y Academy (sin fotos: se reemplazan por fotos reales cuando existan).
const frame = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150"><rect width="240" height="150" fill="#161617"/>${inner}</svg>`;
let lab = '';
for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
  const on = (r * 7 + c) % 5 === 0 || (r === 2 && c > 2);
  lab += `<rect x="${24 + c * 28}" y="${22 + r * 28}" width="20" height="20" fill="${on ? '#F3F3F0' : 'none'}" stroke="#8C8E90" stroke-width="1"/>`;
}
const sim = frame(`<g fill="none" stroke="#8C8E90" stroke-width="1.2"><path d="M24 75h50M74 75l40-36M74 75l40 36M114 39h40M114 111h40M154 39l34-18M154 39l34 18M154 111l34 18"/></g><g fill="#F3F3F0"><circle cx="24" cy="75" r="5"/><circle cx="114" cy="39" r="4"/><circle cx="114" cy="111" r="4"/><circle cx="188" cy="21" r="4"/><circle cx="188" cy="57" r="4"/><circle cx="188" cy="129" r="6"/></g><path d="M200 10 L120 150" stroke="#fff" stroke-width=".8" opacity=".6"/>`);
let aca = '';
[34, 52, 70, 88, 106].forEach((h, i) => { aca += `<rect x="${32 + i * 36}" y="${128 - h}" width="22" height="${h}" fill="${i === 4 ? '#F3F3F0' : '#3A3A3C'}"/>`; });
aca += '<path d="M24 128h192" stroke="#8C8E90" stroke-width="1"/>';

// configuracion editable (src/config.json): se omiten las claves de ayuda que empiezan por "_"
const cfgRaw = JSON.parse(fs.readFileSync(path.join(__dirname, 'src', 'config.json'), 'utf8'));
const cfg = Object.fromEntries(Object.entries(cfgRaw).filter(([k]) => !k.startsWith('_')));
const safe = o => JSON.stringify(o).replace(/</g, '\\u003c');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// favicon: la X oficial sobre un cuadro negro carbon
const xsvg = fs.readFileSync(path.join(logos, 'PRAXIS_X_negativo.svg'), 'utf8');
const xg = xsvg.slice(xsvg.indexOf('<g'), xsvg.lastIndexOf('</svg>'));
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 252.48 252.48"><rect x="-12" y="-12" width="252.48" height="252.48" rx="44" fill="#111111"/><g transform="translate(114.24 114.24) scale(.82) translate(-114.24 -114.24)">${xg}</g></svg>`;

// icono de chat (monocromo) para los botones de WhatsApp
const ICON_WA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 19.8l1.1-3.9A8.5 8.5 0 1 1 8.4 19z"/><path d="M9 8.2c.2-.5.5-.6.9-.6h.4c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.5 2.1 2.7 2.7l.6-.5c.2-.1.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.4c0 .4-.1.7-.6.9-.6.3-1.5.4-2.6-.1a9 9 0 0 1-4.3-4.3c-.5-1.1-.4-2 .0-2.6z" fill="currentColor" stroke="none"/></svg>';

const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: 'PRAXIS', alternateName: 'PRAXIS Fábrica de Aprendizaje', description: 'Fábrica de aprendizaje experiencial para empresarios, gerentes, directivos, supervisores y líderes de organizaciones.' };
if (cfg.sitio) ld.url = cfg.sitio;
if (cfg.correo) ld.email = cfg.correo;
let headExtra = '';
if (cfg.sitio) headExtra += `<link rel="canonical" href="${esc(cfg.sitio)}">\n<meta property="og:url" content="${esc(cfg.sitio)}">`;

const map = {
  CONFIG_JSON: safe(cfg),
  JSON_LD: safe(ld),
  HEAD_EXTRA: headExtra,
  FAVICON: 'data:image/svg+xml;base64,' + Buffer.from(fav).toString('base64'),
  ICON_WA,
  JS_HERO: fs.readFileSync(path.join(__dirname, 'src', 'hero.js'), 'utf8'),
  JS_PAGE: fs.readFileSync(path.join(__dirname, 'src', 'page.js'), 'utf8'),
  JS_GAME: fs.readFileSync(path.join(__dirname, 'src', 'game.js'), 'utf8'),
  FONT_LEXEND_300: b64(path.join(fonts, 'lexend-latin-300-normal.woff2')),
  FONT_LEXEND_500: b64(path.join(fonts, 'lexend-latin-500-normal.woff2')),
  FONT_MONO_400: b64(path.join(fonts, 'ibm-plex-mono-latin-400-normal.woff2')),
  FONT_LEXEND_400: b64(path.join(fonts, 'lexend-latin-400-normal.woff2')),
  FONT_EXA_300: b64(path.join(fonts, 'lexend-exa-latin-300-normal.woff2')),
  FONT_EXA_400: b64(path.join(fonts, 'lexend-exa-latin-400-normal.woff2')),
  FONT_EXA_500: b64(path.join(fonts, 'lexend-exa-latin-500-normal.woff2')),
  SVG_LOGO: svgUri('PRAXIS_logo_negativo.svg'),
  SVG_WORDMARK: svgUri('PRAXIS_sin_descriptor_negativo.svg'),
  ART_LAB: artUri(frame(lab)),
  ART_SIM: artUri(sim),
  ART_ACA: artUri(frame(aca)),
};
let html = fs.readFileSync(path.join(__dirname, 'src', 'template.html'), 'utf8');
html = html.replace(/\{\{([A-Z_0-9]+)\}\}/g, (m, k) => { if (!(k in map)) throw new Error('Falta ' + k); return map[k]; });
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('index.html', (html.length / 1024).toFixed(0), 'KB');
