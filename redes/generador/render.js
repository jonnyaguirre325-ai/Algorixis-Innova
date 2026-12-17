const { chromium } = require('playwright');
const fs = require('fs');
const posts = JSON.parse(fs.readFileSync(process.argv[2] || (__dirname + '/posts.json'), 'utf8'));
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const temas = {
  'IA para pymes': ['#0c2a4a', '#22d3ee'], 'Calidad ISO': ['#0c4a6e', '#38bdf8'], 'Humor de oficina': ['#1e1b4b', '#fbbf24'],
  'Antes y después': ['#0f3b3a', '#2dd4bf'], 'Detrás de escena': ['#1f2937', '#22d3ee'], 'Diagnóstico gratis': ['#0891b2', '#ffffff'],
  'Pregunta': ['#312e81', '#a5b4fc'], 'Rubros': ['#0c4a6e', '#fbbf24'], 'Tips': ['#14532d', '#86efac'], 'Felices fiestas': ['#7f1d1d', '#fde68a'],
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  fs.mkdirSync((process.argv[3] || (__dirname + '/img')), { recursive: true });
  for (let i = 0; i < posts.length; i++) {
    const q = posts[i]; const [bg, ac] = temas[q.tag] || ['#0c2a4a', '#22d3ee'];
    await p.setContent(`<html><body style="margin:0;width:1080px;height:1350px;background:${bg};font-family:'Segoe UI',system-ui,sans-serif;color:#fff;position:relative;overflow:hidden">
      <div style="position:absolute;right:-180px;top:-180px;width:620px;height:620px;border-radius:50%;border:70px solid ${ac};opacity:.13"></div>
      <div style="position:absolute;left:-120px;bottom:160px;width:300px;height:300px;border-radius:50%;background:${ac};opacity:.07"></div>
      <div style="position:absolute;left:90px;top:110px;display:inline-block;padding:14px 28px;border-radius:40px;border:3px solid ${ac};color:${ac};font-size:34px;font-weight:700;letter-spacing:1px;text-transform:uppercase">${esc(q.tag)}</div>
      <div style="position:absolute;left:90px;right:90px;top:330px;font-size:${q.t.length>42?84:100}px;line-height:1.08;font-weight:800;letter-spacing:-1.5px">${esc(q.t)}</div>
      <div style="position:absolute;left:90px;right:90px;bottom:300px;font-size:46px;line-height:1.3;color:${ac === '#ffffff' ? '#e0f7fb' : ac};font-weight:600">${esc(q.s)}</div>
      <div style="position:absolute;left:90px;right:90px;bottom:90px;display:flex;justify-content:space-between;align-items:center;border-top:3px solid rgba(255,255,255,.25);padding-top:40px">
        <span style="font-size:38px;font-weight:800;letter-spacing:2px;white-space:nowrap">ALGORIXIS <span style="color:${ac}">INNOVA</span></span>
        <span style="font-size:27px;opacity:.85;white-space:nowrap">Tucumán · algorixis-innova.netlify.app</span></div>
    </body></html>`);
    await p.screenshot({ path: `${process.argv[3] || (__dirname + '/img')}/${q.f.slice(0,10)}-${q.f.slice(11,13)}${q.f.slice(14,16)}.png` });
  }
  await b.close();
})();
