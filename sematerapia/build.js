// Az adatok.js GONDOLATOK listájából elkészíti az ertesites.json fájlt (ezt olvassa a Parancsok automatizálás).
// Futtatás: node build.js
const fs = require('fs');
const window = {};
eval(fs.readFileSync(__dirname + '/adatok.js', 'utf8'));
fs.writeFileSync(__dirname + '/ertesites.json', JSON.stringify(window.ADATOK.GONDOLATOK, null, 1) + '\n');
console.log('ertesites.json:', window.ADATOK.GONDOLATOK.length, 'gondolat');
