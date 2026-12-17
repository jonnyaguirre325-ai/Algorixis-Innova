// Imágenes 1080x1350 con la marca ALGORIXIS INNOVA. Uso: node render.js semana.json carpeta_salida
// semana.json: [{f:"2026-12-18T09:00", tag:"Pilar", t:"Título (usar *palabra* para resaltar)", s:"bajada", x:"texto del post"}]
const { chromium } = require('playwright');
const fs = require('fs');
const M = require('./marca');
const posts = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3] || 'img';
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const q of posts) {
    const largo = M.plano(q.t).length;
    await p.setContent(M.pagina(1080, 1350, `
      ${M.encabezado(80, 84)}
      <div style="position:absolute;left:90px;right:90px;top:250px">${M.etiqueta(q.tag, 30)}
        <div style="margin-top:46px;font-family:'Playfair Display',serif;font-weight:700;font-size:${largo > 48 ? 78 : largo > 30 ? 92 : 108}px;line-height:1.08;letter-spacing:-1px">${M.resaltar(q.t)}</div>
        <div style="margin-top:40px;font-size:42px;line-height:1.4;color:${M.C.text2}">${M.esc(q.s)}</div></div>
      ${M.pie(80, 30)}`), { waitUntil: 'networkidle' });
    await M.listo(p);
    await p.screenshot({ path: `${out}/${q.f.slice(0,10)}-${q.f.slice(11,13)}${q.f.slice(14,16)}.png` });
  }
  await b.close();
})();
