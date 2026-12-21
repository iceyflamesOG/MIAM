{
// ================================================================
//  MIAM — données
// ================================================================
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

// Races : chaque vache au pré donne son pouvoir (valeur x niveau de rareté, x2 si shiny)
const RACES = [
  {id:'holstein',  n:'Prim\'Holstein', w:35, body:'#ffffff', pow:'lait',  v:0,   d:'Bonne laitière : produit 2× plus de lait pour la cuisine'},
  {id:'normande',  n:'Normande',       w:20, body:'#fff3df', pow:'prod',  v:1,   d:'+1 % de production totale par rang de rareté'},
  {id:'highland',  n:'Highland',       w:15, body:'#c9783a', pow:'crit',  v:0.5, d:'+0,5 % de chance de critique par rang', fringe:true},
  {id:'jersiaise', n:'Jersiaise',      w:15, body:'#dcae7f', pow:'tap',   v:2,   d:'+2 % de puissance de tapotement par rang'},
  {id:'abondance', n:'Abondance',      w:10, body:'#a24a30', pow:'gold',  v:2,   d:'+2 % de cookies dorés par rang'},
  {id:'licorne',   n:'Vache-licorne',  w:5,  body:'#fbeaff', pow:'shiny', v:0.3, d:'+0,3 % de chance de shiny par rang', horn:true},
];
const EVENT_RACES = {
  noel:      {id:'noel',       n:'Vache de Noël',     body:'#ffffff', pow:'prod',  v:3,   d:'+3 % de production totale par rang', hat:true},
  halloween: {id:'citrouille', n:'Vache-citrouille',  body:'#ff9a3c', pow:'gold',  v:4,   d:'+4 % de cookies dorés par rang', stem:true},
  valentin:  {id:'coeur',      n:'Vache-cœur',        body:'#ffd1dc', pow:'tap',   v:4,   d:'+4 % de puissance de tapotement par rang', heart:true},
  paques:    {id:'paques',     n:'Vache en chocolat', body:'#8a5230', pow:'choco', v:0.1, d:'+0,1 chocolat/s par rang', ears:true},
};
const ALL_RACES = [...RACES, ...Object.values(EVENT_RACES)];
const RACE = Object.fromEntries(ALL_RACES.map(r => [r.id, r]));
const FEATURED = ['normande', 'highland', 'jersiaise', 'abondance', 'licorne'];

const EVENTS = {
  noel:      {n:'Noël à la ferme', d:'Vache de Noël au gacha, neige et cookies en pain d\'épices'},
  halloween: {n:'Halloween',       d:'Vache-citrouille au gacha et cookies-citrouilles'},
  valentin:  {n:'Saint-Valentin',  d:'Vache-cœur au gacha et cookies roses'},
  paques:    {n:'Pâques',          d:'Vache en chocolat au gacha et cookies en chocolat'},
};

const UPG = [
  {id:'ble',    n:'Meilleur blé',          d:'+1 miette par tapotement et plus de blé',     c:15,    g:1.55, max:100},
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

const ANIMALS = [
  {id:'poule',  n:'Poule',            p:3,   c:2000,  ing:'oeuf', ir:0.05, need:1},
  {id:'ruche',  n:'Ruche d\'abeilles', p:20,  c:25000, ing:'miel', ir:0.03, need:2},
  {id:'chevre', n:'Chèvre',           p:120, c:3e5,   ing:'lait', ir:0.06, need:3},
];

const ING = [
  {id:'ble', n:'Blé', col:'#f2cd57'}, {id:'lait', n:'Lait', col:'#e8f4ff'}, {id:'choco', n:'Chocolat', col:'#8a5230'},
  {id:'oeuf', n:'Œufs', col:'#ffe7b8'}, {id:'miel', n:'Miel', col:'#ffb000'},
];
const RECIPES = [
  {id:'lait',  n:'Cookie au lait',        cost:{lait:30, ble:20},            d:'Production x2 pendant 60 s'},
  {id:'triple',n:'Triple chocolat',       cost:{choco:40, ble:20},           d:'Tapotements x5 pendant 60 s'},
  {id:'crepe', n:'Crêpes de la ferme',    cost:{oeuf:20, lait:20, ble:20},   d:'Production x3 pendant 45 s'},
  {id:'epice', n:'Pain d\'épices au miel', cost:{miel:20, ble:30},           d:'Un ticket de gacha gratuit'},
  {id:'gateau',n:'Gâteau doré',           cost:{choco:50, oeuf:30, miel:30}, d:'Un cookie doré apparaît tout de suite'},
  {id:'tarte', n:'Tarte meuh-gnifique',   cost:{lait:100, choco:60, miel:40},d:'Chance de shiny x3 pour les 10 prochaines invocations'},
];

const WEATHER = {
  soleil: {n:'Soleil',      d:'Beau temps'},
  pluie:  {n:'Pluie',       d:'Le blé pousse 3× plus vite'},
  vent:   {n:'Vent',        d:'Les moulins tournent 2× plus vite'},
  orage:  {n:'Orage',       d:'Chance de shiny x2'},
  arc:    {n:'Arc-en-ciel', d:'Cookies dorés 2× plus fréquents'},
  neige:  {n:'Neige',       d:'+10 % de production'},
};

const PERKS = [
  {id:'depart',  n:'Départ rapide',       d:'Recommence avec la petite ferme, 10 apprentis et 1 000 miettes', c:3, max:1},
  {id:'garde',   n:'Lien éternel',        d:'Tu gardes toutes tes vaches quand tu renais',                  c:10, max:1},
  {id:'chance',  n:'Étoile filante',      d:'+1 % de chance de shiny',                                      c:5, max:3},
  {id:'pitie',   n:'Bergère patiente',    d:'La légendaire garantie arrive 10 invocations plus tôt',        c:4, max:3},
  {id:'cuisine', n:'Grand-mère cuisinière', d:'Tous les ingrédients poussent 2× plus vite',                c:6, max:1},
  {id:'auto',    n:'Mains invisibles',    d:'Tapote tout seul 1 fois par seconde',                          c:8, max:5},
];

const QT = [
  {k:'tap',  ns:[300, 800, 1500], t:n => `Tapote ${fmt(n)} fois le cookie`},
  {k:'pull', ns:[3, 5, 10],       t:n => `Invoque ${n} vaches`},
  {k:'bld',  ns:[10, 20, 40],     t:n => `Achète ${n} bâtiments`},
  {k:'gold', ns:[1, 2, 3],        t:n => `Attrape ${n} cookie${n > 1 ? 's' : ''} doré${n > 1 ? 's' : ''}`},
  {k:'bake', ns:[1, 2, 3],        t:n => `Cuisine ${n} recette${n > 1 ? 's' : ''}`},
  {k:'game', ns:[1, 2, 3],        t:n => `Joue ${n} fois à un mini-jeu`},
  {k:'feed', ns:[2, 4, 6],        t:n => `Nourris tes vaches ${n} fois`},
];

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
  ['Renaissance',       'Renaître une première fois',     () => S.prest >= 1],
  ['Collectionneur',    '10 cases du Vachedex',           () => dexInfo().n >= 10],
  ['Race complète',     'Compléter une race au Vachedex', () => dexInfo().full >= 1],
  ['Chef pâtissier',    'Cuisiner une recette',           () => S.baked >= 1],
  ['Joueur',            'Jouer à un mini-jeu',            () => S.played >= 1],
  ['Assidu',            'Finir les 3 quêtes du jour',     () => S.qdone >= 1],
  ['Esprit de fête',    'Obtenir une vache d\'évènement', () => Object.keys(S.dex).some(k => EVENT_RACES[eventOf(k.split('|')[0])])],
  ['Basse-cour',        'Posséder 10 poules',             () => S.a.poule >= 10],
  ['Chasseur d\'orage', 'Obtenir une shiny pendant un orage', () => S.storm >= 1],
];
const eventOf = race => Object.keys(EVENT_RACES).find(k => EVENT_RACES[k].id === race);

// ================================================================
//  Dessins
// ================================================================
const cookieSVG = (id, a, b, c, chip) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${id}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset=".65" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs>
<path d="M100 6c14 0 18 8 30 10s22-2 30 8 4 20 10 30 18 14 18 28-10 18-10 30 8 22 0 32-20 6-28 14-12 22-28 24-20-6-32-6-22 10-34 4-8-20-16-28-24-6-30-18 4-20 2-32-14-20-8-32 20-12 26-22 2-24 14-32 20 2 30-4 16-16 30-16z" fill="url(#${id})" stroke="${c}" stroke-width="5"/>
${[[60,60,14,10,20],[120,48,11,8,-30],[150,96,13,9,40],[88,104,15,11,-10],[56,134,11,9,25],[122,146,14,10,-35],[95,70,7,5,0],[140,126,7,6,10],[40,96,8,6,0]].map(([x,y,rx,ry,r])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${chip}"/><ellipse cx="${x-3}" cy="${y-3}" rx="${rx/3}" ry="${ry/3}" fill="#fff" opacity=".18"/>`).join('')}
${[[75,40],[140,70],[110,125],[70,160],[160,150],[45,75]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".35"/>`).join('')}</svg>`;

const COOKIE = cookieSVG('cg', '#f6cd8a', '#d9934a', '#93531f', '#4a2614');
const GOLDENS = {
  '':        cookieSVG('gg', '#fff6b0', '#ffcd3c', '#c98a00', '#b06a00'),
  noel:      cookieSVG('gn', '#f7c48c', '#c97a3a', '#7a4320', '#ffffff'),
  halloween: cookieSVG('gh', '#ffc27a', '#ff8a1e', '#8a3a00', '#2a1530'),
  valentin:  cookieSVG('gv', '#ffd6e2', '#ff7fa3', '#b7325a', '#ffffff'),
  paques:    cookieSVG('gp', '#b8784a', '#7a4428', '#3f2010', '#ffd23f'),
};

function cowSVG(r, race = 'holstein') {
  const c = RAR[r].col, k = '#3a2a22', R = RACE[race] || RACES[0], body = R.body;
  let top;
  if (R.hat) top = `<path d="M56 12 Q60 -4 76 4 L74 12z" fill="#e0262f" stroke="${k}" stroke-width="1.5"/><rect x="54" y="9" width="23" height="5" rx="2.5" fill="#fff" stroke="${k}" stroke-width="1"/><circle cx="77" cy="4" r="3.5" fill="#fff" stroke="${k}" stroke-width="1"/>`;
  else if (R.horn) top = `<path d="M64 9 L67 -6 L70 9z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/><path d="M65 4 l4 -1 M65.5 0 l3 -1" stroke="#a87400" stroke-width="1"/>`;
  else if (R.stem) top = `<path d="M65 9 q-1-6 4-8" stroke="#3f7a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M68 3 q6-4 8 1 q-5 2-8-1z" fill="#45c066"/>`;
  else if (R.heart) top = `<path d="M66 6 c-3-5-10-2-6 3 l6 5 l6-5 c4-5-3-8-6-3z" fill="#ff4f7b" stroke="${k}" stroke-width="1"/>`;
  else if (R.ears) top = `<ellipse cx="59" cy="0" rx="3" ry="8" fill="${body}" stroke="${k}" stroke-width="1.5"/><ellipse cx="72" cy="0" rx="3" ry="8" fill="${body}" stroke="${k}" stroke-width="1.5"/>`;
  else if (r >= 4) top = `<path d="M57 9 l1-8 l5 5 l3-7 l3 7 l5-5 l1 8z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/>`;
  else top = `<path d="M58 10 l-3-6 M72 10 l3-6" stroke="#efe0b8" stroke-width="3.5" stroke-linecap="round"/>`;
  const crown = r >= 4 && (R.hat || R.horn || R.stem || R.heart || R.ears) ? `<path d="M20 18 l1-7 l4 4 l3-6 l3 6 l4-4 l1 7z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/>` : '';
  const fringe = R.fringe ? `<path d="M55 13 q4-8 10-3 q5-6 11 2 q-4 1-6 4 q-3-3-6 0 q-3-3-9-3z" fill="#a8582a"/>` : '';
  return `<svg viewBox="0 -8 80 68" aria-hidden="true">
${r >= 5 ? `<circle cx="40" cy="30" r="30" fill="${c}" opacity=".25"/>` : ''}
<path d="M10 26q-7 5-4 14" stroke="${k}" stroke-width="2.5" fill="none"/>
${[[16,38],[26,40],[44,40],[54,38]].map(([x,y])=>`<rect x="${x}" y="${y}" width="6" height="${54-y}" rx="2" fill="${k}"/>`).join('')}
<rect x="8" y="18" width="56" height="28" rx="13" fill="${body}" stroke="${k}" stroke-width="2.5"/>
<path d="M17 21q9-3 11 6q-2 9-11 6q-6-5 0-12z" fill="${c}"/>
<ellipse cx="44" cy="34" rx="7.5" ry="5.5" fill="${c}"/><ellipse cx="35" cy="22.5" rx="4" ry="3" fill="${c}"/>
<ellipse cx="40" cy="47" rx="5" ry="3" fill="#ffb3c1"/>
<ellipse cx="54" cy="14" rx="4.5" ry="2.6" fill="${c}" stroke="${k}" stroke-width="1.5"/>
<rect x="55" y="8" width="21" height="22" rx="9" fill="${body}" stroke="${k}" stroke-width="2.5"/>
<ellipse cx="66" cy="25" rx="9.5" ry="6" fill="#ffb3c1" stroke="${k}" stroke-width="2"/>
<circle cx="62.5" cy="25" r="1.3" fill="#7a3b4a"/><circle cx="69.5" cy="25" r="1.3" fill="#7a3b4a"/>
<circle cx="61.5" cy="15" r="2.2" fill="#222"/><circle cx="71" cy="15" r="2.2" fill="#222"/>
<circle cx="62.2" cy="14.3" r=".7" fill="#fff"/><circle cx="71.7" cy="14.3" r=".7" fill="#fff"/>
${fringe}${top}${crown}</svg>`;
}
const HEN = `<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M14 32v4M22 32v4" stroke="#e08a1e" stroke-width="2"/><path d="M6 16q-2-10 6-8 q10 0 16 8 q4 16-12 16 q-12 0-10-16z" fill="#fff" stroke="#3a2a22" stroke-width="2"/><circle cx="28" cy="12" r="7" fill="#fff" stroke="#3a2a22" stroke-width="2"/><path d="M26 5 q2-4 4 0 q2-3 3 1" fill="#e0262f"/><path d="M34 12 l5 2 l-5 2z" fill="#ffb000"/><circle cx="30" cy="11" r="1.4" fill="#222"/><path d="M28 18 q2 4 0 5" stroke="#e0262f" stroke-width="2" fill="none"/></svg>`;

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
  poule: HEN.replace('viewBox="0 0 40 36"', 'viewBox="0 0 40 40"'),
  ruche: I(`<path d="M8 34h24l-2-6h-20zM10 28h20l-2-6H12zM12 22h16l-3-6H15zM15 16h10l-5-8z" fill="#ffb000" stroke="#3a2a22" stroke-width="1.8" stroke-linejoin="round"/><circle cx="20" cy="30" r="2.5" fill="#3a2a22"/><g fill="#3a2a22"><ellipse cx="33" cy="10" rx="3" ry="2"/></g><path d="M32 8l-2-3M34 8l2-3" stroke="#bfe0ff" stroke-width="2"/>`),
  chevre: I(`<rect x="8" y="16" width="22" height="12" rx="6" fill="#f2efe6" stroke="#3a2a22" stroke-width="2"/><path d="M11 28v8M16 28v8M24 28v8M28 28v8" stroke="#3a2a22" stroke-width="2.5"/><rect x="26" y="8" width="10" height="12" rx="4" fill="#f2efe6" stroke="#3a2a22" stroke-width="2"/><path d="M28 8q-2-6 2-6M34 8q2-6-2-6" stroke="#8a6a4a" stroke-width="2" fill="none"/><path d="M31 20v4" stroke="#8a6a4a" stroke-width="2"/><circle cx="33" cy="13" r="1.3" fill="#222"/>`),
  traite: I(`<path d="M9 14h22l-3 22H12z" fill="#c0c7cf" stroke="#3a2a22" stroke-width="2"/><path d="M11 20h18" stroke="#fff" stroke-width="4"/><path d="M9 14q11-12 22 0" stroke="#3a2a22" stroke-width="2" fill="none"/>`),
  pluie: I(`${[[10,8],[24,4],[30,18],[14,22],[22,30]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4.5" ry="3.5" fill="#4a2614"/>`).join('')}<ellipse cx="30" cy="32" rx="4.5" ry="3.5" fill="#ffd23f"/>`),
  star: I(`<path d="M20 3l4 12 13 1-10 8 4 13-11-7-11 7 4-13L3 16l13-1z" fill="#fff3e2" stroke="#ffd23f" stroke-width="2" stroke-linejoin="round"/>`),
  quest: I(`<rect x="8" y="4" width="24" height="32" rx="3" fill="#fff3e2" stroke="#3a2a22" stroke-width="2"/><path d="M13 13l3 3 6-6M13 23l3 3 6-6" stroke="#45c066" stroke-width="2.5" fill="none"/><path d="M25 15h3M25 25h3" stroke="#3a2a22" stroke-width="2"/>`),
};
const BICON = {apprenti:'apprenti', four:'b_four', moulin:'moulin', choco:'b_choco', usine:'usine', labo:'labo', portail:'portail'};
const RICON = {lait:'lait', triple:'choco', crepe:'ble', epice:'ruche', gateau:'or', tarte:'pepite'};

const MACHINE = `<svg class="machine" viewBox="0 0 120 150" aria-hidden="true"><rect x="22" y="94" width="76" height="52" rx="8" fill="#ff5a7a" stroke="#3a2117" stroke-width="4"/><circle cx="60" cy="56" r="46" fill="#dff4ff" stroke="#3a2117" stroke-width="4"/>${[[40,62,'#ffb000'],[62,74,'#3d8bff'],[80,56,'#45c066'],[52,40,'#c45cff'],[72,36,'#b9b2a8'],[34,82,'#a8693a'],[86,78,'#ffb000']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="10" fill="${c}" stroke="#3a2117" stroke-width="2"/>`).join('')}<rect x="48" y="112" width="24" height="18" rx="4" fill="#3a2117"/><circle cx="88" cy="118" r="7" fill="#ffd23f" stroke="#3a2117" stroke-width="3"/></svg>`;

// ================================================================
//  Outils
// ================================================================
const SUF = ['k', 'M', 'Md', 'Bn', 'Bd', 'Tn', 'Td', 'Qa', 'Qd', 'Qi'];
function fmt(n) {
  if (!isFinite(n)) return '∞';
  if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1).replace('.', ',') : Math.floor(n).toString();
  let i = -1;
  while (n >= 1000 && i < SUF.length - 1) { n /= 1000; i++; }
  return n.toFixed(n < 10 ? 2 : n < 100 ? 1 : 0).replace('.', ',') + ' ' + SUF[i];
}
const dec = v => String(+v.toFixed(2)).replace('.', ',');
const secs = ms => Math.max(0, Math.ceil(ms / 1000));
const mmss = ms => { const s = secs(ms); return s >= 60 ? Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') : s + ' s'; };
const now = () => Date.now();
const pickW = (arr, w = x => x.w) => {
  let x = Math.random() * arr.reduce((a, o) => a + w(o), 0);
  for (const o of arr) { x -= w(o); if (x < 0) return o; }
  return arr[arr.length - 1];
};
function today() { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function seeded(str) {
  let h = 1779033703;
  for (const ch of str) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; }
  return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
function currentEvent() {
  const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
  if (m === 12 || (m === 1 && day <= 6)) return 'noel';
  if ((m === 10 && day >= 15) || (m === 11 && day <= 5)) return 'halloween';
  if (m === 2 && day >= 7 && day <= 21) return 'valentin';
  if ((m === 3 && day >= 20) || (m === 4 && day <= 20)) return 'paques';
  return null;
}
function featured() {
  const wk = Math.floor((now() - new Date(2026, 0, 5).getTime()) / (7 * 864e5));
  return RACE[FEATURED[((wk % FEATURED.length) + FEATURED.length) % FEATURED.length]];
}

// ================================================================
//  Sons et vibrations
// ================================================================
let AC = null;
function ac() {
  if (!S.opt.son) return null;
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
  } catch { return null; }
  return AC;
}
function tone(f, d, type = 'sine', vol = 0.12, f2 = f, delay = 0) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + d + 0.05);
}
function moo(pitch = 1) {
  const a = ac(); if (!a) return;
  const t = a.currentTime, g = a.createGain(), lp = a.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = 650;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.22, t + 0.12);
  g.gain.setValueAtTime(0.22, t + 0.7);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
  lp.connect(g).connect(a.destination);
  for (const m of [1, 1.5]) {
    const o = a.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(120 * pitch * m, t);
    o.frequency.linearRampToValueAtTime(165 * pitch * m, t + 0.3);
    o.frequency.linearRampToValueAtTime(105 * pitch * m, t + 1.1);
    o.connect(lp); o.start(t); o.stop(t + 1.2);
  }
}
const SFX = {
  tap: () => tone(480 + Math.random() * 220, 0.07, 'triangle', 0.07, 260),
  crit: () => { tone(880, 0.12, 'square', 0.05, 1500); tone(1320, 0.15, 'triangle', 0.06, 1760, 0.05); },
  buy: () => { tone(660, 0.08, 'triangle', 0.08); tone(990, 0.1, 'triangle', 0.08, 990, 0.07); },
  gold: () => [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0.16, 'triangle', 0.08, f, i * 0.07)),
  fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'square', 0.05, f, i * 0.11)),
  good: () => tone(740, 0.1, 'triangle', 0.08, 1100),
  bad: () => tone(220, 0.15, 'sawtooth', 0.05, 140),
};
function buzz(p) { if (S.opt.vib) try { navigator.vibrate?.(p); } catch {} }

