# Meder – sémakártyák

Sémakártyák, sémanapló és gyakorlatok a sématerápia mindennapi gyakorlásához. Főképernyőre tehető webapp iPhone-ra.

Cím: https://molnarzsoltphoto.github.io/Abigel/sematerapia/

## Telepítés iPhone-ra

1. Nyisd meg Safariban a fenti címet.
2. Megosztás gomb → **Főképernyőhöz adás**.
3. Saját ikonnal, teljes képernyőn indul, és offline is működik.

## Napi értesítés

Az app Beállítások oldalán lépésről lépésre le van írva. Röviden: Parancsok app → Automatizálás → Napszak, naponta, Futtatás azonnal → URL (`ertesites.json`) → URL tartalmának lekérése → Elem lekérése listából (véletlenszerű) → Értesítés megjelenítése.

## Fájlok

- `index.html` – az app
- `adatok.js` – kártyák, sémák, módok, napi gondolatok
- `ertesites.json` – a napi értesítések szövege; `node build.js` újragenerálja az `adatok.js`-ből
- `sw.js`, `manifest.webmanifest`, ikonok

A bejegyzések csak a telefonon tárolódnak (localStorage).
