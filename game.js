{
// ============ Données du jeu ============
const $ = id => document.getElementById(id);
const SAVE_KEY = 'miam-save-v1';

const RAR = [
  {n:'Simple',     w:40, p:0.3, col:'#b9b2a8'},
  {n:'Commun',     w:28, p:1.2, col:'#a8693a'},
  {n:'Uncommon',   w:17, p:4,   col:'#45c066'},
  {n:'Rare',       w:10, p:15,  col:'#3d8bff'},
  {n:'Légendaire', w:4,  p:70,  col:'#ffb000'},
  {n:'Mythique',   w:1,  p:350, col:'#c45cff'},
];
const SHINY_MULT = 5;
const PITY = 60;

const UPG = [
  {id:'ble',    n:'Meilleur blé',          d:'+1 miette par tapotement',                    c:15,    g:1.55, max:100},
  {id:'choco',  n:'Meilleur chocolat',     d:'+50 % de puissance de tapotement',            c:120,   g:2.1,  max:40},
  {id:'lait',   n:'Meilleur lait',         d:'+25 % de production des vaches',              c:600,   g:2,    max:50},
  {id:'four',   n:'Meilleurs fours',       d:'+20 % de production des bâtiments',           c:1500,  g:2.2,  max:50},
  {id:'agile',  n:'Doigts agiles',         d:'+4 % de chance de tapotement critique (x10)', c:3000,  g:2.6,  max:10},
  {id:'pepite', n:'Pépites magiques',      d:'Chaque tapotement rapporte +1 % de ta production/s', c:25000, g:3, max:15},
  {id:'trefle', n:'Trèfle à quatre feuilles', d:'+0,5 % de chance d\'avoir une vache shiny',  c:50000, g:4,    max:6},
  {id:'or',     n:'Cookie doré',           d:'Les cookies dorés apparaissent 10 % plus souvent', c:80000, g:3.5, max:5},
];

const BLD = [
  {id:'apprenti', n:'Apprenti pâtissier', p:0.1,  c:15},
  {id:'four',     n:'Four à bois',        p:1,    c:100},
  {id:'moulin',   n:'Moulin à farine',    p:8,    c:1100},
  {id:'choco',    n:'Chocolaterie',       p:47,   c:12000},
  {id:'usine',    n:'Usine à biscuits',   p:260,  c:130000},
  {id:'labo',     n:'Labo du goût',       p:1400, c:1.4e6},
  {id:'portail',  n:'Portail gourmand',   p:7800, c:2e7},
];
const MILESTONES = [25, 50, 100, 150, 200, 300];

const FARMS = [
  {n:'Petite ferme',      c:250,   s:3},
  {n:'Ferme du vallon',   c:6000,  s:4},
  {n:'Ferme normande',    c:90000, s:5},
  {n:'Ranch des alpages', c:1.5e6, s:6},
  {n:'Ferme des nuages',  c:3e7,   s:8},
  {n:'Ferme lunaire',     c:8e8,   s:10},
  {n:'Ferme cosmique',    c:3e10,  s:12},
];
const MAX_EXTRA = 3;

const NAMES = ['Marguerite','Noisette','Caramel','Praline','Biscotte','Pâquerette','Brioche','Vanille','Cannelle','Meringue','Nougat','Clafoutis','Madeleine','Chantilly','Pistache','Réglisse','Guimauve','Crêpe','Galette','Myrtille','Tartine','Câline','Bergamote','Mirabelle','Choupette','Fleurette','Paprika','Moka','Sésame','Cacahuète'];

const ACH = [
  ['Premier croc',      'Tapoter une fois',               () => S.clicks >= 1],
  ['Tapoteur',          '100 tapotements',                () => S.clicks >= 100],
  ['Doigts de fée',     '1 000 tapotements',              () => S.clicks >= 1000],
  ['Marathon du pouce', '10 000 tapotements',             () => S.clicks >= 1e4],
  ['Petit goûter',      '1 000 miettes au total',         () => S.total >= 1e3],
  ['Boulanger',         '1 million de miettes au total',  () => S.total >= 1e6],
  ['Magnat du cookie',  '1 milliard au total',            () => S.total >= 1e9],
  ['Empire sucré',      '1 billion au total',             () => S.total >= 1e12],
  ['Meuh !',            'Obtenir une vache',              () => S.cows.length > 0 || S.pulls > 0],
  ['Vache bleue',       'Obtenir une vache rare',         () => S.best >= 3],
  ['Légende du pré',    'Obtenir une vache légendaire',   () => S.best >= 4],
  ['Mythe laitier',     'Obtenir une vache mythique',     () => S.best >= 5],
  ['Ça brille !',       'Obtenir une vache shiny',        () => S.shinies > 0],
  ['Propriétaire',      'Posséder 3 fermes',              () => S.farms.length >= 3],
  ['Baron du lait',     'Posséder toutes les fermes',     () => S.farms.length >= FARMS.length],
  ['Ça chauffe',        '25 fours à bois',                () => S.b.four >= 25],
  ['Chanceux',          'Attraper un cookie doré',        () => S.gold >= 1],
  ['Chasseur d\'or',    'Attraper 10 cookies dorés',      () => S.gold >= 10],
  ['Alchimiste',        'Fusionner des vaches',           () => S.fus >= 1],
  ['Accro au gacha',    '100 invocations',                () => S.pulls >= 100],
];

// ============ Dessins ============
const cookieSVG = (id, a, b, c, chip) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${id}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset=".65" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs>
<path d="M100 6c14 0 18 8 30 10s22-2 30 8 4 20 10 30 18 14 18 28-10 18-10 30 8 22 0 32-20 6-28 14-12 22-28 24-20-6-32-6-22 10-34 4-8-20-16-28-24-6-30-18 4-20 2-32-14-20-8-32 20-12 26-22 2-24 14-32 20 2 30-4 16-16 30-16z" fill="url(#${id})" stroke="${c}" stroke-width="5"/>
${[[60,60,14,10,20],[120,48,11,8,-30],[150,96,13,9,40],[88,104,15,11,-10],[56,134,11,9,25],[122,146,14,10,-35],[95,70,7,5,0],[140,126,7,6,10],[40,96,8,6,0]].map(([x,y,rx,ry,r])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${chip}"/><ellipse cx="${x-3}" cy="${y-3}" rx="${rx/3}" ry="${ry/3}" fill="#fff" opacity=".18"/>`).join('')}
${[[75,40],[140,70],[110,125],[70,160],[160,150],[45,75]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".35"/>`).join('')}</svg>`;

const COOKIE = cookieSVG('cg', '#f6cd8a', '#d9934a', '#93531f', '#4a2614');
const GOLDEN = cookieSVG('gg', '#fff6b0', '#ffcd3c', '#c98a00', '#b06a00');

function cowSVG(r) {
  const c = RAR[r].col, k = '#3a2a22';
  const top = r >= 4
    ? `<path d="M57 9 l1-8 l5 5 l3-7 l3 7 l5-5 l1 8z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/>`
    : `<path d="M58 10 l-3-6 M72 10 l3-6" stroke="#efe0b8" stroke-width="3.5" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 80 60" aria-hidden="true">
${r >= 5 ? `<circle cx="40" cy="32" r="28" fill="${c}" opacity=".25"/>` : ''}
<path d="M10 26q-7 5-4 14" stroke="${k}" stroke-width="2.5" fill="none"/>
${[[16,38],[26,40],[44,40],[54,38]].map(([x,y])=>`<rect x="${x}" y="${y}" width="6" height="${54-y}" rx="2" fill="${k}"/>`).join('')}
<rect x="8" y="18" width="56" height="28" rx="13" fill="#fff" stroke="${k}" stroke-width="2.5"/>
<path d="M17 21q9-3 11 6q-2 9-11 6q-6-5 0-12z" fill="${c}"/>
<ellipse cx="44" cy="34" rx="7.5" ry="5.5" fill="${c}"/><ellipse cx="35" cy="22.5" rx="4" ry="3" fill="${c}"/>
<ellipse cx="40" cy="47" rx="5" ry="3" fill="#ffb3c1"/>
<ellipse cx="54" cy="14" rx="4.5" ry="2.6" fill="${c}" stroke="${k}" stroke-width="1.5"/>
<rect x="55" y="8" width="21" height="22" rx="9" fill="#fff" stroke="${k}" stroke-width="2.5"/>
<ellipse cx="66" cy="25" rx="9.5" ry="6" fill="#ffb3c1" stroke="${k}" stroke-width="2"/>
<circle cx="62.5" cy="25" r="1.3" fill="#7a3b4a"/><circle cx="69.5" cy="25" r="1.3" fill="#7a3b4a"/>
<circle cx="61.5" cy="15" r="2.2" fill="#222"/><circle cx="71" cy="15" r="2.2" fill="#222"/>
<circle cx="62.2" cy="14.3" r=".7" fill="#fff"/><circle cx="71.7" cy="14.3" r=".7" fill="#fff"/>
${top}</svg>`;
}

const I = s => `<svg viewBox="0 0 40 40" aria-hidden="true">${s}</svg>`;
const ICON = {
  ble: I(`<path d="M20 38V8" stroke="#c9a23a" stroke-width="2.5"/>${[10,16,22,28].map(y=>`<ellipse cx="15" cy="${y}" rx="4" ry="2.4" transform="rotate(-35 15 ${y})" fill="#f2cd57"/><ellipse cx="25" cy="${y}" rx="4" ry="2.4" transform="rotate(35 25 ${y})" fill="#f2cd57"/>`).join('')}<ellipse cx="20" cy="5" rx="2.4" ry="4" fill="#f2cd57"/>`),
  lait: I(`<path d="M15 6h10v6l4 6v18H11V18l4-6z" fill="#fff" stroke="#3a2a22" stroke-width="2"/><rect x="14" y="3" width="12" height="5" rx="1.5" fill="#3d8bff"/><path d="M11 24h18v6H11z" fill="#bfe0ff"/>`),
  choco: I(`<rect x="7" y="8" width="26" height="26" rx="3" fill="#6b3a1e" stroke="#3f2010" stroke-width="2"/><path d="M7 17h26M7 26h26M16 8v26M25 8v26" stroke="#3f2010" stroke-width="2"/><path d="M24 34l9-9v9z" fill="#c0c7cf"/>`),
  four: I(`<rect x="5" y="7" width="30" height="27" rx="4" fill="#8d97a3" stroke="#3a2a22" stroke-width="2"/><rect x="10" y="16" width="20" height="13" rx="2" fill="#ff8a2a"/><path d="M15 27q2-6 5-3q2-5 5 3z" fill="#ffd23f"/><circle cx="12" cy="11.5" r="1.8" fill="#3a2a22"/><circle cx="18" cy="11.5" r="1.8" fill="#3a2a22"/>`),
  agile: I(`<path d="M23 3L9 23h9l-3 14 16-21h-9z" fill="#ffd23f" stroke="#a87400" stroke-width="1.5" stroke-linejoin="round"/>`),
  pepite: I(`<path d="M20 3l4 12 13 1-10 8 4 13-11-7-11 7 4-13L3 16l13-1z" fill="#ffd23f" stroke="#a87400" stroke-width="1.5" stroke-linejoin="round"/>`),
  trefle: I(`<path d="M20 22q4 8 2 16" stroke="#2f8a3a" stroke-width="2.5" fill="none"/>${[[14,14],[26,14],[14,24],[26,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#45c066"/>`).join('')}`),
  or: I(`<circle cx="20" cy="20" r="16" fill="#ffcd3c" stroke="#c98a00" stroke-width="2.5"/><circle cx="14" cy="16" r="3" fill="#b06a00"/><circle cx="24" cy="24" r="3.5" fill="#b06a00"/><circle cx="25" cy="13" r="2" fill="#b06a00"/>`),
  apprenti: I(`<path d="M11 22q-7-1-6-8t9-5q2-6 6-6t6 6q8-2 9 5t-6 8z" fill="#fff" stroke="#3a2a22" stroke-width="2"/><rect x="11" y="22" width="18" height="12" rx="2" fill="#fff" stroke="#3a2a22" stroke-width="2"/>`),
  b_four: I(`<path d="M4 34V20q16-18 32 0v14z" fill="#c66a3a" stroke="#3a2a22" stroke-width="2"/><path d="M13 34v-7q7-8 14 0v7z" fill="#3a2a22"/><path d="M15 34q2-8 5-4q3-6 5 4z" fill="#ff8a2a"/>`),
  moulin: I(`<path d="M14 38l3-22h6l3 22z" fill="#e9d5b0" stroke="#3a2a22" stroke-width="2"/><g stroke="#8a5a33" stroke-width="4" stroke-linecap="round"><path d="M20 15L7 4M20 15L33 4M20 15L7 26M20 15L33 26"/></g><circle cx="20" cy="15" r="3" fill="#3a2a22"/>`),
  b_choco: I(`<rect x="4" y="14" width="32" height="20" rx="2" fill="#7a4428" stroke="#3a2a22" stroke-width="2"/><path d="M8 14V6h6v8" fill="#9a5a38" stroke="#3a2a22" stroke-width="2"/><path d="M4 14l8-6 8 6 8-6 8 6" fill="none" stroke="#3a2a22" stroke-width="2"/><rect x="15" y="22" width="10" height="12" fill="#ffd23f"/>`),
  usine: I(`<path d="M3 36V18l9 6v-6l9 6v-6l9 6V6h6v30z" fill="#9aa4ad" stroke="#3a2a22" stroke-width="2" stroke-linejoin="round"/><rect x="8" y="27" width="5" height="5" fill="#ffd23f"/><rect x="18" y="27" width="5" height="5" fill="#ffd23f"/>`),
  labo: I(`<path d="M15 4h10M17 4v11L6 33q-1 3 2 3h24q3 0 2-3L23 15V4" fill="#e8f6ff" stroke="#3a2a22" stroke-width="2" stroke-linejoin="round"/><path d="M10 27h20l3 6q0 2-2 2H9q-2 0-1-2z" fill="#ff5a7a"/><circle cx="17" cy="22" r="2" fill="#ff5a7a"/>`),
  portail: I(`<ellipse cx="20" cy="20" rx="13" ry="17" fill="#2b1a4f" stroke="#c45cff" stroke-width="4"/><ellipse cx="20" cy="20" rx="6" ry="9" fill="#c45cff" opacity=".6"/>`),
  farm: I(`<path d="M4 36V17L20 5l16 12v19z" fill="#d6423c" stroke="#3a2a22" stroke-width="2" stroke-linejoin="round"/><path d="M13 36V24h14v12z" fill="#fff3e2" stroke="#3a2a22" stroke-width="2"/><path d="M13 24l14 12M27 24L13 36" stroke="#3a2a22" stroke-width="1.5"/><rect x="16" y="12" width="8" height="6" fill="#fff3e2" stroke="#3a2a22" stroke-width="1.5"/>`),
  lock: I(`<rect x="9" y="18" width="22" height="17" rx="3" fill="#7a5a48"/><path d="M13 18v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#7a5a48" stroke-width="3.5"/>`),
};
const BICON = {apprenti:'apprenti', four:'b_four', moulin:'moulin', choco:'b_choco', usine:'usine', labo:'labo', portail:'portail'};

const MACHINE = `<svg class="machine" viewBox="0 0 120 150" aria-hidden="true"><rect x="22" y="94" width="76" height="52" rx="8" fill="#ff5a7a" stroke="#3a2117" stroke-width="4"/><circle cx="60" cy="56" r="46" fill="#dff4ff" stroke="#3a2117" stroke-width="4"/>${[[40,62,'#ffb000'],[62,74,'#3d8bff'],[80,56,'#45c066'],[52,40,'#c45cff'],[72,36,'#b9b2a8'],[34,82,'#a8693a'],[86,78,'#ffb000']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="10" fill="${c}" stroke="#3a2117" stroke-width="2"/>`).join('')}<rect x="48" y="112" width="24" height="18" rx="4" fill="#3a2117"/><circle cx="88" cy="118" r="7" fill="#ffd23f" stroke="#3a2117" stroke-width="3"/></svg>`;

// ============ Formatage ============
const SUF = ['k', 'M', 'Md', 'Bn', 'Bd', 'Tn', 'Td', 'Qa', 'Qd', 'Qi'];
function fmt(n) {
  if (!isFinite(n)) return '∞';
  if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1).replace('.', ',') : Math.floor(n).toString();
  let i = -1;
  while (n >= 1000 && i < SUF.length - 1) { n /= 1000; i++; }
  return n.toFixed(n < 10 ? 2 : n < 100 ? 1 : 0).replace('.', ',') + ' ' + SUF[i];
}
const secs = ms => Math.max(0, Math.ceil(ms / 1000));

// ============ État ============
function fresh() {
  return {
    v: 1, crumbs: 0, total: 0, clicks: 0,
    up: Object.fromEntries(UPG.map(u => [u.id, 0])),
    b: Object.fromEntries(BLD.map(x => [x.id, 0])),
    farms: [], cows: [], nid: 1,
    pulls: 0, pity: 0, tickets: 0, best: -1, shinies: 0, fus: 0,
    gold: 0, nextGold: Date.now() + 60000,
    buff: {f: 0, c: 0},
    ach: [], last: Date.now(), tab: 'up', bulk: 1,
  };
}
function merge(d) {
  const s = fresh();
  if (!d || typeof d !== 'object') return s;
  for (const k in s) if (k in d) s[k] = (typeof s[k] === 'object' && !Array.isArray(s[k])) ? {...s[k], ...d[k]} : d[k];
  return s;
}
let S;
function load(hot) {
  if (hot && hot.v) return merge(hot);
  try { return merge(JSON.parse(localStorage.getItem(SAVE_KEY))); } catch { return fresh(); }
}
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch {}
}

// ============ Calculs ============
const now = () => Date.now();
const upCost = u => Math.ceil(u.c * u.g ** S.up[u.id]);
const bMult = n => 2 ** MILESTONES.filter(t => n >= t).length;
function bCost(x, n = 1) {
  const k = S.b[x.id];
  return Math.ceil(x.c * 1.15 ** k * (1.15 ** n - 1) / 0.15);
}
const cowProd = c => RAR[c.r].p * (c.s ? SHINY_MULT : 1) * (1 + 0.25 * (c.l - 1));
const slots = () => S.farms.reduce((a, f, i) => a + FARMS[i].s + f.x, 0);
let activeCache = null;
function active() {
  if (!activeCache) {
    const sorted = [...S.cows].sort((a, b) => cowProd(b) - cowProd(a));
    activeCache = new Set(sorted.slice(0, slots()).map(c => c.id));
  }
  return activeCache;
}
const dirtyCows = () => { activeCache = null; };
const cowMult = () => (1 + 0.25 * S.up.lait) * 1.25 ** S.farms.length;
const achMult = () => 1 + 0.03 * S.ach.length;
function bldCps() {
  let t = 0;
  for (const x of BLD) t += S.b[x.id] * x.p * bMult(S.b[x.id]);
  return t * (1 + 0.2 * S.up.four);
}
function cowCps() {
  const a = active();
  let t = 0;
  for (const c of S.cows) if (a.has(c.id)) t += cowProd(c);
  return t * cowMult();
}
const baseCps = () => (bldCps() + cowCps()) * achMult();
const cps = () => baseCps() * (now() < S.buff.f ? 7 : 1);
function clickVal() {
  let v = (1 + S.up.ble) * (1 + 0.5 * S.up.choco) * achMult() + cps() * 0.01 * S.up.pepite;
  if (now() < S.buff.c) v *= 10;
  return v;
}
const pullCost = (k = S.pulls) => Math.ceil(100 * 1.09 ** k);
function pull10Cost() {
  let t = 0;
  for (let i = 0; i < 10; i++) t += pullCost(S.pulls + i);
  return Math.ceil(t * 0.9);
}
const feedCost = c => Math.ceil(RAR[c.r].p * (c.s ? SHINY_MULT : 1) * 80 * 1.6 ** (c.l - 1));
const sellVal = c => Math.ceil(RAR[c.r].p * (c.s ? SHINY_MULT : 1) * 40 * c.l);
const MAX_LVL = 25;
const extraCost = i => Math.ceil(FARMS[i].c * 2 * 3 ** S.farms[i].x);

function gain(v) { S.crumbs += v; S.total += v; }
function spend(c) { if (S.crumbs < c) return false; S.crumbs -= c; return true; }

// ============ Gacha ============
function rollRarity(minR = 0) {
  S.pity++;
  let r;
  if (S.pity >= PITY) r = Math.random() < 0.85 ? 4 : 5;
  else {
    const tot = RAR.reduce((a, x) => a + x.w, 0);
    let x = Math.random() * tot;
    r = 0;
    while (x >= RAR[r].w) { x -= RAR[r].w; r++; }
  }
  r = Math.max(r, minR);
  if (r >= 4) S.pity = 0;
  return r;
}
function makeCow(r, shiny) {
  const s = shiny ?? Math.random() < 0.02 + 0.005 * S.up.trefle;
  const c = {id: S.nid++, r, s, l: 1, n: NAMES[Math.floor(Math.random() * NAMES.length)]};
  S.cows.push(c);
  S.best = Math.max(S.best, r);
  if (s) S.shinies++;
  dirtyCows();
  return c;
}
function doPull(n, free) {
  if (!free) {
    const c = n === 10 ? pull10Cost() : pullCost();
    if (!spend(c)) return;
  }
  const got = [];
  for (let i = 0; i < n; i++) {
    const guaranteeRare = n === 10 && i === n - 1 && !got.some(c => c.r >= 3);
    got.push(makeCow(rollRarity(guaranteeRare ? 3 : 0)));
    S.pulls++;
  }
  reveal(got);
  renderHerd();
  render();
}
function reveal(got) {
  const best = Math.max(...got.map(c => c.r));
  openModal(`<h2>Invocation…</h2><div class="shake">${MACHINE}</div>`);
  setTimeout(() => {
    openModal(`<h2>${got.some(c => c.s) ? 'Shiny !!' : best >= 4 ? RAR[best].n + ' !' : 'Nouvelles vaches'}</h2>
      <div class="reveal">${got.map((c, i) => cowCard(c, false, `--i:${i * 0.12}s`, c.r >= 4 || c.s ? 'big' : '')).join('')}</div>
      <button class="buy" data-act="close">Meuh !</button>`);
  }, got.length > 1 ? 900 : 650);
}

// ============ Fusion ============
function fuse(r) {
  const pool = S.cows.filter(c => c.r === r).sort((a, b) => (a.s - b.s) || (a.l - b.l));
  if (pool.length < 3 || r >= RAR.length - 1) return;
  const used = pool.slice(0, 3);
  const ids = new Set(used.map(c => c.id));
  S.cows = S.cows.filter(c => !ids.has(c.id));
  const c = makeCow(r + 1, used.some(c => c.s) || undefined);
  S.fus++;
  reveal([c]);
  renderHerd();
  render();
}

// ============ Interface ============
const TABS = [['up','Améliorations'],['bld','Bâtiments'],['farm','Fermes'],['gacha','Gacha'],['herd','Étable'],['ach','Succès'],['opt','Options']];

function row(icon, title, desc, btn, cls = '') {
  return `<div class="row ${cls}"><div class="ic">${icon}</div><div class="tx"><b>${title}</b><p>${desc}</p></div>${btn}</div>`;
}
const buyBtn = (act, id, cost, label) => `<button class="buy" data-act="${act}" data-id="${id}" data-cost="${cost}">${label ?? fmt(cost)}</button>`;

function cowCard(c, actions, style = '', extra = '') {
  const idle = actions && !active().has(c.id);
  return `<div class="cowc ${c.s ? 'shiny' : ''} ${idle ? 'idle' : ''} ${extra}" style="--rc:${RAR[c.r].col};${style}">
    ${actions && !idle ? '<span class="tag">Au pré</span>' : ''}
    ${cowSVG(c.r)}
    <b>${c.n}</b>
    <div class="meta"><span class="rl">${RAR[c.r].n}${c.s ? ' shiny' : ''}</span> · niv. ${c.l}</div>
    <div class="meta">${fmt(cowProd(c) * cowMult() * achMult())} / s</div>
    ${actions ? `<div class="acts">
      ${c.l < MAX_LVL ? buyBtn('feed', c.id, feedCost(c), 'Nourrir<br>' + fmt(feedCost(c))) : '<button class="buy" disabled>Max</button>'}
      <button class="buy ghost" data-act="sell" data-id="${c.id}" data-confirm="1">Vendre</button>
    </div>` : ''}
  </div>`;
}

const VIEWS = {
  up() {
    return `<h2>Améliorations</h2><p class="sub">De meilleurs ingrédients pour de meilleurs cookies.</p>` +
      UPG.map(u => {
        const l = S.up[u.id], max = l >= u.max;
        return row(ICON[u.id], `${u.n}<small>niv. ${l}</small>`, u.d, max ? '<button class="buy" disabled>Max</button>' : buyBtn('up', u.id, upCost(u)));
      }).join('');
  },
  bld() {
    return `<h2>Bâtiments</h2><p class="sub">Ils cuisent des cookies tout seuls. Tous les paliers (25, 50, 100…) doublent leur production.</p>
      <div class="seg">${[1, 10, 100].map(n => `<button data-act="bulk" data-id="${n}" class="${S.bulk === n ? 'on' : ''}">x${n}</button>`).join('')}</div>` +
      BLD.map((x, i) => {
        const k = S.b[x.id];
        const seen = i === 0 || S.b[BLD[i - 1].id] > 0 || k > 0;
        if (!seen) return row(ICON.lock, '???', 'Achète le bâtiment précédent pour le découvrir.', '', 'lock');
        const next = MILESTONES.find(t => t > k);
        const each = x.p * bMult(k) * (1 + 0.2 * S.up.four) * achMult();
        return row(ICON[BICON[x.id]], `${x.n}<small>${k}</small>`,
          `${fmt(each)} / s chacun${next ? ` · palier ${next} : x2` : ''}`,
          buyBtn('bld', x.id, bCost(x, S.bulk), (S.bulk > 1 ? `x${S.bulk} ` : '') + fmt(bCost(x, S.bulk))));
      }).join('');
  },
  farm() {
    const sl = slots(), used = Math.min(S.cows.length, sl);
    return `<h2>Fermes</h2><p class="sub">Chaque ferme a des places pour tes vaches et donne +25 % de production laitière. Places utilisées : <b>${used} / ${sl}</b> · bonus vaches x${fmt(cowMult())}</p>` +
      FARMS.map((f, i) => {
        if (i < S.farms.length) {
          const x = S.farms[i].x;
          return row(ICON.farm, `${f.n}<small>${f.s + x} places</small>`, 'Agrandir l\'étable : +1 place',
            x >= MAX_EXTRA ? '<button class="buy" disabled>Max</button>' : buyBtn('extra', i, extraCost(i)));
        }
        if (i === S.farms.length) return row(ICON.farm, f.n, `${f.s} places pour vaches · +25 % de lait`, buyBtn('farm', i, f.c, 'Acheter ' + fmt(f.c)));
        return row(ICON.lock, '???', 'Achète la ferme précédente.', '', 'lock');
      }).join('');
  },
  gacha() {
    const tot = RAR.reduce((a, x) => a + x.w, 0);
    return `<h2>Gacha des vaches</h2><p class="sub">Invoque des vaches. Elles travaillent dans tes fermes s'il reste de la place : les meilleures y vont en premier.</p>
      <div class="gacha">${MACHINE}
        <div class="pity">Légendaire garantie dans <b>${PITY - S.pity}</b> invocations</div>
        <div class="btns">
          ${buyBtn('pull1', 1, pullCost(), 'x1 · ' + fmt(pullCost()))}
          ${buyBtn('pull10', 10, pull10Cost(), 'x10 · ' + fmt(pull10Cost()))}
          ${S.tickets ? `<button class="buy pink" data-act="ticket">Ticket gratuit (${S.tickets})</button>` : ''}
        </div>
        <div class="pity" style="margin-top:8px">x10 : -10 % et au moins une Rare</div>
      </div>
      <div class="rates"><b class="t">Taux</b>
        ${RAR.map(r => `<div class="rate-r"><span style="color:${r.col};font-weight:800">${r.n}</span><span class="bar"><i style="width:${r.w / tot * 100}%;background:${r.col}"></i></span><span>${(r.w / tot * 100).toFixed(0)} %</span></div>`).join('')}
        <div class="rate-r"><span style="font-weight:800">Shiny</span><span class="bar"><i style="width:${(2 + 0.5 * S.up.trefle) * 4}%;background:linear-gradient(90deg,#ff5a7a,#ffd23f,#45c066,#3d8bff,#c45cff)"></i></span><span>${(2 + 0.5 * S.up.trefle).toString().replace('.', ',')} %</span></div>
        <p class="sub" style="margin:6px 0 0">Une shiny produit x${SHINY_MULT}. Fusionne 3 vaches de même rareté dans l'Étable pour obtenir la rareté suivante.</p>
      </div>`;
  },
  herd() {
    if (!S.cows.length) return `<h2>Étable</h2><p class="sub">Aucune vache pour l'instant. Achète une ferme, puis va au Gacha !</p>`;
    const a = active();
    const list = [...S.cows].sort((x, y) => cowProd(y) - cowProd(x));
    const counts = RAR.map((_, r) => S.cows.filter(c => c.r === r).length);
    const fusions = counts.map((n, r) => n >= 3 && r < RAR.length - 1
      ? `<button class="buy pink" data-act="fuse" data-id="${r}">3 ${RAR[r].n} → 1 ${RAR[r + 1].n}</button>` : '').join('');
    return `<h2>Étable</h2><p class="sub">${S.cows.length} vaches · ${Math.min(a.size, S.cows.length)} au pré sur ${slots()} places${S.cows.length > slots() ? ' · les autres attendent une place' : ''}.</p>
      ${fusions ? `<div class="fuse">${fusions}</div>` : ''}
      <div class="cows">${list.map(c => cowCard(c, true)).join('')}</div>`;
  },
  ach() {
    return `<h2>Succès</h2><p class="sub">${S.ach.length} / ${ACH.length} · chaque succès donne +3 % à toute la production.</p>
      <div class="achs">${ACH.map(([n, d], i) => `<div class="ach ${S.ach.includes(i) ? 'got' : ''}"><b>${S.ach.includes(i) ? n : '???'}</b>${d}</div>`).join('')}</div>`;
  },
  opt() {
    const st = [
      ['Miettes gagnées au total', fmt(S.total)], ['Tapotements', fmt(S.clicks)],
      ['Production de base', fmt(baseCps()) + ' / s'], ['Par tapotement', fmt(clickVal())],
      ['Vaches', S.cows.length], ['Invocations', S.pulls], ['Cookies dorés attrapés', S.gold],
    ];
    return `<h2>Options</h2>
      <div class="stats">${st.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
      <p class="sub">La partie est sauvegardée automatiquement sur cet appareil. Pour la transférer, copie le code puis colle-le sur l'autre appareil.</p>
      <div class="seg"><button data-act="export">Copier le code de sauvegarde</button></div>
      <textarea id="savecode" placeholder="Colle un code de sauvegarde ici"></textarea>
      <div class="seg" style="margin-top:8px"><button data-act="import">Charger ce code</button></div>
      <div class="seg" style="margin-top:20px"><button class="buy pink" data-act="reset" data-confirm="1">Tout recommencer</button></div>`;
  },
};

function renderTabs() {
  $('tabs').innerHTML = TABS.map(([id, n]) => {
    const dot = (id === 'herd' && S.cows.length > slots() && S.farms.length < FARMS.length) || (id === 'gacha' && S.tickets);
    return `<button data-tab="${id}" class="${S.tab === id ? 'on' : ''}">${n}${dot ? '<span class="dot"></span>' : ''}</button>`;
  }).join('');
}
function render() {
  const sc = $('side').scrollTop, wy = window.scrollY;
  $('panel').innerHTML = VIEWS[S.tab]();
  renderTabs();
  refresh();
  $('side').scrollTop = sc;
  window.scrollTo(0, wy);
}
function refresh() {
  for (const b of $('panel').querySelectorAll('[data-cost]')) b.classList.toggle('off', S.crumbs < +b.dataset.cost);
}
function renderHerd() {
  const a = active();
  const shown = S.cows.filter(c => a.has(c.id)).sort((x, y) => cowProd(y) - cowProd(x)).slice(0, 8);
  $('herd').innerHTML = shown.map((c, i) =>
    `<div class="walker ${c.s ? 'shiny' : ''}" style="--d:${14 + (c.id * 7) % 12}s;--dl:-${(c.id * 3.7) % 14}s;--x:${8 + i * 11}%;bottom:${6 + (i % 4) * 16}%">${cowSVG(c.r)}</div>`
  ).join('');
}

function openModal(html) { $('mbox').innerHTML = html; $('modal').hidden = false; }
function closeModal() { $('modal').hidden = true; }
function toast(t) {
  const d = document.createElement('div');
  d.className = 'toast';
  d.textContent = t;
  $('toasts').append(d);
  while ($('toasts').childElementCount > 3) $('toasts').firstChild.remove();
  setTimeout(() => d.remove(), 3200);
}

// ============ Effets de tapotement ============
function burst(x, y, v, crit) {
  const fx = $('fx');
  if (fx.childElementCount > 140) return;
  const f = document.createElement('div');
  f.className = 'float' + (crit ? ' crit' : '');
  f.textContent = (crit ? 'Critique ! +' : '+') + fmt(v);
  f.style.left = x + 'px'; f.style.top = y + 'px';
  f.onanimationend = () => f.remove();
  fx.append(f);
  for (let i = 0; i < (crit ? 10 : 5); i++) {
    const c = document.createElement('div');
    c.className = 'crumb' + (Math.random() < 0.3 ? ' ch' : '');
    const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
    c.style.cssText = `left:${x}px;top:${y}px;--s:${5 + Math.random() * 8}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 60}px;--r:${Math.random() * 540}deg`;
    c.onanimationend = () => c.remove();
    fx.append(c);
  }
}
function tap(x, y) {
  let v = clickVal();
  const crit = Math.random() < 0.04 * S.up.agile;
  if (crit) v *= 10;
  gain(v);
  S.clicks++;
  burst(x, y, v, crit);
  const k = $('cookie');
  k.classList.add('hit');
  clearTimeout(tap.t);
  tap.t = setTimeout(() => k.classList.remove('hit'), 80);
}

// ============ Cookie doré ============
function spawnGolden() {
  const st = $('stage');
  const g = document.createElement('button');
  g.className = 'golden';
  g.setAttribute('aria-label', 'Cookie doré');
  g.innerHTML = GOLDEN;
  g.style.left = 6 + Math.random() * 70 + '%';
  g.style.top = 8 + Math.random() * 50 + '%';
  g.addEventListener('pointerdown', e => {
    e.preventDefault();
    g.remove();
    S.gold++;
    const r = Math.random();
    let msg;
    if (r < 0.4) { S.buff.f = now() + 30000; msg = 'Frénésie ! Production x7 pendant 30 s'; }
    else if (r < 0.65) { S.buff.c = now() + 15000; msg = 'Tapotements dorés ! x10 pendant 15 s'; }
    else if (r < 0.9) { const v = Math.min(S.crumbs * 0.15, baseCps() * 900) + 13; gain(v); msg = 'Jackpot ! +' + fmt(v) + ' miettes'; }
    else { S.tickets++; msg = 'Ticket de gacha gratuit !'; renderTabs(); }
    burst(e.clientX, e.clientY, 0, true);
    toast(msg);
    if (S.tab === 'gacha') render();
  });
  st.append(g);
  setTimeout(() => g.remove(), 13000);
  S.nextGold = now() + (60000 + Math.random() * 90000) * 0.9 ** S.up.or;
}

// ============ Actions ============
const ACTS = {
  up(id) { const u = UPG.find(x => x.id === id); if (S.up[id] < u.max && spend(upCost(u))) S.up[id]++; },
  bld(id) { const x = BLD.find(b => b.id === id); if (spend(bCost(x, S.bulk))) S.b[id] += S.bulk; },
  bulk(n) { S.bulk = +n; },
  farm(i) { i = +i; if (i === S.farms.length && spend(FARMS[i].c)) { S.farms.push({x: 0}); dirtyCows(); renderHerd(); toast(FARMS[i].n + ' achetée !'); } },
  extra(i) { i = +i; if (S.farms[i].x < MAX_EXTRA && spend(extraCost(i))) { S.farms[i].x++; dirtyCows(); renderHerd(); } },
  pull1() { doPull(1); return true; },
  pull10() { doPull(10); return true; },
  ticket() { if (S.tickets > 0) { S.tickets--; doPull(1, true); } return true; },
  fuse(r) { fuse(+r); return true; },
  feed(id) { const c = S.cows.find(c => c.id === +id); if (c && c.l < MAX_LVL && spend(feedCost(c))) { c.l++; dirtyCows(); renderHerd(); } },
  sell(id) { const c = S.cows.find(c => c.id === +id); if (c) { gain(sellVal(c)); S.cows = S.cows.filter(k => k !== c); dirtyCows(); renderHerd(); toast(c.n + ' vendue : +' + fmt(sellVal(c))); } },
  close() { closeModal(); return true; },
  export() {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    $('savecode').value = code;
    navigator.clipboard?.writeText(code).then(() => toast('Code copié !'), () => toast('Code affiché, copie-le à la main'));
    return true;
  },
  import() {
    try {
      S = merge(JSON.parse(decodeURIComponent(escape(atob($('savecode').value.trim())))));
      dirtyCows(); renderHerd(); save(); toast('Partie chargée !');
    } catch { toast('Code invalide'); return true; }
  },
  reset() { S = fresh(); dirtyCows(); renderHerd(); save(); toast('Nouvelle partie'); },
};

document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]');
  if (t) { S.tab = t.dataset.tab; $('side').scrollTop = 0; render(); return; }
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled) return;
  if (b.dataset.confirm && b.dataset.armed !== '1') {
    b.dataset.armed = '1';
    const old = b.textContent;
    b.textContent = 'Sûr ?';
    setTimeout(() => { if (b.isConnected) { b.dataset.armed = ''; b.textContent = old; } }, 2500);
    return;
  }
  const skip = ACTS[b.dataset.act]?.(b.dataset.id);
  if (!skip) render();
});
$('modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

const cookie = $('cookie');
cookie.innerHTML = COOKIE;
cookie.addEventListener('pointerdown', e => { e.preventDefault(); tap(e.clientX, e.clientY); });
cookie.addEventListener('click', e => {
  if (e.detail === 0) { const r = cookie.getBoundingClientRect(); tap(r.left + r.width / 2, r.top + r.height / 2); }
});
cookie.addEventListener('contextmenu', e => e.preventDefault());

// ============ Boucle ============
function checkAch() {
  ACH.forEach(([n], i) => {
    if (!S.ach.includes(i) && ACH[i][2]()) { S.ach.push(i); toast('Succès : ' + n + ' (+3 %)'); if (S.tab === 'ach') render(); }
  });
}
function offline(sec) {
  const v = baseCps() * sec * 0.5;
  if (v < 1) return;
  gain(v);
  if (sec < 60) return;
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60);
  openModal(`<h2>Bon retour !</h2><p>Pendant ton absence (${h ? h + ' h ' : ''}${m} min), tes fours et tes vaches ont produit</p>
    <p style="font:700 34px Fredoka,sans-serif;color:var(--gold);margin:6px 0 14px">+${fmt(v)}</p>
    <button class="buy" data-act="close">Miam !</button>`);
}

let lastUi = 0, lastSlow = 0, lastSave = now();
function frame() {
  const t = now();
  const dt = (t - S.last) / 1000;
  S.last = t;
  if (dt > 10) offline(Math.min(dt, 8 * 3600));
  else if (dt > 0) gain(cps() * dt);

  if (t - lastUi > 80) {
    lastUi = t;
    $('crumbs').textContent = fmt(S.crumbs);
    $('cps').textContent = fmt(cps());
    $('perclick').textContent = '+' + fmt(clickVal()) + ' par tapotement';
    const bf = [];
    if (t < S.buff.f) bf.push(`Frénésie x7 · ${secs(S.buff.f - t)} s`);
    if (t < S.buff.c) bf.push(`Tapotements x10 · ${secs(S.buff.c - t)} s`);
    const html = bf.map(x => `<span class="chip">${x}</span>`).join('');
    if ($('buffs').innerHTML !== html) $('buffs').innerHTML = html;
  }
  if (t - lastSlow > 500) {
    lastSlow = t;
    refresh();
    checkAch();
    if (t > S.nextGold && !document.querySelector('.golden')) spawnGolden();
    document.title = fmt(S.crumbs) + ' miettes · MIAM';
  }
  if (t - lastSave > 5000) { lastSave = t; save(); }
  requestAnimationFrame(frame);
}

function start(hotData) {
  S = load(hotData);
  if (S.nextGold - now() > 200000) S.nextGold = now() + 60000;
  dirtyCows();
  renderHerd();
  render();
  const setH = () => document.documentElement.style.setProperty('--hh', $('top').offsetHeight + 'px');
  setH(); addEventListener('resize', setH);
  addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  window.claude?.hot?.snapshot?.(() => S);
  requestAnimationFrame(frame);
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? null);
}
