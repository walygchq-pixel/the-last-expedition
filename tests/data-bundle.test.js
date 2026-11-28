'use strict';
// Contract C-2: `data/**/*.json` is the canonical source and `data/data-bundle.js` is
// generated from it, because `file://` cannot `fetch()` the JSON (D-1). The contract
// claimed a test verified that the bundle was in sync; there was none, and the gap bit:
// the locales were merged and the bundle was not regenerated, so the app asked for a key
// that existed on disk and not in the browser. The Chrome smoke run caught it; this test
// catches it in a second, without a browser.

const fs = require('node:fs');
const test = require('node:test');
const assert = require('node:assert/strict');

const { loadData, renderBundle, OUTPUT } = require('../tools/build-data.js');

const bundle = () => fs.readFileSync(OUTPUT, 'utf8');

test('C-2: data/data-bundle.js está sincronizado con los JSON canónicos', () => {
  const { registry, hash, keys } = loadData();
  const esperado = renderBundle(registry, hash, keys);
  assert.equal(
    bundle(),
    esperado,
    'el bundle quedó viejo: corré `npm run build:data` después de tocar data/**/*.json'
  );
});

test('C-2: el bundle registra los locales, que es lo que el navegador termina usando', () => {
  const fuente = bundle();
  assert.match(fuente, /GS\.data\["locales\/en"\]/);
  assert.match(fuente, /GS\.data\["locales\/es"\]/);
  // Una clave nueva en data/locales/*.json tiene que viajar al bundle o la UI la pedirá
  // en vano: el humo de Chrome ya tropezó con eso.
  const en = JSON.parse(fs.readFileSync(require('node:path').join(__dirname, '..', 'data', 'locales', 'en.json'), 'utf8'));
  const meta = fuente.match(/GS\.dataMeta = (\{.*?\});/);
  assert.ok(meta, 'el bundle tiene que declarar su hash y sus claves');
  const declaradas = JSON.parse(meta[1]);
  assert.ok(declaradas.keys.includes('locales/en'), 'el bundle dice qué archivos empaquetó');
  assert.ok(Object.keys(en).length > 0);
});
