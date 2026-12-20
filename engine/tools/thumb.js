// Render a work's YouTube thumbnail (1280x720 PNG) with the engine itself.
// usage: node engine/tools/thumb.js works/NNN-xxx [out.png]
//   uses engine/src/thumb.js + <work>/thumb.js (THUMB function) on top of <work>/index.html
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const work = path.resolve(process.argv[2]), out = process.argv[3] || path.join(work, 'build', 'thumb.png');
  const root = path.resolve(__dirname, '..', '..');
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', e => console.error('PAGEERR', e.message));
  await p.goto('file://' + path.join(work, 'index.html')); await p.waitForTimeout(1200);
  await p.addScriptTag({ content: fs.readFileSync(path.join(root, 'engine', 'src', 'thumb.js'), 'utf8') });
  const wt = path.join(work, 'thumb.js'); if (fs.existsSync(wt)) await p.addScriptTag({ content: fs.readFileSync(wt, 'utf8') });
  await p.evaluate(() => { const t = [...new Set(Array.from(document.scripts).map(s => s.textContent).join('').match(/[^\x00-\x7f]/g) || [])].join('');
    return Promise.all([16, 24, 32, 40, 44, 48, 56].map(s => document.fonts.load(s + 'px "DotGothic16"', t))).then(() => _tc.clear()); });
  const url = await p.evaluate(() => { const tc = drawThumb(0), [o, x] = mk(1280, 720); x.imageSmoothingEnabled = false; x.drawImage(tc, 0, 0, 1280, 720); return o.toDataURL('image/png'); });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
  console.log(out, fs.statSync(out).size);
  // vertical version for the Short (1080x1920)
  const urlT = await p.evaluate(() => { const tc = drawThumbTall(0), [o, x] = mk(1080, 1920); x.imageSmoothingEnabled = false; x.drawImage(tc, 0, 0, 1080, 1920); return o.toDataURL('image/png'); });
  const outT = out.replace(/\.png$/, '_tall.png'); fs.writeFileSync(outT, Buffer.from(urlT.split(',')[1], 'base64'));
  console.log(outT, fs.statSync(outT).size);
  // Muse 連絡44: a second thumbnail with another composition (THUMB_B in <work>/thumb.js) -> build/thumb_b.png (+ _tall)
  if (await p.evaluate(() => typeof THUMB_B === 'function')) {
    const [ub, ubt] = await p.evaluate(() => { const A = THUMB; THUMB = THUMB_B; const tc = drawThumb(0), [o, x] = mk(1280, 720); x.imageSmoothingEnabled = false; x.drawImage(tc, 0, 0, 1280, 720); const tt = drawThumbTall(0), [o2, x2] = mk(1080, 1920); x2.imageSmoothingEnabled = false; x2.drawImage(tt, 0, 0, 1080, 1920); THUMB = A; return [o.toDataURL('image/png'), o2.toDataURL('image/png')]; });
    const outB = out.replace(/\.png$/, '_b.png'); fs.writeFileSync(outB, Buffer.from(ub.split(',')[1], 'base64')); fs.writeFileSync(outB.replace(/\.png$/, '_tall.png'), Buffer.from(ubt.split(',')[1], 'base64')); console.log(outB);
  }
  await b.close();
})();
