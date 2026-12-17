// Plantilla de marca ALGORIXIS INNOVA (mismos colores y letras que algorixis-innova.netlify.app)
const fs = require('fs');
const logo = 'data:image/png;base64,' + fs.readFileSync(__dirname + '/marca/logo.png').toString('base64');
const C = { bg: '#0a0e14', bg3: '#131a24', border: '#1e2836', border2: '#2a3648', text: '#e8ecf1', text2: '#9aa7b8', text3: '#6b7a8f', accent: '#f59e0b', accent2: '#fbbf24', teal: '#22d3ee' };
const WHATSAPP = '381 341-4585';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// *palabra* se pinta en dorado; si no hay marcas, se pinta la última palabra del título
function resaltar(t) {
  let h = esc(t);
  if (h.includes('*')) return h.replace(/\*([^*]+)\*/g, `<span style="color:${C.accent}">$1</span>`);
  const m = h.match(/^(.*?)([\p{L}\p{N}][\p{L}\p{N}\-]*)([^\p{L}\p{N}]*)$/u);
  return m ? `${m[1]}<span style="color:${C.accent}">${m[2]}</span>${m[3]}` : h;
}
const plano = s => String(s).replace(/\*/g, '');
function pagina(w, h, cuerpo) {
  return `<html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet"></head>
  <body style="margin:0;width:${w}px;height:${h}px;background:${C.bg};font-family:Inter,system-ui,sans-serif;color:${C.text};position:relative;overflow:hidden">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 45% at 0% 8%, rgba(245,158,11,.38), transparent 70%),radial-gradient(ellipse 60% 45% at 100% 95%, rgba(14,116,144,.40), transparent 70%)"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:72px 72px"></div>
  ${[[0.18,0.22],[0.72,0.12],[0.86,0.4],[0.12,0.62],[0.64,0.7],[0.4,0.9]].map(([x,y])=>`<div style="position:absolute;left:${x*w}px;top:${y*h}px;width:7px;height:7px;border-radius:50%;background:${C.accent2};box-shadow:0 0 14px ${C.accent}"></div>`).join('')}
  ${cuerpo}</body></html>`;
}
function encabezado(top, size) {
  return `<div style="position:absolute;left:90px;top:${top}px;display:flex;align-items:center;gap:22px">
    <img src="${logo}" style="height:${size}px">
    <span style="font-size:${size*0.42}px;font-weight:700;letter-spacing:1px">ALGORIXIS <span style="color:${C.accent}">INNOVA</span></span></div>`;
}
function etiqueta(t, size) {
  return `<span style="display:inline-block;padding:${size*0.45}px ${size}px;border-radius:999px;border:2px solid ${C.border2};background:rgba(19,26,36,.85);color:${C.text2};font-size:${size}px;font-weight:500">${esc(t)}</span>`;
}
function pie(bottom, size) {
  return `<div style="position:absolute;left:90px;right:90px;bottom:${bottom}px;display:flex;justify-content:space-between;align-items:center;border-top:2px solid ${C.border};padding-top:${size*1.2}px">
    <span style="font-family:'JetBrains Mono',monospace;font-size:${size*0.75}px;color:${C.text3};white-space:nowrap">algorixis-innova.netlify.app</span>
    <span style="background:${C.accent};color:${C.bg};font-weight:700;font-size:${size}px;padding:${size*0.5}px ${size*1.1}px;border-radius:999px;white-space:nowrap">📲 WhatsApp ${WHATSAPP}</span></div>`;
}
async function listo(p) { await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); }
module.exports = { C, esc, resaltar, plano, pagina, encabezado, etiqueta, pie, listo, WHATSAPP };