// ================================================================
//  État et sauvegarde
// ================================================================
function fresh() {
  return {
    v: 2, crumbs: 0, total: 0, run: 0, clicks: 0,
    up: Object.fromEntries(UPG.map(u => [u.id, 0])),
    b: Object.fromEntries(BLD.map(x => [x.id, 0])),
    a: Object.fromEntries(ANIMALS.map(x => [x.id, 0])),
    ing: Object.fromEntries(ING.map(x => [x.id, 0])),
    farms: [], cows: [], nid: 1,
    pulls: 0, pr: 0, pity: 0, tickets: 0, best: -1, shinies: 0, fus: 0, storm: 0,
    gold: 0, nextGold: now() + 60000,
    buff: {f: 0, c: 0, p2: 0, p3: 0, t5: 0}, sb: 0,
    ach: [], dex: {}, q: {}, qdone: 0, baked: 0, played: 0,
    stars: 0, spent: 0, prest: 0, perk: Object.fromEntries(PERKS.map(p => [p.id, 0])),
    cd: {traite: 0, pluie: 0},
    w: {t: 'soleil', until: 0}, banner: 'week',
    opt: {son: true, vib: true},
    last: now(), tab: 'up', bulk: 1,
  };
}
function merge(d) {
  const s = fresh();
  if (!d || typeof d !== 'object') return s;
  for (const k in s) if (k in d && d[k] != null) s[k] = (typeof s[k] === 'object' && !Array.isArray(s[k])) ? {...s[k], ...d[k]} : d[k];
  if (d.run == null) s.run = s.total;
  for (const c of s.cows) {
    c.race ||= 'holstein';
    const key = c.race + '|' + c.r;
    s.dex[key] = Math.max(s.dex[key] || 0, c.s ? 2 : 1);
  }
  return s;
}
let S;
function load(hot) {
  if (hot && hot.v) return merge(hot);
  try { return merge(JSON.parse(localStorage.getItem(SAVE_KEY))); } catch { return fresh(); }
}
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch {} }

