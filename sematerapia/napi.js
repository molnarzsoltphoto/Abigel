// A mai napi kártyát kiírja a ma.json fájlba (a Parancsok automatizálás ezt olvassa reggel).
// Ugyanazt a kártyát választja, amit az app a Ma oldalon mutat. A GitHub Actions minden hajnalban futtatja.
// Futtatás: node sematerapia/napi.js [ÉÉÉÉ-HH-NN]
const fs = require('fs');
const window = {};
eval(fs.readFileSync(__dirname + '/adatok.js', 'utf8'));
const K = window.ADATOK.KARTYAK;
const datum = process.argv[2] || new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Budapest' }).format(new Date());
const [y, m, d] = datum.split('-').map(Number);
const nap = Math.floor(Date.UTC(y, m - 1, d) / 864e5);
const k = K[nap % K.length];
const szoveg = `${k.cim}: ${k.elol}\n\n${k.szoveg}`;
fs.writeFileSync(__dirname + '/ma.json', JSON.stringify([szoveg], null, 1) + '\n');
console.log(datum, '→', k.cim);
