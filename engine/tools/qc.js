// 書き出し前の自動チェック（2026-11-12）
// usage: node engine/tools/qc.js works/<id>/index.html [out_dir]
//  - 動きの少ない区間：1秒ごとのコマを比べ、場面の絵（字幕ウィンドウより上）がほとんど変わらない時間が 6 秒以上続く所
//  - 色の偏り：場面の絵の大半（55%以上）が同じ1色の所（のっぺり・暗すぎ）
//  - 字幕の窓に隠れる文字・上で切れる文字：場面に描いた文字（TX / bigCap / textSpr）の位置から自動で判定
//  - 黒い画面：ほぼ真っ黒なコマが 2 秒以上続く所（タイトル前の暗転・意図した黒は目で確かめて OK にする）
// 引っかかった時刻の横長コマを out_dir/qc_*.png に書き出す。0 件なら「OK」。
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const [html, outDir] = process.argv.slice(2); if (outDir) fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.error('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(html)); await p.waitForTimeout(1200);
  let res = await p.evaluate(async () => {
    window.__sizeLog = new Set(); _tc.clear(); await window.__prep(); const ls = TL.scenes.flatMap(s => s.lines.map(l => s.start + l.se)); const end = Math.min(TL.total, Math.max(...ls) + 2);
    const [sc, sx] = mk(160, 90); sx.imageSmoothingEnabled = true; const out = [];
    for (let T = 0.5; T < end; T += 0.5) {
      const f = composeFrame('wide', T); sx.clearRect(0, 0, 160, 90); sx.drawImage(f, 0, 0, 160, 90);
      const d = sx.getImageData(0, 0, 160, 62).data; // the picture above the dialog window
      const hist = new Map(); let lum = 0;
      for (let i = 0; i < d.length; i += 4) { const k = (d[i] >> 5) * 64 + (d[i + 1] >> 5) * 8 + (d[i + 2] >> 5); hist.set(k, (hist.get(k) || 0) + 1); lum += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; }
      const n = d.length / 4, top = Math.max(...hist.values()) / n;
      out.push({ T: +T.toFixed(1), sc: TL.scenes[sceneAt(T)].sc.name, px: Array.from(d.filter((_, i) => i % 16 === 0)), top, lum: lum / n, hid: (window.__hiddenTxt || []).length, uo: (window.__uiOverTxt || []).length });
    }
    // end card (Muse 連絡35): the final scene must carry the おわり card, and the source line must keep the 4% side margins of 連絡20
    let endc = null; if (typeof SHORT === 'undefined' || !SHORT) { const cr = workCredit(), w16 = textSpr(cr, 16, C.uiB).width, w12 = textSpr(cr, 12, C.uiB).width, k = Math.max(cr.indexOf('「'), 1); const mw = w16 + 24 <= W - 8 ? w16 : w12 + 16 <= W - 8 ? w12 : Math.max(textSpr(cr.slice(0, k), 12, C.uiB).width, textSpr(cr.slice(k), 12, C.uiB).width); endc = { ending: TL.scenes.some(s => s.sc.ending), cr, mw, lim: Math.floor(W * 0.92) }; }
    return { out, endc, sizes: Array.from(window.__sizeLog || []) };
  });
  const issues = [], endc = res.endc, sizes = res.sizes || []; res = res.out;
  if (endc && !endc.ending) issues.push(['おわりカードがない（最後の場面に ending と S.tEnd を）', 0, 0, '-']);
  if (endc && endc.mw > endc.lim) issues.push([`エンドカードの出典が左右4%の余白を超える（${endc.mw}px > ${endc.lim}px）「${endc.cr}」`, 0, 0, '-']);
  // motion: consecutive near-identical samples
  let run = [];
  for (let i = 1; i < res.length; i++) {
    const a = res[i - 1].px, c = res[i].px; let diff = 0; for (let k = 0; k < a.length; k++) diff += Math.abs(a[k] - c[k]); diff /= a.length;
    if (diff < 1.2 && res[i].sc === res[i - 1].sc) { if (!run.length) run.push(res[i - 1]); run.push(res[i]); } else { if (run.length >= 13) issues.push(['動きが少ない', run[0].T, run[run.length - 1].T, run[0].sc]); run = []; }
  }
  if (run.length >= 13) issues.push(['動きが少ない', run[0].T, run[run.length - 1].T, run[0].sc]);
  // colour dominance & black
  const flag = (cond, label, minLen) => { let r = []; for (const x of res) { if (cond(x)) r.push(x); else { if (r.length >= minLen) issues.push([label, r[0].T, r[r.length - 1].T, r[0].sc]); r = []; } } if (r.length >= minLen) issues.push([label, r[0].T, r[r.length - 1].T, r[0].sc]); };
  flag(x => x.top > 0.55 && x.lum >= 12, '同じ色が大半', 6);
  flag(x => x.lum < 12, 'ほぼ真っ黒', 4);
  flag(x => x.hid > 0, '文字が字幕の窓に隠れる／上で切れる', 1);
  flag(x => x.uo > 0, '文字が日付カード・札の裏に隠れる', 0.5); // 連絡124
  for (const [k, a, z, s] of issues) console.log(`${k}\t${a}〜${z}秒\t${s}`);
  if (sizes.length) console.log(`参考：16/32px 以外の文字 ${sizes.length} 種（連絡92。場面に描く文字なら 16/32px に直す）\n  ` + sizes.slice(0, 20).join('\n  '));
  if (outDir) for (const [k, a, , s] of issues) { // hidden text is outlined in red on the saved frame
    const u = await p.evaluate(T => { const f = composeFrame('wide', T), x = f.getContext('2d'), S = TL.scenes[sceneAt(T)], wd = S.sc.wideDY, dy = wd == null ? WIDE_DY : Math.round(typeof wd === 'function' ? wd(T - S.start, S) : wd); x.strokeStyle = '#ff2020'; x.lineWidth = 3; for (const r of [...(window.__hiddenTxt || []), ...(window.__uiOverTxt || [])]) x.strokeRect(r[0] * 2, (r[1] - dy) * 2, (r[2] - r[0]) * 2, (r[3] - r[1]) * 2); return f.toDataURL(); }, a);
    fs.writeFileSync(path.join(outDir, `${k.startsWith('文字') ? 'hid' : 'qc'}_${a}.png`), Buffer.from(u.split(',')[1], 'base64')); }
  { // 連絡92: export_video.js refuses a wide export unless this file says the same index.html passed (no hidden / covered text)
    const txt = issues.filter(x => x[0].startsWith('文字') || x[0].includes('エンドカード') || x[0].includes('おわりカード')).length, h = require('crypto').createHash('sha1').update(fs.readFileSync(html)).digest('hex');
    const ok = path.join(path.dirname(html), 'build', 'qc_ok.json'); fs.mkdirSync(path.dirname(ok), { recursive: true });
    if (!txt) fs.writeFileSync(ok, JSON.stringify({ html: path.basename(html), sha1: h, at: new Date().toISOString(), other_issues: issues.length }, null, 1)); else if (fs.existsSync(ok)) fs.unlinkSync(ok);
    console.log(txt ? `QC: 文字の問題 ${txt} 件 → 書き出し不可（直してから qc.js をもう一度）` : 'QC: 文字の問題なし → build/qc_ok.json を書きました'); }
  console.log(issues.length ? `QC: ${issues.length} 件（画像で確かめ、意図どおりなら OK、そうでなければ直す）` : 'QC: OK');
  await b.close();
})();