// ================================================================
//  Calculs
// ================================================================
const upCost = u => Math.ceil(u.c * u.g ** S.up[u.id]);
const bMult = n => 2 ** MILESTONES.filter(t => n >= t).length;
const bCost = (x, n = 1) => Math.ceil(x.c * 1.15 ** S.b[x.id] * (1.15 ** n - 1) / 0.15);
const aCost = x => Math.ceil(x.c * 1.15 ** S.a[x.id]);
const cowProd = c => RAR[c.r].p * (c.s ? SHINY_MULT : 1) * (1 + 0.25 * (c.l - 1));
const slots = () => S.farms.reduce((a, f, i) => a + FARMS[i].s + f.x, 0);
const powVal = c => RACE[c.race].v * (c.r + 1) * (c.s ? 2 : 1);

let activeCache = null, powCache = null;
function active() {
  if (!activeCache) {
    const sorted = [...S.cows].sort((a, b) => cowProd(b) - cowProd(a));
    activeCache = new Set(sorted.slice(0, slots()).map(c => c.id));
  }
  return activeCache;
}
function pows() {
  if (!powCache) {
    powCache = {prod: 0, crit: 0, tap: 0, gold: 0, shiny: 0, choco: 0, lait: 0};
    const a = active();
    for (const c of S.cows) if (a.has(c.id)) {
      const R = RACE[c.race];
      if (R.pow === 'lait') powCache.lait += 0.04 * (c.r + 1);
      else powCache[R.pow] += powVal(c);
      powCache.lait += 0.04 * (c.r + 1) * (c.s ? 2 : 1);
    }
  }
  return powCache;
}
const dirtyCows = () => { activeCache = null; powCache = null; };

function dexInfo() {
  let n = 0, sh = 0, full = 0;
  for (const R of ALL_RACES) {
    let all = true;
    for (let r = 0; r < RAR.length; r++) {
      const v = S.dex[R.id + '|' + r] || 0;
      if (v) n++; else all = false;
      if (v === 2) sh++;
    }
    if (all) full++;
  }
  return {n, sh, full, mult: 1 + 0.01 * n + 0.02 * sh + 0.1 * full};
}
let dexCache = null;
const dexMult = () => (dexCache ??= dexInfo()).mult;

