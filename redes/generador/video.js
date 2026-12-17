// Videos verticales 1080x1920 con la marca ALGORIXIS INNOVA (Reels, TikTok, Shorts).
// Uso: node video.js videos.json carpeta_salida   (requiere ffmpeg)
// videos.json: [{f:"2026-12-18T17:00", tag:"Pilar", title:"...", slides:[["Título (*resaltado*)","bajada"], ...]}]
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path'); const os = require('os'); const { execFileSync } = require('child_process');
const M = require('./marca');
const vids = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3] || 'videos';
const DUR = 3, FADE = 0.5;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const v of vids) {
    const base = `${v.f.slice(0,10)}-${v.f.slice(11,13)}${v.f.slice(14,16)}`;
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vid-'));
    const n = v.slides.length;
    for (let i = 0; i < n; i++) {
      const [t, s] = v.slides[i]; const largo = M.plano(t).length;
      await p.setContent(M.pagina(1080, 1920, `
        ${M.encabezado(220, 96)}
        <div style="position:absolute;left:90px;right:90px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
          <div>${M.etiqueta(v.tag, 34)}</div>
          <div style="margin-top:56px;font-family:'Playfair Display',serif;font-weight:700;font-size:${largo > 44 ? 92 : 112}px;line-height:1.08;letter-spacing:-1px">${M.resaltar(t)}</div>
          ${s ? `<div style="margin-top:50px;font-size:54px;line-height:1.35;color:${i === n - 1 ? M.C.accent2 : M.C.text2};font-weight:${i === n - 1 ? 700 : 500}">${M.esc(s)}</div>` : ''}</div>
        <div style="position:absolute;left:90px;right:90px;bottom:400px;height:8px;border-radius:4px;background:${M.C.border2}"><div style="width:${Math.round((i+1)/n*100)}%;height:8px;border-radius:4px;background:${M.C.accent}"></div></div>
        ${M.pie(230, 30)}`), { waitUntil: 'networkidle' });
      await M.listo(p);
      await p.screenshot({ path: `${tmp}/s${i}.png` });
    }
    const args = ['-y'];
    for (let i = 0; i < n; i++) args.push('-loop', '1', '-t', String(DUR + FADE), '-i', `${tmp}/s${i}.png`);
    args.push('-f', 'lavfi', '-t', String(n * DUR + FADE), '-i', 'anullsrc=r=44100:cl=stereo');
    let fc = '', prev = '[0:v]';
    for (let i = 1; i < n; i++) { const o = i === n - 1 ? '[v]' : `[x${i}]`; fc += `${prev}[${i}:v]xfade=transition=fade:duration=${FADE}:offset=${i*DUR}${o};`; prev = o; }
    fc += '[v]format=yuv420p[vf]';
    args.push('-filter_complex', fc, '-map', '[vf]', '-map', `${n}:a`, '-r', '30', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-c:a', 'aac', '-b:a', '64k', '-shortest', '-movflags', '+faststart', `${out}/${base}.mp4`);
    execFileSync('ffmpeg', args, { stdio: 'ignore' });
    execFileSync('ffmpeg', ['-y', '-i', `${tmp}/s0.png`, '-q:v', '3', `${out}/${base}-portada.jpg`], { stdio: 'ignore' });
    fs.rmSync(tmp, { recursive: true });
    console.log('ok', base);
  }
  await b.close();
})();
