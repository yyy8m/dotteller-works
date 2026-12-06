/* ---- acting library (Muse 連絡33-1, 2026-12-06): named expressions + poses + small motions, shared by every work ----
   A character "acts" through a preset instead of each scene hand-tuning expr/arm/frame offsets.
   act(name, t, t0, o) -> { f, arm, expr, pose, dx, dy, flip, mark }   (pure: no drawing)
     name: 'idle' 待機 | 'walk' 歩く | 'run' 走る | 'surprise' 驚く | 'fear' 怯える | 'cry' 泣く | 'sad' うつむく
           'angry' 怒る | 'look' 見回す | 'nod' うなずく | 'point' 指さす | 'call' 呼びかける | 'think' 考える | 'flinch' のけぞる
     t: scene time, t0: when the action starts (motions that "happen once" key off it), o: { seed, flip, vx }
   actMark(c, x, y, a, t) draws the preset's mark above the head (！ ？ 汗 ふるえ線 …).
   actFig(c, st, x, y, t, name, o) draws a modern figure (modFig, kiroku kit) with the preset; o.t0, o.s, o.flip, o.k, o.noMark.
   Use it first for any new scene; hand-tuned poses only where no preset fits. */
const ACT_NAMES = ['idle', 'walk', 'run', 'surprise', 'fear', 'cry', 'sad', 'angry', 'look', 'nod', 'point', 'call', 'think', 'flinch'];
function actBlink(t, seed) { const p = (t + (seed || 0) * 1.37) % 3.3; return p < 0.12 ? 2 : 0; }
function act(name, t, t0 = 0, o = {}) {
  const u = Math.max(0, t - t0), sd = o.seed || 0, a = { f: -1, arm: null, expr: 'normal', pose: 'stand', dx: 0, dy: 0, flip: !!o.flip, mark: null, blink: actBlink(t, sd) };
  const breath = Math.floor((t + sd) / 1.6) % 2; // 1 px rise every other 1.6 s: never a frozen frame
  switch (name) {
    case 'walk': a.f = Math.floor(u * 6) & 3; a.dx = (o.vx || 0) * u; break;
    case 'run': a.f = Math.floor(u * 11) & 3; a.dx = (o.vx || 0) * u; a.dy = -(Math.floor(u * 11) & 1); break;
    case 'surprise': a.expr = 'shock'; a.arm = u < 1.2 ? 'up' : null; a.dx = u < 0.25 ? -Math.round(u * 12) * (a.flip ? -1 : 1) : -3 * (a.flip ? -1 : 1); a.dy = u < 0.15 ? -2 : 0; a.blink = 0; a.mark = u < 1.6 ? '！' : null; break;
    case 'fear': a.expr = 'shock'; a.dx = Math.round(Math.sin(t * 38 + sd) * 0.8); a.mark = 'shiver'; a.blink = 0; break;
    case 'flinch': a.expr = 'shock'; a.arm = 'up'; a.dx = -Math.min(4, Math.round(u * 20)) * (a.flip ? -1 : 1); a.dy = u < 0.2 ? -1 : 0; a.mark = u < 1 ? '！' : null; break;
    case 'cry': a.expr = 'cry'; a.dy = Math.floor(t * 2.2 + sd) % 2; a.blink = 0; break;
    case 'sad': a.expr = 'sad'; a.dy = breath; break;
    case 'angry': a.expr = 'angry'; a.dx = (Math.floor(t * 1.4 + sd) % 4 === 0) ? Math.round(Math.sin(t * 40)) : 0; a.mark = 'anger'; break;
    case 'look': a.flip = (Math.floor((u + sd) / 1.3) % 2 === 1) !== !!o.flip; a.dy = breath; a.mark = u > 0.6 && u < 2.2 ? '？' : null; break;
    case 'nod': a.dy = (u % 1.4) < 0.25 ? 1 : 0; a.expr = o.expr || 'normal'; break;
    case 'point': a.arm = 'point'; a.dy = breath; break;
    case 'call': a.arm = 'wave'; a.dy = breath; a.mark = (u % 1.6) < 0.9 ? 'call' : null; break;
    case 'think': a.dy = breath; a.mark = '…'; break;
    default: a.dy = breath; // idle
  }
  if (o.expr && name !== 'surprise' && name !== 'fear' && name !== 'flinch') a.expr = o.expr;
  return a;
}
function actMark(c, x, y, a, t) {
  const m = a.mark; if (!m) return;
  if (m === '！' || m === '？' || m === '…') { const bob = Math.floor(t * 4) % 2; TX(c, m, x + 4, y - 14 - bob, m === '！' ? '#f8e858' : '#e8e8f0', 12, '#1c1c24'); return; }
  if (m === 'shiver') { for (let i = 0; i < 2; i++) { const s = i ? 1 : -1, k = Math.floor(t * 8) % 2; L(c, x + s * (10 + k), y - 2, x + s * (12 + k), y + 2, '#c8d4e8'); L(c, x + s * (12 + k), y + 2, x + s * (10 + k), y + 6, '#c8d4e8'); } R(c, x + 6, y - 4 + (Math.floor(t * 3) % 3), 2, 3, '#a8d8f8'); return; }
  if (m === 'anger') { const k = Math.floor(t * 3) % 2; if (k) { L(c, x + 5, y - 8, x + 9, y - 8, '#e83c3c'); L(c, x + 7, y - 10, x + 7, y - 6, '#e83c3c'); } return; }
  if (m === 'call') { for (let i = 0; i < 2; i++) L(c, x + 10 + i * 3, y - 3 - i * 2, x + 10 + i * 3, y + 3 + i * 2, '#e8e8f0'); }
}
// modern figure (kiroku kit: modFig); head top is about 46 px above the feet at s = 1
function actFig(c, st, x, y, t, name, o = {}) {
  const a = act(name, t, o.t0 || 0, o), s = o.s || 1;
  const spr = modFig(st, { f: a.f, arm: o.arm !== undefined ? o.arm : a.arm, expr: a.expr, blink: a.blink, k: o.k || '' });
  blit(c, spr, Math.round(x + a.dx * s), Math.round(y + a.dy * s), FIG_AX2, FIG_AY2, { flip: a.flip, s });
  if (!o.noMark) actMark(c, Math.round(x + a.dx * s), Math.round(y - 46 * s), a, t);
  return a;
}
// any figure: sprFn(a) returns the sprite for the preset's { f, arm, expr, blink, pose }; anchor (ax, ay), head top hd px above the feet
function actWith(c, sprFn, x, y, t, name, o = {}, ax = 13, ay = 57, hd = 46) {
  const a = act(name, t, o.t0 || 0, o), s = o.s || 1;
  if (o.arm !== undefined) a.arm = o.arm; if (o.pose) a.pose = o.pose;
  blit(c, sprFn(a), Math.round(x + a.dx * s), Math.round(y + a.dy * s), ax, ay, { flip: a.flip, s });
  if (!o.noMark) actMark(c, Math.round(x + a.dx * s), Math.round(y - hd * s), a, t);
  return a;
}