const weather = () => S.w.t;
const cowMult = () => (1 + 0.25 * S.up.lait) * 1.25 ** S.farms.length;
const achMult = () => 1 + 0.03 * S.ach.length;
const starMult = () => 1 + 0.05 * S.stars;
const globalMult = () => achMult() * starMult() * dexMult() * (1 + pows().prod / 100) * (weather() === 'neige' ? 1.1 : 1);
function bldCps() {
  let t = 0;
  for (const x of BLD) t += S.b[x.id] * x.p * bMult(S.b[x.id]) * (x.id === 'moulin' && weather() === 'vent' ? 2 : 1);
  return t * (1 + 0.2 * S.up.four);
}
function cowCps() {
  const a = active();
  let t = 0;
  for (const c of S.cows) if (a.has(c.id)) t += cowProd(c);
  return t * cowMult();
}
const animalCps = () => ANIMALS.reduce((t, x) => t + S.a[x.id] * x.p, 0) * 1.25 ** S.farms.length;
const baseCps = () => (bldCps() + cowCps() + animalCps()) * globalMult();
function prodBuff() { const t = now(); return (t < S.buff.f ? 7 : 1) * (t < S.buff.p2 ? 2 : 1) * (t < S.buff.p3 ? 3 : 1); }
function tapBuff() { const t = now(); return (t < S.buff.c ? 10 : 1) * (t < S.buff.t5 ? 5 : 1); }
const cps = () => baseCps() * prodBuff();
const clickVal = () => ((1 + S.up.ble) * (1 + 0.5 * S.up.choco) * (1 + pows().tap / 100) * globalMult() + cps() * 0.01 * S.up.pepite) * tapBuff();
const critChance = () => 0.04 * S.up.agile + pows().crit / 100;
function shinyChance() {
  let c = 0.02 + 0.005 * S.up.trefle + pows().shiny / 100 + 0.01 * S.perk.chance;
  if (weather() === 'orage') c *= 2;
  if (S.sb > 0) c *= 3;
  return Math.min(c, 0.9);
}
const pity = () => 60 - 10 * S.perk.pitie;
const pullCost = (k = S.pr) => Math.ceil(100 * 1.09 ** k);
function pull10Cost() { let t = 0; for (let i = 0; i < 10; i++) t += pullCost(S.pr + i); return Math.ceil(t * 0.9); }
const feedCost = c => Math.ceil(RAR[c.r].p * (c.s ? SHINY_MULT : 1) * 80 * 1.6 ** (c.l - 1));
const sellVal = c => Math.ceil(RAR[c.r].p * (c.s ? SHINY_MULT : 1) * 40 * c.l);
const MAX_LVL = 25;
const extraCost = i => Math.ceil(FARMS[i].c * 2 * 3 ** S.farms[i].x);
const ingCap = () => 200 + 100 * S.farms.length;
function ingRates() {
  const m = S.perk.cuisine ? 2 : 1, p = pows();
  return {
    ble:   (0.1 + 0.03 * S.b.moulin + 0.05 * S.farms.length + 0.01 * S.up.ble) * (weather() === 'pluie' ? 3 : 1) * m,
    lait:  (p.lait + 0.06 * S.a.chevre) * (1 + 0.1 * S.up.lait) * m,
    choco: (0.08 + 0.02 * S.b.choco + p.choco) * m,
    oeuf:  0.05 * S.a.poule * m,
    miel:  0.03 * S.a.ruche * m,
  };
}
const starsGain = () => Math.floor(Math.cbrt(S.run / 1e9));
const goldInterval = () => (60000 + Math.random() * 90000) * 0.9 ** S.up.or / (1 + pows().gold / 100) / (weather() === 'arc' ? 2 : 1);
const mgReward = () => Math.max(baseCps() * 20, clickVal() * 30, 50);

function gain(v) { S.crumbs += v; S.total += v; S.run += v; }
function spend(c) { if (S.crumbs < c) return false; S.crumbs -= c; return true; }

// ================================================================
//  Quêtes du jour
// ================================================================
function ensureQuests() {
  if (S.q.day === today()) return;
  const rnd = seeded('miam' + today());
  const pool = [...QT], list = [];
  while (list.length < 3) {
    const t = pool.splice(Math.floor(rnd() * pool.length), 1)[0];
    const i = Math.floor(rnd() * 3);
    list.push({k: t.k, i, goal: t.ns[i], p: 0, done: false, got: false});
  }
  S.q = {day: today(), list, bonus: false};
}
function qp(k, n = 1) {
  ensureQuests();
  for (const q of S.q.list) if (q.k === k && !q.done) {
    q.p = Math.min(q.goal, q.p + n);
    if (q.p >= q.goal) { q.done = true; toast('Quête terminée : ' + QT.find(t => t.k === k).t(q.goal)); SFX.good(); renderTabs(); }
  }
}
const questReward = q => q.i === 2 ? 2 : 1;

// ================================================================
//  Gacha
// ================================================================
function rollRarity(minR = 0) {
  S.pity++;
  let r = S.pity >= pity() ? (Math.random() < 0.85 ? 4 : 5) : RAR.indexOf(pickW(RAR));
  r = Math.max(r, minR);
  if (r >= 4) S.pity = 0;
  return r;
}
function rollRace() {
  const ev = currentEvent();
  if (S.banner === 'event' && ev && Math.random() < 0.4) return EVENT_RACES[ev].id;
  if (S.banner === 'week' && Math.random() < 0.4) return featured().id;
  return pickW(RACES).id;
}
function makeCow(r, shiny, race) {
  const s = shiny ?? Math.random() < shinyChance();
  const c = {id: S.nid++, r, s, l: 1, race: race || rollRace(), n: NAMES[Math.floor(Math.random() * NAMES.length)]};
  S.cows.push(c);
  S.best = Math.max(S.best, r);
  if (s) { S.shinies++; if (weather() === 'orage') S.storm++; }
  const key = c.race + '|' + r;
  S.dex[key] = Math.max(S.dex[key] || 0, s ? 2 : 1);
  dexCache = null;
  dirtyCows();
  return c;
}
function doPull(n, free) {
  if (!free && !spend(n === 10 ? pull10Cost() : pullCost())) return;
  const got = [];
  for (let i = 0; i < n; i++) {
    const guaranteeRare = n === 10 && i === n - 1 && !got.some(c => c.r >= 3);
    got.push(makeCow(rollRarity(guaranteeRare ? 3 : 0)));
    S.pulls++;
    if (!free) S.pr++;
    if (S.sb > 0) S.sb--;
  }
  qp('pull', n);
  reveal(got);
  renderHerd();
  render();
}
function reveal(got) {
  const best = Math.max(...got.map(c => c.r)), shiny = got.some(c => c.s);
  openModal(`<h2>Invocation…</h2><div class="shake">${MACHINE}</div>`);
  buzz(20);
  setTimeout(() => {
    openModal(`<h2>${shiny ? 'Shiny !!' : best >= 4 ? RAR[best].n + ' !' : 'Nouvelles vaches'}</h2>
      <div class="reveal">${got.map((c, i) => cowCard(c, false, `--i:${i * 0.12}s`, c.r >= 4 || c.s ? 'big' : '')).join('')}</div>
      <button class="buy" data-act="close">Meuh !</button>`);
    if (best >= 4 || shiny) { SFX.fanfare(); buzz([60, 40, 120]); setTimeout(() => moo(0.9), 450); }
    else if (best >= 3) moo(1.1);
    else SFX.good();
  }, got.length > 1 ? 900 : 650);
}
function fuse(r) {
  const pool = S.cows.filter(c => c.r === r).sort((a, b) => (a.s - b.s) || (a.l - b.l));
  if (pool.length < 3 || r >= RAR.length - 1) return;
  const used = pool.slice(0, 3);
  const ids = new Set(used.map(c => c.id));
  S.cows = S.cows.filter(c => !ids.has(c.id));
  const c = makeCow(r + 1, used.some(c => c.s) || undefined, used[Math.floor(Math.random() * 3)].race);
  S.fus++;
  reveal([c]);
  renderHerd();
  render();
}

// ================================================================
//  Météo
// ================================================================
function newWeather(silent) {
  const ev = currentEvent(), prev = S.w.t;
  const pool = [['soleil', 40], ['pluie', 20], ['vent', 15], ['orage', 10], ['arc', prev === 'pluie' ? 30 : 3]];
  if (ev === 'noel') pool.push(['neige', 30]);
  let t = pickW(pool, x => x[1])[0];
  S.w = {t, until: now() + (180 + Math.random() * 150) * 1000};
  dirtyCows();
  applyScene();
  if (!silent && t !== prev) toast(`Météo : ${WEATHER[t].n} · ${WEATHER[t].d}`);
}
function applyScene() {
  const ev = currentEvent();
  $('stage').dataset.w = S.w.t;
  $('stage').dataset.ev = ev || '';
  $('hud').innerHTML = (ev ? `<span class="chip ev">${EVENTS[ev].n}</span>` : '') +
    `<span class="chip w">${WEATHER[S.w.t].n}${S.w.t !== 'soleil' ? ' · ' + WEATHER[S.w.t].d : ''}</span>`;
}

