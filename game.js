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

// Variantes très rares (0,1 % chacune)
const VARS = {
  doree:   {n:'Dorée',       m:10, body:'#ffd23f'},
  arc:     {n:'Arc-en-ciel', m:8},
  fantome: {n:'Fantôme',     m:6,  body:'#e8f0ff'},
};

// Races : chaque vache au pré donne son pouvoir (valeur x rang de rareté, x2 si shiny)
const RACES = [
  {id:'holstein',  n:'Prim\'Holstein', w:35, body:'#ffffff', pow:'lait',  v:0,   d:'Bonne laitière : produit 2× plus de lait pour la cuisine', evo:'Holstein étoilée', pow2:'prod'},
  {id:'normande',  n:'Normande',       w:20, body:'#fff3df', pow:'prod',  v:1,   d:'+1 % de production totale par rang de rareté', evo:'Normande royale', pow2:'tap'},
  {id:'highland',  n:'Highland',       w:15, body:'#c9783a', pow:'crit',  v:0.5, d:'+0,5 % de chance de critique par rang', fringe:true, evo:'Highland des cimes', pow2:'gold'},
  {id:'jersiaise', n:'Jersiaise',      w:15, body:'#dcae7f', pow:'tap',   v:2,   d:'+2 % de puissance de tapotement par rang', evo:'Jersiaise dorée', pow2:'crit'},
  {id:'abondance', n:'Abondance',      w:10, body:'#a24a30', pow:'gold',  v:2,   d:'+2 % de cookies dorés par rang', evo:'Abondance flamboyante', pow2:'shiny'},
  {id:'licorne',   n:'Vache-licorne',  w:5,  body:'#fbeaff', pow:'shiny', v:0.3, d:'+0,3 % de chance de shiny par rang', horn:true, evo:'Licorne céleste', pow2:'prod'},
  {id:'lunaire',   n:'Vache lunaire',  w:4,  body:'#5a6a9a', pow:'nuit',  v:0,   d:'Produit 3× plus la nuit, mais rien en pleine journée', moon:true, evo:'Vache éclipse', pow2:'prod'},
];
const EVENT_RACES = {
  noel:      {id:'noel',       n:'Vache de Noël',     body:'#ffffff', pow:'prod',  v:3,   d:'+3 % de production totale par rang', hat:true, evo:'Vache des neiges éternelles', pow2:'gold'},
  halloween: {id:'citrouille', n:'Vache-citrouille',  body:'#ff9a3c', pow:'gold',  v:4,   d:'+4 % de cookies dorés par rang', stem:true, evo:'Citrouille spectrale', pow2:'prod'},
  valentin:  {id:'coeur',      n:'Vache-cœur',        body:'#ffd1dc', pow:'tap',   v:4,   d:'+4 % de puissance de tapotement par rang', heart:true, evo:'Cœur d\'or', pow2:'crit'},
  paques:    {id:'paques',     n:'Vache en chocolat', body:'#8a5230', pow:'choco', v:0.1, d:'+0,1 chocolat/s par rang', ears:true, evo:'Vache pralinée', pow2:'tap'},
};
const ALL_RACES = [...RACES, ...Object.values(EVENT_RACES)];
const RACE = Object.fromEntries(ALL_RACES.map(r => [r.id, r]));
const FEATURED = ['normande', 'highland', 'jersiaise', 'abondance', 'licorne', 'lunaire'];
const EVO_LVL = 15;

const ACC = {
  cloche:   {n:'Cloche',            d:'Cette vache produit x1,5'},
  chapeau:  {n:'Chapeau de paille', d:'+2 % de production totale'},
  lunettes: {n:'Lunettes de soleil',d:'+1 % de chance de critique'},
  noeud:    {n:'Nœud rose',         d:'+3 % de puissance de tapotement'},
};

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
  {n:'Ferme des nuages',  c:3e7,   s:8,  scene:'nuages'},
  {n:'Ferme lunaire',     c:8e8,   s:10, scene:'lune'},
  {n:'Ferme cosmique',    c:3e10,  s:12, scene:'cosmos'},
];
const SCENES = {pre:'Pré', nuages:'Nuages', lune:'Lune', cosmos:'Cosmos'};
const MAX_EXTRA = 3;

const ANIMALS = [
  {id:'poule',  n:'Poule',            p:3,   c:2000,  ing:'oeuf', ir:0.05, need:1},
  {id:'ruche',  n:'Ruche d\'abeilles', p:20,  c:25000, ing:'miel', ir:0.03, need:2},
  {id:'chevre', n:'Chèvre',           p:120, c:3e5,   ing:'lait', ir:0.06, need:3},
];

const DECOS = [
  {id:'fontaine',    n:'Fontaine',            c:5000,  d:'+5 % de production totale'},
  {id:'epouvantail', n:'Épouvantail',         c:40000, d:'Ingrédients et potager +25 %'},
  {id:'guirlandes',  n:'Guirlandes',          c:3e5,   d:'+10 % de cookies dorés'},
  {id:'arbre',       n:'Arbre fruitier',      c:2e6,   d:'+1 case de potager'},
  {id:'foin',        n:'Ballots de foin',     c:1.5e7, d:'Le troupeau n\'a jamais faim'},
  {id:'moulinet',    n:'Petit moulin à vent', c:1e8,   d:'Les moulins à farine produisent +50 %'},
];

const ING = [
  {id:'ble', n:'Blé', col:'#f2cd57'}, {id:'lait', n:'Lait', col:'#e8f4ff'}, {id:'choco', n:'Chocolat', col:'#8a5230'},
  {id:'oeuf', n:'Œufs', col:'#ffe7b8'}, {id:'miel', n:'Miel', col:'#ffb000'},
  {id:'fraise', n:'Fraises', col:'#ff4f7b'}, {id:'vanille', n:'Vanille', col:'#f3e2b0'},
];
const ING_N = Object.fromEntries(ING.map(i => [i.id, i.n]));
const PRICE = {ble:2, lait:3, choco:4, oeuf:5, miel:6, fraise:10, vanille:15};

const PLANTS = [
  {id:'ble',     n:'Blé',     t:120, y:40},
  {id:'fraise',  n:'Fraises', t:300, y:20},
  {id:'vanille', n:'Vanille', t:600, y:15},
];

const RECIPES = [
  {id:'lait',   n:'Cookie au lait',        cost:{lait:30, ble:20},             d:'Production x2 pendant 60 s'},
  {id:'triple', n:'Triple chocolat',       cost:{choco:40, ble:20},            d:'Tapotements x5 pendant 60 s'},
  {id:'crepe',  n:'Crêpes de la ferme',    cost:{oeuf:20, lait:20, ble:20},    d:'Production x3 pendant 45 s'},
  {id:'epice',  n:'Pain d\'épices au miel', cost:{miel:20, ble:30},            d:'Un ticket de gacha gratuit'},
  {id:'gateau', n:'Gâteau doré',           cost:{choco:50, oeuf:30, miel:30},  d:'Un cookie doré apparaît tout de suite'},
  {id:'tarte',  n:'Tarte meuh-gnifique',   cost:{lait:100, choco:60, miel:40}, d:'Chance de shiny x3 pour les 10 prochaines invocations'},
  {id:'tfraise',n:'Tarte aux fraises',     cost:{fraise:20, ble:20, oeuf:10},  d:'Production x4 pendant 30 s'},
  {id:'creme',  n:'Crème vanille',         cost:{vanille:15, lait:30},         d:'Tapotements x10 pendant 20 s'},
];
const SECRETS = [
  {id:'milkshake', n:'Milkshake fraise-vanille', mix:['fraise','lait','vanille'], d:'Production x5 pendant 30 s'},
  {id:'barre',     n:'Barre de céréales',        mix:['ble','choco','miel'],      d:'Le troupeau devient heureux et +1 ticket'},
  {id:'fondant',   n:'Fondant à la fraise',      mix:['choco','fraise','oeuf'],   d:'Tapotements x20 pendant 15 s'},
  {id:'brioche',   n:'Brioche dorée',            mix:['ble','miel','vanille'],    d:'Deux cookies dorés apparaissent'},
  {id:'brulee',    n:'Crème brûlée',             mix:['lait','oeuf','vanille'],   d:'Un accessoire au hasard'},
];
SECRETS.forEach(s => { s.cost = Object.fromEntries(s.mix.map(k => [k, 25])); s.secret = true; });
const ALL_RECIPES = [...RECIPES, ...SECRETS];
const RECIPE = Object.fromEntries(ALL_RECIPES.map(r => [r.id, r]));

const CUSTOMERS = ['Mamie Odette', 'Le petit Léo', 'Madame la maire', 'Chef Bruno', 'Inès la randonneuse', 'Monsieur Pomme', 'Les jumeaux Bidule', 'Tante Rosette', 'Le facteur', 'La maîtresse d\'école'];

const WEATHER = {
  soleil: {n:'Soleil',      d:'Beau temps'},
  pluie:  {n:'Pluie',       d:'Le blé pousse 3× plus vite, le potager 2×'},
  vent:   {n:'Vent',        d:'Les moulins tournent 2× plus vite'},
  orage:  {n:'Orage',       d:'Chance de shiny x2'},
  arc:    {n:'Arc-en-ciel', d:'Cookies dorés 2× plus fréquents'},
  neige:  {n:'Neige',       d:'+10 % de production'},
};
const TOD = {jour:'Jour', soir:'Soir', nuit:'Nuit', matin:'Matin'};

const PERKS = [
  {id:'depart',  n:'Départ rapide',       d:'Recommence avec la petite ferme, 10 apprentis et 1 000 miettes', c:3, max:1},
  {id:'garde',   n:'Lien éternel',        d:'Tu gardes toutes tes vaches quand tu renais',                  c:10, max:1},
  {id:'chance',  n:'Étoile filante',      d:'+1 % de chance de shiny',                                      c:5, max:3},
  {id:'pitie',   n:'Bergère patiente',    d:'La légendaire garantie arrive 10 invocations plus tôt',        c:4, max:3},
  {id:'cuisine', n:'Grand-mère cuisinière', d:'Tous les ingrédients poussent 2× plus vite',                c:6, max:1},
  {id:'auto',    n:'Mains invisibles',    d:'Tapote tout seul 1 fois par seconde',                          c:8, max:5},
];

const SKINS = [
  {id:'classique', n:'Classique',          need:0,  d:'Le cookie de toujours'},
  {id:'blanc',     n:'Chocolat blanc',     need:5,  d:'+10 % de puissance de tapotement'},
  {id:'macaron',   n:'Macaron',            need:10, d:'+10 % de cookies dorés'},
  {id:'donut',     n:'Donut',              need:15, d:'+5 % de production'},
  {id:'epice',     n:'Pain d\'épices',     need:20, d:'+10 % d\'ingrédients'},
  {id:'arc',       n:'Cookie arc-en-ciel', need:25, d:'+1 % de chance de shiny'},
];

const CHALS = [
  {id:'vaches', n:'Rien que les vaches', d:'Les bâtiments ne produisent rien, mais les vaches et les animaux produisent x3'},
  {id:'tap',    n:'Doigts de fer',       d:'Tapotements x3, mais production divisée par 2'},
  {id:'gacha',  n:'Fièvre du gacha',     d:'Invocations -50 %, mais aucun cookie doré'},
  {id:'meteo',  n:'Météo folle',         d:'La météo change chaque minute, ingrédients x3'},
];

const CAL = [
  {t:'crumbs', v:600,  n:'Miettes'},
  {t:'ticket', v:1,    n:'1 ticket'},
  {t:'ing',    v:50,   n:'Ingrédients'},
  {t:'ticket', v:2,    n:'2 tickets'},
  {t:'acc',    v:1,    n:'Accessoire'},
  {t:'crumbs', v:3600, n:'Gros sac de miettes'},
  {t:'ticket', v:5,    n:'5 tickets'},
];

const LEAGUES = [['Bronze', 0], ['Argent', 1e3], ['Or', 1e6], ['Diamant', 1e9], ['Légende', 1e12]];
const BOTS = ['Fermier Gégé', 'Lulu des prés', 'Marcel Moissons', 'Nina Noisette', 'Papy Pépite', 'Zoé Zébu', 'Capitaine Caramel', 'Bob le berger', 'Rita Rillettes', 'Jojo Joufflu', 'Mimi Meringue', 'Toto Tracteur'];

const QT = [
  {k:'tap',  ns:[300, 800, 1500], t:n => `Tapote ${fmt(n)} fois le cookie`},
  {k:'pull', ns:[3, 5, 10],       t:n => `Invoque ${n} vaches`},
  {k:'bld',  ns:[10, 20, 40],     t:n => `Achète ${n} bâtiments`},
  {k:'gold', ns:[1, 2, 3],        t:n => `Attrape ${n} cookie${n > 1 ? 's' : ''} doré${n > 1 ? 's' : ''}`},
  {k:'bake', ns:[1, 2, 3],        t:n => `Cuisine ${n} recette${n > 1 ? 's' : ''}`},
  {k:'game', ns:[1, 2, 3],        t:n => `Joue ${n} fois à un mini-jeu`},
  {k:'feed', ns:[2, 4, 6],        t:n => `Nourris tes vaches ${n} fois`},
  {k:'harv', ns:[1, 3, 5],        t:n => `Récolte ${n} fois au potager`},
  {k:'order',ns:[1, 2, 3],        t:n => `Livre ${n} commande${n > 1 ? 's' : ''}`},
];

const GAMES = [
  {id:'traite', n:'Traite en rythme',  d:'Tape quand le seau passe dans la zone verte. 8 essais.'},
  {id:'pluie',  n:'Pluie de pépites',  d:'Attrape un maximum de pépites en 20 s. Les dorées valent 5 fois plus.'},
  {id:'course', n:'Course de vaches',  d:'Parie sur une de tes vaches. Si elle gagne, gros lot !'},
  {id:'memory', n:'Memory des vaches', d:'Retrouve les 6 paires de vaches en un minimum de coups.'},
  {id:'foin',   n:'Lancer de foin',    d:'Arrête la jauge au maximum pour lancer la botte le plus loin. 3 lancers.'},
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
  ['Esprit de fête',    'Obtenir une vache d\'évènement', () => Object.keys(S.dex).some(k => eventOf(k.split('|')[0]))],
  ['Basse-cour',        'Posséder 10 poules',             () => S.a.poule >= 10],
  ['Chasseur d\'orage', 'Obtenir une shiny pendant un orage', () => S.storm >= 1],
  ['Métamorphose',      'Faire évoluer une vache',        () => S.evo >= 1],
  ['Jeune parent',      'Faire naître un veau',           () => S.calves >= 1],
  ['Main verte',        'Récolter le potager',            () => S.harvests >= 1],
  ['Bon commerçant',    'Livrer une commande',            () => S.delivered >= 1],
  ['Tueur de rassis',   'Vaincre le cookie rassis géant', () => S.bosses >= 1],
  ['Merveille',         'Obtenir une variante très rare', () => S.variants >= 1],
  ['Champion',          'Être premier de ta ligue',       () => S.leagueTop >= 1],
  ['Inventeur',         'Découvrir une recette secrète',  () => Object.keys(S.secret).length >= 1],
  ['Fidèle',            '7 jours de connexion d\'affilée', () => S.login.streak >= 7],
  ['Trophée',           'Réussir un défi de la semaine',  () => S.trophies.length >= 1],
];
const eventOf = race => Object.keys(EVENT_RACES).find(k => EVENT_RACES[k].id === race);

