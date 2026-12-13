function THUMB(c, t) { thumbBigFace(c, { face: nobuFace({ grim: true, fire: true }), s: 3.5, fx: 214, tmax: 132, /* 連絡46: 信長は画面の高さの8割以上、肩の切り口を下端に接地（fy は既定＝下端）、右下の尺表示を避ける */ rim: '#f86830', rimA: 0.5, title: ['本能寺の変'], hook: '是非に及ばず', bg: ['#0c0402', '#5c1808'] }, t); }
// B案（構図違い）: the traitor's face — Mitsuhide, cold blue rim
function THUMB_B(c, t) { thumbBigFace(c, { face: mitsuFace({ grim: true }), s: 3.0, fy: 84, rim: '#4c7cf8', rimA: 0.45, title: ['本能寺の変'], hook: '敵は、家臣だった', bg: ['#02040c', '#0c1c3c'] }, t); }