// ================================================================
//  Prestige
// ================================================================
const RESET = ['crumbs', 'run', 'up', 'b', 'a', 'farms', 'ing', 'buff', 'pr', 'sb', 'cd'];
function prestige() {
  const g = starsGain();
  if (g < 1) return;
  const f = fresh();
  for (const k of RESET) S[k] = f[k];
  if (!S.perk.garde) S.cows = [];
  S.stars += g;
  S.prest++;
  if (S.perk.depart) { S.farms = [{x: 0}]; S.b.apprenti = 10; S.crumbs = 1000; }
  dirtyCows(); dexCache = null;
  renderHerd(); save();
  closeModal();
  SFX.fanfare(); buzz([40, 40, 80]);
  toast(`Renaissance ! +${g} étoile${g > 1 ? 's' : ''} de sucre`);
}

// ================================================================
//  Interface
// ================================================================
const TABS = [['up','Améliorations'],['bld','Bâtiments'],['farm','Fermes'],['gacha','Gacha'],['herd','Étable'],['dex','Vachedex'],['cook','Cuisine'],['games','Jeux'],['quest','Quêtes'],['star','Prestige'],['ach','Succès'],['opt','Options']];

const row = (icon, title, desc, btn, cls = '') => `<div class="row ${cls}"><div class="ic">${icon}</div><div class="tx"><b>${title}</b><p>${desc}</p></div>${btn}</div>`;
const buyBtn = (act, id, cost, label) => `<button class="buy" data-act="${act}" data-id="${id}" data-cost="${cost}">${label ?? fmt(cost)}</button>`;
const maxBtn = '<button class="buy" disabled>Max</button>';

function powTxt(c) {
  const R = RACE[c.race], v = dec(powVal(c));
  return {lait: 'Lait x2', prod: `+${v} % prod.`, crit: `+${v} % critique`, tap: `+${v} % tapot.`, gold: `+${v} % dorés`, shiny: `+${v} % shiny`, choco: `+${v} choco/s`}[R.pow];
}
function cowCard(c, actions, style = '', extra = '') {
  const idle = actions && !active().has(c.id);
  return `<div class="cowc ${c.s ? 'shiny' : ''} ${idle ? 'idle' : ''} ${extra}" style="--rc:${RAR[c.r].col};${style}">
    ${actions && !idle ? '<span class="tag">Au pré</span>' : ''}
    ${cowSVG(c.r, c.race)}
    <b>${c.n}</b>
    <div class="meta"><span class="rl">${RAR[c.r].n}${c.s ? ' shiny' : ''}</span> · niv. ${c.l}</div>
    <div class="meta">${RACE[c.race].n} · ${powTxt(c)}</div>
    <div class="meta">${fmt(cowProd(c) * cowMult() * globalMult())} / s</div>
    ${actions ? `<div class="acts">
      ${c.l < MAX_LVL ? buyBtn('feed', c.id, feedCost(c), 'Nourrir<br>' + fmt(feedCost(c))) : maxBtn}
      <button class="buy ghost" data-act="sell" data-id="${c.id}" data-confirm="1">Vendre</button>
    </div>` : ''}
  </div>`;
}
const ingList = cost => Object.entries(cost).map(([k, v]) => `${v} ${ING.find(i => i.id === k).n.toLowerCase()}`).join(' · ');
const canCook = cost => Object.entries(cost).every(([k, v]) => S.ing[k] >= v);

