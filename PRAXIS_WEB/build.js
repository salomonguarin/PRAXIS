// Arma PRAXIS_WEB/index.html (un solo archivo) a partir de src/template.html:
// incrusta las fuentes Lexend en base64, los SVG oficiales del logo y las ilustraciones de las tarjetas.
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

const map = {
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
