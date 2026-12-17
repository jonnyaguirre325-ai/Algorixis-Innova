// Genera videos verticales (1080x1920) para Reels, TikTok y Shorts.
// Uso: node video.js videos.json carpeta_salida
// videos.json: [{f:"2026-12-18T17:00", tag:"Pilar", title:"...", slides:[["Título","subtítulo"], ...]}]
// Requiere ffmpeg. Cada placa dura 3 s, con fundido entre placas.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const vids = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3] || 'videos';
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const temas = {
  'IA para pymes': ['#0c2a4a', '#22d3ee'], 'Calidad ISO': ['#0c4a6e', '#38bdf8'], 'Humor de oficina': ['#1e1b4b', '#fbbf24'],
  'Antes y después': ['#0f3b3a', '#2dd4bf'], 'Detrás de escena': ['#1f2937', '#22d3ee'], 'Diagnóstico gratis': ['#0891b2', '#ffffff'],
  'Pregunta': ['#312e81', '#a5b4fc'], 'Rubros': ['#0c4a6e', '#fbbf24'], 'Tips': ['#14532d', '#86efac'], 'Felices fiestas': ['#7f1d1d', '#fde68a'],
};
const DUR = 3, FADE = 0.5;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const v of vids) {
    const [bg, ac] = temas[v.tag] || ['#0c2a4a', '#22d3ee'];
    const base = `${v.f.slice(0,10)}-${v.f.slice(11,13)}${v.f.slice(14,16)}`;
    const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'vid-'));
    const n = v.slides.length;
    for (let i = 0; i < n; i++) {
      const [t, s] = v.slides[i]; const last = i === n - 1;
      await p.setContent(`<html><body style="margin:0;width:1080px;height:1920px;background:${bg};font-family:'Segoe UI',system-ui,sans-serif;color:#fff;position:relative;overflow:hidden">
        <div style="position:absolute;right:-220px;top:-160px;width:760px;height:760px;border-radius:50%;border:80px solid ${ac};opacity:.13"></div>
        <div style="position:absolute;left:-140px;bottom:340px;width:380px;height:380px;border-radius:50%;background:${ac};opacity:.07"></div>
        <div style="position:absolute;left:90px;top:250px;display:inline-block;padding:16px 32px;border-radius:44px;border:3px solid ${ac};color:${ac};font-size:38px;font-weight:700;letter-spacing:1px;text-transform:uppercase">${esc(v.tag)}</div>
        <div style="position:absolute;left:90px;right:90px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
          <div style="font-size:${t.length>40?92:110}px;line-height:1.1;font-weight:800;letter-spacing:-1.5px">${esc(t)}</div>
          <div style="margin-top:56px;font-size:${last?58:54}px;line-height:1.3;color:${ac==='#ffffff'?'#e0f7fb':ac};font-weight:700">${esc(s)}</div></div>
        <div style="position:absolute;left:90px;right:90px;bottom:300px;height:10px;border-radius:5px;background:rgba(255,255,255,.18)"><div style="width:${Math.round((i+1)/n*100)}%;height:10px;border-radius:5px;background:${ac}"></div></div>
        <div style="position:absolute;left:90px;right:90px;bottom:170px;display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:44px;font-weight:800;letter-spacing:2px;white-space:nowrap">ALGORIXIS <span style="color:${ac}">INNOVA</span></span>
          <span style="font-size:32px;opacity:.9;white-space:nowrap">📲 381 341-4585</span></div>
      </body></html>`);
      await p.screenshot({ path: `${tmp}/s${i}.png` });
    }
    const args = ['-y'];
    for (let i = 0; i < n; i++) args.push('-loop', '1', '-t', String(DUR + FADE), '-i', `${tmp}/s${i}.png`);
    args.push('-f', 'lavfi', '-t', String(n * DUR + FADE), '-i', 'anullsrc=r=44100:cl=stereo');
    let fc = '', prev = '[0:v]';
    for (let i = 1; i < n; i++) { const o = i === n - 1 ? '[v]' : `[x${i}]`; fc += `${prev}[${i}:v]xfade=transition=fade:duration=${FADE}:offset=${i*DUR}${o};`; prev = o; }
    fc += `[v]format=yuv420p[vf]`;
    args.push('-filter_complex', fc, '-map', '[vf]', '-map', `${n}:a`, '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-c:a', 'aac', '-b:a', '64k', '-shortest', '-movflags', '+faststart', `${out}/${base}.mp4`);
    execFileSync('ffmpeg', args, { stdio: 'ignore' });
    execFileSync('ffmpeg', ['-y', '-i', `${tmp}/s0.png`, '-q:v', '3', `${out}/${base}-portada.jpg`], { stdio: 'ignore' });
    fs.rmSync(tmp, { recursive: true });
    console.log('ok', base);
  }
  await b.close();
})();