const VIEWS = {
  up() {
    return `<h2>Améliorations</h2><p class="sub">De meilleurs ingrédients pour de meilleurs cookies.</p>` +
      UPG.map(u => row(ICON[u.id], `${u.n}<small>niv. ${S.up[u.id]}</small>`, u.d, S.up[u.id] >= u.max ? maxBtn : buyBtn('up', u.id, upCost(u)))).join('');
  },
  bld() {
    return `<h2>Bâtiments</h2><p class="sub">Ils cuisent des cookies tout seuls. Chaque palier (25, 50, 100…) double leur production.</p>
      <div class="seg">${[1, 10, 100].map(n => `<button data-act="bulk" data-id="${n}" class="${S.bulk === n ? 'on' : ''}">x${n}</button>`).join('')}</div>` +
      BLD.map((x, i) => {
        const k = S.b[x.id];
        if (!(i === 0 || S.b[BLD[i - 1].id] > 0 || k > 0)) return row(ICON.lock, '???', 'Achète le bâtiment précédent pour le découvrir.', '', 'lock');
        const next = MILESTONES.find(t => t > k);
        const each = x.p * bMult(k) * (1 + 0.2 * S.up.four) * globalMult() * (x.id === 'moulin' && weather() === 'vent' ? 2 : 1);
        return row(ICON[BICON[x.id]], `${x.n}<small>${k}</small>`, `${fmt(each)} / s chacun${next ? ` · palier ${next} : x2` : ''}`,
          buyBtn('bld', x.id, bCost(x, S.bulk), (S.bulk > 1 ? `x${S.bulk} ` : '') + fmt(bCost(x, S.bulk))));
      }).join('');
  },
  farm() {
    const sl = slots();
    return `<h2>Fermes</h2><p class="sub">Chaque ferme donne des places pour tes vaches et +25 % de production pour les vaches et les animaux. Places : <b>${Math.min(S.cows.length, sl)} / ${sl}</b> · bonus x${fmt(cowMult())}</p>` +
      FARMS.map((f, i) => {
        if (i < S.farms.length) {
          const x = S.farms[i].x;
          return row(ICON.farm, `${f.n}<small>${f.s + x} places</small>`, 'Agrandir l\'étable : +1 place', x >= MAX_EXTRA ? maxBtn : buyBtn('extra', i, extraCost(i)));
        }
        if (i === S.farms.length) return row(ICON.farm, f.n, `${f.s} places pour vaches · +25 % de lait`, buyBtn('farm', i, f.c, 'Acheter ' + fmt(f.c)));
        return row(ICON.lock, '???', 'Achète la ferme précédente.', '', 'lock');
      }).join('') +
      `<h2>Animaux de la ferme</h2><p class="sub">Ils produisent des miettes et des ingrédients pour la cuisine.</p>` +
      ANIMALS.map(x => S.farms.length < x.need
        ? row(ICON.lock, x.n, `Il faut ${x.need} ferme${x.need > 1 ? 's' : ''}.`, '', 'lock')
        : row(ICON[x.id], `${x.n}<small>${S.a[x.id]}</small>`, `${fmt(x.p * 1.25 ** S.farms.length * globalMult())} / s et ${dec(x.ir)} ${ING.find(i => i.id === x.ing).n.toLowerCase()}/s chacun`, buyBtn('animal', x.id, aCost(x)))).join('');
  },
  gacha() {
    const tot = RAR.reduce((a, x) => a + x.w, 0), ev = currentEvent(), F = featured();
    if (!ev && S.banner === 'event') S.banner = 'week';
    const banner = S.banner === 'event' ? EVENT_RACES[ev] : F;
    const sc = shinyChance() * 100;
    return `<h2>Gacha des vaches</h2><p class="sub">Les meilleures vaches vont au pré en premier, s'il reste de la place dans tes fermes.</p>
      <div class="seg">
        <button data-act="banner" data-id="week" class="${S.banner === 'week' ? 'on' : ''}">Semaine : ${F.n}</button>
        ${ev ? `<button data-act="banner" data-id="event" class="${S.banner === 'event' ? 'on' : ''}">${EVENTS[ev].n}</button>` : ''}
      </div>
      <div class="gacha ${S.banner === 'event' ? 'evb' : ''}">
        <div class="feat">${cowSVG(4, banner.id)}<div><b>Bannière : ${banner.n}</b><p>40 % de chance que la vache soit de cette race.<br>${banner.d}</p></div></div>
        ${MACHINE}
        <div class="pity">Légendaire garantie dans <b>${pity() - S.pity}</b> invocations${S.sb ? ` · Shiny x3 encore ${S.sb} fois` : ''}</div>
        <div class="btns">
          ${buyBtn('pull1', 1, pullCost(), 'x1 · ' + fmt(pullCost()))}
          ${buyBtn('pull10', 10, pull10Cost(), 'x10 · ' + fmt(pull10Cost()))}
          ${S.tickets ? `<button class="buy pink" data-act="ticket">Ticket gratuit (${S.tickets})</button>` : ''}
        </div>
        <div class="pity" style="margin-top:8px">x10 : -10 % et au moins une Rare</div>
      </div>
      <div class="rates"><b class="t">Taux</b>
        ${RAR.map(r => `<div class="rate-r"><span style="color:${r.col};font-weight:800">${r.n}</span><span class="bar"><i style="width:${r.w / tot * 100}%;background:${r.col}"></i></span><span>${(r.w / tot * 100).toFixed(0)} %</span></div>`).join('')}
        <div class="rate-r"><span style="font-weight:800">Shiny</span><span class="bar"><i style="width:${Math.min(100, sc * 4)}%;background:linear-gradient(90deg,#ff5a7a,#ffd23f,#45c066,#3d8bff,#c45cff)"></i></span><span>${dec(sc)} %</span></div>
        <p class="sub" style="margin:6px 0 0">Une shiny produit x${SHINY_MULT} et double son pouvoir de race. Fusionne 3 vaches de même rareté dans l'Étable pour monter d'une rareté.</p>
      </div>`;
  },
  herd() {
    if (!S.cows.length) return `<h2>Étable</h2><p class="sub">Aucune vache pour l'instant. Achète une ferme, puis va au Gacha !</p>`;
    const a = active();
    const list = [...S.cows].sort((x, y) => cowProd(y) - cowProd(x));
    const fusions = RAR.map((_, r) => r < RAR.length - 1 && S.cows.filter(c => c.r === r).length >= 3
      ? `<button class="buy pink" data-act="fuse" data-id="${r}">3 ${RAR[r].n} → 1 ${RAR[r + 1].n}</button>` : '').join('');
    const p = pows();
    const bonus = [p.prod && `+${dec(p.prod)} % production`, p.tap && `+${dec(p.tap)} % tapotement`, p.crit && `+${dec(p.crit)} % critique`, p.gold && `+${dec(p.gold)} % cookies dorés`, p.shiny && `+${dec(p.shiny)} % shiny`].filter(Boolean).join(' · ');
    return `<h2>Étable</h2><p class="sub">${S.cows.length} vaches · ${Math.min(a.size, S.cows.length)} au pré sur ${slots()} places${S.cows.length > slots() ? ' · les autres attendent une place' : ''}.${bonus ? '<br>Pouvoirs des races : ' + bonus : ''}</p>
      ${fusions ? `<div class="fuse">${fusions}</div>` : ''}
      <div class="cows">${list.map(c => cowCard(c, true)).join('')}</div>`;
  },
  dex() {
    const d = dexInfo(), ev = currentEvent();
    return `<h2>Vachedex</h2><p class="sub">${d.n} / ${ALL_RACES.length * RAR.length} cases · ${d.sh} shiny · ${d.full} race${d.full > 1 ? 's' : ''} complète${d.full > 1 ? 's' : ''}.<br>Chaque case +1 %, chaque shiny +2 %, chaque race complète +10 % : bonus actuel x${dec(d.mult)}</p>` +
      ALL_RACES.map(R => {
        const evk = eventOf(R.id);
        return `<div class="dexr"><div class="dexh"><b>${R.n}</b>${evk ? `<span class="chip ev">${EVENTS[evk].n}${evk === ev ? ' · en cours' : ''}</span>` : ''}<p>${R.d}</p></div>
        <div class="dexg">${RAR.map((x, r) => {
          const v = S.dex[R.id + '|' + r] || 0;
          return `<div class="dexc ${v === 2 ? 'shiny' : ''} ${v ? '' : 'no'}" style="--rc:${x.col}" title="${x.n}">${v ? cowSVG(r, R.id) : '?'}<small>${x.n}</small></div>`;
        }).join('')}</div></div>`;
      }).join('');
  },
  cook() {
    const rt = ingRates(), cap = ingCap();
    return `<h2>Cuisine</h2><p class="sub">Les ingrédients poussent tout seuls : le blé avec les fermes et les moulins, le lait avec tes vaches au pré et les chèvres, le chocolat avec les chocolateries, les œufs avec les poules et le miel avec les ruches. Réserve maximum : ${cap}.</p>
      <div class="ings">${ING.map(i => `<div class="ing"><i style="background:${i.col}"></i><b>${i.n}</b><span data-ingv="${i.id}">${Math.floor(S.ing[i.id])}</span><small>+${dec(rt[i.id])}/s</small></div>`).join('')}</div>` +
      RECIPES.map(r => row(ICON[RICON[r.id]], r.n, `${r.d}<br><span class="cost">${ingList(r.cost)}</span>`,
        `<button class="buy" data-act="cook" data-id="${r.id}" data-ing='${JSON.stringify(r.cost)}'>Cuisiner</button>`)).join('');
  },
  games() {
    return `<h2>Mini-jeux</h2><p class="sub">Gagne des miettes selon ton score. Chaque jeu se recharge en 3 minutes.</p>` +
      row(ICON.traite, 'Traite en rythme', 'Tape au bon moment quand le seau passe dans la zone verte. 8 essais.', `<button class="buy" data-act="play" data-id="traite" data-cd="traite">Jouer</button>`) +
      row(ICON.pluie, 'Pluie de pépites', 'Attrape un maximum de pépites en 20 s. Les pépites dorées valent 5 fois plus.', `<button class="buy" data-act="play" data-id="pluie" data-cd="pluie">Jouer</button>`);
  },
  quest() {
    ensureQuests();
    const all = S.q.list.every(q => q.got);
    return `<h2>Quêtes du jour</h2><p class="sub">Trois nouvelles quêtes chaque jour. Elles rapportent des tickets de gacha, et 2 tickets bonus si tu finis les trois.</p>` +
      S.q.list.map((q, i) => {
        const T = QT.find(t => t.k === q.k);
        return row(ICON.quest, T.t(q.goal), `<span class="qbar"><i style="width:${q.p / q.goal * 100}%"></i></span>${fmt(q.p)} / ${fmt(q.goal)} · ${questReward(q)} ticket${questReward(q) > 1 ? 's' : ''}`,
          q.got ? '<button class="buy" disabled>Fait</button>' : `<button class="buy ${q.done ? 'pink' : 'off'}" data-act="claim" data-id="${i}" ${q.done ? '' : 'disabled'}>Récupérer</button>`);
      }).join('') +
      row(ICON.star, 'Bonus du jour', 'Finis les 3 quêtes : +2 tickets', S.q.bonus ? '<button class="buy" disabled>Fait</button>' : `<button class="buy ${all ? 'pink' : 'off'}" data-act="qbonus" ${all ? '' : 'disabled'}>Récupérer</button>`);
  },
  star() {
    const g = starsGain(), av = S.stars - S.spent;
    return `<h2>Prestige</h2><p class="sub">Renaître remet à zéro tes miettes, améliorations, bâtiments, fermes, animaux et vaches, mais te donne des étoiles de sucre. Chaque étoile gagnée donne +5 % à toute la production, pour toujours. Le Vachedex, les succès, les tickets et les quêtes sont gardés.</p>
      <div class="stats">
        <div><span>Étoiles de sucre</span><b>${S.stars} (bonus x${dec(starMult())})</b></div>
        <div><span>Miettes depuis la dernière renaissance</span><b>${fmt(S.run)}</b></div>
        <div><span>Étoiles si tu renais maintenant</span><b>+${g}</b></div>
        <div><span>Prochaine étoile à</span><b>${fmt((g + 1) ** 3 * 1e9)}</b></div>
      </div>
      <div class="seg"><button class="buy pink" data-act="prest" data-confirm="1" ${g < 1 ? 'disabled' : ''}>Renaître (+${g} étoile${g > 1 ? 's' : ''})</button></div>
      <h2>Boutique céleste</h2><p class="sub">Dépense tes étoiles pour des pouvoirs permanents (le bonus de production reste). Disponibles : <b>${av}</b></p>` +
      PERKS.map(p => {
        const l = S.perk[p.id], c = p.c * (l + 1);
        return row(ICON.star, `${p.n}${p.max > 1 ? `<small>niv. ${l}</small>` : ''}`, p.d,
          l >= p.max ? (p.max > 1 ? maxBtn : '<button class="buy" disabled>Acquis</button>') : `<button class="buy ${av >= c ? '' : 'off'}" data-act="perk" data-id="${p.id}">${c} ★</button>`);
      }).join('');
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
      ['Renaissances', S.prest], ['Recettes cuisinées', S.baked],
    ];
    return `<h2>Options</h2>
      <div class="seg"><button data-act="son" class="${S.opt.son ? 'on' : ''}">Son : ${S.opt.son ? 'oui' : 'non'}</button><button data-act="vib" class="${S.opt.vib ? 'on' : ''}">Vibrations : ${S.opt.vib ? 'oui' : 'non'}</button></div>
      <p class="sub">Les vibrations ne marchent que sur les téléphones qui les acceptent (souvent Android).</p>
      <div class="stats">${st.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
      <p class="sub">La partie est sauvegardée automatiquement sur cet appareil. Pour la transférer, copie le code puis colle-le sur l'autre appareil.</p>
      <div class="seg"><button data-act="export">Copier le code de sauvegarde</button></div>
      <textarea id="savecode" placeholder="Colle un code de sauvegarde ici"></textarea>
      <div class="seg" style="margin-top:8px"><button data-act="import">Charger ce code</button></div>
      <div class="seg" style="margin-top:20px"><button class="buy pink" data-act="reset" data-confirm="1">Tout recommencer</button></div>`;
  },
};

