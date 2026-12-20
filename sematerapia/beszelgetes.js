// Meder – Esti beszélgetés: vezetett, elágazó beszélgetés előre megírt kérdésekkel és válaszokkal.
// Nem terápia: a "terapeuta" szövegei előre meg vannak írva, és a választott opciókhoz igazodnak.
window.BESZ = (function () {
'use strict';
const D = window.ADATOK;
const KULCS = 'meder.besz';
const M = () => window.MEDER; // az index.html adja: { T, ment, uid, esc, toast, render }

/* ---------- tartalom ---------- */
const TEMAK = [
  { k: 'munka', t: 'A munka' },
  { k: 'kapcsolat', t: 'Egy kapcsolat: pár, barát vagy család' },
  { k: 'onkritika', t: 'Elégedetlen vagyok magammal' },
  { k: 'magany', t: 'Magány, kívülállás' },
  { k: 'duh', t: 'Düh, feszültség valakivel' }
];

const HELYZETEK = {
  munka: [
    { t: 'Kritikát kaptam, és rosszul esett.', sem: ['szegyen', 'mercek', 'buntetes', 'kudarc'], r: 'A kritika ott talál el, ahol amúgy is sérülékenyek vagyunk. Nézzük meg, mi történt benned.' },
    { t: 'Megint mindent én vállaltam, és kimerültem.', sem: ['onfelaldozas', 'behodolas', 'mercek', 'elismeres'], r: 'Igent mondani, aztán csendben kimerülni: ez nagyon gyakori minta. Nézzük meg, mi volt az igen mögött.' },
    { t: 'Átnéztek rajtam, nem vették figyelembe, amit mondtam.', sem: ['deprivacio', 'szegyen', 'izolacio', 'elismeres'], r: 'Láthatatlannak lenni fáj, akkor is, ha senki nem szándékosan teszi.' },
    { t: 'Halogatok valamit, mert úgysem lesz elég jó.', sem: ['mercek', 'kudarc', 'onkontroll', 'szegyen'], r: 'A halogatás mögött ritkán lustaság van. Gyakrabban egy túl magas mérce.' }
  ],
  kapcsolat: [
    { t: 'Nem válaszolt, vagy távolságtartó volt.', sem: ['elhagyatottsag', 'deprivacio', 'bizalmatlansag', 'szegyen'], r: 'A csend sokszor hangosabb bármilyen mondatnál, és a fej gyorsan kitölti a legrosszabbal.' },
    { t: 'Összevesztünk.', sem: ['bizalmatlansag', 'elhagyatottsag', 'feljogositottsag', 'buntetes'], r: 'Egy veszekedés után sokáig benne marad a feszültség a testben. Lassítsunk.' },
    { t: 'Nem mondtam ki, ami bántott.', sem: ['behodolas', 'gatoltsag', 'onfelaldozas', 'deprivacio'], r: 'A ki nem mondott dolgok nem tűnnek el, csak csendesebbek lesznek. Jó, hogy most előveszed.' },
    { t: 'Megint én alkalmazkodtam.', sem: ['behodolas', 'onfelaldozas', 'osszeolvadas', 'elhagyatottsag'], r: 'Az alkalmazkodás néha bölcs döntés, néha régi szokás. Nézzük meg, most melyik volt.' }
  ],
  onkritika: [
    { t: 'Hibáztam, és nem tudom elengedni.', sem: ['buntetes', 'mercek', 'szegyen', 'kudarc'], r: 'Egy hiba néha órákig, napokig visszhangzik. Nézzük meg, ki az, aki ennyire hangosan ismételgeti.' },
    { t: 'Másokhoz hasonlítgattam magam.', sem: ['kudarc', 'szegyen', 'elismeres', 'mercek'], r: 'Az összehasonlításban szinte mindig vesztesen jövünk ki, mert a saját belsőnket mások kirakatával mérjük össze.' },
    { t: 'Úgy érzem, ma nem csináltam eleget.', sem: ['mercek', 'buntetes', 'kudarc', 'onfelaldozas'], r: 'Az „elég” egy mozgó célpont, ha a mércét nem te állítod be. Nézzük meg, ki állította.' },
    { t: 'Nem érzem magam elég jónak semmiben.', sem: ['szegyen', 'kudarc', 'deprivacio', 'mercek'], r: 'Ez nehéz érzés, és sokszor régebbi, mint a mai nap. Maradjunk vele egy kicsit.' }
  ],
  magany: [
    { t: 'Egyedül voltam, és rossz volt.', sem: ['deprivacio', 'elhagyatottsag', 'izolacio', 'pesszimizmus'], r: 'Az egyedüllét és a magány nem ugyanaz. Ma a magányosabb fajta volt.' },
    { t: 'Társaságban is kívülállónak éreztem magam.', sem: ['izolacio', 'szegyen', 'gatoltsag', 'elismeres'], r: 'Emberek között magányosnak lenni sokszor nehezebb, mint egyedül.' },
    { t: 'Úgy érzem, senki nem ért igazán.', sem: ['deprivacio', 'izolacio', 'gatoltsag', 'bizalmatlansag'], r: 'Ez az érzés gyakran nagyon régi. Nézzük meg, mi van alatta.' },
    { t: 'Nem mertem megkeresni senkit.', sem: ['szegyen', 'deprivacio', 'elhagyatottsag', 'izolacio'], r: 'Amikor a legnagyobb szükség lenne valakire, sokszor akkor a legnehezebb szólni.' }
  ],
  duh: [
    { t: 'Igazságtalanul bántak velem.', sem: ['bizalmatlansag', 'behodolas', 'feljogositottsag', 'deprivacio'], r: 'Az igazságtalanság erős reakciót vált ki, és ez érthető.' },
    { t: 'Valaki fölényesen viselkedett velem.', sem: ['szegyen', 'bizalmatlansag', 'behodolas', 'feljogositottsag'], r: 'A fölény kicsinek mutat minket, és ez dühít. Nézzük meg, mit talált el benned.' },
    { t: 'Felrobbantam egy apróságon.', sem: ['onkontroll', 'feljogositottsag', 'buntetes', 'behodolas'], r: 'Ha egy apróság robbant, általában már előtte sok minden gyűlt össze.' },
    { t: 'Lenyeltem a dühömet.', sem: ['behodolas', 'gatoltsag', 'onfelaldozas', 'bizalmatlansag'], r: 'A lenyelt düh nem tűnik el, csak befelé fordul. Jó, hogy most kiveszed.' }
  ]
};

const ERZESEK = [
  { t: 'Szégyen', sem: ['szegyen', 'mercek', 'buntetes'], r: 'A szégyen az egyik legnehezebb érzés, mert arra késztet, hogy elbújjunk. Jó, hogy most kimondtad.' },
  { t: 'Szorongás, félelem', sem: ['elhagyatottsag', 'serulekenyseg', 'kudarc'], r: 'A szorongás azt jelzi, hogy valamit veszélyesnek érzékelsz. Nem kell most eldönteni, igaza van-e.' },
  { t: 'Düh', sem: ['feljogositottsag', 'bizalmatlansag', 'behodolas'], r: 'A düh jogos jelzés: azt mutatja, hogy egy határod vagy egy szükségleted sérült.' },
  { t: 'Szomorúság, magány', sem: ['deprivacio', 'izolacio', 'elhagyatottsag'], r: 'A szomorúság sokszor egy hiány jele. Megérdemli, hogy figyelj rá.' },
  { t: 'Bűntudat', sem: ['buntetes', 'onfelaldozas', 'mercek'], r: 'A bűntudat néha jogos, néha egy túl szigorú belső szabály terméke. Mindjárt megnézzük, melyik.' },
  { t: 'Üresség, zsibbadtság', sem: ['deprivacio', 'gatoltsag', 'pesszimizmus'], r: 'A zsibbadtság gyakran védelem: amikor túl sok lenne érezni, a rendszer lekapcsol. Ez is információ.' }
];

const TESTEK = [
  'Szorítás a mellkasomban', 'Görcs a gyomromban', 'Gombóc a torkomban', 'Forróság az arcomban', 'Feszülés a vállamban vagy az állkapcsomban'
];

const MODVALASZOK = [
  { t: 'Alkalmazkodtam, igent mondtam, hallgattam.', mod: 'behodolo', r: 'Ez az Engedelmes behódoló részed. Régen ez óvott meg a konfliktustól. Ma viszont az az ára, hogy a te szükségleted elveszik.' },
  { t: 'Visszahúzódtam, görgettem, elzsibbasztottam magam.', mod: 'vedelmezo', r: 'Ez az Elszakított védelmező. Amikor túl sok lenne az érzés, lekapcsol. Rövid távon megkönnyebbülés, hosszú távon magány.' },
  { t: 'Visszavágtam, támadtam, vagy mindent kontrollálni akartam.', mod: 'tulkompenzalo', r: 'Ez a Túlkompenzáló rész: a támadás a legjobb védekezés. A páncél alatt viszont ott marad a sérülés.' },
  { t: 'Szidtam, ostoroztam magam.', mod: 'buntetoHang', r: 'Ez a Büntető belső hang. Azt hiszi, a szigor segít. Valójában csak a szégyent növeli.' },
  { t: 'Még többet dolgoztam, hogy jobb legyen.', mod: 'kovetelo', r: 'Ez a Követelő belső hang. Hajt, és sosem mondja, hogy elég.' },
  { t: 'Szóltam, nyugodtan és határozottan.', mod: 'felnott', r: 'Ez az Egészséges felnőtt részed volt. Érdemes észrevenni, hogy a nehéz helyzetben is ott volt.' }
];

const INTENZ = [
  { t: '0–3: nyugodt vagyok', v: 2 },
  { t: '4–6: közepesen erős', v: 5 },
  { t: '7–8: erős', v: 7.5 },
  { t: '9–10: nagyon erős', v: 9.5 }
];

// Lépések holnapra, első személyben, szükségletenként
const TETTEK = {
  biztonsag: ['Holnap írok vagy telefonálok valakinek, akiben megbízom.', 'Holnap csinálok valami ismerőset, ami megnyugtat.', 'Holnap este korábban lefekszem.'],
  autonomia: ['Holnap meghozok egy kis döntést egyedül.', 'Holnap felírom, mit oldottam meg.', 'Holnap elkezdek egy feladatot, és csak az első lépést tűzöm ki.'],
  onkifejezes: ['Holnap egy mondatban kimondom valakinek, mit érzek.', 'Holnap leírom három sorban, mi bánt.', 'Holnap megkérek valakit egy apró dologra.'],
  jatek: ['Holnap szánok fél órát valamire, aminek nincs haszna, csak öröme.', 'Holnap kimegyek cél nélkül sétálni.', 'Holnap meghallgatok egy kedvenc albumot, és közben mást nem csinálok.'],
  hatar: ['Holnap nemet mondok egy kisebb kérésre.', 'Holnap időben lezárom a munkát.', 'Holnap tíz percet várok, mielőtt indulatból válaszolnék.']
};

const SORREND = ['nyitas', 'intenz', 'legzes', 'tema', 'helyzet', 'erzes', 'test', 'gondolat', 'mod', 'eredet', 'parbeszed', 'kimondas', 'szukseglet', 'lepes', 'zaras'];

/* ---------- segédek ---------- */
const sema = k => D.SEMAK.find(s => s.k === k);
const rovid = (txt, n = 90) => txt.length > n ? txt.slice(0, n - 1) + '…' : txt;
const kisbetu = s => s.charAt(0).toLowerCase() + s.slice(1);
const nevelo = s => /^[aáeéiíoóöőuúüű]/i.test(s) ? 'az' : 'a';
const semaNevRovid = k => (sema(k) || { nev: '' }).nev.split(' /')[0];
function jeloltek(s){
  const v = [...(s.helyzetSem || []), ...(s.erzesSem || [])];
  const u = [...new Set(v)];
  return (u.length ? u : ['szegyen', 'elhagyatottsag', 'mercek', 'behodolas']).slice(0, 4);
}

/* ---------- lépések ----------
   Minden lépés: { q: kérdés (szöveg), opciok: [{ t, kov, r, set }], szabad: true/false, szabadR(s, txt), szabadKov, extra }
   r: a "terapeuta" reakciója a választásra (szöveg vagy függvény) */
const L = {
  nyitas: s => ({
    q: `${new Date().getHours() >= 17 ? 'Jó estét.' : 'Szia.'} Ez egy kb. 12 perces beszélgetés a napodról. Nem terápia, hanem gyakorlás: a kérdéseim és a válaszaim előre meg vannak írva, és ahhoz igazodnak, amit választasz. Bármikor kiléphetsz.\n\nHogy vagy most, egy szóval?`,
    opciok: [
      { t: 'Nyugodtan', r: 'Jó ezt hallani. Akkor most könnyebb lesz kívülről ránézni a napra.' },
      { t: 'Fáradtan', r: 'Köszönöm, hogy szóltál. Rövid, egyszerű lépésekben haladunk.' },
      { t: 'Feszülten', r: 'Értem. Mindjárt kicsit lassítunk.' },
      { t: 'Szomorúan', r: 'Köszönöm, hogy megosztod. Itt nem kell szépíteni semmit.' },
      { t: 'Dühösen', r: 'Rendben. A dühnek is van itt helye.' },
      { t: 'Nagyon rosszul', kov: 'nehez', r: '' }
    ],
    szabad: true, szabadR: (s, x) => `„${rovid(x)}”. Köszönöm, hogy a saját szavaiddal mondtad.`
  }),
  intenz: s => ({
    q: 'Ha 0 a teljes nyugalom, a 10 pedig a legerősebb, amit el tudsz képzelni: mennyire erős most, ami benned van?',
    opciok: INTENZ.map(o => ({ t: o.t, set: { elotte: o.v }, kov: o.v > 9 && !s.nehezVolt ? 'nehez' : undefined, r: o.v > 9 ? (s.nehezVolt ? 'Rendben. Óvatosan haladunk, és bármikor megállhatunk.' : '') : o.v >= 7 ? 'Ez erős. Lassan haladunk.' : 'Rendben.' }))
  }),
  nehez: s => ({
    q: 'Köszönöm, hogy őszintén megmondtad. Ilyen erős állapotban ez a beszélgetés nem a legjobb eszköz. Ha úgy érzed, nem vagy biztonságban, hívd a 116-123-at (lelki elsősegély, ingyenes, éjjel-nappal), életveszélyben a 112-t. Ha „csak” nagyon nehéz, csináljunk egy rövid megnyugtató gyakorlatot.',
    telefon: true,
    opciok: [
      { t: 'Rövid megnyugtató gyakorlat', kov: 'foldeles', set: { nehezVolt: true }, r: '' },
      { t: 'Folytatnám így is', kov: 'legzes', set: { nehezVolt: true, elotte: s.elotte || 9.5 }, r: 'Rendben. Óvatosan haladunk, és bármikor megállhatunk.' },
      { t: 'Most befejezem', kov: 'megszakit', r: '' }
    ]
  }),
  foldeles: s => ({
    q: 'Nézz körül, és nevezz meg magadban öt dolgot, amit látsz. Aztán négyet, amit a bőrödön vagy a testedben érzel. Hármat, amit hallasz. Kettőt, aminek az illatát érzed. Egyet, aminek az ízét. Lassan, nem kell sietni.',
    opciok: [{ t: 'Megvan', kov: 'foldelesUtan', r: '' }]
  }),
  foldelesUtan: s => ({
    q: 'Hogy vagy most?',
    opciok: [
      { t: 'Valamivel jobban, folytatnám', kov: s.elotte != null ? 'legzes' : 'intenz', r: 'Jó. Akkor haladjunk tovább, lassan.' },
      { t: 'Most elég ennyi', kov: 'megszakit', r: '' }
    ]
  }),
  legzes: s => ({
    q: 'Mielőtt belekezdünk: vegyél három lassú lélegzetet. A kilégzés legyen hosszabb a belégzésnél.',
    opciok: [{ t: 'Megvan', r: '' }]
  }),
  tema: s => ({
    q: 'Mi foglalkoztat ma a leginkább?',
    opciok: TEMAK.map(t => ({ t: t.t, set: { tema: t.k, temaNev: t.t }, r: '' })),
    szabad: true, szabadR: (s, x) => `Értem: „${rovid(x)}”.`, szabadSet: x => ({ tema: '', temaNev: x })
  }),
  helyzet: s => ({
    q: s.tema ? 'Mi történt? Válaszd a legközelebbit, vagy írd le a saját szavaiddal.' : 'Mi történt pontosan? Írd le pár mondatban, csak a tényeket.',
    opciok: s.tema ? HELYZETEK[s.tema].map(h => ({ t: h.t, set: { helyzet: h.t, helyzetSem: h.sem }, r: h.r })) : [],
    szabad: true, szabadR: (s, x) => `„${rovid(x)}” – köszönöm, hogy leírtad. Nézzük meg, mi történt benned közben.`, szabadSet: x => ({ helyzet: x, helyzetSem: s.tema ? HELYZETEK[s.tema][0].sem : [] })
  }),
  erzes: s => ({
    q: 'Mit éreztél akkor leginkább?',
    opciok: ERZESEK.map(e => ({ t: e.t, set: { erzes: e.t, erzesSem: e.sem }, r: e.r })),
    szabad: true, szabadR: (s, x) => `„${rovid(x)}”. Ennek az érzésnek is helye van.`, szabadSet: x => ({ erzes: x })
  }),
  test: s => ({
    q: 'Hol érezted ezt a testedben?',
    opciok: TESTEK.map(t => ({ t, set: { test: t }, r: 'A test sokszor előbb tudja, mint a fej. Ha legközelebb ezt érzed, az jel lehet: beindult egy séma.' }))
      .concat([{ t: 'Nem éreztem semmit a testemben', set: { test: 'semmi' }, r: 'Ez is gyakori, főleg ha megszoktad, hogy kikapcsold az érzéseidet. Nem baj.' }]),
    szabad: true, szabadR: (s, x) => 'Köszönöm. Érdemes megjegyezni: ez a tested jelzése.', szabadSet: x => ({ test: x })
  }),
  gondolat: s => ({
    q: 'Mi volt az első mondat a fejedben? Válaszd azt, amelyik a legismerősebb.',
    opciok: jeloltek(s).map(k => ({ t: `„${sema(k).mondat}”`, set: { gondolat: sema(k).mondat, sema: k },
      r: `Ez a mondat ${nevelo(semaNevRovid(k))} ${kisbetu(semaNevRovid(k))} séma hangja. Ilyenkor jellemző: ${kisbetu(sema(k).jelek)}` })),
    szabad: true, szabadR: (s, x) => `„${rovid(x)}”. Ez fontos mondat.`, szabadSet: x => ({ gondolat: x }), szabadKov: 'semaValaszt'
  }),
  semaValaszt: s => ({
    q: 'Melyik séma áll ehhez a mondathoz a legközelebb?',
    opciok: jeloltek(s).map(k => ({ t: `${sema(k).nev}: „${sema(k).mondat}”`, set: { sema: k }, kov: 'mod', r: `Rendben, ${nevelo(semaNevRovid(k))} ${kisbetu(semaNevRovid(k))} séma. ${sema(k).jelek}` }))
      .concat([{ t: 'Egyik sem, nem tudom', set: { sema: '' }, kov: 'mod', r: 'Az is rendben, ha nem illik bele egy kategóriába. A lényeg, hogy észrevetted.' }])
  }),
  mod: s => ({
    q: 'Mit csináltál utána, vagy mit akartál csinálni?',
    opciok: MODVALASZOK.map(m => ({ t: m.t, set: { mod: m.mod }, r: m.r })),
    szabad: true, szabadR: (s, x) => 'Köszönöm. Nem mindig illik bele egy kategóriába, és ez rendben van.', szabadSet: x => ({ modSzoveg: x })
  }),
  eredet: s => ({
    q: s.gondolat ? `Ismerős ez az érzés és ez a mondat („${rovid(s.gondolat, 60)}”) régebbről is?` : 'Ismerős ez az érzés régebbről is?',
    opciok: [
      { t: 'Igen, gyerekkoromból', set: { eredet: 'gyerekkor' }, r: 'Nem kell most részletesen felidézned. Elég annyit tudni: ez a mondat akkor tanult meg megszólalni, amikor még nem volt más eszközöd. Ma már van.' },
      { t: 'Igen, de inkább felnőttkoromból', set: { eredet: 'felnőttkor' }, r: 'A sémák felnőttkorban is erősödhetnek, ha egy helyzet újra és újra ugyanazt üzeni. Jó, hogy észreveszed a mintát.' },
      { t: 'Nem tudom', set: { eredet: 'nem tudom' }, r: 'Rendben. Ez később is kiderülhet, nem kell most megtalálni.' },
      { t: 'Nem szeretnék most ebbe belemenni', set: { eredet: 'kihagyva' }, r: 'Rendben, ez a te döntésed. Maradjunk a mánál.' }
    ]
  }),
  parbeszed: s => {
    const lista = (D.FELNOTT_VALASZOK[s.sema] || D.FELNOTT_VALASZOK._);
    const hang = s.gondolat ? `„${rovid(s.gondolat, 80)}”${/[.!?…]$/.test(rovid(s.gondolat, 80)) ? '' : '.'}` : 'hogy nem vagy elég jó.';
    const opciok = lista.map(t => ({ t, set: { felnott: t }, r: 'Ez az. Ez határozott, és közben kedves.' }));
    if (!s.csapdaVolt) opciok.splice(s.tr.length % (opciok.length + 1), 0, { t: 'Szedd már össze magad, ne légy ilyen érzékeny.', set: { csapdaVolt: true }, kov: 'parbeszed',
      r: 'Figyeld meg ezt a mondatot: szigorú és lekezelő. Ez nem az Egészséges felnőtt, hanem a kritikus egy újabb hangja. Az Egészséges felnőtt határozott, de kedves. Próbáljuk újra.' });
    return {
      q: `${s.csapdaVolt ? 'Válassz újra.' : `A belső hang azt mondja: ${hang} Mit válaszolna erre az Egészséges felnőtt éned?`} Válassz, vagy írd meg a sajátodat.`,
      opciok, szabad: true, szabadR: (s, x) => 'Ez a te mondatod, és ez a legerősebb fajta.', szabadSet: x => ({ felnott: x })
    };
  },
  kimondas: s => ({
    q: `Mondd ki magadban lassan még egyszer: „${s.felnott}” Figyeld meg, mi változik a testedben.`,
    opciok: [
      { t: 'Kimondtam, kicsit könnyebb', r: 'Jó. Ez a hang annál erősebb lesz, minél többször használod.' },
      { t: 'Kimondtam, de még idegen', r: 'Ez teljesen természetes. Egy új hang eleinte mindig idegen. Ismétléssel válik a sajátoddá.' },
      { t: 'Nem igazán hiszem el', r: 'Köszönöm az őszinteséget. Nem kell elhinned ahhoz, hogy gyakorold. A hit gyakran a gyakorlás után jön, nem előtte.' }
    ]
  }),
  szukseglet: s => ({
    q: 'Mire lett volna szükséged abban a helyzetben?',
    opciok: D.SZUKSEGLETEK.map(n => ({ t: `${n.nev}: ${kisbetu(n.le)}`, set: { szuks: n.k }, r: `${n.nev}. Ez valódi szükséglet, nem luxus. Ha ma nem kaptad meg, attól még jogos volt.` })),
    szabad: true, szabadR: (s, x) => 'Ez valódi szükséglet. Jó, hogy meg tudtad nevezni.', szabadSet: x => ({ szukssz: x })
  }),
  lepes: s => {
    const lepesek = TETTEK[s.szuks] || ['Holnap egy mondatban kimondom, mit érzek.', 'Holnap egy dolgot visszautasítok.', 'Holnap szánok fél órát valamire, ami jólesik.'];
    return {
      q: 'Mi lenne egy kis lépés holnapra a régi mintával szemben? Legyen kicsi, hogy sikerüljön.',
      opciok: lepesek.map(t => ({ t, set: { tett: t }, r: 'Jó lépés: kicsi és konkrét.' }))
        .concat([{ t: 'Most nem vállalok semmit, csak pihenek.', set: { tett: 'pihenés', pihen: true }, r: 'Ez is döntés. A pihenés szükséglet, nem jutalom.' }]),
      szabad: true, szabadR: (s, x) => 'Jó: a saját lépésed a legjobb lépés.', szabadSet: x => ({ tett: x })
    };
  },
  zaras: s => ({
    q: 'A végére értünk. Hogy vagy most, 0-tól 10-ig?',
    opciok: INTENZ.map(o => ({ t: o.t, set: { utana: o.v }, kov: 'vege', r: zaroReakcio(s.elotte, o.v) }))
  })
};

function zaroReakcio(e, u){
  if (e == null) return 'Köszönöm, hogy végigcsináltad.';
  if (u < e) return 'Valamivel nyugodtabb vagy, mint az elején. Ez nem véletlen: a megnevezés és a lassítás csillapít.';
  if (u === e) return 'Nagyjából ugyanott vagy, mint az elején. Ez rendben van: a megértés nem mindig hoz azonnal megkönnyebbülést, de hosszabb távon hat.';
  return 'Most erősebb, mint az elején. Néha a felidézés felkavar, és ez elmúlik. Ha nem múlik, vagy nagyon nehéz, beszélj valakivel, akiben megbízol, vagy hívd a 116-123-at.';
}

/* ---------- állapot ---------- */
let S = null;
let gepel = false;
let szabadNyitva = false;

function betolt(){ try { S = JSON.parse(localStorage.getItem(KULCS) || 'null'); } catch (e) { S = null; } }
function ment(){ try { if (S) localStorage.setItem(KULCS, JSON.stringify(S)); else localStorage.removeItem(KULCS); } catch (e) {} }
function uj(){
  S = { lepes: 'nyitas', tr: [], kezd: new Date().toISOString() };
  S.tr.push({ ki: 't', x: L.nyitas(S).q });
  ment();
}
function folyamatban(){ if (S === null) betolt(); return !!(S && S.lepes !== 'vege' && S.lepes !== 'megszakit'); }

function kovLepes(akt){
  const i = SORREND.indexOf(akt);
  return i >= 0 && i < SORREND.length - 1 ? SORREND[i + 1] : 'vege';
}

function valasz(userSzoveg, set, r, kov){
  const kovetkezo = kov || kovLepes(S.lepes);
  S.tr.push({ ki: 'f', x: userSzoveg });
  Object.assign(S, set || {});
  gepel = true; szabadNyitva = false; ment(); M().render();
  const kesleltet = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650;
  setTimeout(() => {
    gepel = false;
    const reakcio = typeof r === 'function' ? r(S) : r;
    if (reakcio) S.tr.push({ ki: 't', x: reakcio });
    S.lepes = kovetkezo;
    if (L[kovetkezo]) S.tr.push({ ki: 't', x: L[kovetkezo](S).q, lepes: kovetkezo });
    if (kovetkezo === 'vege') befejez();
    if (kovetkezo === 'megszakit') S.tr.push({ ki: 't', x: 'Rendben, itt megállunk. Vigyázz magadra. Ha bármikor nagyon nehéz, a 116-123 éjjel-nappal hívható.' });
    ment(); M().render();
  }, kesleltet);
}

function befejez(){
  const m = M(), T = m.T();
  const b = {
    id: m.uid(), t: 'beszelgetes', datum: S.kezd, vege: new Date().toISOString(),
    tema: S.temaNev || '', helyzet: S.helyzet || '', erzes: S.erzes || '', test: S.test || '', gondolat: S.gondolat || '',
    sema: S.sema || '', mod: S.mod || '', felnott: S.felnott || '', szuks: S.szuks || '', szukssz: S.szukssz || '', lepes: S.tett || '',
    elotte: S.elotte, utana: S.utana, intenzitas: S.elotte != null ? Math.round(S.elotte) : undefined,
    tr: S.tr.map(x => (x.ki === 't' ? 'Meder: ' : 'Én: ') + x.x)
  };
  T.bejegyzesek.push(b); m.ment();
  S.mentettId = b.id;
}

/* ---------- megjelenítés ---------- */
function view(){
  if (S === null) betolt();
  const m = M(), esc = m.esc;
  if (!S){
    return `<a class="back" href="#/ma"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 3L5 9l6 6"/></svg>Ma</a>
    <div class="top"><div><h1>Esti beszélgetés</h1><p>Kb. 12 perc. Kérdések a napodról, 3–6 válaszlehetőséggel vagy a saját szavaiddal. A végén minden a naplóba kerül.</p></div></div>
    <div class="note">Ez nem terápia: a kérdések és a válaszok előre meg vannak írva, és ahhoz igazodnak, amit választasz. Gyakorlásra való, a terapeutát nem helyettesíti.</div>
    <button class="btn" data-b="indit" style="width:100%">Kezdjük</button>`;
  }
  const idx = Math.max(0, SORREND.indexOf(S.lepes));
  const kesz = S.lepes === 'vege' || S.lepes === 'megszakit';
  const pct = kesz ? 100 : Math.round(idx / SORREND.length * 100);
  const lepes = !kesz && !gepel && L[S.lepes] ? L[S.lepes](S) : null;
  let also = '';
  if (gepel) also = `<div class="b-msg t typing" aria-label="Meder ír"><span></span><span></span><span></span></div>`;
  else if (lepes){
    also = `<div class="b-opts">
      ${lepes.telefon ? `<div class="row" style="margin-bottom:4px"><a class="btn small" href="tel:116123" style="text-decoration:none">116-123 hívása</a><a class="btn danger small" href="tel:112" style="text-decoration:none">112</a></div>` : ''}
      ${lepes.opciok.map((o, i) => `<button class="b-opt" data-b="opt" data-i="${i}">${esc(o.t)}</button>`).join('')}
      ${lepes.szabad ? (szabadNyitva || !lepes.opciok.length ? `<form class="b-free" data-b="szabad"><textarea name="x" required placeholder="A saját szavaiddal…" rows="3"></textarea><button class="btn small" type="submit">Elküldöm</button></form>` : `<button class="b-opt free" data-b="nyit">Saját szavaimmal…</button>`) : ''}
    </div>`;
  } else if (S.lepes === 'vege'){
    const n = D.SZUKSEGLETEK.find(x => x.k === S.szuks);
    also = `<div class="answer b-sum"><h3 style="margin-top:0">Összefoglaló</h3><dl class="entry">
      ${S.helyzet ? `<dt>Ami történt</dt><dd>${esc(S.helyzet)}</dd>` : ''}
      ${S.erzes ? `<dt>Érzés</dt><dd>${esc(S.erzes)}${S.test && S.test !== 'semmi' ? ', ' + esc(kisbetu(S.test)) : ''}</dd>` : ''}
      ${S.sema ? `<dt>Séma</dt><dd>${esc(sema(S.sema).nev)}</dd>` : ''}
      ${S.felnott ? `<dt>Az Egészséges felnőtt mondata</dt><dd>${esc(S.felnott)}</dd>` : ''}
      ${n || S.szukssz ? `<dt>Szükséglet</dt><dd>${esc(n ? n.nev : S.szukssz)}</dd>` : ''}
      ${S.tett && !S.pihen ? `<dt>Lépés holnapra</dt><dd>${esc(S.tett)}</dd>` : ''}
    </dl><p class="small muted" style="margin:12px 0 0">Elmentve a naplóba.</p></div>
    <div class="row" style="margin-top:14px">
      ${S.tett && !S.pihen && !S.kiserletId ? `<button class="btn small" data-b="kiserlet">Kísérletként is felveszem</button>` : ''}
      ${S.felnott && !S.kartyaKesz ? `<button class="btn ghost small" data-b="kartya">Kártyát írok belőle</button>` : ''}
      <button class="btn ghost small" data-b="lezar">Kész</button>
    </div>`;
  } else {
    also = `<div class="row"><button class="btn ghost small" data-b="lezar">Vissza a Ma oldalra</button></div>`;
  }
  return `<div class="b-head"><a class="back" href="#/ma"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 3L5 9l6 6"/></svg>Ma</a>
    ${kesz ? '' : '<button class="back" data-b="kilep" style="margin-left:auto">Kilépés</button>'}</div>
    <div class="b-prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
    <div class="b-tr">${S.tr.map(x => `<div class="b-msg ${x.ki}">${esc(x.x).replace(/\n/g, '<br>')}</div>`).join('')}</div>
    ${also}`;
}

function kotes(app){
  const gyoker = app.querySelector('.b-tr') || app;
  if (S && (S.tr.length > 1 || gepel)) requestAnimationFrame(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'auto' }));
  const free = app.querySelector('form.b-free');
  if (free){
    if (szabadNyitva) free.querySelector('textarea').focus();
    free.addEventListener('submit', e => {
      e.preventDefault();
      const x = new FormData(free).get('x').trim(); if (!x) return;
      const lp = L[S.lepes](S);
      valasz(x, lp.szabadSet ? lp.szabadSet(x) : {}, lp.szabadR ? lp.szabadR(S, x) : 'Köszönöm.', lp.szabadKov);
    });
  }
  app.querySelectorAll('[data-b]').forEach(el => {
    if (el.tagName === 'FORM') return;
    el.addEventListener('click', e => {
      const m = M(), mit = el.dataset.b;
      if (mit === 'indit'){ uj(); m.render(); }
      else if (mit === 'opt'){ const o = L[S.lepes](S).opciok[Number(el.dataset.i)]; valasz(o.t, o.set, o.r, o.kov); }
      else if (mit === 'nyit'){ szabadNyitva = true; m.render(); }
      else if (mit === 'kilep'){ if (confirm('Félbehagyod a beszélgetést? Ami eddig elhangzott, nem mentődik.')){ S = null; ment(); location.hash = '#/ma'; } }
      else if (mit === 'lezar'){ S = null; ment(); location.hash = '#/ma'; }
      else if (mit === 'kiserlet'){
        const T = m.T(); const k = { id: m.uid(), datum: new Date().toISOString(), mit: S.tett, sema: S.sema || '', joslat: 'Az esti beszélgetésből; a jóslatot itt nem rögzítettem.', hit: '50' };
        T.kiserletek.push(k); m.ment(); S.kiserletId = k.id; ment(); m.toast('Kísérlet felvéve. Holnap után itt értékelheted ki.'); m.render();
      }
      else if (mit === 'kartya'){
        const T = m.T();
        const nev = S.sema ? semaNevRovid(S.sema) : '';
        const szoveg = [S.erzes ? `Most ${kisbetu(S.erzes)} van bennem.` : '', S.gondolat ? `Azt mondja bennem egy hang: „${S.gondolat}”` : '', nev ? `Ez ${nevelo(nev)} ${kisbetu(nev)} sémám.` : '', S.felnott ? `Az Egészséges felnőtt énem azt mondja: ${S.felnott}` : '', S.tett && !S.pihen ? `Inkább ezt teszem: ${kisbetu(S.tett.replace(/^Holnap /, ''))}` : ''].filter(Boolean).join(' ');
        T.sajatKartyak.push({ id: 's' + m.uid(), s: S.sema || '', cim: (nev || 'Esti beszélgetés') + ' (saját)', elol: S.helyzet ? 'Amikor ' + kisbetu(S.helyzet.replace(/\.$/, '')) + '.' : 'Amikor újra ez a helyzet jön.', szoveg });
        m.ment(); S.kartyaKesz = true; ment(); m.toast('Kártya mentve a paklidba.'); m.render();
      }
    });
  });
}

return { view, kotes, folyamatban };
})();
