/* ================= 記録 #043 チャレンジャー号爆発事故: story plan ================= */
const EXPR = {};
const SPEAKERS_EXTRA = { capcom: { name: 'ヒューストン通信担当', bg: BG_CTRL }, scobee: { name: 'スコビー船長', bg: BG_CTRL }, smith: { name: 'スミス飛行士', bg: BG_CTRL }, fido: { name: '飛行力学担当官', bg: BG_CTRL }, nesbitt: { name: '広報担当官', bg: BG_CTRL }, overmyer: { name: 'NASA主任調査官', bg: BG_OFF }, reagan: { name: 'レーガン大統領', bg: BG_OFF }, feynman: { name: 'ファインマン', bg: BG_OFF } };
const HOOK = ['チャレンジャー号爆発事故', '止めようとした声'];
const PLAN_FULL = [
  { sc: CA, pre: 0, items: [], tr: 'fromBlack', td: 0.25 },
  { sc: NZ, pre: 0.8, items: ['C0', 1.0, 'C1', 1.2, 'C2', 1.0, 'C3'], tr: 'fromBlack', td: 0.25 },
  { sc: S0, pre: 0.8, items: ['L0'], tr: 'white', td: 1.0 },
  { sc: NA, pre: 1.3, items: ['L1', 1.0, 'L2'], tr: 'dither', td: 1.0 },
  { sc: NB, pre: 1.2, items: ['L3', 1.0, 'L4'], tr: 'dither', td: 1.0 },
  { sc: NC, pre: 1.2, items: ['L5', 1.0, 'L6', 1.0, 'L7'], tr: 'blinds', td: 1.0 },
  { sc: ND, pre: 1.2, items: ['L8', 1.0, 'L9'], tr: 'dither', td: 1.0 },
  { sc: NE, pre: 1.2, items: ['L10', 1.0, 'L11', 1.0, 'L12'], tr: 'dither', td: 1.0 },
  { sc: NF, pre: 1.2, items: ['L13', 1.0, 'L14', 1.2, 'L15'], tr: 'dither', td: 1.0 },
  { sc: NG, pre: 1.2, items: ['L16', 1.2, 'L17'], tr: 'dither', td: 1.0 },
  { sc: NH, pre: 1.2, items: ['L18', 1.0, 'L19', 1.0, 'L20'], tr: 'dither', td: 1.0 },
  { sc: CB, pre: 0, items: [], tr: 'fromBlack', td: 0.25 },
  { sc: NI, pre: 0.8, items: ['L21', 1.0, 'L22', 1.2, 'L23'], tr: 'fromBlack', td: 0.25 },
  { sc: NJ, pre: 1.2, items: ['L24', 1.0, 'L25'], tr: 'dither', td: 1.0 },
  { sc: NK, pre: 1.2, items: ['L26', 1.0, 'L27', 0.6, 'CC1', 0.5, 'SC1', 0.8, 'L28'], tr: 'dither', td: 1.0 },
  { sc: NL, pre: 1.0, items: ['L29', 0.6, 'SM1', 1.0, 'L30'], tr: 'dither', td: 0.8 },
  { sc: NM, pre: 1.0, items: ['L31'], tr: 'white', td: 1.0 },
  { sc: CC, pre: 0, items: [], tr: 'fromBlack', td: 0.25 },
  { sc: NN2, pre: 0.8, items: ['L32', 0.6, 'FD1', 0.8, 'L32b', 0.5, 'NB1', 1.0, 'L33'], tr: 'fromBlack', td: 0.25 },
  { sc: NO, pre: 1.2, items: ['L34'], tr: 'dither', td: 1.0 },
  { sc: NP, pre: 1.4, items: ['L35', 1.0, 'L36'], tr: 'blinds', td: 1.0 },
  { sc: NQ, pre: 1.2, items: ['L37', 1.0, 'L38', 1.0, 'L39', 1.2, 'L40', 0.6, 'OV1'], tr: 'dither', td: 1.0 },
  { sc: NR, pre: 1.3, items: ['L41', 0.8, 'RG1'], tr: 'dither', td: 1.0 },
  { sc: NS, pre: 1.2, items: ['L42'], tr: 'dither', td: 1.0 },
  { sc: NT, pre: 1.2, items: ['L43', 1.0, 'L44', 0.8, 'FY1'], tr: 'dither', td: 1.0 },
  { sc: NU, pre: 1.2, items: ['L45', 1.0, 'L46'], tr: 'dither', td: 1.0 },
  { sc: NV, pre: 1.3, items: ['L47', 1.0, 'L48'], tr: 'dither', td: 1.0 },
  { sc: NW, pre: 1.2, items: ['L49', 1.0, 'L50'], tr: 'dither', td: 1.0 },
  { sc: NX, pre: 1.2, items: ['L51'], tr: 'dither', td: 1.0 },
  { sc: CD, pre: 0, items: [], tr: 'fromBlack', td: 0.25 },
  { sc: NY, pre: 0.8, items: ['L52'], tr: 'fromBlack', td: 0.6 },
];
const PLAN_SHORT = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SS3, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: NI, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L14'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN_TIKTOK = [
  { sc: SS1, pre: 0.1, items: ['S1'], tr: 'fromBlack', td: 0.3 },
  { sc: SST, pre: 0.1, items: ['T2'], tr: 'dither', td: 0.3 },
  { sc: NF, pre: 0.1, items: ['L14'], tr: 'dither', td: 0.3 },
  { sc: NG, pre: 0.1, items: ['L16'], tr: 'dither', td: 0.3 },
  { sc: SS3, pre: 0.1, items: ['T3'], tr: 'dither', td: 0.3 },
  { sc: NI, pre: 0.1, items: ['L23'], tr: 'dither', td: 0.3 },
  { sc: NL, pre: 0.1, items: ['L29', 0.3, 'SM1'], tr: 'dither', td: 0.3 },
  { sc: SS2, pre: 0.1, items: ['S2'], tr: 'dither', td: 0.2 },
];
const PLAN = TIKTOK ? PLAN_TIKTOK : SHORT ? PLAN_SHORT : PLAN_FULL;
function TITLE_DECO(c, t) { }
const ALLSC = [NZ, NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, NL, NM, NN2, NO, NP, NQ, NR, NS, NT, NU, NV, NW, NX, NY, SS1, SST, SS3, SS2];
ALLSC.forEach(sc => sc.wideDY = 30);
limitSE(ALLSC, { heart: [NK, NL, NO, NQ, SS2], sting: [NF, NG, NI] });
[NA, NB, NC, ND, NE, NF, NG, NH, NI, NJ, NK, NL, NM, NN2, NO, NP, NQ, NR, NS, NT, NU, NV, NW, NX].forEach(sc => { const base = sc.draw; sc.draw = function (c, t, S) { const r = base.call(this, c, t, S) || {}; return Object.assign({}, r, { z: (r.z || 1) + 0.02 + 0.015 * Math.sin(t * 0.31), fx: (r.fx || 160) + Math.sin(t * 0.23) * 5, fy: (r.fy || 100) + Math.sin(t * 0.17) * 2 }); }; });
