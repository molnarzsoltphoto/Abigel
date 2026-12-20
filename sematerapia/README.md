# Meder – sémakártyák

Sémakártyák, sémanapló és gyakorlatok a sématerápia mindennapi gyakorlásához. Főképernyőre tehető webapp iPhone-ra.

Cím: https://molnarzsoltphoto.github.io/Abigel/sematerapia/

## Telepítés iPhone-ra

1. Nyisd meg Safariban a fenti címet.
2. Megosztás gomb → **Főképernyőhöz adás**.
3. Saját ikonnal, teljes képernyőn indul, és offline is működik.

## Napi értesítés

Az app Beállítások oldalán lépésről lépésre le van írva. Röviden: Parancsok app → Automatizálás → Napszak, naponta, Futtatás azonnal → URL (`ma.json`) → URL tartalmának lekérése → Elem lekérése listából → Értesítés megjelenítése.

## Fájlok

- `index.html` – az app
- `adatok.js` – kártyák, sémák, módok, napi gondolatok, az Egészséges felnőtt válaszai
- `beszelgetes.js` – Esti beszélgetés: kb. 12 perces, elágazó, előre megírt vezetett beszélgetés (nem terápia)
- `ma.json` – a napi kártya az értesítéshez; a `.github/workflows/meder-napi-kartya.yml` minden hajnalban frissíti (`node sematerapia/napi.js`)
- `ertesites.json` – rövid napi gondolatok (tartalék); `node build.js` újragenerálja
- `sw.js`, `manifest.webmanifest`, ikonok

A bejegyzések csak a telefonon tárolódnak (localStorage).
