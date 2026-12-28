// the thumbnail icon: the 727 at night over the dark bay, its windows lit, the city lights on the horizon
function jetIcon(o = {}) { return SPR('tbJet', 48, 48, c => {
  VG(c, 0, 0, 48, 36, ['#02040c', '#0c1830']); R(c, 0, 36, 48, 12, '#04070e'); for (let i = 0; i < 20; i++) P(c, hash(i) * 48, 34 + hash(i + 3) * 2, ['#f8e0a0', '#f8f0d0'][i % 2]);
  c.save(); c.translate(42, 20); c.scale(0.4, 0.4); c.rotate(0.12); b727N(c, 0, 0, 0, 1, {}); c.restore();
}); }
function THUMB(c, t) { thumbBigFace(c, { face: jetIcon({}), s: 3.4, rim: '#5c8cf8', rimA: 0.4, title: ['全日空', '羽田沖墜落事故'], hook: '最後の交信「ロング・ベース」', hookT: 'ロング・ベース', bg: ['#02030a', '#0c1430'] }, t); }
function THUMB_B(c, t) { thumbBigFace(c, { face: ctrlFace('tb', { worry: true }), s: 3.4, rim: '#5c8cf8', rimA: 0.4, title: ['返事は', 'なかった'], hook: '133人を乗せた旅客機は', hookT: '133人は、どこへ', bg: ['#02030a', '#14182c'] }, t); }