function tabDot(id) {
  if (id === 'gacha') return S.tickets > 0;
  if (id === 'quest') { ensureQuests(); return S.q.list.some(q => q.done && !q.got) || (!S.q.bonus && S.q.list.every(q => q.got)); }
  if (id === 'star') return starsGain() >= 1 && S.prest === 0;
  if (id === 'games') return S.played === 0;
  return false;
}
function renderTabs() {
  $('tabs').innerHTML = TABS.map(([id, n]) => `<button data-tab="${id}" class="${S.tab === id ? 'on' : ''}">${n}${tabDot(id) ? '<span class="dot"></span>' : ''}</button>`).join('');
}
function render() {
  const sc = $('side').scrollTop, wy = window.scrollY, tx = $('tabs').scrollLeft;
  $('panel').innerHTML = VIEWS[S.tab]();
  renderTabs();
  $('tabs').scrollLeft = tx;
  refresh();
  $('side').scrollTop = sc;
  window.scrollTo(0, wy);
}
function refresh() {
  for (const b of $('panel').querySelectorAll('[data-cost]')) b.classList.toggle('off', S.crumbs < +b.dataset.cost);
  for (const b of $('panel').querySelectorAll('[data-ing]')) b.classList.toggle('off', !canCook(JSON.parse(b.dataset.ing)));
  for (const s of $('panel').querySelectorAll('[data-ingv]')) s.textContent = Math.floor(S.ing[s.dataset.ingv]);
  for (const b of $('panel').querySelectorAll('[data-cd]')) {
    const left = S.cd[b.dataset.cd] - now();
    b.classList.toggle('off', left > 0);
    b.textContent = left > 0 ? mmss(left) : 'Jouer';
  }
}
function renderHerd() {
  const a = active();
  const shown = S.cows.filter(c => a.has(c.id)).sort((x, y) => cowProd(y) - cowProd(x)).slice(0, 8);
  const hens = Math.min(3, S.a.poule);
  $('herd').innerHTML = shown.map((c, i) =>
    `<div class="walker ${c.s ? 'shiny' : ''}" style="--d:${14 + (c.id * 7) % 12}s;--dl:-${(c.id * 3.7) % 14}s;--x:${8 + i * 11}%;bottom:${6 + (i % 4) * 16}%">${cowSVG(c.r, c.race)}</div>`
  ).join('') + Array.from({length: hens}, (_, i) =>
    `<div class="walker hen" style="--d:${9 + i * 3}s;--dl:-${i * 4}s;--x:${70 + i * 8}%;bottom:${2 + i * 9}%">${HEN}</div>`).join('');
}

let modalLock = false;
function openModal(html) { $('mbox').innerHTML = html; $('modal').hidden = false; }
function closeModal() { $('modal').hidden = true; modalLock = false; }
function toast(t) {
  const d = document.createElement('div');
  d.className = 'toast';
  d.textContent = t;
  $('toasts').append(d);
  while ($('toasts').childElementCount > 3) $('toasts').firstChild.remove();
  setTimeout(() => d.remove(), 3200);
}

// ================================================================
//  Tapotement
// ================================================================
function burst(x, y, v, crit, label) {
  const fx = $('fx');
  if (fx.childElementCount > 140) return;
  const f = document.createElement('div');
  f.className = 'float' + (crit ? ' crit' : '');
  f.textContent = label ?? ((crit ? 'Critique ! +' : '+') + fmt(v));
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
  const crit = Math.random() < critChance();
  if (crit) v *= 10;
  gain(v);
  S.clicks++;
  qp('tap');
  burst(x, y, v, crit);
  if (crit) { SFX.crit(); buzz(25); } else { SFX.tap(); buzz(8); }
  const k = $('cookie');
  k.classList.add('hit');
  clearTimeout(tap.t);
  tap.t = setTimeout(() => k.classList.remove('hit'), 80);
}

// ================================================================
//  Cookie doré
// ================================================================
function spawnGolden() {
  const g = document.createElement('button');
  g.className = 'golden';
  g.setAttribute('aria-label', 'Cookie doré');
  g.innerHTML = GOLDENS[currentEvent() || ''];
  g.style.left = 6 + Math.random() * 70 + '%';
  g.style.top = 8 + Math.random() * 50 + '%';
  g.addEventListener('pointerdown', e => {
    e.preventDefault();
    g.remove();
    S.gold++;
    qp('gold');
    const r = Math.random();
    let msg;
    if (r < 0.4) { S.buff.f = now() + 30000; msg = 'Frénésie ! Production x7 pendant 30 s'; }
    else if (r < 0.65) { S.buff.c = now() + 15000; msg = 'Tapotements dorés ! x10 pendant 15 s'; }
    else if (r < 0.9) { const v = Math.min(S.crumbs * 0.15, baseCps() * 900) + 13; gain(v); msg = 'Jackpot ! +' + fmt(v) + ' miettes'; }
    else { S.tickets++; msg = 'Ticket de gacha gratuit !'; renderTabs(); }
    burst(e.clientX, e.clientY, 0, true, 'Doré !');
    SFX.gold(); buzz([30, 40, 30]);
    toast(msg);
    if (S.tab === 'gacha') render();
  });
  $('stage').append(g);
  setTimeout(() => g.remove(), 13000);
  S.nextGold = now() + goldInterval();
}

// ================================================================
//  Mini-jeux
// ================================================================
function endGame(score, max, unit) {
  const v = mgReward() * score;
  gain(v);
  S.played++;
  qp('game');
  modalLock = false;
  openModal(`<h2>${score >= max * 0.75 ? 'Bravo !' : 'Terminé !'}</h2><p>Score : <b>${score}</b> ${unit}</p>
    <p class="prize">+${fmt(v)}</p><button class="buy" data-act="close">Miam !</button>`);
  SFX.gold();
  if (S.tab === 'games') render();
}
function playTraite() {
  modalLock = true;
  let n = 0, score = 0, pos = 0, dir = 1, speed = 55, zone, last = performance.now(), wait = false;
  const newZone = () => { const w = Math.max(10, 22 - n * 1.5); zone = {a: 5 + Math.random() * (90 - w), w}; };
  newZone();
  openModal(`<h2>Traite en rythme</h2><p class="sub">Tape quand le seau est dans la zone verte. Au centre : parfait !</p>
    <div class="track"><i id="zone"></i><b id="cur">${ICON.traite}</b></div>
    <p id="tr-info">Essai 1 / 8 · Score 0</p><button class="buy bigb" id="tr-btn">Traire !</button>`);
  const z = $('zone'), cur = $('cur'), info = $('tr-info');
  const place = () => { z.style.left = zone.a + '%'; z.style.width = zone.w + '%'; };
  place();
  $('tr-btn').addEventListener('pointerdown', e => {
    e.preventDefault();
    if (wait) return;
    const center = zone.a + zone.w / 2, d = Math.abs(pos - center);
    let pts = 0, txt = 'Raté…';
    if (d <= zone.w * 0.18) { pts = 2; txt = 'Parfait !'; SFX.crit(); buzz(30); moo(1.3); }
    else if (d <= zone.w / 2) { pts = 1; txt = 'Bien !'; SFX.good(); buzz(15); }
    else SFX.bad();
    score += pts; n++;
    info.textContent = `${txt} · Essai ${Math.min(n + 1, 8)} / 8 · Score ${score}`;
    if (n >= 8) { wait = true; setTimeout(() => endGame(score, 16, 'sur 16'), 600); return; }
    wait = true;
    setTimeout(() => { wait = false; speed += 9; newZone(); place(); }, 350);
  });
  (function loop(t) {
    if (!cur.isConnected) return;
    const dt = (t - last) / 1000; last = t;
    if (!wait) { pos += dir * speed * dt; if (pos > 100) { pos = 100; dir = -1; } if (pos < 0) { pos = 0; dir = 1; } }
    cur.style.left = pos + '%';
    requestAnimationFrame(loop);
  })(last);
}
function playPluie() {
  modalLock = true;
  let score = 0;
  const end = now() + 20000;
  openModal(`<h2>Pluie de pépites</h2><p id="rn-info">20 s · 0 pépite</p><div class="rainbox" id="rain"></div>`);
  const box = $('rain'), info = $('rn-info');
  const spawn = setInterval(() => {
    if (!box.isConnected) return clearInterval(spawn);
    const left = end - now();
    if (left <= 0) {
      clearInterval(spawn);
      setTimeout(() => endGame(score, 80, 'points'), 500);
      return;
    }
    info.textContent = `${secs(left)} s · ${score} point${score > 1 ? 's' : ''}`;
    const gold = Math.random() < 0.08;
    const p = document.createElement('button');
    p.className = 'pep' + (gold ? ' g' : '');
    p.setAttribute('aria-label', 'Pépite');
    p.style.left = 4 + Math.random() * 84 + '%';
    p.style.animationDuration = (1.8 + Math.random() * 1.2) + 's';
    p.addEventListener('pointerdown', e => {
      e.preventDefault();
      score += gold ? 5 : 1;
      p.remove();
      gold ? SFX.gold() : SFX.tap();
      buzz(gold ? 25 : 8);
      info.textContent = `${secs(end - now())} s · ${score} point${score > 1 ? 's' : ''}`;
    });
    p.onanimationend = () => p.remove();
    box.append(p);
  }, 280);
}