// ================================================================
//  Dessins
// ================================================================
function cookieSVG(id, a, b, c, chip) {
  const chips = Array.isArray(chip) ? chip : [chip];
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${id}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset=".65" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs>
<path d="M100 6c14 0 18 8 30 10s22-2 30 8 4 20 10 30 18 14 18 28-10 18-10 30 8 22 0 32-20 6-28 14-12 22-28 24-20-6-32-6-22 10-34 4-8-20-16-28-24-6-30-18 4-20 2-32-14-20-8-32 20-12 26-22 2-24 14-32 20 2 30-4 16-16 30-16z" fill="url(#${id})" stroke="${c}" stroke-width="5"/>
${[[60,60,14,10,20],[120,48,11,8,-30],[150,96,13,9,40],[88,104,15,11,-10],[56,134,11,9,25],[122,146,14,10,-35],[95,70,7,5,0],[140,126,7,6,10],[40,96,8,6,0]].map(([x,y,rx,ry,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${chips[i % chips.length]}"/><ellipse cx="${x-3}" cy="${y-3}" rx="${rx/3}" ry="${ry/3}" fill="#fff" opacity=".18"/>`).join('')}
${[[75,40],[140,70],[110,125],[70,160],[160,150],[45,75]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".35"/>`).join('')}</svg>`;
}
const MACARON = `<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="132" rx="86" ry="40" fill="#ff9ec0" stroke="#c75a86" stroke-width="5"/><rect x="22" y="94" width="156" height="26" rx="13" fill="#fff3e2" stroke="#e8c9a8" stroke-width="4"/><path d="M18 100 q82-90 164 0 q-6 10-14 6 q-68-12-136 0 q-8 4-14-6z" fill="#ffb3cf" stroke="#c75a86" stroke-width="5"/><path d="M24 108 q76 10 152 0" stroke="#e57aa4" stroke-width="6" fill="none" stroke-dasharray="3 6"/><ellipse cx="70" cy="62" rx="24" ry="9" fill="#fff" opacity=".35"/></svg>`;
const DONUT = `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="#e0a45a" stroke="#9a5a24" stroke-width="5"/><path d="M100 20c40 0 74 28 76 64 6 10-4 18-2 30 2 14-12 22-20 30-14 16-30 22-54 22s-44-10-56-24c-8-10-22-14-22-30 0-12-8-18-2-30C24 48 60 20 100 20z" fill="#ff7fa8" stroke="#c75a86" stroke-width="4"/><circle cx="100" cy="100" r="28" fill="#fff3e2" stroke="#9a5a24" stroke-width="5"/>${[[60,50,'#ffd23f',30],[140,60,'#3d8bff',-20],[150,110,'#45c066',60],[70,140,'#fff',10],[120,148,'#ffd23f',-40],[46,96,'#3d8bff',80],[96,44,'#45c066',0],[150,140,'#fff',20]].map(([x,y,c,r])=>`<rect x="${x-7}" y="${y-2.5}" width="14" height="5" rx="2.5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('')}</svg>`;
const SKIN_SVG = {
  classique: cookieSVG('cg', '#f6cd8a', '#d9934a', '#93531f', '#4a2614'),
  blanc:     cookieSVG('cb', '#f6cd8a', '#d9934a', '#93531f', '#fff8e8'),
  macaron:   MACARON,
  donut:     DONUT,
  epice:     cookieSVG('ce', '#e8a462', '#b8692c', '#6a3618', '#ffffff'),
  arc:       cookieSVG('ca', '#f6cd8a', '#d9934a', '#93531f', ['#ff5a7a', '#ffb000', '#45c066', '#3d8bff', '#c45cff']),
};
const GOLDENS = {
  '':        cookieSVG('gg', '#fff6b0', '#ffcd3c', '#c98a00', '#b06a00'),
  noel:      cookieSVG('gn', '#f7c48c', '#c97a3a', '#7a4320', '#ffffff'),
  halloween: cookieSVG('gh', '#ffc27a', '#ff8a1e', '#8a3a00', '#2a1530'),
  valentin:  cookieSVG('gv', '#ffd6e2', '#ff7fa3', '#b7325a', '#ffffff'),
  paques:    cookieSVG('gp', '#b8784a', '#7a4428', '#3f2010', '#ffd23f'),
};
const BOSS_SVG = cookieSVG('bs', '#d6d6a8', '#a3a673', '#5d6040', ['#4a5a2a', '#6a7a3a']).replace('</svg>', '<g stroke="#2a2a1a" stroke-width="5" stroke-linecap="round"><path d="M62 78l22 8M138 78l-22 8"/></g><circle cx="76" cy="96" r="8" fill="#2a2a1a"/><circle cx="124" cy="96" r="8" fill="#2a2a1a"/><path d="M70 140q30-22 60 0" stroke="#2a2a1a" stroke-width="6" fill="none"/></svg>');

function cowSVG(r, race = 'holstein', o = {}) {
  const c = RAR[r].col, k = '#3a2a22', R = RACE[race] || RACES[0];
  const body = (o.v && VARS[o.v].body) || R.body;
  let top;
  if (R.hat) top = `<path d="M56 12 Q60 -4 76 4 L74 12z" fill="#e0262f" stroke="${k}" stroke-width="1.5"/><rect x="54" y="9" width="23" height="5" rx="2.5" fill="#fff" stroke="${k}" stroke-width="1"/><circle cx="77" cy="4" r="3.5" fill="#fff" stroke="${k}" stroke-width="1"/>`;
  else if (R.horn) top = `<path d="M64 9 L67 -6 L70 9z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/><path d="M65 4 l4 -1 M65.5 0 l3 -1" stroke="#a87400" stroke-width="1"/>`;
  else if (R.stem) top = `<path d="M65 9 q-1-6 4-8" stroke="#3f7a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M68 3 q6-4 8 1 q-5 2-8-1z" fill="#45c066"/>`;
  else if (R.heart) top = `<path d="M66 6 c-3-5-10-2-6 3 l6 5 l6-5 c4-5-3-8-6-3z" fill="#ff4f7b" stroke="${k}" stroke-width="1"/>`;
  else if (R.ears) top = `<ellipse cx="59" cy="0" rx="3" ry="8" fill="${body}" stroke="${k}" stroke-width="1.5"/><ellipse cx="72" cy="0" rx="3" ry="8" fill="${body}" stroke="${k}" stroke-width="1.5"/>`;
  else if (R.moon) top = `<path d="M64 -6 a6 6 0 1 0 8 8 a5 5 0 1 1 -8 -8z" fill="#ffe066" stroke="#a87400" stroke-width="1"/><path d="M58 10 l-3-5 M72 10 l3-5" stroke="#cfd8ff" stroke-width="3" stroke-linecap="round"/>`;
  else if (r >= 4) top = `<path d="M57 9 l1-8 l5 5 l3-7 l3 7 l5-5 l1 8z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/>`;
  else top = `<path d="M58 10 l-3-6 M72 10 l3-6" stroke="#efe0b8" stroke-width="3.5" stroke-linecap="round"/>`;
  const special = R.hat || R.horn || R.stem || R.heart || R.ears || R.moon;
  const crown = r >= 4 && special ? `<path d="M20 18 l1-7 l4 4 l3-6 l3 6 l4-4 l1 7z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/>` : '';
  const fringe = R.fringe ? `<path d="M55 13 q4-8 10-3 q5-6 11 2 q-4 1-6 4 q-3-3-6 0 q-3-3-9-3z" fill="#a8582a"/>` : '';
  const acc = {
    cloche: `<path d="M53 30 h8" stroke="#8a5a33" stroke-width="2"/><path d="M54 31 q3-1 6 0 l1.5 7 h-9z" fill="#ffd23f" stroke="#a87400" stroke-width="1.2"/>`,
    chapeau: `<ellipse cx="66" cy="8" rx="15" ry="3.5" fill="#f2cd57" stroke="#a87400" stroke-width="1.2"/><path d="M59 8 q1-9 7-9 q6 0 7 9z" fill="#f2cd57" stroke="#a87400" stroke-width="1.2"/><path d="M59.5 5.5 h13" stroke="#e0262f" stroke-width="2"/>`,
    lunettes: `<circle cx="61.5" cy="15" r="4" fill="#111"/><circle cx="71" cy="15" r="4" fill="#111"/><path d="M65 15h2M57.5 14l-2.5-1" stroke="#111" stroke-width="1.5"/><circle cx="60" cy="13.5" r="1" fill="#fff" opacity=".6"/>`,
    noeud: `<path d="M10 24 l-6-4 v8z M10 24 l6-4 v8z" fill="#ff5a7a" stroke="#b7324e" stroke-width="1"/><circle cx="10" cy="24" r="2" fill="#ff5a7a"/>`,
  }[o.acc] || '';
  const evo = o.e ? `<circle cx="40" cy="28" r="31" fill="none" stroke="#ffd23f" stroke-width="2" stroke-dasharray="2 5" opacity=".9"/><path d="M6 6l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5zM76 40l1.2 2.4 2.4 1.2-2.4 1.2-1.2 2.4-1.2-2.4-2.4-1.2 2.4-1.2z" fill="#ffd23f"/>` : '';
  return `<svg viewBox="0 -8 80 68" aria-hidden="true">
${r >= 5 ? `<circle cx="40" cy="30" r="30" fill="${c}" opacity=".25"/>` : ''}${evo}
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
${fringe}${top}${crown}${acc}</svg>`;
}
const cowCls = c => [c.s && 'shiny', c.v === 'arc' && 'arcv', c.v === 'fantome' && 'ghost', c.v === 'doree' && 'goldv', c.e && 'evo'].filter(Boolean).join(' ');
const HEN = `<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M14 32v4M22 32v4" stroke="#e08a1e" stroke-width="2"/><path d="M6 16q-2-10 6-8 q10 0 16 8 q4 16-12 16 q-12 0-10-16z" fill="#fff" stroke="#3a2a22" stroke-width="2"/><circle cx="28" cy="12" r="7" fill="#fff" stroke="#3a2a22" stroke-width="2"/><path d="M26 5 q2-4 4 0 q2-3 3 1" fill="#e0262f"/><path d="M34 12 l5 2 l-5 2z" fill="#ffb000"/><circle cx="30" cy="11" r="1.4" fill="#222"/><path d="M28 18 q2 4 0 5" stroke="#e0262f" stroke-width="2" fill="none"/></svg>`;
const DOG = `<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M8 18q-6-6-4-12" stroke="#3a2a22" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="8" y="16" width="34" height="16" rx="8" fill="#e8b878" stroke="#3a2a22" stroke-width="2"/><path d="M12 30v10M20 31v9M32 31v9M38 30v10" stroke="#3a2a22" stroke-width="4" stroke-linecap="round"/><path d="M14 18q8 8 18 0" fill="#fff"/><rect x="36" y="4" width="20" height="18" rx="8" fill="#e8b878" stroke="#3a2a22" stroke-width="2"/><path d="M38 6q-6 6-2 14" fill="#9a5a24" stroke="#3a2a22" stroke-width="1.5"/><ellipse cx="54" cy="16" rx="4" ry="3" fill="#3a2a22"/><circle cx="46" cy="11" r="2" fill="#222"/><path d="M48 21q3 5 6 1" fill="#ff7fa3"/><rect x="36" y="19" width="12" height="3" rx="1.5" fill="#e0262f"/></svg>`;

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
  ruche: I(`<path d="M8 34h24l-2-6h-20zM10 28h20l-2-6H12zM12 22h16l-3-6H15zM15 16h10l-5-8z" fill="#ffb000" stroke="#3a2a22" stroke-width="1.8" stroke-linejoin="round"/><circle cx="20" cy="30" r="2.5" fill="#3a2a22"/><ellipse cx="33" cy="10" rx="3" ry="2" fill="#3a2a22"/><path d="M32 8l-2-3M34 8l2-3" stroke="#bfe0ff" stroke-width="2"/>`),
  chevre: I(`<rect x="8" y="16" width="22" height="12" rx="6" fill="#f2efe6" stroke="#3a2a22" stroke-width="2"/><path d="M11 28v8M16 28v8M24 28v8M28 28v8" stroke="#3a2a22" stroke-width="2.5"/><rect x="26" y="8" width="10" height="12" rx="4" fill="#f2efe6" stroke="#3a2a22" stroke-width="2"/><path d="M28 8q-2-6 2-6M34 8q2-6-2-6" stroke="#8a6a4a" stroke-width="2" fill="none"/><path d="M31 20v4" stroke="#8a6a4a" stroke-width="2"/><circle cx="33" cy="13" r="1.3" fill="#222"/>`),
  traite: I(`<path d="M9 14h22l-3 22H12z" fill="#c0c7cf" stroke="#3a2a22" stroke-width="2"/><path d="M11 20h18" stroke="#fff" stroke-width="4"/><path d="M9 14q11-12 22 0" stroke="#3a2a22" stroke-width="2" fill="none"/>`),
  pluie: I(`${[[10,8],[24,4],[30,18],[14,22],[22,30]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4.5" ry="3.5" fill="#4a2614"/>`).join('')}<ellipse cx="30" cy="32" rx="4.5" ry="3.5" fill="#ffd23f"/>`),
  course: I(`<path d="M4 34h32" stroke="#fff3e2" stroke-width="2" stroke-dasharray="4 3"/><path d="M30 4v22" stroke="#3a2a22" stroke-width="2"/><path d="M30 4h8v4h-8zM30 8h-0" fill="#3a2a22"/><rect x="30" y="4" width="4" height="4" fill="#fff"/><rect x="34" y="8" width="4" height="4" fill="#fff"/><rect x="30" y="8" width="4" height="4" fill="#3a2a22"/><rect x="34" y="4" width="4" height="4" fill="#3a2a22"/><rect x="5" y="18" width="18" height="10" rx="5" fill="#fff" stroke="#3a2a22" stroke-width="2"/>`),
  memory: I(`<rect x="4" y="6" width="14" height="20" rx="3" fill="#ff5a7a" stroke="#3a2a22" stroke-width="2"/><rect x="22" y="14" width="14" height="20" rx="3" fill="#fff3e2" stroke="#3a2a22" stroke-width="2"/><circle cx="29" cy="24" r="4" fill="#3d8bff"/><path d="M8 16h6" stroke="#fff" stroke-width="2"/>`),
  foin: I(`<rect x="5" y="12" width="30" height="20" rx="4" fill="#f2cd57" stroke="#a87400" stroke-width="2"/><path d="M5 18h30M5 26h30M14 12v20M26 12v20" stroke="#c9a23a" stroke-width="1.5"/>`),
  star: I(`<path d="M20 3l4 12 13 1-10 8 4 13-11-7-11 7 4-13L3 16l13-1z" fill="#fff3e2" stroke="#ffd23f" stroke-width="2" stroke-linejoin="round"/>`),
  quest: I(`<rect x="8" y="4" width="24" height="32" rx="3" fill="#fff3e2" stroke="#3a2a22" stroke-width="2"/><path d="M13 13l3 3 6-6M13 23l3 3 6-6" stroke="#45c066" stroke-width="2.5" fill="none"/><path d="M25 15h3M25 25h3" stroke="#3a2a22" stroke-width="2"/>`),
  fontaine: I(`<ellipse cx="20" cy="32" rx="16" ry="5" fill="#9aa4ad" stroke="#3a2a22" stroke-width="2"/><rect x="17" y="14" width="6" height="18" fill="#c0c7cf" stroke="#3a2a22" stroke-width="2"/><path d="M20 14q-10 0-12 12M20 14q10 0 12 12" stroke="#3d8bff" stroke-width="2.5" fill="none"/><circle cx="20" cy="9" r="4" fill="#bfe0ff"/>`),
  epouvantail: I(`<path d="M20 12v26M6 18h28" stroke="#8a5a33" stroke-width="3"/><circle cx="20" cy="10" r="6" fill="#f2cd57" stroke="#3a2a22" stroke-width="1.5"/><path d="M12 6h16l-3-5h-10z" fill="#8a5a33"/><rect x="12" y="18" width="16" height="12" fill="#3d8bff" stroke="#3a2a22" stroke-width="1.5"/>`),
  guirlandes: I(`<path d="M2 8q18 18 36 0" stroke="#3a2a22" stroke-width="1.5" fill="none"/>${[[8,13,'#ff5a7a'],[15,16,'#ffd23f'],[22,16,'#45c066'],[29,14,'#3d8bff']].map(([x,y,c])=>`<path d="M${x-4} ${y} l4 8 l4-8z" fill="${c}"/>`).join('')}`),
  arbre: I(`<rect x="17" y="24" width="6" height="14" fill="#8a5a33"/><circle cx="20" cy="16" r="13" fill="#45c066" stroke="#2f8a3a" stroke-width="2"/><circle cx="14" cy="14" r="2.5" fill="#e0262f"/><circle cx="25" cy="19" r="2.5" fill="#e0262f"/><circle cx="22" cy="10" r="2.5" fill="#e0262f"/>`),
  moulinet: I(`<path d="M16 38l2-18h4l2 18z" fill="#fff" stroke="#3a2a22" stroke-width="2"/><g fill="#ff5a7a" stroke="#3a2a22" stroke-width="1"><path d="M20 18l-12-10 4-2zM20 18l10-12 2 4zM20 18l12 8-3 3zM20 18l-10 12-2-4z"/></g>`),
  dog: DOG.replace('viewBox="0 0 60 44"', 'viewBox="0 -8 60 60"'),
  fraise: I(`<path d="M20 36c-10-6-14-16-12-22 4-4 20-4 24 0 2 6-2 16-12 22z" fill="#ff4f7b" stroke="#b7324e" stroke-width="2"/><path d="M12 12l8 4 8-4-4-6-4 4-4-4z" fill="#45c066"/>${[[16,20],[24,20],[20,26],[14,26],[26,26]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="#ffe066"/>`).join('')}`),
  vanille: I(`<path d="M10 36q6-16 4-32M18 36q4-18 6-32" stroke="#5a3418" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M26 10q8 2 8 10q-8-2-8-10z" fill="#f3e2b0" stroke="#a87400" stroke-width="1"/>`),
  pot: I(`<path d="M4 30h32v8H4z" fill="#8a5a33"/><path d="M12 30v-10M20 30v-14M28 30v-8" stroke="#45c066" stroke-width="2.5"/><circle cx="12" cy="18" r="4" fill="#45c066"/><circle cx="20" cy="14" r="4" fill="#ff4f7b"/><circle cx="28" cy="20" r="4" fill="#45c066"/>`),
  boss: I(`<circle cx="20" cy="20" r="16" fill="#a3a673" stroke="#5d6040" stroke-width="2.5"/><path d="M12 15l5 2M28 15l-5 2" stroke="#2a2a1a" stroke-width="2"/><path d="M13 28q7-5 14 0" stroke="#2a2a1a" stroke-width="2" fill="none"/>`),
  trophy: I(`<path d="M12 6h16v10a8 8 0 0 1-16 0z" fill="#ffd23f" stroke="#a87400" stroke-width="2"/><path d="M12 9H6q0 8 7 8M28 9h6q0 8-7 8" stroke="#a87400" stroke-width="2" fill="none"/><rect x="17" y="24" width="6" height="6" fill="#ffd23f"/><rect x="12" y="30" width="16" height="5" rx="1" fill="#a87400"/>`),
};
const BICON = {apprenti:'apprenti', four:'b_four', moulin:'moulin', choco:'b_choco', usine:'usine', labo:'labo', portail:'portail'};
const RICON = {lait:'lait', triple:'choco', crepe:'ble', epice:'ruche', gateau:'or', tarte:'pepite', tfraise:'fraise', creme:'vanille', milkshake:'lait', barre:'ble', fondant:'fraise', brioche:'or', brulee:'vanille'};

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
const mmss = ms => { const s = secs(ms); return s >= 86400 ? Math.floor(s / 86400) + ' j ' + Math.floor(s % 86400 / 3600) + ' h' : s >= 3600 ? Math.floor(s / 3600) + ' h ' + String(Math.floor(s % 3600 / 60)).padStart(2, '0') : s >= 60 ? Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') : s + ' s'; };
const now = () => Date.now();
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd = (a, b) => a + Math.random() * (b - a);
const pickW = (arr, w = x => x.w) => {
  let x = Math.random() * arr.reduce((a, o) => a + w(o), 0);
  for (const o of arr) { x -= w(o); if (x < 0) return o; }
  return arr[arr.length - 1];
};
const pick = a => a[Math.floor(Math.random() * a.length)];
const dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const today = () => dayKey(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
function seeded(str) {
  let h = 1779033703;
  for (const ch of str) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; }
  return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
const WEEK0 = new Date(2026, 0, 5).getTime();
const week = () => Math.floor((now() - WEEK0) / (7 * 864e5));
const weekEnd = () => WEEK0 + (week() + 1) * 7 * 864e5;
function currentEvent() {
  const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
  if (m === 12 || (m === 1 && day <= 6)) return 'noel';
  if ((m === 10 && day >= 15) || (m === 11 && day <= 5)) return 'halloween';
  if (m === 2 && day >= 7 && day <= 21) return 'valentin';
  if ((m === 3 && day >= 20) || (m === 4 && day <= 20)) return 'paques';
  return null;
}
const featured = () => RACE[FEATURED[((week() % FEATURED.length) + FEATURED.length) % FEATURED.length]];
function timeOfDay() {
  const h = new Date().getHours();
  return h >= 21 || h < 6 ? 'nuit' : h < 8 ? 'matin' : h < 19 ? 'jour' : 'soir';
}

// ================================================================
//  Sons, musique et vibrations
// ================================================================
let AC = null;
function ac() {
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
function mooRaw(pitch = 1) {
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
const SFX_RAW = {
  tap: () => tone(480 + Math.random() * 220, 0.07, 'triangle', 0.07, 260),
  crit: () => { tone(880, 0.12, 'square', 0.05, 1500); tone(1320, 0.15, 'triangle', 0.06, 1760, 0.05); },
  buy: () => { tone(660, 0.08, 'triangle', 0.08); tone(990, 0.1, 'triangle', 0.08, 990, 0.07); },
  gold: () => [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0.16, 'triangle', 0.08, f, i * 0.07)),
  fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'square', 0.05, f, i * 0.11)),
  good: () => tone(740, 0.1, 'triangle', 0.08, 1100),
  bad: () => tone(220, 0.15, 'sawtooth', 0.05, 140),
  hit: () => tone(160 + Math.random() * 60, 0.08, 'square', 0.06, 90),
  moo: p => mooRaw(p),
};
const SFX = Object.fromEntries(Object.entries(SFX_RAW).map(([k, f]) => [k, (...a) => { if (S.opt.son) f(...a); }]));
function buzz(p) { if (S.opt.vib) try { navigator.vibrate?.(p); } catch {} }

// Musique champêtre : mélodie en boucle, douce
const MEL = [67,0,72,0,74,72,69,0, 67,0,65,67,69,0,0,0, 67,0,72,0,76,74,72,0, 74,0,72,69,72,0,0,0, 69,0,72,0,74,0,76,74, 72,0,69,67,65,0,67,0, 64,65,67,0,72,0,69,67, 65,0,64,62,60,0,0,0];
const BASS = [48,55,52,55, 53,57,48,55, 48,55,52,55, 50,53,55,55, 53,57,48,52, 53,57,48,55, 48,52,53,55, 50,55,48,48];
const midi = n => 440 * 2 ** ((n - 69) / 12);
let musTimer = null, musStep = 0;
function musicTick() {
  if (!S.opt.mus || document.hidden) return;
  const a = ac(); if (!a) return;
  const n = MEL[musStep % MEL.length];
  if (n) tone(midi(n), 0.32, 'triangle', 0.035);
  if (musStep % 2 === 0) tone(midi(BASS[(musStep / 2) % BASS.length]), 0.5, 'sine', 0.045);
  musStep++;
}
function startMusic() { if (!musTimer) musTimer = setInterval(musicTick, 230); }
function stopMusic() { clearInterval(musTimer); musTimer = null; }

// ================================================================
//  État et sauvegarde
// ================================================================
function fresh() {
  return {
    v: 3, crumbs: 0, total: 0, run: 0, clicks: 0,
    up: Object.fromEntries(UPG.map(u => [u.id, 0])),
    b: Object.fromEntries(BLD.map(x => [x.id, 0])),
    a: Object.fromEntries(ANIMALS.map(x => [x.id, 0])),
    deco: Object.fromEntries(DECOS.map(x => [x.id, 0])),
    ing: Object.fromEntries(ING.map(x => [x.id, 0])),
    farms: [], cows: [], nid: 1, dog: 0,
    pulls: 0, pr: 0, pity: 0, tickets: 0, best: -1, shinies: 0, fus: 0, storm: 0, variants: 0, ps: [0, 0, 0, 0, 0, 0],
    gold: 0, nextGold: now() + 60000,
    buff: {f: 0, c: 0, p2: 0, p3: 0, t5: 0, p4: 0, p5: 0, t20: 0}, sb: 0,
    ach: [], dex: {}, q: {}, qdone: 0, baked: 0, played: 0,
    stars: 0, spent: 0, prest: 0, perk: Object.fromEntries(PERKS.map(p => [p.id, 0])),
    cd: Object.fromEntries(GAMES.map(g => [g.id, 0])),
    w: {t: 'soleil', until: 0}, banner: 'week', scene: 'auto', skin: 'classique',
    inv: Object.fromEntries(Object.keys(ACC).map(k => [k, 0])),
    hay: now(), nur: null, calves: 0, evo: 0,
    pot: [], harvests: 0,
    stock: {}, orders: [], nextOrder: now() + 30000, delivered: 0,
    secret: {},
    nextBoss: now() + 6 * 60000, bosses: 0, nextWild: now() + 3 * 60000,
    chal: {}, trophies: [],
    login: {day: '', streak: 0, got: false},
    leagueWk: -1, leagueTop: 0,
    hist: [], lastHist: 0,
    opt: {son: true, vib: true, mus: true, notif: true},
    last: now(), tab: 'up', bulk: 1,
  };
}
function merge(d) {
  const s = fresh();
  if (!d || typeof d !== 'object') return s;
  for (const k in s) if (k in d && d[k] != null) s[k] = (typeof s[k] === 'object' && !Array.isArray(s[k])) ? {...s[k], ...d[k]} : d[k];
  if (d.run == null) s.run = s.total;
  if (d.opt && d.opt.mus == null) s.opt.mus = true;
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
const chal = id => S.chal.on && S.chal.wk === week() && S.chal.id === id;
const upCost = u => Math.ceil(u.c * u.g ** S.up[u.id]);
const bMult = n => 2 ** MILESTONES.filter(t => n >= t).length;
const bCost = (x, n = 1) => Math.ceil(x.c * 1.15 ** S.b[x.id] * (1.15 ** n - 1) / 0.15);
const aCost = x => Math.ceil(x.c * 1.15 ** S.a[x.id]);
const dogCost = () => Math.ceil(20000 * 6 ** S.dog);
const slots = () => S.farms.reduce((a, f, i) => a + FARMS[i].s + f.x, 0);
const cowProd = c => RAR[c.r].p * (c.s ? SHINY_MULT : 1) * (1 + 0.25 * (c.l - 1)) * (c.e ? 2 : 1) * (c.v ? VARS[c.v].m : 1) * (c.acc === 'cloche' ? 1.5 : 1);
function nightF(c) {
  if (c.race !== 'lunaire') return 1;
  const t = timeOfDay();
  return t === 'nuit' ? 3 : t === 'jour' ? 0 : 1;
}
const cowOut = c => cowProd(c) * nightF(c);
const powVal = c => RACE[c.race].v * (c.r + 1) * (c.s ? 2 : 1) * (c.v === 'arc' ? 3 : 1);

let activeCache = null, powCache = null;
function active() {
  if (!activeCache) {
    const sorted = [...S.cows].sort((a, b) => cowOut(b) - cowOut(a));
    activeCache = new Set(sorted.slice(0, slots()).map(c => c.id));
  }
  return activeCache;
}
function pows() {
  if (!powCache) {
    const p = powCache = {prod: 0, crit: 0, tap: 0, gold: 0, shiny: 0, choco: 0, lait: 0};
    const a = active();
    for (const c of S.cows) if (a.has(c.id)) {
      const R = RACE[c.race];
      if (R.pow === 'lait') p.lait += 0.04 * (c.r + 1);
      else if (R.pow in p) p[R.pow] += powVal(c);
      p.lait += 0.04 * (c.r + 1) * (c.s ? 2 : 1);
      if (c.e) p[R.pow2] += (c.r + 1) * (c.s ? 2 : 1);
      if (c.acc === 'chapeau') p.prod += 2;
      if (c.acc === 'lunettes') p.crit += 1;
      if (c.acc === 'noeud') p.tap += 3;
    }
  }
  return powCache;
}
const dirtyCows = () => { activeCache = null; powCache = null; };

function dexInfo() {
  let n = 0, sh = 0, full = 0, vn = 0;
  for (const R of ALL_RACES) {
    let all = true;
    for (let r = 0; r < RAR.length; r++) {
      const v = S.dex[R.id + '|' + r] || 0;
      if (v) n++; else all = false;
      if (v === 2) sh++;
    }
    if (all) full++;
    for (const k in VARS) if (S.dex[R.id + '|' + k]) vn++;
  }
  return {n, sh, full, vn, mult: 1 + 0.01 * n + 0.02 * sh + 0.1 * full + 0.03 * vn};
}
let dexCache = null;
const dexMult = () => (dexCache ??= dexInfo()).mult;

function mood() {
  const t = now() - S.hay;
  let m = S.deco.foin ? (t < 30 * 60000 ? 'heureux' : 'content') : t < 30 * 60000 ? 'heureux' : t < 3 * 3600000 ? 'content' : 'affamé';
  const crowded = S.cows.length > slots() * 2 && S.cows.length > slots() + 3;
  return {m, crowded, mult: ({heureux: 1.2, content: 1, 'affamé': 0.8})[m] * (crowded ? 0.9 : 1)};
}
const hayCost = () => Math.ceil(Math.max(50, baseCpsNoMood() * 20));

const weather = () => S.w.t;
const skin = id => S.skin === id;
const cowMult = () => (1 + 0.25 * S.up.lait) * 1.25 ** S.farms.length;
const achMult = () => 1 + 0.03 * S.ach.length;
const starMult = () => 1 + 0.05 * S.stars;
const globalMult = () => achMult() * starMult() * dexMult() * (1 + pows().prod / 100) * (weather() === 'neige' ? 1.1 : 1) * (S.deco.fontaine ? 1.05 : 1) * (skin('donut') ? 1.05 : 1);
function bldCps() {
  if (chal('vaches')) return 0;
  let t = 0;
  for (const x of BLD) t += S.b[x.id] * x.p * bMult(S.b[x.id]) * (x.id === 'moulin' ? (weather() === 'vent' ? 2 : 1) * (S.deco.moulinet ? 1.5 : 1) : 1);
  return t * (1 + 0.2 * S.up.four);
}
function cowCpsRaw() {
  const a = active();
  let t = 0;
  for (const c of S.cows) if (a.has(c.id)) t += cowOut(c);
  return t * cowMult() * (chal('vaches') ? 3 : 1);
}
const animalCps = () => ANIMALS.reduce((t, x) => t + S.a[x.id] * x.p, 0) * 1.25 ** S.farms.length * (chal('vaches') ? 3 : 1);
const chalProd = () => chal('tap') ? 0.5 : 1;
const baseCpsNoMood = () => (bldCps() + cowCpsRaw() + animalCps()) * globalMult() * chalProd();
const baseCps = () => (bldCps() + cowCpsRaw() * mood().mult + animalCps()) * globalMult() * chalProd();
function prodBuff() { const t = now(), b = S.buff; return (t < b.f ? 7 : 1) * (t < b.p2 ? 2 : 1) * (t < b.p3 ? 3 : 1) * (t < b.p4 ? 4 : 1) * (t < b.p5 ? 5 : 1); }
function tapBuff() { const t = now(), b = S.buff; return (t < b.c ? 10 : 1) * (t < b.t5 ? 5 : 1) * (t < b.t20 ? 20 : 1); }
const cps = () => baseCps() * prodBuff();
const clickVal = () => ((1 + S.up.ble) * (1 + 0.5 * S.up.choco) * (1 + pows().tap / 100) * (skin('blanc') ? 1.1 : 1) * (chal('tap') ? 3 : 1) * globalMult() + cps() * 0.01 * S.up.pepite) * tapBuff();
const critChance = () => 0.04 * S.up.agile + pows().crit / 100;
function shinyChance() {
  let c = 0.02 + 0.005 * S.up.trefle + pows().shiny / 100 + 0.01 * S.perk.chance + (skin('arc') ? 0.01 : 0);
  if (weather() === 'orage') c *= 2;
  if (S.sb > 0) c *= 3;
  return Math.min(c, 0.9);
}
const pity = () => 60 - 10 * S.perk.pitie;
const pullCost = (k = S.pr) => Math.ceil(100 * 1.09 ** k * (chal('gacha') ? 0.5 : 1));
function pull10Cost() { let t = 0; for (let i = 0; i < 10; i++) t += pullCost(S.pr + i); return Math.ceil(t * 0.9); }
const feedCost = c => Math.ceil(RAR[c.r].p * (c.s ? SHINY_MULT : 1) * 80 * 1.6 ** (c.l - 1));
const evoCost = c => feedCost(c) * 5;
const sellVal = c => Math.ceil(RAR[c.r].p * (c.s ? SHINY_MULT : 1) * 40 * c.l * (c.v ? VARS[c.v].m : 1));
const MAX_LVL = 25;
const extraCost = i => Math.ceil(FARMS[i].c * 2 * 3 ** S.farms[i].x);
const ingCap = () => 200 + 100 * S.farms.length;
const ingMult = () => (S.perk.cuisine ? 2 : 1) * (S.deco.epouvantail ? 1.25 : 1) * (chal('meteo') ? 3 : 1) * (skin('epice') ? 1.1 : 1);
function ingRates() {
  const m = ingMult(), p = pows();
  return {
    ble:   (0.1 + 0.03 * S.b.moulin + 0.05 * S.farms.length + 0.01 * S.up.ble) * (weather() === 'pluie' ? 3 : 1) * m,
    lait:  (p.lait + 0.06 * S.a.chevre) * (1 + 0.1 * S.up.lait) * m,
    choco: (0.08 + 0.02 * S.b.choco + p.choco) * m,
    oeuf:  0.05 * S.a.poule * m,
    miel:  0.03 * S.a.ruche * m,
    fraise: 0, vanille: 0,
  };
}
const starsGain = () => Math.floor(Math.cbrt(S.run / 1e9));
const goldInterval = () => (60000 + Math.random() * 90000) * 0.9 ** S.up.or / (1 + pows().gold / 100) / (weather() === 'arc' ? 2 : 1) / (S.deco.guirlandes ? 1.1 : 1) / (skin('macaron') ? 1.1 : 1);
const mgReward = () => Math.max(baseCps() * 20, clickVal() * 30, 50);
const plotCount = () => 3 + Math.min(S.farms.length, 4) + (S.deco.arbre ? 1 : 0);
const plantCost = () => Math.ceil(Math.max(20, baseCps() * 15));

function gain(v) {
  S.crumbs += v; S.total += v; S.run += v;
  if (S.chal.on && S.chal.wk === week()) S.chal.earned = (S.chal.earned || 0) + v;
}
function spend(c) { if (S.crumbs < c) return false; S.crumbs -= c; return true; }
function giveAcc(silent) {
  const k = pick(Object.keys(ACC));
  S.inv[k]++;
  if (!silent) notify('Accessoire obtenu : ' + ACC[k].n);
  return k;
}

// ================================================================
//  Notifications
// ================================================================
function notify(msg) {
  if (!S.opt.notif) return;
  toast(msg);
  SFX.good();
}

// ================================================================
//  Quêtes, calendrier, ligue, défis
// ================================================================
function ensureQuests() {
  if (S.q.day === today()) return;
  const r = seeded('miam' + today());
  const pool = [...QT], list = [];
  while (list.length < 3) {
    const t = pool.splice(Math.floor(r() * pool.length), 1)[0];
    const i = Math.floor(r() * 3);
    list.push({k: t.k, i, goal: t.ns[i], p: 0, done: false, got: false});
  }
  S.q = {day: today(), list, bonus: false};
}
function qp(k, n = 1) {
  ensureQuests();
  for (const q of S.q.list) if (q.k === k && !q.done) {
    q.p = Math.min(q.goal, q.p + n);
    if (q.p >= q.goal) { q.done = true; notify('Quête terminée : ' + QT.find(t => t.k === k).t(q.goal)); renderTabs(); }
  }
}
const questReward = q => q.i === 2 ? 2 : 1;

function checkLogin() {
  const L = S.login;
  if (L.day === today()) return;
  L.streak = L.day === yesterday() ? L.streak + 1 : 1;
  L.day = today();
  L.got = false;
  setTimeout(() => notify('Cadeau du jour disponible (jour ' + L.streak + ') !'), 1500);
}
function claimLogin() {
  const L = S.login;
  if (L.got) return;
  const g = CAL[(L.streak - 1) % 7];
  L.got = true;
  if (g.t === 'crumbs') { const v = Math.max(500, baseCps() * g.v); gain(v); toast('Cadeau : +' + fmt(v) + ' miettes'); }
  if (g.t === 'ticket') { S.tickets += g.v; toast(`Cadeau : +${g.v} ticket${g.v > 1 ? 's' : ''}`); }
  if (g.t === 'ing') { for (const i of ING) S.ing[i.id] = Math.min(ingCap(), S.ing[i.id] + g.v); toast('Cadeau : +50 de chaque ingrédient'); }
  if (g.t === 'acc') giveAcc();
  SFX.gold();
}

function leagueOf(v) { let i = 0; LEAGUES.forEach(([, t], k) => { if (v >= t) i = k; }); return i; }
function leagueTable() {
  const me = baseCps(), li = leagueOf(me);
  const lo = Math.max(LEAGUES[li][1], 5), hi = LEAGUES[li + 1] ? LEAGUES[li + 1][1] : lo * 1000;
  const r = seeded('ligue' + week() + '|' + li);
  const days = Math.min(7, (now() - (WEEK0 + week() * 7 * 864e5)) / 864e5);
  const names = [...BOTS];
  const rows = Array.from({length: 9}, () => {
    const n = names.splice(Math.floor(r() * names.length), 1)[0];
    return {n, v: lo * (hi / lo) ** (r() * 0.9) * (1 + 0.06 * days), me: false};
  });
  rows.push({n: 'Toi', v: me, me: true});
  rows.sort((a, b) => b.v - a.v);
  return {li, rows, rank: rows.findIndex(x => x.me) + 1};
}
const leagueReward = rank => rank === 1 ? 5 : rank <= 3 ? 3 : rank <= 6 ? 2 : 1;

const weekChal = () => CHALS[((week() % CHALS.length) + CHALS.length) % CHALS.length];
function startChal() {
  const C = weekChal();
  const goal = Math.ceil(Math.max(1e4, baseCps() * 1800));
  S.chal = {id: C.id, wk: week(), on: true, earned: 0, goal, done: false};
  if (C.id === 'meteo') S.w.until = 0;
  dirtyCows();
  toast('Défi commencé : ' + C.n);
}
function checkChal() {
  if (!S.chal.on) return;
  if (S.chal.wk !== week()) { S.chal.on = false; return; }
  if (S.chal.earned >= S.chal.goal) {
    S.chal.on = false; S.chal.done = true;
    S.trophies.push(S.chal.wk + ':' + S.chal.id);
    S.tickets += 5;
    giveAcc(true);
    SFX.fanfare(); buzz([40, 40, 80]);
    openModal(`<h2>Défi réussi !</h2><div class="bigic">${ICON.trophy}</div><p>Trophée « ${weekChal().n} » gagné, plus 5 tickets et un accessoire.</p><button class="buy" data-act="close">Génial !</button>`);
  }
}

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
function makeCow(r, shiny, race, variant) {
  const s = shiny ?? Math.random() < shinyChance();
  let v = variant;
  if (v === undefined) { const x = Math.random(); v = x < 0.001 ? 'doree' : x < 0.002 ? 'arc' : x < 0.003 ? 'fantome' : null; }
  const c = {id: S.nid++, r, s, l: 1, race: race || rollRace(), n: pick(NAMES)};
  if (v) { c.v = v; S.variants++; S.dex[c.race + '|' + v] = 1; }
  S.cows.push(c);
  S.best = Math.max(S.best, r);
  S.ps[r]++;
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
  let accs = 0;
  for (let i = 0; i < n; i++) {
    const guaranteeRare = n === 10 && i === n - 1 && !got.some(c => c.r >= 3);
    got.push(makeCow(rollRarity(guaranteeRare ? 3 : 0)));
    S.pulls++;
    if (!free) S.pr++;
    if (S.sb > 0) S.sb--;
    if (Math.random() < 0.05) { giveAcc(true); accs++; }
  }
  qp('pull', n);
  reveal(got, accs ? `+${accs} accessoire${accs > 1 ? 's' : ''} trouvé${accs > 1 ? 's' : ''} !` : '');
  renderHerd();
  render();
}
function reveal(got, extra = '') {
  const best = Math.max(...got.map(c => c.r)), shiny = got.some(c => c.s), vari = got.some(c => c.v);
  openModal(`<h2>Invocation…</h2><div class="shake">${MACHINE}</div>`);
  buzz(20);
  setTimeout(() => {
    openModal(`<h2>${vari ? 'Variante très rare !!!' : shiny ? 'Shiny !!' : best >= 4 ? RAR[best].n + ' !' : 'Nouvelles vaches'}</h2>
      <div class="reveal">${got.map((c, i) => cowCard(c, false, `--i:${i * 0.12}s`, c.r >= 4 || c.s || c.v ? 'big' : '')).join('')}</div>
      ${extra ? `<p class="sub">${extra}</p>` : ''}<button class="buy" data-act="close">Meuh !</button>`);
    if (best >= 4 || shiny || vari) { SFX.fanfare(); buzz([60, 40, 120]); setTimeout(() => SFX.moo(0.9), 450); }
    else if (best >= 3) SFX.moo(1.1);
    else SFX.good();
  }, got.length > 1 ? 900 : 650);
}
function fuse(r) {
  const pool = S.cows.filter(c => c.r === r && !c.fav).sort((a, b) => (a.s - b.s) || (!!a.v - !!b.v) || (!!a.e - !!b.e) || (a.l - b.l));
  if (pool.length < 3 || r >= RAR.length - 1) return;
  const used = pool.slice(0, 3);
  const ids = new Set(used.map(c => c.id));
  S.cows = S.cows.filter(c => !ids.has(c.id));
  for (const u of used) if (u.acc) S.inv[u.acc]++;
  const c = makeCow(r + 1, used.some(c => c.s) || undefined, pick(used).race, null);
  S.fus++;
  reveal([c]);
  renderHerd();
  render();
}

// ================================================================
//  Nurserie
// ================================================================
const NUR_TIME = 120000;
function breed(a, b) {
  const A = S.cows.find(c => c.id === a), B = S.cows.find(c => c.id === b);
  if (!A || !B || a === b || S.nur) return;
  S.nur = {a, b, until: now() + NUR_TIME, n: false};
  toast(`${A.n} et ${B.n} sont à la nurserie`);
}
function claimCalf() {
  const N = S.nur;
  if (!N || now() < N.until) return;
  const A = S.cows.find(c => c.id === N.a), B = S.cows.find(c => c.id === N.b);
  S.nur = null;
  if (!A || !B) { toast('Un des parents n\'est plus là…'); return; }
  const hi = Math.max(A.r, B.r), lo = Math.min(A.r, B.r), x = Math.random();
  const r = x < 0.15 ? Math.min(hi + 1, RAR.length - 1) : x < 0.65 ? hi : lo;
  const race = pick([A.race, B.race]);
  const shiny = (A.s || B.s) && Math.random() < 0.1 ? true : undefined;
  const c = makeCow(r, shiny, race);
  c.n = 'Petit' + (Math.random() < 0.5 ? 'e ' : ' ') + pick(NAMES);
  S.calves++;
  reveal([c], `Le veau de ${esc(A.n)} et ${esc(B.n)} !`);
  renderHerd();
}

// ================================================================
//  Météo, jour/nuit, décor
// ================================================================
function newWeather(silent) {
  const ev = currentEvent(), prev = S.w.t;
  const pool = [['soleil', 40], ['pluie', 20], ['vent', 15], ['orage', 10], ['arc', prev === 'pluie' ? 30 : 3]];
  if (ev === 'noel') pool.push(['neige', 30]);
  const t = pickW(pool, x => x[1])[0];
  S.w = {t, until: now() + (chal('meteo') ? 60000 : (180 + Math.random() * 150) * 1000)};
  dirtyCows();
  applyScene();
  if (!silent && t !== prev) toast(`Météo : ${WEATHER[t].n} · ${WEATHER[t].d}`);
}
const sceneOf = () => S.scene !== 'auto' ? S.scene : FARMS.slice(0, S.farms.length).reduce((a, f) => f.scene || a, 'pre');
let lastTod = null;
function applyScene() {
  const ev = currentEvent(), st = $('stage'), tod = timeOfDay();
  st.dataset.w = S.w.t;
  st.dataset.ev = ev || '';
  st.dataset.tod = tod;
  st.dataset.scene = sceneOf();
  const m = mood();
  $('hud').innerHTML = (ev ? `<span class="chip ev">${EVENTS[ev].n}</span>` : '') +
    `<span class="chip w">${TOD[tod]} · ${WEATHER[S.w.t].n}${S.w.t !== 'soleil' ? ' · ' + WEATHER[S.w.t].d : ''}</span>` +
    (S.cows.length ? `<span class="chip w">Troupeau ${m.m}${m.crowded ? ', serré' : ''}</span>` : '') +
    (chal(S.chal.id) ? `<span class="chip ev">Défi : ${weekChal().n}</span>` : '');
  const D = [['fontaine', 6, 4, 46], ['epouvantail', 84, 10, 40], ['arbre', 2, 14, 70], ['moulinet', 74, 22, 50], ['foin', 30, 2, 44]];
  $('decor').innerHTML = D.filter(([k]) => S.deco[k]).map(([k, x, y, w]) => `<div class="deco" style="left:${x}%;bottom:${y}%;width:${w}px">${ICON[k === 'foin' ? 'foin' : k]}</div>`).join('') +
    (S.deco.guirlandes ? `<div class="garland"></div>` : '') +
    (S.dog ? `<div class="dog">${DOG}</div>` : '');
}

// ================================================================
//  Prestige
// ================================================================
const RESET = ['crumbs', 'run', 'up', 'b', 'a', 'farms', 'ing', 'buff', 'pr', 'sb', 'cd', 'deco', 'dog', 'pot', 'stock', 'orders', 'nur'];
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
  renderHerd(); applyScene(); save();
  closeModal();
  SFX.fanfare(); buzz([40, 40, 80]);
  toast(`Renaissance ! +${g} étoile${g > 1 ? 's' : ''} de sucre`);
}

// ================================================================
//  Commandes et marché
// ================================================================
function newOrder() {
  const n = 1 + Math.floor(Math.random() * 3), pool = [...RECIPES], items = {};
  for (let i = 0; i < n; i++) { const r = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; items[r.id] = 1 + Math.floor(Math.random() * (n === 1 ? 3 : 2)); }
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  S.orders.push({id: S.nid++, who: pick(CUSTOMERS), items, until: now() + 15 * 60000, reward: Math.ceil(mgReward() * 8 * count), ticket: Math.random() < 0.3});
  notify('Nouvelle commande de ' + S.orders[S.orders.length - 1].who);
}
const canDeliver = o => Object.entries(o.items).every(([k, v]) => (S.stock[k] || 0) >= v);
function deliver(id) {
  const o = S.orders.find(x => x.id === id);
  if (!o || !canDeliver(o)) return;
  for (const [k, v] of Object.entries(o.items)) S.stock[k] -= v;
  S.orders = S.orders.filter(x => x !== o);
  gain(o.reward);
  if (o.ticket) S.tickets++;
  S.delivered++;
  qp('order');
  SFX.gold(); buzz(20);
  toast(`${o.who} est ravi·e : +${fmt(o.reward)}${o.ticket ? ' et 1 ticket' : ''}`);
}
const hourIdx = () => Math.floor(now() / 3.6e6);
const factor = (id, h = hourIdx()) => 0.5 + seeded(id + '|' + h)() * 1.5;
const sellPrice = id => Math.max(1, baseCps()) * PRICE[id] * factor(id);
const buyPrice = id => Math.ceil(sellPrice(id) * 1.25);

// ================================================================
//  Interface
// ================================================================
const TABS = [['up','Améliorations'],['bld','Bâtiments'],['farm','Ferme'],['pot','Potager'],['cook','Cuisine'],['order','Commandes'],['market','Marché'],['gacha','Gacha'],['herd','Étable'],['dex','Vachedex'],['games','Jeux'],['quest','Quêtes'],['league','Ligue'],['star','Prestige'],['ach','Succès'],['stats','Stats'],['opt','Options']];

const row = (icon, title, desc, btn, cls = '') => `<div class="row ${cls}"><div class="ic">${icon}</div><div class="tx"><b>${title}</b><p>${desc}</p></div>${btn}</div>`;
const buyBtn = (act, id, cost, label) => `<button class="buy" data-act="${act}" data-id="${id}" data-cost="${cost}">${label ?? fmt(cost)}</button>`;
const maxBtn = '<button class="buy" disabled>Max</button>';
const doneBtn = (t = 'Acquis') => `<button class="buy" disabled>${t}</button>`;

function powTxt(c) {
  const R = RACE[c.race], v = dec(powVal(c));
  return {lait: 'Lait x2', nuit: 'Nuit x3', prod: `+${v} % prod.`, crit: `+${v} % critique`, tap: `+${v} % tapot.`, gold: `+${v} % dorés`, shiny: `+${v} % shiny`, choco: `+${v} choco/s`}[R.pow];
}
const POW2 = {prod: 'production', crit: 'critique', tap: 'tapotement', gold: 'cookies dorés', shiny: 'shiny'};
const cowTitle = c => `${c.fav ? '★ ' : ''}${esc(c.n)}`;
const raceName = c => (c.e ? RACE[c.race].evo : RACE[c.race].n) + (c.v ? ' ' + VARS[c.v].n.toLowerCase() : '');
function cowCard(c, actions, style = '', extra = '') {
  const idle = actions && !active().has(c.id);
  return `<div class="cowc ${cowCls(c)} ${idle ? 'idle' : ''} ${extra}" style="--rc:${RAR[c.r].col};${style}" ${actions ? `data-act="cow" data-id="${c.id}"` : ''}>
    ${actions && !idle ? '<span class="tag">Au pré</span>' : ''}
    ${cowSVG(c.r, c.race, c)}
    <b>${cowTitle(c)}</b>
    <div class="meta"><span class="rl">${RAR[c.r].n}${c.s ? ' shiny' : ''}</span> · niv. ${c.l}</div>
    <div class="meta">${raceName(c)} · ${powTxt(c)}</div>
    <div class="meta">${fmt(cowOut(c) * cowMult() * globalMult())} / s${nightF(c) === 0 ? ' (dort)' : ''}</div>
    ${actions ? `<div class="acts">
      ${c.l < MAX_LVL ? buyBtn('feed', c.id, feedCost(c), 'Nourrir<br>' + fmt(feedCost(c))) : maxBtn}
      <button class="buy ghost" data-act="cow" data-id="${c.id}">Fiche</button>
    </div>` : ''}
  </div>`;
}
const ingList = cost => Object.entries(cost).map(([k, v]) => `${v} ${ING_N[k].toLowerCase()}`).join(' · ');
const canCook = cost => Object.entries(cost).every(([k, v]) => S.ing[k] >= v);
const knownRecipes = () => ALL_RECIPES.filter(r => !r.secret || S.secret[r.id]);

const VIEWS = {
  up() {
    return `<h2>Améliorations</h2><p class="sub">De meilleurs ingrédients pour de meilleurs cookies.</p>` +
      UPG.map(u => row(ICON[u.id], `${u.n}<small>niv. ${S.up[u.id]}</small>`, u.d, S.up[u.id] >= u.max ? maxBtn : buyBtn('up', u.id, upCost(u)))).join('');
  },
  bld() {
    return `<h2>Bâtiments</h2><p class="sub">Ils cuisent des cookies tout seuls. Chaque palier (25, 50, 100…) double leur production.${chal('vaches') ? ' <b>Défi en cours : ils ne produisent rien.</b>' : ''}</p>
      <div class="seg">${[1, 10, 100].map(n => `<button data-act="bulk" data-id="${n}" class="${S.bulk === n ? 'on' : ''}">x${n}</button>`).join('')}</div>` +
      BLD.map((x, i) => {
        const k = S.b[x.id];
        if (!(i === 0 || S.b[BLD[i - 1].id] > 0 || k > 0)) return row(ICON.lock, '???', 'Achète le bâtiment précédent pour le découvrir.', '', 'lock');
        const next = MILESTONES.find(t => t > k);
        const each = x.p * bMult(k) * (1 + 0.2 * S.up.four) * globalMult() * (x.id === 'moulin' ? (weather() === 'vent' ? 2 : 1) * (S.deco.moulinet ? 1.5 : 1) : 1);
        return row(ICON[BICON[x.id]], `${x.n}<small>${k}</small>`, `${fmt(each)} / s chacun${next ? ` · palier ${next} : x2` : ''}`,
          buyBtn('bld', x.id, bCost(x, S.bulk), (S.bulk > 1 ? `x${S.bulk} ` : '') + fmt(bCost(x, S.bulk))));
      }).join('');
  },
  farm() {
    const sl = slots();
    const scenes = ['pre', ...FARMS.slice(0, S.farms.length).map(f => f.scene).filter(Boolean)];
    return `<h2>Fermes</h2><p class="sub">Chaque ferme donne des places pour tes vaches et +25 % de production pour les vaches et les animaux. Places : <b>${Math.min(S.cows.length, sl)} / ${sl}</b> · bonus x${fmt(cowMult())}</p>` +
      FARMS.map((f, i) => {
        if (i < S.farms.length) {
          const x = S.farms[i].x;
          return row(ICON.farm, `${f.n}<small>${f.s + x} places</small>`, 'Agrandir l\'étable : +1 place' + (f.scene ? ` · décor « ${SCENES[f.scene]} »` : ''), x >= MAX_EXTRA ? maxBtn : buyBtn('extra', i, extraCost(i)));
        }
        if (i === S.farms.length) return row(ICON.farm, f.n, `${f.s} places pour vaches · +25 % de lait${f.scene ? ` · débloque le décor « ${SCENES[f.scene]} »` : ''}`, buyBtn('farm', i, f.c, 'Acheter ' + fmt(f.c)));
        return row(ICON.lock, '???', 'Achète la ferme précédente.', '', 'lock');
      }).join('') +
      (scenes.length > 1 ? `<h2>Décor du pré</h2><div class="seg wrap"><button data-act="scene" data-id="auto" class="${S.scene === 'auto' ? 'on' : ''}">Automatique</button>${scenes.map(s => `<button data-act="scene" data-id="${s}" class="${S.scene === s ? 'on' : ''}">${SCENES[s]}</button>`).join('')}</div>` : '') +
      `<h2>Animaux</h2><p class="sub">Ils produisent des miettes et des ingrédients pour la cuisine.</p>` +
      ANIMALS.map(x => S.farms.length < x.need
        ? row(ICON.lock, x.n, `Il faut ${x.need} ferme${x.need > 1 ? 's' : ''}.`, '', 'lock')
        : row(ICON[x.id], `${x.n}<small>${S.a[x.id]}</small>`, `${fmt(x.p * 1.25 ** S.farms.length * globalMult())} / s et ${dec(x.ir)} ${ING_N[x.ing].toLowerCase()}/s chacun`, buyBtn('animal', x.id, aCost(x)))).join('') +
      row(ICON.dog, `Chien de berger<small>${S.dog ? 'niv. ' + S.dog : ''}</small>`, S.dog ? `Ramène ${S.dog * 20} % des cookies dorés tout seul` : 'Il ramène tout seul des cookies dorés. Chaque niveau : +20 % de chance.',
        S.dog >= 5 ? maxBtn : buyBtn('dog', 1, dogCost(), (S.dog ? 'Dresser ' : 'Adopter ') + fmt(dogCost()))) +
      `<h2>Décorations</h2><p class="sub">Elles s'affichent dans le pré et donnent des bonus.</p>` +
      DECOS.map(d => row(ICON[d.id], d.n, d.d, S.deco[d.id] ? doneBtn('Posée') : buyBtn('deco', d.id, d.c))).join('');
  },
  pot() {
    const n = plotCount(), cost = plantCost();
    while (S.pot.length < n) S.pot.push(null);
    return `<h2>Potager</h2><p class="sub">Plante, attends que ça pousse, puis récolte. La pluie fait pousser 2× plus vite${S.deco.epouvantail ? ', l\'épouvantail +25 %' : ''}. Planter coûte ${fmt(cost)} miettes. ${n} cases (une de plus par ferme, jusqu'à 4, et avec l'arbre fruitier).</p>
      <div class="plots">${S.pot.slice(0, n).map((p, i) => {
        if (!p) return `<div class="plot empty"><b>Case libre</b><div class="pbtns">${PLANTS.map(pl => `<button class="buy" data-act="plant" data-id="${i}:${pl.id}" data-cost="${cost}">${pl.n}<br><small>${mmss(pl.t * 1000)}</small></button>`).join('')}</div></div>`;
        const P = PLANTS.find(x => x.id === p.p), ready = p.g >= P.t;
        return `<div class="plot ${ready ? 'ready' : ''}"><div class="pic">${ICON[P.id]}</div><b>${P.n}</b><span class="qbar"><i data-plot="${i}" style="width:${Math.min(100, p.g / P.t * 100)}%"></i></span>
          ${ready ? `<button class="buy pink" data-act="harvest" data-id="${i}">Récolter +${P.y}</button>` : `<small data-plott="${i}">${mmss((P.t - p.g) * 1000 / potSpeed())}</small>`}</div>`;
      }).join('')}</div>`;
  },
  cook() {
    const rt = ingRates(), cap = ingCap();
    const opts = ING.map(i => `<option value="${i.id}">${i.n}</option>`).join('');
    return `<h2>Cuisine</h2><p class="sub">Les ingrédients poussent tout seuls (fermes, moulins, vaches, chèvres, chocolateries, poules, ruches) ou au potager (fraises, vanille). Réserve maximum : ${cap}. « Manger » donne l'effet tout de suite, « Vitrine » met le plat de côté pour les commandes.</p>
      <div class="ings">${ING.map(i => `<div class="ing"><i style="background:${i.col}"></i><b>${i.n}</b><span data-ingv="${i.id}">${Math.floor(S.ing[i.id])}</span><small>${rt[i.id] ? '+' + dec(rt[i.id]) + '/s' : 'potager'}</small></div>`).join('')}</div>` +
      knownRecipes().map(r => row(ICON[RICON[r.id]], `${r.n}${S.stock[r.id] ? `<small>vitrine : ${S.stock[r.id]}</small>` : ''}${r.secret ? '<small>secrète</small>' : ''}`, `${r.d}<br><span class="cost">${ingList(r.cost)}</span>`,
        `<div class="two"><button class="buy" data-act="cook" data-id="${r.id}" data-ing='${JSON.stringify(r.cost)}'>Manger</button><button class="buy ghost" data-act="stock" data-id="${r.id}" data-ing='${JSON.stringify(r.cost)}'>Vitrine</button></div>`)).join('') +
      `<h2>Atelier d'expériences</h2><p class="sub">Mélange 3 ingrédients différents (10 de chaque). Tu découvriras peut-être une recette secrète !</p>
      <div class="lab"><select id="mix1" aria-label="Ingrédient 1">${opts}</select><select id="mix2" aria-label="Ingrédient 2">${opts}</select><select id="mix3" aria-label="Ingrédient 3">${opts}</select><button class="buy pink" data-act="mix">Essayer</button></div>
      <h2>Livre de recettes secrètes</h2><div class="book">${SECRETS.map(s => S.secret[s.id]
        ? `<div class="ach got"><b>${s.n}</b>${ingList(s.cost)}</div>`
        : `<div class="ach"><b>???</b>Indice : contient du ${ING_N[s.mix[0]].toLowerCase()}</div>`).join('')}</div>`;
  },
  order() {
    const stock = knownRecipes().filter(r => S.stock[r.id]).map(r => `${r.n} : ${S.stock[r.id]}`).join(' · ');
    return `<h2>Commandes</h2><p class="sub">Des clients passent commander des plats. Prépare-les en « Vitrine » dans la Cuisine, puis livre avant la fin du temps. Jusqu'à 3 commandes à la fois.</p>
      <div class="stats"><div><span>En vitrine</span><b>${stock || 'rien'}</b></div></div>` +
      (S.orders.length ? S.orders.map(o => `<div class="order"><div class="av" style="--h:${(o.id * 47) % 360}">${esc(o.who[0])}</div><div class="tx"><b>${esc(o.who)}</b>
        <p>${Object.entries(o.items).map(([k, v]) => `<span class="${(S.stock[k] || 0) >= v ? 'okc' : ''}">${v} × ${RECIPE[k].n} (${S.stock[k] || 0}/${v})</span>`).join('<br>')}</p>
        <p>Paie ${fmt(o.reward)}${o.ticket ? ' + 1 ticket' : ''} · reste <span data-until="${o.until}">${mmss(o.until - now())}</span></p></div>
        <button class="buy ${canDeliver(o) ? 'pink' : 'off'}" data-act="deliver" data-id="${o.id}" ${canDeliver(o) ? '' : 'disabled'}>Livrer</button></div>`).join('')
      : `<p class="sub">Aucune commande pour l'instant. Prochain client dans <span data-until="${S.nextOrder}">${mmss(S.nextOrder - now())}</span>.</p>`);
  },
  market() {
    const h = hourIdx(), next = (h + 1) * 3.6e6;
    return `<h2>Marché du village</h2><p class="sub">Vends tes ingrédients en trop, ou achète ceux qui te manquent. Les prix changent toutes les heures (prochain changement dans <span data-until="${next}">${mmss(next - now())}</span>) : vends quand c'est cher, achète quand ce n'est pas cher !</p>` +
      ING.map(i => {
        const f = factor(i.id), pf = factor(i.id, h - 1), sp = sellPrice(i.id), bp = buyPrice(i.id), have = Math.floor(S.ing[i.id]);
        const trend = f > pf * 1.05 ? '<span class="up">▲</span>' : f < pf * 0.95 ? '<span class="down">▼</span>' : '<span>■</span>';
        return `<div class="row mk"><div class="ic"><i class="dotc" style="background:${i.col}"></i></div><div class="tx"><b>${i.n} ${trend}<small>${have}</small></b><p>Vente ${fmt(sp)} · achat ${fmt(bp)} l'unité · ${f >= 1.4 ? 'très cher !' : f <= 0.75 ? 'pas cher' : 'prix moyen'}</p></div>
          <div class="two"><button class="buy ${have >= 10 ? '' : 'off'}" data-act="sell10" data-id="${i.id}">Vendre 10</button><button class="buy ghost ${have >= 1 ? '' : 'off'}" data-act="sellall" data-id="${i.id}">Tout</button>${buyBtn('buy10', i.id, bp * 10, 'Acheter 10')}</div></div>`;
      }).join('');
  },
  gacha() {
    const tot = RAR.reduce((a, x) => a + x.w, 0), ev = currentEvent(), F = featured();
    if (!ev && S.banner === 'event') S.banner = 'week';
    const banner = S.banner === 'event' ? EVENT_RACES[ev] : F;
    const sc = shinyChance() * 100;
    return `<h2>Gacha des vaches</h2><p class="sub">Les meilleures vaches vont au pré en premier, s'il reste de la place dans tes fermes. 5 % de chance de trouver un accessoire à chaque invocation.</p>
      <div class="seg">
        <button data-act="banner" data-id="week" class="${S.banner === 'week' ? 'on' : ''}">Semaine : ${F.n}</button>
        ${ev ? `<button data-act="banner" data-id="event" class="${S.banner === 'event' ? 'on' : ''}">${EVENTS[ev].n}</button>` : ''}
      </div>
      <div class="gacha ${S.banner === 'event' ? 'evb' : ''}">
        <div class="feat">${cowSVG(4, banner.id)}<div><b>Bannière : ${banner.n}</b><p>40 % de chance que la vache soit de cette race.<br>${banner.d}</p></div></div>
        ${MACHINE}
        <div class="pity">Légendaire garantie dans <b>${pity() - S.pity}</b> invocations${S.sb ? ` · Shiny x3 encore ${S.sb} fois` : ''}${chal('gacha') ? ' · Défi : -50 %' : ''}</div>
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
        <div class="rate-r"><span style="font-weight:800">Variantes</span><span class="bar"><i style="width:2%;background:#ffd23f"></i></span><span>0,3 %</span></div>
        <p class="sub" style="margin:6px 0 0">Une shiny produit x${SHINY_MULT} et double son pouvoir de race. Les variantes très rares (dorée x10, arc-en-ciel x8, fantôme x6) ont leurs propres cases au Vachedex.</p>
      </div>`;
  },
  herd() {
    if (!S.cows.length) return `<h2>Étable</h2><p class="sub">Aucune vache pour l'instant. Achète une ferme, puis va au Gacha !</p>`;
    const a = active(), m = mood();
    const list = [...S.cows].sort((x, y) => (y.fav - x.fav) || (cowOut(y) - cowOut(x)));
    const fusions = RAR.map((_, r) => r < RAR.length - 1 && S.cows.filter(c => c.r === r && !c.fav).length >= 3
      ? `<button class="buy pink" data-act="fuse" data-id="${r}">3 ${RAR[r].n} → 1 ${RAR[r + 1].n}</button>` : '').join('');
    const p = pows();
    const bonus = [p.prod && `+${dec(p.prod)} % production`, p.tap && `+${dec(p.tap)} % tapotement`, p.crit && `+${dec(p.crit)} % critique`, p.gold && `+${dec(p.gold)} % cookies dorés`, p.shiny && `+${dec(p.shiny)} % shiny`].filter(Boolean).join(' · ');
    const N = S.nur, opts = list.map(c => `<option value="${c.id}">${esc(c.n)} (${RAR[c.r].n}, ${RACE[c.race].n})</option>`).join('');
    let nur;
    if (N) {
      const A = S.cows.find(c => c.id === N.a), B = S.cows.find(c => c.id === N.b);
      nur = now() >= N.until
        ? `<p>Le veau de ${esc(A?.n || '?')} et ${esc(B?.n || '?')} est né !</p><button class="buy pink" data-act="calf">Voir le veau</button>`
        : `<p>${esc(A?.n || '?')} et ${esc(B?.n || '?')} attendent un veau : <b data-until="${N.until}">${mmss(N.until - now())}</b></p>`;
    } else nur = `<p>Mets deux vaches ensemble : le veau peut hériter de la race de l'une et de la rareté de l'autre (et parfois mieux !). Les parents restent avec toi.</p>
      <div class="lab"><select id="nurA" aria-label="Parent 1">${opts}</select><select id="nurB" aria-label="Parent 2">${list.length > 1 ? list.slice(1).concat(list[0]).map(c => `<option value="${c.id}">${esc(c.n)} (${RAR[c.r].n}, ${RACE[c.race].n})</option>`).join('') : opts}</select><button class="buy pink" data-act="breed">Nurserie (2 min)</button></div>`;
    const inv = Object.entries(S.inv).filter(([, n]) => n).map(([k, n]) => `${ACC[k].n} × ${n}`).join(' · ');
    return `<h2>Étable</h2><p class="sub">${S.cows.length} vaches · ${Math.min(a.size, S.cows.length)} au pré sur ${slots()} places${S.cows.length > slots() ? ' · les autres attendent une place' : ''}.${bonus ? '<br>Pouvoirs : ' + bonus : ''}</p>
      <div class="moodb m-${m.m === 'affamé' ? 'faim' : m.m}"><div><b>Humeur : troupeau ${m.m}${m.crowded ? ' et serré' : ''}</b><p>${m.m === 'heureux' ? '+20 % de lait' : m.m === 'content' ? 'Production normale' : '-20 % de lait : donne du foin !'}${m.crowded ? ' · trop de vaches pour les places : -10 %' : ''}</p></div>
        ${S.deco.foin ? '' : buyBtn('hay', 1, hayCost(), 'Foin ' + fmt(hayCost()))}</div>
      <div class="nursery"><b class="t">Nurserie</b>${nur}</div>
      ${inv ? `<p class="sub">Accessoires en réserve : ${inv}. Ouvre la fiche d'une vache pour l'équiper.</p>` : ''}
      ${fusions ? `<div class="fuse">${fusions}</div><p class="sub">Les favorites ★ ne sont jamais fusionnées.</p>` : ''}
      <div class="cows">${list.map(c => cowCard(c, true)).join('')}</div>`;
  },
  dex() {
    const d = dexInfo(), ev = currentEvent();
    return `<h2>Vachedex</h2><p class="sub">${d.n} / ${ALL_RACES.length * RAR.length} cases · ${d.sh} shiny · ${d.vn} variantes · ${d.full} race${d.full > 1 ? 's' : ''} complète${d.full > 1 ? 's' : ''}.<br>Chaque case +1 %, chaque shiny +2 %, chaque variante +3 %, chaque race complète +10 % : bonus actuel x${dec(d.mult)}</p>` +
      ALL_RACES.map(R => {
        const evk = eventOf(R.id);
        return `<div class="dexr"><div class="dexh"><b>${R.n}</b>${evk ? `<span class="chip ev">${EVENTS[evk].n}${evk === ev ? ' · en cours' : ''}</span>` : ''}<p>${R.d} · évolue en ${R.evo}</p></div>
        <div class="dexg">${RAR.map((x, r) => {
          const v = S.dex[R.id + '|' + r] || 0;
          return `<div class="dexc ${v === 2 ? 'shiny' : ''} ${v ? '' : 'no'}" style="--rc:${x.col}">${v ? cowSVG(r, R.id) : '?'}<small>${x.n}</small></div>`;
        }).join('')}</div>
        <div class="dexg v3">${Object.entries(VARS).map(([k, V]) => {
          const v = S.dex[R.id + '|' + k];
          return `<div class="dexc ${v ? (k === 'arc' ? 'arcv' : k === 'fantome' ? 'ghost' : '') : 'no'}" style="--rc:#ffd23f">${v ? cowSVG(2, R.id, {v: k}) : '?'}<small>${V.n}</small></div>`;
        }).join('')}</div></div>`;
      }).join('');
  },
  games() {
    const C = weekChal(), ch = S.chal, mine = ch.wk === week() && ch.id === C.id;
    return `<h2>Mini-jeux</h2><p class="sub">Gagne des miettes selon ton score. Chaque jeu se recharge en 3 minutes.</p>` +
      GAMES.map(g => row(ICON[g.id], g.n, g.d, `<button class="buy" data-act="play" data-id="${g.id}" data-cd="${g.id}">Jouer</button>`)).join('') +
      `<h2>Cookie rassis géant</h2>` + row(ICON.boss, 'Le boss gourmand', `Il attaque le pré de temps en temps : tapote-le 200 fois en 30 s (un critique compte triple). Victoire : grosse récompense, un ticket et un accessoire. ${S.bosses} victoire${S.bosses > 1 ? 's' : ''}.<br>Prochaine attaque dans <span data-until="${S.nextBoss}">${mmss(S.nextBoss - now())}</span>`, '') +
      `<h2>Défi de la semaine</h2>` + row(ICON.trophy, C.n, `${C.d}<br>${mine && ch.on ? `Gagne ${fmt(ch.goal)} miettes pendant le défi : <b>${fmt(ch.earned)}</b><span class="qbar"><i data-chal style="width:${Math.min(100, ch.earned / ch.goal * 100)}%"></i></span>` : mine && ch.done ? 'Réussi cette semaine !' : 'Objectif : gagner 30 min de production pendant le défi. Récompense : trophée, 5 tickets et un accessoire.'} Fin de la semaine dans <span data-until="${weekEnd()}">${mmss(weekEnd() - now())}</span>.`,
        mine && ch.on ? `<button class="buy ghost" data-act="chalstop" data-confirm="1">Abandonner</button>` : mine && ch.done ? doneBtn('Réussi') : `<button class="buy pink" data-act="chal">Commencer</button>`) +
      (S.trophies.length ? `<p class="sub">Trophées : ${S.trophies.length}</p>` : '');
  },
  quest() {
    ensureQuests();
    const all = S.q.list.every(q => q.got), L = S.login, di = (L.streak - 1) % 7;
    return `<h2>Calendrier</h2><p class="sub">Reviens chaque jour : le cadeau grossit jusqu'au 7e jour d'affilée. Série actuelle : <b>${L.streak} jour${L.streak > 1 ? 's' : ''}</b>.</p>
      <div class="cal">${CAL.map((g, i) => `<div class="day ${i < di || (i === di && L.got) ? 'got' : ''} ${i === di ? 'cur' : ''}"><small>Jour ${i + 1}</small><b>${g.n}</b></div>`).join('')}</div>
      <div class="seg">${L.got ? doneBtn('Cadeau récupéré') : `<button class="buy pink" data-act="login">Ouvrir le cadeau du jour</button>`}</div>
      <h2>Quêtes du jour</h2><p class="sub">Trois nouvelles quêtes chaque jour. Elles rapportent des tickets de gacha, et 2 tickets bonus si tu finis les trois.</p>` +
      S.q.list.map((q, i) => {
        const T = QT.find(t => t.k === q.k);
        return row(ICON.quest, T.t(q.goal), `<span class="qbar"><i style="width:${q.p / q.goal * 100}%"></i></span>${fmt(q.p)} / ${fmt(q.goal)} · ${questReward(q)} ticket${questReward(q) > 1 ? 's' : ''}`,
          q.got ? doneBtn('Fait') : `<button class="buy ${q.done ? 'pink' : 'off'}" data-act="claim" data-id="${i}" ${q.done ? '' : 'disabled'}>Récupérer</button>`);
      }).join('') +
      row(ICON.star, 'Bonus du jour', 'Finis les 3 quêtes : +2 tickets', S.q.bonus ? doneBtn('Fait') : `<button class="buy ${all ? 'pink' : 'off'}" data-act="qbonus" ${all ? '' : 'disabled'}>Récupérer</button>`);
  },
  league() {
    const T = leagueTable(), got = S.leagueWk === week();
    if (T.rank === 1) S.leagueTop = 1;
    return `<h2>Ligue des fermiers</h2><p class="sub">Ta production par seconde comparée aux autres fermiers de ta ligue (des fermiers du jeu). Plus tu produis, plus tu montes de ligue : Bronze, Argent (1 k/s), Or (1 M/s), Diamant (1 Md/s), Légende (1 Bn/s).</p>
      <div class="league l${T.li}"><b>Ligue ${LEAGUES[T.li][0]}</b><span>Tu es ${T.rank === 1 ? '1er' : T.rank + 'e'} sur 10</span></div>
      <ol class="board">${T.rows.map(r => `<li class="${r.me ? 'me' : ''}"><span>${esc(r.n)}</span><b>${fmt(r.v)} / s</b></li>`).join('')}</ol>
      <div class="seg">${got ? doneBtn('Récompense de la semaine récupérée') : `<button class="buy pink" data-act="league">Récompense de la semaine : ${leagueReward(T.rank)} ticket${leagueReward(T.rank) > 1 ? 's' : ''}</button>`}</div>
      <p class="sub">Une récompense par semaine, selon ton rang au moment où tu la prends. Les autres fermiers progressent pendant la semaine !</p>`;
  },
  star() {
    const g = starsGain(), av = S.stars - S.spent;
    return `<h2>Prestige</h2><p class="sub">Renaître remet à zéro tes miettes, améliorations, bâtiments, fermes, animaux, décorations, potager et vaches, mais te donne des étoiles de sucre. Chaque étoile gagnée donne +5 % à toute la production, pour toujours. Le Vachedex, les succès, les tickets, les accessoires et les quêtes sont gardés.</p>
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
          l >= p.max ? (p.max > 1 ? maxBtn : doneBtn()) : `<button class="buy ${av >= c ? '' : 'off'}" data-act="perk" data-id="${p.id}">${c} ★</button>`);
      }).join('');
  },
  ach() {
    return `<h2>Ton cookie</h2><p class="sub">Change le cookie du milieu. Chaque modèle se débloque avec les succès.</p>
      <div class="skins">${SKINS.map(k => {
        const ok = S.ach.length >= k.need;
        return `<button class="skin ${S.skin === k.id ? 'on' : ''} ${ok ? '' : 'lockd'}" data-act="skin" data-id="${k.id}" ${ok ? '' : 'disabled'}>${SKIN_SVG[k.id]}<b>${k.n}</b><small>${ok ? k.d : k.need + ' succès'}</small></button>`;
      }).join('')}</div>
      <h2>Succès</h2><p class="sub">${S.ach.length} / ${ACH.length} · chaque succès donne +3 % à toute la production.</p>
      <div class="achs">${ACH.map(([n, d], i) => `<div class="ach ${S.ach.includes(i) ? 'got' : ''}"><b>${S.ach.includes(i) ? n : '???'}</b>${d}</div>`).join('')}</div>`;
  },
  stats() {
    const H = S.hist, st = [
      ['Miettes gagnées au total', fmt(S.total)], ['Tapotements', fmt(S.clicks)],
      ['Production de base', fmt(baseCps()) + ' / s'], ['Par tapotement', fmt(clickVal())],
      ['Vaches', S.cows.length], ['Invocations', S.pulls], ['Cookies dorés attrapés', S.gold],
      ['Renaissances', S.prest], ['Recettes cuisinées', S.baked], ['Commandes livrées', S.delivered],
      ['Boss vaincus', S.bosses], ['Veaux nés', S.calves], ['Récoltes', S.harvests], ['Trophées', S.trophies.length],
    ];
    let chart = '<p class="sub">Le graphique se remplit au fil du jeu (un point par minute).</p>';
    if (H.length >= 2) {
      const max = Math.max(...H.map(h => h[1]), 1), t0 = H[0][0], t1 = H[H.length - 1][0] || t0 + 1;
      const pts = H.map(([t, v]) => `${((t - t0) / Math.max(1, t1 - t0) * 300).toFixed(1)},${(118 - v / max * 110).toFixed(1)}`).join(' ');
      chart = `<div class="chart"><div class="cl"><span>${fmt(max)} / s</span><span>0</span></div><svg viewBox="0 0 300 120" preserveAspectRatio="none"><polygon points="0,120 ${pts} 300,120" fill="#ffc93c33"/><polyline points="${pts}" fill="none" stroke="#ffc93c" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><div class="cx"><span>il y a ${mmss(now() - t0)}</span><span>maintenant</span></div></div>`;
    }
    const tot = Math.max(1, S.ps.reduce((a, b) => a + b, 0));
    return `<h2>Statistiques</h2><h3>Production au fil du temps</h3>${chart}
      <h3>Invocations par rareté</h3><div class="rates">${RAR.map((r, i) => `<div class="rate-r"><span style="color:${r.col};font-weight:800">${r.n}</span><span class="bar"><i style="width:${S.ps[i] / tot * 100}%;background:${r.col}"></i></span><span>${S.ps[i]}</span></div>`).join('')}</div>
      <h3>Chiffres</h3><div class="stats">${st.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>`;
  },
  opt() {
    const T = (k, n) => `<button data-act="opt" data-id="${k}" class="${S.opt[k] ? 'on' : ''}">${n} : ${S.opt[k] ? 'oui' : 'non'}</button>`;
    return `<h2>Options</h2>
      <div class="seg wrap">${T('son', 'Sons')}${T('mus', 'Musique')}${T('vib', 'Vibrations')}${T('notif', 'Notifications')}</div>
      <p class="sub">La musique démarre au premier tapotement. Les vibrations ne marchent que sur les téléphones qui les acceptent (souvent Android).</p>
      <p class="sub">La partie est sauvegardée automatiquement sur cet appareil. Pour la transférer, copie le code puis colle-le sur l'autre appareil.</p>
      <div class="seg"><button data-act="export">Copier le code de sauvegarde</button></div>
      <textarea id="savecode" placeholder="Colle un code de sauvegarde ici"></textarea>
      <div class="seg" style="margin-top:8px"><button data-act="import">Charger ce code</button></div>
      <div class="seg" style="margin-top:20px"><button class="buy pink" data-act="reset" data-confirm="1">Tout recommencer</button></div>`;
  },
};

function tabDot(id) {
  if (id === 'gacha') return S.tickets > 0;
  if (id === 'quest') { ensureQuests(); return !S.login.got || S.q.list.some(q => q.done && !q.got) || (!S.q.bonus && S.q.list.every(q => q.got)); }
  if (id === 'star') return starsGain() >= 1 && S.prest === 0;
  if (id === 'games') return GAMES.some(g => S.cd[g.id] <= now()) && S.played < 3;
  if (id === 'pot') return S.pot.some(p => p && p.g >= PLANTS.find(x => x.id === p.p).t);
  if (id === 'order') return S.orders.some(canDeliver);
  if (id === 'herd') return !!(S.nur && now() >= S.nur.until);
  if (id === 'league') return S.leagueWk !== week() && S.cows.length > 0;
  return false;
}
function renderTabs() {
  const tx = $('tabs').scrollLeft;
  $('tabs').innerHTML = TABS.map(([id, n]) => `<button data-tab="${id}" class="${S.tab === id ? 'on' : ''}">${n}${tabDot(id) ? '<span class="dot"></span>' : ''}</button>`).join('');
  $('tabs').scrollLeft = tx;
}
function render() {
  const sc = $('side').scrollTop, wy = window.scrollY;
  const sel = [...$('panel').querySelectorAll('select')].map(s => [s.id, s.value]);
  $('panel').innerHTML = VIEWS[S.tab]();
  for (const [id, v] of sel) if ($(id) && [...$(id).options].some(o => o.value === v)) $(id).value = v;
  renderTabs();
  refresh();
  $('side').scrollTop = sc;
  window.scrollTo(0, wy);
}
const potSpeed = () => (weather() === 'pluie' ? 2 : 1) * (S.deco.epouvantail ? 1.25 : 1);
function refresh() {
  const P = $('panel');
  for (const b of P.querySelectorAll('[data-cost]')) b.classList.toggle('off', S.crumbs < +b.dataset.cost);
  for (const b of P.querySelectorAll('[data-ing]')) b.classList.toggle('off', !canCook(JSON.parse(b.dataset.ing)));
  for (const s of P.querySelectorAll('[data-ingv]')) s.textContent = Math.floor(S.ing[s.dataset.ingv]);
  for (const s of P.querySelectorAll('[data-until]')) s.textContent = mmss(+s.dataset.until - now());
  for (const b of P.querySelectorAll('[data-cd]')) {
    const left = S.cd[b.dataset.cd] - now();
    b.classList.toggle('off', left > 0);
    b.textContent = left > 0 ? mmss(left) : 'Jouer';
  }
  for (const i of P.querySelectorAll('[data-plot]')) {
    const p = S.pot[+i.dataset.plot]; if (!p) continue;
    const T = PLANTS.find(x => x.id === p.p).t;
    i.style.width = Math.min(100, p.g / T * 100) + '%';
    const t = P.querySelector(`[data-plott="${i.dataset.plot}"]`);
    if (t) t.textContent = mmss((T - p.g) * 1000 / potSpeed());
  }
  const ch = P.querySelector('[data-chal]');
  if (ch && S.chal.goal) ch.style.width = Math.min(100, S.chal.earned / S.chal.goal * 100) + '%';
}
function renderHerd() {
  const a = active();
  const shown = S.cows.filter(c => a.has(c.id)).sort((x, y) => cowOut(y) - cowOut(x)).slice(0, 8);
  const hens = Math.min(3, S.a.poule);
  $('herd').innerHTML = shown.map((c, i) =>
    `<div class="walker ${cowCls(c)}" style="--d:${14 + (c.id * 7) % 12}s;--dl:-${(c.id * 3.7) % 14}s;--x:${8 + i * 11}%;bottom:${6 + (i % 4) * 16}%">${cowSVG(c.r, c.race, c)}</div>`
  ).join('') + Array.from({length: hens}, (_, i) =>
    `<div class="walker hen" style="--d:${9 + i * 3}s;--dl:-${i * 4}s;--x:${70 + i * 8}%;bottom:${2 + i * 9}%">${HEN}</div>`).join('');
}

let modalLock = false, cowOpen = null;
function openModal(html) { $('mbox').innerHTML = html; $('modal').hidden = false; }
function closeModal() { $('modal').hidden = true; modalLock = false; cowOpen = null; }
function toast(t) {
  const d = document.createElement('div');
  d.className = 'toast';
  d.textContent = t;
  $('toasts').append(d);
  while ($('toasts').childElementCount > 3) $('toasts').firstChild.remove();
  setTimeout(() => d.remove(), 3200);
}

// Fiche d'une vache
function openCow(id) {
  const c = S.cows.find(x => x.id === id);
  if (!c) { closeModal(); return; }
  cowOpen = id;
  const R = RACE[c.race], canEvo = !c.e && c.l >= EVO_LVL;
  const accs = Object.entries(S.inv).filter(([, n]) => n);
  openModal(`<div class="cowsheet ${cowCls(c)}" style="--rc:${RAR[c.r].col}">${cowSVG(c.r, c.race, c)}</div>
    <h2>${cowTitle(c)}</h2>
    <p><span class="rl" style="--rc:${RAR[c.r].col}">${RAR[c.r].n}${c.s ? ' shiny' : ''}</span> · ${raceName(c)} · niv. ${c.l} · ${active().has(c.id) ? 'au pré' : 'attend une place'}</p>
    <p class="sub">${fmt(cowOut(c) * cowMult() * globalMult())} miettes/s · Pouvoir : ${R.d}${c.e ? `<br>2e pouvoir (évoluée) : +${c.r + 1} % ${POW2[R.pow2]}` : ''}${c.acc ? `<br>Accessoire : ${ACC[c.acc].n} (${ACC[c.acc].d})` : ''}</p>
    <div class="sheetb">
      ${c.l < MAX_LVL ? buyBtn('feed', c.id, feedCost(c), 'Nourrir · ' + fmt(feedCost(c))) : maxBtn}
      ${c.e ? '' : canEvo ? buyBtn('evolve', c.id, evoCost(c), `Évoluer en ${R.evo} · ${fmt(evoCost(c))}`) : `<button class="buy" disabled>Évolution au niv. ${EVO_LVL}</button>`}
      <button class="buy ghost" data-act="fav" data-id="${c.id}">${c.fav ? 'Retirer des favorites' : '★ Favorite'}</button>
    </div>
    <div class="lab"><input id="cname" maxlength="16" value="${esc(c.n)}" aria-label="Nom de la vache"><button class="buy ghost" data-act="rename" data-id="${c.id}">Renommer</button></div>
    <p class="sub">Accessoire : ${accs.length || c.acc ? '' : 'aucun en réserve (quêtes, gacha, boss, calendrier).'}</p>
    <div class="sheetb">${accs.map(([k, n]) => `<button class="buy ghost" data-act="equip" data-id="${c.id}:${k}">${ACC[k].n} (${n})</button>`).join('')}${c.acc ? `<button class="buy ghost" data-act="equip" data-id="${c.id}:">Retirer</button>` : ''}</div>
    <div class="sheetb">${c.fav ? '<button class="buy" disabled>Favorite : pas de vente</button>' : `<button class="buy ghost" data-act="sell" data-id="${c.id}" data-confirm="1">Vendre · ${fmt(sellVal(c))}</button>`}
    <button class="buy" data-act="close">Fermer</button></div>`);
  refreshModal();
}
function refreshModal() { for (const b of $('mbox').querySelectorAll('[data-cost]')) b.classList.toggle('off', S.crumbs < +b.dataset.cost); }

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
//  Cookie doré, chien, boss, vache surprise
// ================================================================
function collectGolden(g, x, y, byDog) {
  if (!g.isConnected) return;
  g.remove();
  S.gold++;
  qp('gold');
  const r = Math.random();
  let msg;
  if (r < 0.4) { S.buff.f = now() + 30000; msg = 'Frénésie ! Production x7 pendant 30 s'; }
  else if (r < 0.65) { S.buff.c = now() + 15000; msg = 'Tapotements dorés ! x10 pendant 15 s'; }
  else if (r < 0.9) { const v = Math.min(S.crumbs * 0.15, baseCps() * 900) + 13; gain(v); msg = 'Jackpot ! +' + fmt(v) + ' miettes'; }
  else { S.tickets++; msg = 'Ticket de gacha gratuit !'; renderTabs(); }
  burst(x, y, 0, true, byDog ? 'Ouaf !' : 'Doré !');
  SFX.gold(); buzz([30, 40, 30]);
  toast((byDog ? 'Ton chien a ramené un cookie doré ! ' : '') + msg);
  if (S.tab === 'gacha') render();
}
function spawnGolden() {
  const g = document.createElement('button');
  g.className = 'golden';
  g.setAttribute('aria-label', 'Cookie doré');
  g.innerHTML = GOLDENS[currentEvent() || ''];
  g.style.left = 6 + Math.random() * 70 + '%';
  g.style.top = 8 + Math.random() * 50 + '%';
  g.addEventListener('pointerdown', e => { e.preventDefault(); collectGolden(g, e.clientX, e.clientY); });
  $('stage').append(g);
  setTimeout(() => g.remove(), 13000);
  S.nextGold = now() + goldInterval();
  if (S.dog && Math.random() < 0.2 * S.dog) setTimeout(() => {
    if (!g.isConnected) return;
    const r = g.getBoundingClientRect();
    collectGolden(g, r.left + r.width / 2, r.top + r.height / 2, true);
  }, 3500);
}

function spawnBoss() {
  S.nextBoss = now() + rnd(8, 14) * 60000;
  if ($('boss')) return;
  let hp = 200;
  const until = now() + 30000;
  const el = document.createElement('div');
  el.id = 'boss';
  el.innerHTML = `<button class="bossc" aria-label="Cookie rassis géant">${BOSS_SVG}</button><div class="hp"><i></i></div><p class="bt">Tapote-le ! 30 s</p>`;
  $('stage').append(el);
  notify('Un cookie rassis géant attaque le pré !');
  buzz([80, 60, 80]);
  const bar = el.querySelector('.hp i'), txt = el.querySelector('.bt');
  el.querySelector('button').addEventListener('pointerdown', e => {
    e.preventDefault();
    const crit = Math.random() < critChance();
    hp -= crit ? 3 : 1;
    SFX.hit(); buzz(10);
    burst(e.clientX, e.clientY, 0, crit, crit ? '-3' : '-1');
    bar.style.width = Math.max(0, hp / 200 * 100) + '%';
    el.classList.remove('shk'); void el.offsetWidth; el.classList.add('shk');
    if (hp <= 0) {
      clearInterval(timer);
      el.remove();
      const v = baseCps() * 1800 + clickVal() * 200;
      gain(v); S.tickets++; S.bosses++;
      const k = giveAcc(true);
      SFX.fanfare(); buzz([60, 40, 120]);
      openModal(`<h2>Victoire !</h2><div class="bigic">${ICON.boss}</div><p>Le cookie rassis est en miettes !</p><p class="prize">+${fmt(v)}</p><p>+1 ticket et l'accessoire ${ACC[k].n}</p><button class="buy" data-act="close">Miam !</button>`);
    }
  });
  const timer = setInterval(() => {
    const left = until - now();
    if (!el.isConnected) return clearInterval(timer);
    txt.textContent = `Encore ${Math.max(0, hp)} coups · ${secs(left)} s`;
    if (left <= 0) { clearInterval(timer); el.remove(); toast('Le cookie rassis s\'est enfui…'); }
  }, 200);
}

function spawnWild() {
  S.nextWild = now() + rnd(4, 8) * 60000;
  if (document.querySelector('.wild')) return;
  const r = RAR.indexOf(pickW(RAR)), race = pickW(RACES).id;
  let need = 8;
  const el = document.createElement('button');
  el.className = 'wild';
  el.setAttribute('aria-label', 'Vache sauvage');
  el.innerHTML = `<span class="bubble">${need}</span>${cowSVG(r, race)}`;
  el.addEventListener('pointerdown', e => {
    e.preventDefault();
    need--;
    SFX.tap(); buzz(8);
    el.querySelector('.bubble').textContent = need;
    if (need <= 0) {
      el.remove();
      const c = makeCow(r, undefined, race);
      SFX.moo(1);
      reveal([c], 'Une vache sauvage a rejoint ta ferme !');
      renderHerd();
    }
  });
  el.addEventListener('animationend', () => el.remove());
  $('stage').append(el);
  notify('Une vache sauvage traverse le pré ! Tapote-la 8 fois.');
}

// ================================================================
//  Mini-jeux
// ================================================================
function endGame(units, title, line) {
  const v = mgReward() * units;
  gain(v);
  S.played++;
  qp('game');
  modalLock = false;
  openModal(`<h2>${title}</h2><p>${line}</p><p class="prize">+${fmt(v)}</p><button class="buy" data-act="close">Miam !</button>`);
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
    if (d <= zone.w * 0.18) { pts = 2; txt = 'Parfait !'; SFX.crit(); buzz(30); SFX.moo(1.3); }
    else if (d <= zone.w / 2) { pts = 1; txt = 'Bien !'; SFX.good(); buzz(15); }
    else SFX.bad();
    score += pts; n++;
    info.textContent = `${txt} · Essai ${Math.min(n + 1, 8)} / 8 · Score ${score}`;
    wait = true;
    if (n >= 8) { setTimeout(() => endGame(score, score >= 12 ? 'Bravo !' : 'Terminé !', `Score : <b>${score}</b> sur 16`), 600); return; }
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
  openModal(`<h2>Pluie de pépites</h2><p id="rn-info">20 s · 0 point</p><div class="rainbox" id="rain"></div>`);
  const box = $('rain'), info = $('rn-info');
  const spawn = setInterval(() => {
    if (!box.isConnected) return clearInterval(spawn);
    const left = end - now();
    if (left <= 0) { clearInterval(spawn); setTimeout(() => endGame(score * 0.4, score >= 60 ? 'Bravo !' : 'Terminé !', `Score : <b>${score}</b> points`), 500); return; }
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
function playCourse() {
  modalLock = true;
  const own = [...S.cows].sort(() => Math.random() - 0.5).slice(0, 4);
  while (own.length < 4) own.push({id: -own.length - 1, r: Math.floor(Math.random() * 3), race: pickW(RACES).id, n: pick(NAMES) + ' (sauvage)'});
  openModal(`<h2>Course de vaches</h2><p class="sub">Choisis la vache qui va gagner !</p>
    <div class="lanes">${own.map((c, i) => `<div class="lane"><div class="runner" id="run${i}">${cowSVG(c.r, c.race, c)}</div><span class="finish"></span></div>`).join('')}</div>
    <div class="sheetb" id="bets">${own.map((c, i) => `<button class="buy" data-bet="${i}">${esc(c.n)}</button>`).join('')}</div><p id="co-info"></p>`);
  $('bets').addEventListener('click', e => {
    const b = e.target.closest('[data-bet]'); if (!b) return;
    const bet = +b.dataset.bet;
    $('bets').innerHTML = `<p>Tu paries sur <b>${esc(own[bet].n)}</b>… Partez !</p>`;
    SFX.moo(1.2);
    const pos = [0, 0, 0, 0], sp = own.map(c => 14 + c.r * 0.8 + Math.random() * 4);
    let last = performance.now(), winner = -1;
    (function loop(t) {
      if (!$('run0')) return;
      const dt = (t - last) / 1000; last = t;
      for (let i = 0; i < 4; i++) {
        pos[i] += (sp[i] + rnd(-6, 8)) * dt;
        $('run' + i).style.left = `calc(${Math.min(pos[i], 100)}% - ${Math.min(pos[i], 100) * 0.5}px)`;
        if (pos[i] >= 100 && winner < 0) winner = i;
      }
      if (winner >= 0) {
        const win = winner === bet;
        setTimeout(() => endGame(win ? 6 : 1, win ? 'Gagné !' : 'Perdu…', `${esc(own[winner].n)} a gagné la course${win ? ' : gros lot !' : '. Petit lot de consolation.'}`), 700);
        return;
      }
      requestAnimationFrame(loop);
    })(last);
  });
}
function playMemory() {
  modalLock = true;
  const deck = [...RACES.slice(0, 6), ...RACES.slice(0, 6)].sort(() => Math.random() - 0.5);
  let open = [], found = 0, moves = 0, lock = false;
  openModal(`<h2>Memory des vaches</h2><p id="me-info">Coups : 0</p><div class="memo">${deck.map((R, i) => `<button class="card" data-card="${i}" aria-label="Carte"><span class="back"></span><span class="front">${cowSVG(2, R.id)}</span></button>`).join('')}</div>`);
  document.querySelector('.memo').addEventListener('click', e => {
    const b = e.target.closest('[data-card]');
    if (!b || lock || b.classList.contains('flip')) return;
    b.classList.add('flip'); SFX.tap();
    open.push(b);
    if (open.length < 2) return;
    moves++;
    $('me-info').textContent = 'Coups : ' + moves;
    const [x, y] = open;
    if (deck[+x.dataset.card].id === deck[+y.dataset.card].id) {
      x.classList.add('ok'); y.classList.add('ok'); open = []; found++; SFX.good();
      if (found === 6) { const sc = Math.max(1, 22 - moves); setTimeout(() => endGame(sc * 0.5, moves <= 10 ? 'Mémoire d\'éléphant !' : 'Terminé !', `Toutes les paires en <b>${moves}</b> coups`), 600); }
    } else {
      lock = true;
      setTimeout(() => { x.classList.remove('flip'); y.classList.remove('flip'); open = []; lock = false; }, 700);
    }
  });
}
function playFoin() {
  modalLock = true;
  let n = 0, total = 0, p = 0, dir = 1, last = performance.now(), wait = false;
  openModal(`<h2>Lancer de foin</h2><p class="sub">Arrête la jauge le plus haut possible !</p>
    <div class="field"><div class="bale" id="bale">${ICON.foin}</div></div>
    <div class="gauge"><i id="gauge"></i></div><p id="fo-info">Lancer 1 / 3</p><button class="buy bigb" id="fo-btn">Lancer !</button>`);
  const g = $('gauge'), bale = $('bale'), info = $('fo-info');
  $('fo-btn').addEventListener('pointerdown', e => {
    e.preventDefault();
    if (wait) return;
    wait = true;
    const d = Math.round(p * (p >= 92 ? 1.25 : 1) * 0.5);
    total += d; n++;
    bale.style.transition = 'none'; bale.style.left = '0%'; void bale.offsetWidth;
    bale.style.transition = 'left .9s cubic-bezier(.2,.7,.4,1), transform .9s';
    bale.style.left = Math.min(88, d * 1.4) + '%';
    bale.style.transform = `rotate(${d * 8}deg)`;
    p >= 92 ? (SFX.crit(), buzz(30)) : SFX.good();
    info.textContent = `${p >= 92 ? 'Super lancer ! ' : ''}${d} m · total ${total} m`;
    if (n >= 3) { setTimeout(() => endGame(total / 8, total >= 120 ? 'Champion du foin !' : 'Terminé !', `Distance totale : <b>${total} m</b>`), 1200); return; }
    setTimeout(() => { wait = false; info.textContent += ` · Lancer ${n + 1} / 3`; }, 1100);
  });
  (function loop(t) {
    if (!g.isConnected) return;
    const dt = (t - last) / 1000; last = t;
    if (!wait) { p += dir * 140 * dt; if (p > 100) { p = 100; dir = -1; } if (p < 0) { p = 0; dir = 1; } }
    g.style.width = p + '%';
    requestAnimationFrame(loop);
  })(last);
}
const PLAY = {traite: playTraite, pluie: playPluie, course: playCourse, memory: playMemory, foin: playFoin};

// ================================================================
//  Recettes
// ================================================================
function eat(id) {
  const t = now();
  ({
    lait: () => S.buff.p2 = t + 60000, triple: () => S.buff.t5 = t + 60000, crepe: () => S.buff.p3 = t + 45000,
    epice: () => S.tickets++, gateau: () => spawnGolden(), tarte: () => S.sb += 10,
    tfraise: () => S.buff.p4 = t + 30000, creme: () => S.buff.c = t + 20000,
    milkshake: () => S.buff.p5 = t + 30000, barre: () => { S.hay = t; S.tickets++; applyScene(); },
    fondant: () => S.buff.t20 = t + 15000, brioche: () => { spawnGolden(); spawnGolden(); }, brulee: () => giveAcc(),
  })[id]?.();
}
function useIng(cost) {
  if (!canCook(cost)) { SFX.bad(); toast('Il manque des ingrédients'); return false; }
  for (const [k, v] of Object.entries(cost)) S.ing[k] -= v;
  S.baked++;
  qp('bake');
  return true;
}

// ================================================================
//  Actions
// ================================================================
const findCow = id => S.cows.find(c => c.id === +id);
const ACTS = {
  up(id) { const u = UPG.find(x => x.id === id); if (S.up[id] < u.max && spend(upCost(u))) { S.up[id]++; dirtyCows(); } },
  bld(id) { const x = BLD.find(b => b.id === id); if (spend(bCost(x, S.bulk))) { S.b[id] += S.bulk; qp('bld', S.bulk); } },
  bulk(n) { S.bulk = +n; },
  farm(i) { i = +i; if (i === S.farms.length && spend(FARMS[i].c)) { S.farms.push({x: 0}); dirtyCows(); renderHerd(); applyScene(); toast(FARMS[i].n + ' achetée !'); SFX.moo(); } },
  extra(i) { i = +i; if (S.farms[i].x < MAX_EXTRA && spend(extraCost(i))) { S.farms[i].x++; dirtyCows(); renderHerd(); } },
  animal(id) { const x = ANIMALS.find(a => a.id === id); if (spend(aCost(x))) { S.a[id]++; renderHerd(); } },
  deco(id) { const d = DECOS.find(x => x.id === id); if (!S.deco[id] && spend(d.c)) { S.deco[id] = 1; applyScene(); toast(d.n + ' posée dans le pré !'); } },
  dog() { if (S.dog < 5 && spend(dogCost())) { S.dog++; applyScene(); toast(S.dog === 1 ? 'Ouaf ! Ton chien de berger est arrivé' : 'Ton chien est mieux dressé'); } },
  scene(id) { S.scene = id; applyScene(); },
  banner(id) { S.banner = id; },
  pull1() { doPull(1); return true; },
  pull10() { doPull(10); return true; },
  ticket() { if (S.tickets > 0) { S.tickets--; doPull(1, true); } return true; },
  fuse(r) { fuse(+r); return true; },
  cow(id) { openCow(+id); return true; },
  feed(id) { const c = findCow(id); if (c && c.l < MAX_LVL && spend(feedCost(c))) { c.l++; qp('feed'); dirtyCows(); renderHerd(); } },
  evolve(id) {
    const c = findCow(id);
    if (c && !c.e && c.l >= EVO_LVL && spend(evoCost(c))) { c.e = 1; S.evo++; dirtyCows(); renderHerd(); SFX.fanfare(); buzz([40, 40, 80]); toast(`${c.n} a évolué en ${RACE[c.race].evo} !`); }
  },
  fav(id) { const c = findCow(id); if (c) c.fav = !c.fav; },
  rename(id) { const c = findCow(id), v = $('cname')?.value.trim().slice(0, 16); if (c && v) { c.n = v; toast('Elle s\'appelle maintenant ' + v); } },
  equip(arg) {
    const [id, k] = arg.split(':'), c = findCow(id);
    if (!c) return;
    if (c.acc) S.inv[c.acc]++;
    c.acc = null;
    if (k && S.inv[k] > 0) { S.inv[k]--; c.acc = k; }
    dirtyCows(); renderHerd();
  },
  sell(id) {
    const c = findCow(id);
    if (c && !c.fav) { gain(sellVal(c)); if (c.acc) S.inv[c.acc]++; S.cows = S.cows.filter(k => k !== c); dirtyCows(); renderHerd(); toast(c.n + ' vendue : +' + fmt(sellVal(c))); closeModal(); }
  },
  hay() { if (spend(hayCost())) { S.hay = now(); applyScene(); SFX.moo(1); toast('Le troupeau mange du foin : il est heureux !'); } },
  breed() { breed(+$('nurA').value, +$('nurB').value); },
  calf() { claimCalf(); },
  plant(arg) {
    const [i, p] = arg.split(':');
    if (!S.pot[+i] && spend(plantCost())) { S.pot[+i] = {p, g: 0, n: false}; }
  },
  harvest(i) {
    const p = S.pot[+i]; if (!p) return;
    const P = PLANTS.find(x => x.id === p.p);
    if (p.g < P.t) return;
    S.ing[P.id] = Math.min(ingCap(), S.ing[P.id] + P.y);
    S.pot[+i] = null; S.harvests++; qp('harv');
    SFX.good(); toast(`+${P.y} ${P.n.toLowerCase()}`);
  },
  cook(id) { const r = RECIPE[id]; if (useIng(r.cost)) { eat(id); SFX.gold(); buzz(20); toast(r.n + ' : ' + r.d); } },
  stock(id) { const r = RECIPE[id]; if (useIng(r.cost)) { S.stock[id] = (S.stock[id] || 0) + 1; SFX.good(); toast(r.n + ' en vitrine'); } },
  mix() {
    const m = [$('mix1').value, $('mix2').value, $('mix3').value];
    if (new Set(m).size < 3) { SFX.bad(); toast('Choisis 3 ingrédients différents'); return; }
    const cost = Object.fromEntries(m.map(k => [k, 10]));
    if (!canCook(cost)) { SFX.bad(); toast('Il faut 10 de chaque ingrédient'); return; }
    for (const k of m) S.ing[k] -= 10;
    const key = [...m].sort().join('|');
    const s = SECRETS.find(x => [...x.mix].sort().join('|') === key);
    if (s && !S.secret[s.id]) {
      S.secret[s.id] = 1; eat(s.id); S.baked++; qp('bake');
      SFX.fanfare(); buzz([40, 40, 80]);
      openModal(`<h2>Recette secrète !</h2><div class="bigic">${ICON[RICON[s.id]]}</div><p>Tu as inventé : <b>${s.n}</b></p><p class="sub">${s.d}. Elle est maintenant dans ta liste de recettes.</p><button class="buy" data-act="close">Miam !</button>`);
    } else if (s) { eat(s.id); S.baked++; qp('bake'); SFX.gold(); toast(s.n + ' : ' + s.d); }
    else { SFX.bad(); toast('Raté… mais ça sentait bon !'); }
  },
  deliver(id) { deliver(+id); },
  sell10(id) { const n = Math.min(10, Math.floor(S.ing[id])); if (n >= 1) { const v = sellPrice(id) * n; S.ing[id] -= n; gain(v); SFX.buy(); toast(`+${fmt(v)} miettes`); } },
  sellall(id) { const n = Math.floor(S.ing[id]); if (n >= 1) { const v = sellPrice(id) * n; S.ing[id] -= n; gain(v); SFX.buy(); toast(`${n} ${ING_N[id].toLowerCase()} vendus : +${fmt(v)}`); } },
  buy10(id) { if (spend(buyPrice(id) * 10)) S.ing[id] = Math.min(ingCap(), S.ing[id] + 10); },
  play(id) { if (S.cd[id] > now()) return true; S.cd[id] = now() + 180000; PLAY[id](); return true; },
  chal() { startChal(); },
  chalstop() { S.chal.on = false; dirtyCows(); toast('Défi abandonné'); },
  claim(i) { const q = S.q.list[+i]; if (q && q.done && !q.got) { q.got = true; S.tickets += questReward(q); if (Math.random() < 0.3) giveAcc(); toast(`+${questReward(q)} ticket${questReward(q) > 1 ? 's' : ''} de gacha`); SFX.gold(); } },
  qbonus() { if (!S.q.bonus && S.q.list.every(q => q.got)) { S.q.bonus = true; S.tickets += 2; S.qdone++; toast('Bonus du jour : +2 tickets'); SFX.fanfare(); } },
  login() { claimLogin(); },
  league() {
    if (S.leagueWk === week()) return;
    const T = leagueTable(), n = leagueReward(T.rank);
    S.leagueWk = week(); S.tickets += n;
    if (T.rank === 1) S.leagueTop = 1;
    SFX.gold(); toast(`Récompense de ligue : +${n} ticket${n > 1 ? 's' : ''}`);
  },
  prest() { prestige(); },
  perk(id) {
    const p = PERKS.find(x => x.id === id), c = p.c * (S.perk[id] + 1);
    if (S.perk[id] < p.max && S.stars - S.spent >= c) { S.spent += c; S.perk[id]++; dirtyCows(); SFX.fanfare(); }
  },
  skin(id) { const k = SKINS.find(x => x.id === id); if (k && S.ach.length >= k.need) { S.skin = id; $('cookie').innerHTML = SKIN_SVG[id]; dirtyCows(); SFX.good(); } },
  opt(k) {
    S.opt[k] = !S.opt[k];
    if (k === 'mus') S.opt.mus ? startMusic() : stopMusic();
    if (k === 'son' && S.opt.son) SFX.good();
    if (k === 'vib') buzz(30);
  },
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
      dirtyCows(); dexCache = null; $('cookie').innerHTML = SKIN_SVG[S.skin] || SKIN_SVG.classique; renderHerd(); applyScene(); save(); toast('Partie chargée !');
    } catch { toast('Code invalide'); return true; }
  },
  reset() { const o = S.opt; S = fresh(); S.opt = o; checkLogin(); dirtyCows(); dexCache = null; $('cookie').innerHTML = SKIN_SVG.classique; newWeather(true); renderHerd(); save(); toast('Nouvelle partie'); },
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
  const before = S.crumbs, wasCow = cowOpen;
  const skip = ACTS[b.dataset.act]?.(b.dataset.id);
  if (S.crumbs < before) { SFX.buy(); buzz(10); }
  if (!skip) render();
  if (wasCow != null && cowOpen === wasCow && !$('modal').hidden) openCow(wasCow);
});
$('modal').addEventListener('click', e => { if (e.target.id === 'modal' && !modalLock) closeModal(); });
document.addEventListener('pointerdown', () => { if (S.opt.mus) { ac(); startMusic(); } }, {once: true});

const cookie = $('cookie');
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
function grow(sec) {
  const rt = ingRates(), cap = ingCap();
  for (const i of ING) S.ing[i.id] = Math.min(cap, Math.max(S.ing[i.id], 0) + rt[i.id] * sec);
  const sp = potSpeed();
  S.pot.forEach((p, i) => {
    if (!p) return;
    p.g += sec * sp;
    const P = PLANTS.find(x => x.id === p.p);
    if (p.g >= P.t && !p.n) { p.n = true; notify(`${P.n} prêt${P.id === 'fraise' ? 'es' : ''} à récolter au potager`); renderTabs(); if (S.tab === 'pot') render(); }
  });
}
function offline(sec) {
  const v = baseCps() * sec * 0.5;
  grow(sec * 0.5);
  if (v < 1) return;
  gain(v);
  if (sec < 60) return;
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60);
  openModal(`<h2>Bon retour !</h2><p>Pendant ton absence (${h ? h + ' h ' : ''}${m} min), ta ferme a produit</p>
    <p class="prize">+${fmt(v)}</p><p class="sub">et des ingrédients pour la cuisine.</p>
    <button class="buy" data-act="close">Miam !</button>`);
}

const BUFFS = [['f', 'Frénésie x7'], ['c', 'Tapotements x10'], ['p2', 'Production x2'], ['p3', 'Production x3'], ['t5', 'Tapotements x5'], ['p4', 'Production x4'], ['p5', 'Production x5'], ['t20', 'Tapotements x20']];
const cdSeen = {};
let lastUi = 0, lastSlow = 0, lastSave = now();
function frame() {
  const t = now();
  const dt = (t - S.last) / 1000;
  S.last = t;
  if (dt > 10) offline(Math.min(dt, 8 * 3600));
  else if (dt > 0) {
    gain(cps() * dt);
    grow(dt);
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
    if (!$('modal').hidden) refreshModal();
    checkAch();
    checkChal();
    if (t > S.w.until) newWeather();
    if (chal('meteo') && S.w.until - t > 60000) S.w.until = t + 60000;
    const tod = timeOfDay();
    if (tod !== lastTod) { lastTod = tod; dirtyCows(); applyScene(); renderHerd(); }
    if (S.login.day !== today()) { checkLogin(); renderTabs(); }
    if (S.q.day && S.q.day !== today() && S.tab === 'quest') render();
    if (t > S.nextGold && !chal('gacha') && !document.querySelector('.golden')) spawnGolden();
    if (t > S.nextBoss && S.clicks > 50) spawnBoss();
    if (t > S.nextWild && S.farms.length) spawnWild();
    if (t > S.nextOrder) {
      S.nextOrder = t + rnd(3, 6) * 60000;
      if (S.orders.length < 3 && S.farms.length) { newOrder(); renderTabs(); if (S.tab === 'order') render(); }
    }
    const exp = S.orders.filter(o => o.until < t);
    if (exp.length) { S.orders = S.orders.filter(o => o.until >= t); toast(exp[0].who + ' est reparti·e sans sa commande'); if (S.tab === 'order') render(); }
    if (S.nur && t >= S.nur.until && !S.nur.n) { S.nur.n = true; notify('Un veau est né à la nurserie !'); renderTabs(); if (S.tab === 'herd') render(); }
    for (const g of GAMES) {
      if (S.cd[g.id] && t >= S.cd[g.id] && cdSeen[g.id] !== S.cd[g.id]) { if (cdSeen[g.id] !== undefined) notify(g.n + ' est prêt'); cdSeen[g.id] = S.cd[g.id]; }
      else if (cdSeen[g.id] === undefined) cdSeen[g.id] = t >= S.cd[g.id] ? S.cd[g.id] : null;
    }
    if (t - S.lastHist > 60000) { S.lastHist = t; S.hist.push([t, baseCps()]); if (S.hist.length > 180) S.hist.shift(); }
    document.title = fmt(S.crumbs) + ' miettes · MIAM';
  }
  if (t - lastSave > 5000) { lastSave = t; save(); }
  requestAnimationFrame(frame);
}

function start(hotData) {
  S = load(hotData);
  if (S.nextGold - now() > 200000) S.nextGold = now() + 60000;
  if (S.w.t === 'neige' && currentEvent() !== 'noel') S.w.until = 0;
  $('cookie').innerHTML = SKIN_SVG[S.skin] || SKIN_SVG.classique;
  dirtyCows();
  ensureQuests();
  checkLogin();
  if (now() > S.w.until) newWeather(true); else applyScene();
  lastTod = timeOfDay();
  if (!S.hist.length) { S.hist.push([now(), baseCps()]); S.lastHist = now(); }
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
