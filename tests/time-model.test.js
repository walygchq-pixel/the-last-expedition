'use strict';
// Guardas del modelo de tiempo (C-10, C-11, S84, S87–S89).
//
// Estas pruebas existen porque dos requisitos razonables por separado resultaron
// incompatibles al componerse: con 15 s por día de misión, una ventana de enlace de
// 10 minutos quedaba abierta 0,10 s reales, y transmitir exige estar dentro de la
// ventana. La más importante de todas es la última: fija la filosofía del proyecto
// —el tiempo corre mientras decidís— para que ningún refactor bienintencionado la
// borre pausando todo.

const test = require('node:test');
const assert = require('node:assert/strict');

const time = require('../js/core/time.js');
const comms = require('../js/core/comms.js');
const game = require('../js/core/game.js');

const orbits = require('../data/orbits.json').items;
const scenarios = require('../data/scenarios.json').items;
const instruments = require('../data/instruments.json').items;


const HOURS_PER_DAY = 24;
const MIN_WINDOW_REAL_SECONDS = 15;

/** Duración de la ventana en horas de misión, con o sin el campo nuevo. */
function windowHours(spec) {
  if (spec.continuous) return HOURS_PER_DAY;
  if (isFinite(spec.windowHours)) return spec.windowHours;
  if (isFinite(spec.windowMinutes)) return spec.windowMinutes / 60;
  return 0;
}

test('S84: un día de misión dura 90 s reales a ×1', () => {
  assert.equal(
    time.DAY_MS,
    90000,
    'el día sigue en 15 s; la misión entera se juega a un ritmo que no deja actuar'
  );
});

test('S89: toda ventana de enlace finita queda abierta al menos 15 s reales a ×1', () => {
  const cortas = [];
  for (const orbit of orbits) {
    const spec = orbit.comms || {};
    if (spec.continuous) continue;
    const horas = windowHours(spec);
    const segundos = ((time.DAY_MS / 1000) * horas) / HOURS_PER_DAY;
    if (segundos < MIN_WINDOW_REAL_SECONDS) {
      cortas.push(`${orbit.id}: ${segundos.toFixed(2)} s (ventana de ${horas} h de misión)`);
    }
  }
  assert.deepEqual(cortas, [], `ventanas demasiado cortas para actuar: ${cortas.join(' · ')}`);
});

test('S89: la ventana se mide en horas de misión, no en minutos', () => {
  const enMinutos = orbits
    .filter((orbit) => {
      const spec = orbit.comms || {};
      return !spec.continuous && !isFinite(spec.windowHours);
    })
    .map((orbit) => orbit.id);
  assert.deepEqual(
    enMinutos,
    [],
    `órbitas sin \`windowHours\`, así que su duración no se puede razonar junto al reloj: ${enMinutos.join(', ')}`
  );
});

test('S87: la lectura pausa el reloj y la decisión lo corre a ×1, sin importar la velocidad elegida', () => {
  assert.equal(typeof time.setLayers, 'function', 'falta la API de capas del reloj (S87)');
  const clock = time.createClock(90);
  time.setSpeed(clock, 8);

  time.setLayers(clock, { reading: true });
  assert.equal(time.advance(clock, 1000).deltaHours, 0, 'leer no puede costar días de misión');

  time.setLayers(clock, { reading: false, decision: true });
  const decision = time.advance(clock, time.DAY_MS);
  assert.equal(
    Math.round(decision.deltaHours),
    HOURS_PER_DAY,
    'con una decisión abierta el reloj corre a ×1: la presión es el juego'
  );

  time.setLayers(clock, { decision: false });
  const libre = time.advance(clock, time.DAY_MS);
  assert.equal(Math.round(libre.deltaHours), HOURS_PER_DAY * 8, 'sin capas manda la velocidad elegida');
});

test('S88: ninguna acción sustantiva cuesta cero tiempo de misión', () => {
  assert.ok(game.ACTION_HOURS, 'falta la tabla de costos de acción (S88)');
  const gratuitas = Object.entries(game.ACTION_HOURS)
    .filter(([nombre, horas]) => nombre !== 'finish' && !(Number(horas) > 0))
    .map(([nombre]) => nombre);
  assert.deepEqual(gratuitas, [], `acciones que no cuestan tiempo: ${gratuitas.join(', ')}`);

  const cubiertas = new Set(Object.keys(game.ACTION_HOURS));
  const faltantes = game.ACTION_TYPES.filter((tipo) => tipo !== 'finish' && !cubiertas.has(tipo));
  assert.deepEqual(faltantes, [], `acciones sin costo declarado: ${faltantes.join(', ')}`);
});

test('C-10: cada escenario y dificultad se puede cumplir dentro de la vida útil', () => {
  const dificultades = [
    { id: 'basic', days: 90 },
    { id: 'intermediate', days: 150 },
    { id: 'advanced', days: 200 }
  ];
  // El ritmo de datos vive en cada versión del instrumento, no en su raíz.
  const tasaMaxima = instruments.reduce((max, item) => {
    const versiones = item.versions || {};
    return Object.keys(versiones).reduce(
      (mejor, clave) => Math.max(mejor, versiones[clave].dataRate || 0),
      max
    );
  }, 0);
  const capacidad = 60; // `design.dataCapacity || 60` en js/core/game.js

  const imposibles = [];
  for (const scenario of scenarios) {
    const requerido = scenario.requiredData || 50;
    for (const dificultad of dificultades) {
      const viable = orbits.some((orbit) => {
        const spec = orbit.comms || {};
        const horasVentana = windowHours(spec);
        const ciclo = spec.continuous ? 0 : (spec.cycleHours || spec.cycleMinutes / 60 || 24);
        const porDia = spec.continuous ? 1 : HOURS_PER_DAY / Math.max(1, ciclo);
        const ancho = Math.min(1, (spec.bandwidthFactor === undefined ? 1 : spec.bandwidthFactor));
        // Capacidad de un enlace sano, sin desgaste, para medir el modelo y no la partida.
        const porVentana = ancho * horasVentana * 12;
        const transmitible = porDia * Math.min(porVentana, capacidad) * dificultad.days;
        const diasDeProduccion = requerido / Math.max(0.1, tasaMaxima);
        return transmitible >= requerido && diasDeProduccion <= dificultad.days;
      });
      if (!viable) {
        imposibles.push(`${scenario.id}/${dificultad.id}: ${requerido} datos en ${dificultad.days} días`);
      }
    }
  }
  assert.deepEqual(imposibles, [], `combinaciones que no se pueden cumplir: ${imposibles.join(' · ')}`);
});

test('C-2: el estado de la ventana se expresa en horas de misión', () => {
  const orbit = orbits.find((item) => !(item.comms || {}).continuous);
  const estado = comms.windowState({ orbit, hours: 0, antennaHealth: 100, commsHealth: 100 });
  assert.ok(
    isFinite(estado.windowHours) && isFinite(estado.cycleHours),
    'el estado de la ventana sigue hablando en minutos, así que no se puede componer con el reloj'
  );
});