// ================================================================
//  Actions
// ================================================================
const ACTS = {
  up(id) { const u = UPG.find(x => x.id === id); if (S.up[id] < u.max && spend(upCost(u))) { S.up[id]++; dirtyCows(); } },
  bld(id) { const x = BLD.find(b => b.id === id); if (spend(bCost(x, S.bulk))) { S.b[id] += S.bulk; qp('bld', S.bulk); } },
  bulk(n) { S.bulk = +n; },
  farm(i) { i = +i; if (i === S.farms.length && spend(FARMS[i].c)) { S.farms.push({x: 0}); dirtyCows(); renderHerd(); toast(FARMS[i].n + ' achetée !'); moo(); } },
  extra(i) { i = +i; if (S.farms[i].x < MAX_EXTRA && spend(extraCost(i))) { S.farms[i].x++; dirtyCows(); renderHerd(); } },
  animal(id) { const x = ANIMALS.find(a => a.id === id); if (spend(aCost(x))) { S.a[id]++; renderHerd(); } },
  banner(id) { S.banner = id; },
  pull1() { doPull(1); return true; },
  pull10() { doPull(10); return true; },
  ticket() { if (S.tickets > 0) { S.tickets--; doPull(1, true); } return true; },
  fuse(r) { fuse(+r); return true; },
  feed(id) { const c = S.cows.find(c => c.id === +id); if (c && c.l < MAX_LVL && spend(feedCost(c))) { c.l++; qp('feed'); dirtyCows(); renderHerd(); } },
  sell(id) { const c = S.cows.find(c => c.id === +id); if (c) { gain(sellVal(c)); S.cows = S.cows.filter(k => k !== c); dirtyCows(); renderHerd(); toast(c.n + ' vendue : +' + fmt(sellVal(c))); } },
  cook(id) {
    const r = RECIPES.find(x => x.id === id);
    if (!canCook(r.cost)) { SFX.bad(); toast('Il manque des ingrédients'); return; }
    for (const [k, v] of Object.entries(r.cost)) S.ing[k] -= v;
    const t = now();
    if (id === 'lait') S.buff.p2 = t + 60000;
    if (id === 'triple') S.buff.t5 = t + 60000;
    if (id === 'crepe') S.buff.p3 = t + 45000;
    if (id === 'epice') S.tickets++;
    if (id === 'gateau') spawnGolden();
    if (id === 'tarte') S.sb += 10;
    S.baked++;
    qp('bake');
    SFX.gold(); buzz(20);
    toast(r.n + ' : ' + r.d);
  },
  play(id) { if (S.cd[id] > now()) return true; S.cd[id] = now() + 180000; id === 'traite' ? playTraite() : playPluie(); return true; },
  claim(i) { const q = S.q.list[+i]; if (q && q.done && !q.got) { q.got = true; S.tickets += questReward(q); toast(`+${questReward(q)} ticket${questReward(q) > 1 ? 's' : ''} de gacha`); SFX.gold(); } },
  qbonus() { if (!S.q.bonus && S.q.list.every(q => q.got)) { S.q.bonus = true; S.tickets += 2; S.qdone++; toast('Bonus du jour : +2 tickets'); SFX.fanfare(); } },
  prest() { prestige(); },
  perk(id) {
    const p = PERKS.find(x => x.id === id), c = p.c * (S.perk[id] + 1);
    if (S.perk[id] < p.max && S.stars - S.spent >= c) { S.spent += c; S.perk[id]++; dirtyCows(); SFX.fanfare(); }
  },
  son() { S.opt.son = !S.opt.son; if (S.opt.son) SFX.good(); },
  vib() { S.opt.vib = !S.opt.vib; buzz(30); },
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
      dirtyCows(); dexCache = null; renderHerd(); applyScene(); save(); toast('Partie chargée !');
    } catch { toast('Code invalide'); return true; }
  },
  reset() { const o = S.opt; S = fresh(); S.opt = o; dirtyCows(); dexCache = null; newWeather(true); renderHerd(); save(); toast('Nouvelle partie'); },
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
  const before = S.crumbs;
  const skip = ACTS[b.dataset.act]?.(b.dataset.id);
  if (S.crumbs < before) { SFX.buy(); buzz(10); }
  if (!skip) render();
});
$('modal').addEventListener('click', e => { if (e.target.id === 'modal' && !modalLock) closeModal(); });

const cookie = $('cookie');
cookie.innerHTML = COOKIE;
cookie.addEventListener('pointerdown', e => { e.preventDefault(); tap(e.clientX, e.clientY); });
cookie.addEventListener('click', e => {
  if (e.detail === 0) { const r = cookie.getBoundingClientRect(); tap(r.left + r.width / 2, r.top + r.height / 2); }
});
cookie.addEventListener('contextmenu', e => e.preventDefault());

// ================================================================
//  Boucle
// ================================================================
function checkAch() {
  dexCache = null;
  ACH.forEach(([n, , f], i) => {
    if (!S.ach.includes(i) && f()) { S.ach.push(i); toast('Succès : ' + n + ' (+3 %)'); SFX.good(); if (S.tab === 'ach') render(); }
  });
}
function growIng(sec) {
  const rt = ingRates(), cap = ingCap();
  for (const i of ING) S.ing[i.id] = Math.min(cap, Math.max(S.ing[i.id], 0) + rt[i.id] * sec);
}
function offline(sec) {
  const v = baseCps() * sec * 0.5;
  growIng(sec * 0.5);
  if (v < 1) return;
  gain(v);
  if (sec < 60) return;
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60);
  openModal(`<h2>Bon retour !</h2><p>Pendant ton absence (${h ? h + ' h ' : ''}${m} min), ta ferme a produit</p>
    <p class="prize">+${fmt(v)}</p><p class="sub">et des ingrédients pour la cuisine.</p>
    <button class="buy" data-act="close">Miam !</button>`);
}

const BUFFS = [['f', 'Frénésie x7'], ['c', 'Tapotements x10'], ['p2', 'Production x2'], ['p3', 'Production x3'], ['t5', 'Tapotements x5']];
let lastUi = 0, lastSlow = 0, lastSave = now();
function frame() {
  const t = now();
  const dt = (t - S.last) / 1000;
  S.last = t;
  if (dt > 10) offline(Math.min(dt, 8 * 3600));
  else if (dt > 0) {
    gain(cps() * dt);
    growIng(dt);
    if (S.perk.auto) gain(clickVal() * S.perk.auto * dt);
  }

  if (t - lastUi > 80) {
    lastUi = t;
    $('crumbs').textContent = fmt(S.crumbs);
    $('cps').textContent = fmt(cps() + (S.perk.auto ? clickVal() * S.perk.auto : 0));
    $('perclick').textContent = '+' + fmt(clickVal()) + ' par tapotement';
    const html = BUFFS.filter(([k]) => t < S.buff[k]).map(([k, n]) => `<span class="chip">${n} · ${secs(S.buff[k] - t)} s</span>`).join('');
    if ($('buffs').innerHTML !== html) $('buffs').innerHTML = html;
  }
  if (t - lastSlow > 500) {
    lastSlow = t;
    refresh();
    checkAch();
    if (t > S.w.until) newWeather();
    if (S.q.day && S.q.day !== today() && S.tab === 'quest') render();
    if (t > S.nextGold && !document.querySelector('.golden')) spawnGolden();
    document.title = fmt(S.crumbs) + ' miettes · MIAM';
  }
  if (t - lastSave > 5000) { lastSave = t; save(); }
  requestAnimationFrame(frame);
}

function start(hotData) {
  S = load(hotData);
  if (S.nextGold - now() > 200000) S.nextGold = now() + 60000;
  if (S.w.t === 'neige' && currentEvent() !== 'noel') S.w.until = 0;
  dirtyCows();
  ensureQuests();
  if (now() > S.w.until) newWeather(true); else applyScene();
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
