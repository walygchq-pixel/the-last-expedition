# The Last Expedition — hoja de implementación

Juego HTML de diseño y supervivencia de misiones espaciales, bilingüe EN/ES, sin servidor.
Fuente autorizada: hoja de requerimientos del usuario (150 requisitos, §1–§14). Este documento
es el contrato operativo: specs, contratos de módulo, tareas y bitácora.

## Specs

Índice fiel de requisitos. La numeración es la del documento del usuario y no se renombra.

**Generales (§2).** S1: `index.html` abre el juego sin servidor ni dependencia externa (RG-1).
S2: carpetas `js/ css/ data/` y submódulos `core/ mission/ world/ ui/ i18n/ storage/` (RG-2, T-2).
S3: ningún texto visible en el código; todo por claves (RG-3, I-3). S4: simulación separada del
render, probable sin DOM ni idioma (RG-4). S5: 60 FPS con 4 jugadores (RG-5). S6: gráficos
procedurales, sin assets (RG-6).

**Jugadores (§3).** S7: 1–4 jugadores locales (RG-7). S8: controles P1 WASD+E, P2 flechas+Enter,
P3 IJKL+Ñ, P4 numérico; mando opcional; reasignables (RG-8, S-14). S9: 5 roles con bonificaciones
(RG-9). S10: modo individual con penalización del 15 % (RG-10, S-6). S11: decisiones colectivas por
votación de 30 s; sin acuerdo, opción por defecto con −10 % en colaboración y eficiencia reducida
2 días (RG-11, S-5). S12: negociación de prioridades contrapuestas (RG-12).

**Diseño de misión (§4).** S13: objetivo primero, con requisitos mínimos (DM-1). S14: lista
verificable ✔/✘ durante el diseño (DM-2). S15: la nave incluye las familias que enumera DM-3
(estructura, energía con paneles y baterías, antena, ordenador, actitud, soporte vital —aire, agua,
alimentos y temperatura—, módulos habitables —cocina, mecánica, enfermería y mando— e instrumentos
científicos); DM-3 enumera, no cuenta grupos. S16: cada
componente con masa, consumo, coste, datos y fiabilidad, en versión simple y avanzada (DM-4).
S17: impacto inmediato en recursos al cambiar piezas (DM-5). S18: cada módulo registra su origen
(DM-6). S19: 6 instrumentos distintos con valor científico por objetivo y ritmo de datos propio
(DM-7). S20: la versión avanzada sube valor científico y también masa, energía, datos y coste, de
forma visible (DM-8). S21: 3 lanzadores con carga, coste y capacidad orbital distintas (DM-9).
S22: 4 órbitas explicadas en lenguaje sencillo: cobertura, oportunidades, comunicaciones, duración,
radiación (DM-10). S23: si masa u órbita no son compatibles con el lanzador, el lanzamiento se
bloquea y se explica el motivo y la corrección (DM-11). S24: 3 escenarios con objetivos distintos
(DM-12). S25: 3 dificultades Basic/Intermediate/Advanced con presupuesto 500/350/250 M€ y vidas
útiles 90/150/200 días (DM-13, S-10, S-11). S26: cada escenario admite ≥2 soluciones válidas con
rendimiento distinto (DM-14).

**Recursos (§5).** S27: panel en tiempo real con masa, potencia, presupuesto, datos, comunicaciones
y tiempo. S28: se indica el recurso más crítico del escenario (RN-1). S29: color **y** forma o icono
en cada indicador (RN-2, S-15).

**Viaje (§6).** S30: isométrico 3.ª persona con vista superior y cámara de encuadre compartido
(V-1). S31: cocina, mecánica, enfermería, mando, pasillos, dormitorios y esclusa navegables (V-2).
S32: 6–10 objetos por sala, hasta 12 en cocina y mecánica (V-3, S-3). S33: panel de acción con
consecuencia estimada (V-4). S34: inventario de 2 objetos (3 con mochila mejorada) e intercambio
entre jugadores (V-5, S-4). S35: sistemas con estado 0–100 % y fiabilidad decreciente (V-6).
S36: la degradación se ve en la nave: luz, temperatura, agua, enlace (V-7). S37: salud, estrés,
moral, sueño, hambre, sed e higiene opcional por jugador (V-8). S38: necesidades bajan con tiempo y
actividad; niveles críticos penalizan de forma progresiva hasta la pérdida del personaje (V-9).

**Consecuencias (§6.4).** S39: toda decisión importante entra en el libro de consecuencias con
disparador temporal o de evento (V-10…V-13). S40: canibalizar repara al instante, baja 15–25 puntos
la fiabilidad del donante y agenda una avería a 3–6 días o 5 eventos, con mensaje explicativo en
ambos idiomas (V-10, S-7). S41: frescura −2 %/día nominal y −8 %/día con nevera averiada; con
frescura < 30 % hay 35 % de enfermedad leve que aparece a 1–3 días; residuos que afectan al soporte
vital (V-11, S-8). S42: cada decisión explica **por qué** (V-13).

**Eventos (§6.5).** S43: tormenta solar, fallo de batería, fuga de presión, brote alimentario,
petición de datos, micrometeoritos, sobrecalentamiento, aislamiento y conflicto (V-14). S44: ≥2
respuestas con compensaciones, ninguna siempre óptima (V-15). S45: frecuencia e intensidad por
dificultad (V-16). S46: reloj de misión con aceleración ×1/×2/×4/×8, pausa para revisar
consecuencias, y fin por objetivo, vida útil, muerte de todos o nave inoperativa (V-17, V-18, S-1).

**Comunicaciones y datos (§7).** S47: datos con memoria limitada (C-1). S48: transmisión solo en
ventana según órbita y antena (C-2, S-9); la ventana se mide en **horas de misión**, no
en minutos, para que una ventana finita dure al menos 15 s reales a ×1 (S89). S49: priorizar datos por ventana; ancho de banda bajo
obliga a elegir (C-3). S50: los datos no transmitidos pierden valor científico (C-4).

**Puntuación (§8).** S51: puntaje por éxito, valor científico, eficiencia, decisiones, supervivencia
y colaboración (P-1). S52: informe de misión con resultado, desglose, recursos, decisiones clave y
consecuencias (P-2). S53: análisis posterior que explica en lenguaje sencillo las compensaciones
decisivas (P-3). S54: clasificación local por escenario y dificultad en `localStorage` (P-4).

**Modos (§9).** S55: campaña/escenario con evaluación (M-1). S56: sandbox sin restricciones (M-2).
S57: competitivo por turnos con informes exportables e importables (M-3, S-16). S58: cooperativo 1–4
(M-4).

**Guardado (§10).** S59: guardar y cargar diseños y partidas en `localStorage`, límite 5 MB con aviso
y sugerencia de exportar (G-1, S-17). S60: exportar e importar JSON con claves y valores, nunca texto
traducido (G-2, I-10). S61: comparador de dos diseños o informes (G-3).

**Educación y accesibilidad (§11).** S62: tutorial de diseño, compensaciones, comprobación de
lanzador, primera reparación y primera consecuencia diferida; solo en Basic y en la primera partida,
desactivable (E-1, S-18). S63: glosario accesible desde cualquier pantalla, con término en ambos
idiomas (E-2). S64: tooltips en cada componente, recurso y consecuencia (E-3). S65: explicaciones
breves sin conocimiento previo (E-4). S66: tamaño de texto 100/125/150 %, contraste alto, formas
además de color, menos animaciones, subtítulos (E-5, S-20).

**Técnicos (§12).** S67: HTML5, CSS3, JS ES2020+ y Canvas 2D, sin frameworks (T-1). S68: pruebas de
`core/`, `mission/` e `i18n/` en Node sin navegador (T-3). S69: comentarios en español, identificadores
en inglés (T-4).

**i18n (§13).** S70: `en` y `es` con paridad completa; inglés para claves, español para comentarios y
documentación (I-1). S71: cambio de idioma en vivo sin recargar, incluidos HUD, paneles, tooltips,
tutorial, glosario, informes, eventos y consecuencias (I-2). S72: claves únicas en
`data/locales/en.json` y `data/locales/es.json` (I-3). S73: una prueba falla si falta una clave en
cualquiera de los dos idiomas (I-4). S74: plantillas con marcadores nombrados; nunca concatenar
fragmentos (I-5). S75: singular, plural y variantes de género (I-6). S76: `Intl.NumberFormat` e
`Intl.DateTimeFormat`; unidades SI con nombre traducido (I-7). S77: idioma guardado → navegador →
inglés (I-8). S78: preferencia persistida (I-9). S79: escenarios, instrumentos, lanzadores, órbitas y
eventos referenciados por clave desde `data/*.json` (I-11). S80: fallback al inglés con advertencia
en consola, nunca una clave cruda en pantalla (I-12). S81: UTF-8 declarado y acentos correctos (I-13).
S82: los diseños toleran +30 % de longitud de texto (I-14). S83: pruebas de i18n en Node: paridad,
plantillas, fallback y formato (I-15).

**Suposiciones (§14).** S84: un día de misión dura **90 s reales a ×1** y la vida útil es
90/150/200 días según dificultad, con acciones que consumen tiempo de misión (C-10, S87–S89;
reemplaza la lectura literal de S-1, que pedía 10–20 s por día y 60–120 días de misión — ver
L17 para el motivo: dos requisitos razonables por separado resultaban incompatibles al
componerse). S85: mapa de 40 × 30 casillas con salas, pasillos y esclusa (S-2). S86: A* sobre cuadrícula,
sin colisión entre jugadores (S-19, T-2). Todas las suposiciones S-1…S-20 se documentan en el README.

**Tiempo y presión (§6, nuevo).** S87: el reloj tiene **tres ritmos** y la UI no los improvisa —
lectura (tutorial, glosario, ajustes, informe) **pausa**; decisión (radial de acción, respuesta a
evento, votación) **corre a ritmo de decisión, ×1 fijo**, porque la presión es el juego; movimiento
y espera corren a la velocidad elegida ×1/×2/×4/×8. Al abrirse una ventana de enlace el reloj baja
solo a ×1. S88: **toda acción sustantiva cuesta tiempo de misión** (comer 0,5 h · reparar 4 h ·
canibalizar 6 h · transmitir 1 h · servicio 2 h · dormir 8 h · cruzar la nave ~15 min); ninguna
acción sustantiva puede costar cero. S89: la **ventana de enlace se mide en horas de misión** (baja
4 h cada 24 h · media 8 h cada 48 h · alta continua · transferencia 12 h cada 96 h), de modo que una
ventana finita permanezca abierta al menos 15 s reales a ×1, y dos pruebas lo verifican: viabilidad
por escenario y dificultad, y ventana mínima por órbita.

**Decisiones de costo compuesto (§6.4, nuevo).** S90: toda acción sustantiva es **durativa** —
declara una duración en horas de misión, el reloj corre durante ella a la velocidad elegida y no se
puede pausar sin cancelarla, y los efectos se resuelven al final, con el mundo habiendo evolucionado
mientras tanto. Una acción fallida también cobra su tiempo. S91: **transmitir tarda** en proporción
al volumen y al ancho de banda; si la ventana se cierra a mitad del envío, lo enviado se conserva y
el resto queda a bordo sujeto a la capacidad de memoria (C-1), que puede perderlo. S92: el rol es
**destreza, no permiso** — el ingeniero repara en 2 h sin piezas; otro rol tarda 4 h y consume un
repuesto; sin rol adecuado ni repuesto sólo queda **canibalizar**, que repara al instante, baja 15–25
de fiabilidad al donante y agenda la avería a 3–6 días o 5 eventos (V-10). Sin dados en las manos del
jugador: el azar queda en las fallas de la nave, con semilla explícita (C-4).

## Contracts

Decisiones transversales congeladas antes de escribir código. Cualquier cambio acá reabre tareas.

**C-1. Sin servidor (RG-1 ⇒ sin ES modules).** Los `.js` son scripts clásicos con envoltorio
dual Node/navegador y namespace `GS`:

```js
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./dep.js'));
  else { var GS = global.GS = global.GS || {}; GS.core = GS.core || {}; GS.core.crew = factory(GS.core.rng); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (rng) { 'use strict'; /* … */ return api; });
```

Motivo: `<script type="module">` y `fetch()` de JSON fallan en `file://` por CORS, y RG-1 exige abrir
`index.html` sin servidor. Los tests requieren los mismos archivos con `require()`.

**C-2. Datos.** `data/**/*.json` es la fuente canónica. `tools/build-data.js` genera
`data/data-bundle.js` (un solo script clásico que registra todo en `GS.data`), que es lo que carga
`index.html`. Un test verifica que el bundle esté sincronizado con los JSON.

**C-3. Simulación sin texto.** `core/` y `mission/` nunca producen cadenas visibles: devuelven
códigos (`{code:'power.deficit', params:{need:12, have:8}}`) y la UI los traduce. RG-4 + I-3.

**C-4. Determinismo.** Toda aleatoriedad pasa por `GS.core.rng` con semilla explícita; ninguna llamada
directa a `Math.random()` en `core/`, `mission/` ni `world/`. Habilita tests y repetición de partidas.

**C-5. Estado serializable.** `game.getState()` devuelve JSON plano sin funciones ni referencias
circulares; guardar, exportar y el comparador operan sobre eso. Las claves de traducción viajan como
claves (I-10).

**C-6. Recurso crítico y accesibilidad.** `resources.evaluate()` devuelve por ítem
`{id, value, max, ratio, status:'ok'|'warn'|'critical', shape:'circle'|'triangle'|'square'|'diamond', icon}`
y `critical: <id>`. Forma fija por recurso: masa=square, potencia=triangle, presupuesto=diamond,
datos=circle, comunicaciones=diamond, tiempo=triangle. La UI no inventa formas.

**C-7. Contrato de la UI con la simulación.** La UI solo habla con `GS.core.game` (`createGame`,
`tick`, `getState`, `getActions`, `applyAction`, `getReport`) y con `GS.mission.design`
(`createDesign`, `setX`, `getRequirements`, `validateLaunch`). Nunca muta estado de simulación a mano.

**C-8. Claves i18n.** Namespaces: `app. menu. mode. diff. role. res. hud. part. instrument. launcher.
orbit. obj. scenario. event. cons. action. object. room. report. tutorial. glossary. settings. a11y.
save. compare. lb. unit. msg. err. sys. food.` Un test recorre `js/**` buscando `t('…')` y verifica
que cada clave exista en los dos idiomas.

**C-9. API mínima de módulos** (firmas congeladas; implementación libre dentro del contrato):

| Módulo | API |
| --- | --- |
| `i18n/index` | `createTranslator({dicts, locale, fallback})`, `t(key, params)`, `setLocale`, `formatNumber`, `formatDate`, `formatDuration`, `formatUnit`, `onChange`, `missingKeys` |
| `core/rng` | `createRng(seed)`, `hashSeed(str)`, `.next()`, `.int(a,b)`, `.pick(arr)`, `.chance(p)` |
| `core/resources` | `createResources(ctx)`, `evaluate(state)`, `spend(state, id, amount)`, `critical(state)` |
| `core/systems` | `createSystems(design)`, `get(state, id)`, `degrade(state, id, pts, cause)`, `repair(state, id, pts)`, `tick(state, dtDays, ctx)`, `effects(state)` |
| `core/crew` | `createCrew(players)`, `tick(state, dtDays, ctx)`, `apply(state, id, delta)`, `status(member)` |
| `core/food` | `createPantry(items)`, `tick(state, dtDays, ctx)`, `eat(state, memberId, itemId, rng)`, `contamination(state)` |
| `core/consequences` | `createLog()`, `schedule(log, entry)`, `advance(log, {days, events})`, `due(log)`, `resolve(log, id)`, `pending(log)` |
| `core/events` | `createEngine(difficulty)`, `roll(engine, ctx, rng)`, `options(event)`, `resolve(state, eventId, optionId)` |
| `core/data` | `createStore(capacity)`, `produce(store, instrumentId, amount)`, `transmit(store, ids)` (capacidad y pérdida) |
| `core/comms` | `windowState(ctx)`, `bandwidth(ctx)`, `canTransmit(ctx)` |
| `core/time` | `createClock(missionDays)`, `advance(clock, realMs)`, `setSpeed(clock, s)`, `isEclipse(clock)` |
| `core/scoring` | `score(state)`, `buildReport(state)`, `analyze(report)` |
| `core/game` | `createGame(cfg)`, `tick(game, realMs)`, `getState(game)`, `getActions(game, ctx)`, `applyAction(game, action)`, `endGame(game)` |
| `mission/catalog` | `parts()`, `instruments()`, `launchers()`, `orbits()`, `objectives()`, `scenarios()`, `events()` (leen `GS.data`) |
| `mission/design` | `createDesign(cfg)`, `addPart`, `removePart`, `setLauncher`, `setOrbit`, `totals`, `getRequirements`, `liveImpact`, `validateLaunch` |
| `world/shipMap` | `build(design)` → `{grid, rooms, doors, spawn, objects}` |
| `world/pathfinding` | `findPath(grid, from, to)`, `walkable(grid, cell)` |
| `world/players` | `create(state, roles)`, `move(players, input, dt, grid)`, `give(from, to, itemId)` |
| `world/renderer` | `render(ctx2d, {map, state, camera, a11y})` |
| `world/input` | `createInput(bindings)`, `poll(input)`, `bind(input, playerId, action, code)`, `gamepad()` |
| `storage/saves` | `saveGame(state)`, `loadGame(id)`, `list()`, `remove(id)` |
| `storage/transfer` | `exportJson(kind, payload)`, `importJson(text)`, `compare(a, b)` |
| `storage/leaderboard` | `add(entry)`, `list(scenarioId, difficulty)` |
| `storage/prefs` | `get()`, `set(patch)` (idioma, binds, accesibilidad) |

**C-10. Tres ritmos de tiempo.** El reloj de misión tiene tres regímenes y la UI no los
improvisa: (a) *lectura* — tutorial, glosario, ajustes e informe **pausan** el reloj; (b) *decisión*
— radial de acción, respuesta a evento y votación **corren** el reloj a ritmo de decisión (×1 fijo,
ignorando la velocidad elegida), porque la presión de decidir es el corazón del proyecto; (c)
*movimiento y espera* — corren a la velocidad elegida. Al abrirse una ventana de enlace el reloj
baja solo a ×1, porque ése es el momento en que la decisión importa. Motivo: con 15 s por día y
ventanas de 10–60 minutos de misión, una ventana duraba **0,10–0,62 s reales** — inusable — y a ×8
un solo cuadro de render avanzaba 12,8 minutos de misión, más que la ventana entera. Pausar todo al
decidir eliminaría la tensión; no pausar nada la hacía injugable. Tres ritmos resuelven las dos
cosas a la vez.

**C-11. Decisiones de costo compuesto.** Ninguna acción sustantiva se resuelve en el mismo instante
en que se elige: declara una duración y el mundo sigue viviendo durante ella. Esa demora **es** la
mecánica — el soporte vital se degrada mientras transmitís, la ventana puede cerrarse a mitad de la
transmisión, y el intento fallido cobra igual su tiempo. La habilidad del rol se expresa en **tiempo
y piezas**, nunca en probabilidad de éxito: el jugador tiene que poder planificar y equivocarse por
su decisión, no por una tirada. El azar vive en la nave que falla mientras esperás, con semilla
explícita (C-4). Tres guardas lo sostienen: una acción en curso no se pausa sin cancelarse; una
ventana puede cerrarse a mitad de una transmisión y lo que sobra se pierde según C-1; y las
duraciones de acción deben ser del mismo orden de magnitud que las ventanas de enlace y que el tiempo
hasta la falla, o el dilema es decorativo.

## Tasks

| ID | Requisitos | Ruta | Estado |
| --- | --- | --- | --- |
| T1 | S1–S6, C-1–C-3, S69: scaffold, repo, pipeline de datos | parent | hecho |
| T2 | S70–S83: `js/i18n/*` + locales base + pruebas | parent | hecho |
| T3 | S27–S54: `js/core/*` (rng, recursos, sistemas, tripulación, comida, consecuencias, eventos, efectos, datos, comms, tiempo, puntaje, game) | parent | hecho |
| T4 | S13–S26: `js/mission/{catalog,design}.js` | parent | hecho |
| T12 | S33 (V-4): la tecla de interactuar no ejecutaba ninguna acción; sólo cambiaba el jugador seleccionado. Afecta a los cuatro jugadores. | worker | hecho |
| T11 | S21–S26, S43–S45, S84: `data/{launchers,orbits,objectives,scenarios,food,events}.json` + claves EN/ES + `tests/mission.test.js` | worker | hecho |
| T5 | S59–S61: `js/storage/*` + `tests/storage.test.js` | parent | hecho |
| T6 | S7–S12, S30–S34, S86: `js/world/*` + `data/{shipLayout,objects}.json` + `tests/world.test.js` | worker | hecho |
| T7 | S4, S55–S58, S62–S66, S29, S82: `js/ui/*`, `css/*` | worker | hecho |
| T8 | integración `index.html`, `data/data-bundle.js`, `main.js` | parent | hecho |
| T9 | S68, C-8, C-2: suite completa + cobertura de claves + smoke en Chrome (`tools/smoke.js`) | parent | hecho |
| T10 | README con §14 documentada | parent | hecho |
| T13 | S69–S70 (edición bilingüe): `README.md` pasa a inglés como cara del repositorio y el español queda en `README.es.md` con enlaces cruzados | parent | hecho |
| T14 | S69–S70: `REQUIREMENTS.md` en inglés como espejo de `REQUISITOS.md`, con enlaces cruzados y con el mismo destino de trazabilidad | parent | hecho |
| T15 | S69–S70: `tests/docs-parity.test.js` falla si las dos ediciones divergen en esqueleto de secciones o cifras declaradas, y corrige el «83 / 95 pruebas» del README | parent | hecho |
| T16 | S69/T-4: comentarios en inglés en `js/core` (game, scoring, resources, rng, time, datastore) | worker | hecho |
| T17 | S69/T-4: comentarios en inglés en `js/core` (systems, crew, consequences, food, effects, events, comms) | worker | hecho |
| T18 | S69/T-4: comentarios en inglés en `js/world` (renderer, shipMap, pathfinding, world) | worker | hecho |
| T19 | S69/T-4: comentarios en inglés en `js/world` (players, objects, input) | worker | hecho |
| T20 | S69/T-4: comentarios en inglés en `js/ui` (travelScreen, tutorial, shell) | worker | hecho |
| T21 | S69/T-4: comentarios en inglés en `js/ui` (designScreen, settingsScreen, reportScreen) + `js/mission` + `js/main.js` | worker | hecho |
| T22 | S69/T-4: comentarios en inglés en `js/storage` + `js/i18n` | worker | hecho |
| T23 | S69/T-4: comentarios en inglés en `tools` + `css` | worker | hecho |
| T24 | DM-3/S15: la spec deja de contar grupos y cita la enumeración del requisito; la trazabilidad documenta el mapeo familia → subsistema en las dos ediciones | parent | hecho |
| T25 | C-10, S84, S87–S89: contrato del modelo de tiempo en este documento y en las dos ediciones de la trazabilidad | parent | hecho |
| T26 | S87–S89: `js/core/time.js` (día de 90 s), `js/core/game.js` (costos de acción, capas del reloj, ritmo de decisión), `js/core/comms.js` + `data/orbits.json` (ventanas en horas), con las guardas nuevas en rojo primero | parent | hecho |
| T27 | S87, S89: capa de lectura conectada (diálogos y llamadas del tutorial congelan el reloj) y HUD del enlace en horas de misión. El costo de tiempo en el radial de objetos queda para T29, cuando las acciones del mundo cobren su tiempo | parent | hecho |
| T28 | S84, S87–S89: ajuste fino de los números jugando y actualización de la fila de evidencia en la trazabilidad | parent | pendiente |
| T29 | S90, C-11: acciones durativas en el núcleo — el tiempo se cobra antes de resolver, el mundo evoluciona durante la acción, el intento fallido paga y cada acción declara sus horas | parent | hecho |
| T32 | S88, S90: las acciones de `world/objects` cobran tiempo por el mismo camino, con su duración en `data/objects.json`, y el costo se ve en el radial y en el dock | parent | hecho |
| T30 | S91, C-11: transmisión parcial — duración según volumen y ancho de banda, corte por cierre de ventana y pérdida sujeta a C-1 | parent | hecho |
| T31 | S92, C-11: rol como destreza — ingeniero 2 h sin piezas, otro rol 4 h con repuesto, sin repuesto sólo canibalización; sin dados | parent | hecho |
| T33 | S92: la misma destreza en las acciones de `world/objects` (hoy cobran la tarifa sin rol) y la posibilidad de reponer piezas | parent | pendiente |

## Log

- **L1 (pedido original).** «# Hoja de requerimientos: proyecto "The Last Expedition" … Juego HTML de
  diseño y supervivencia de misiones espaciales, con interfaz bilingüe inglés-español …
  **Instrucción para el agente de codificación:** Inicializa un proyecto de videojuego que funcione
  completamente en el navegador, sin instalación ni servidor. Implementa las funciones descritas en
  este documento, en el orden de las fases indicadas. Todo el texto visible debe existir en **inglés
  (idioma principal de referencia)** y **español**, intercambiables en tiempo real desde el panel de
  configuración. Cuando un requisito sea ambiguo, aplica la suposición indicada en la sección 14 y
  documéntala en el README.» Índice completo de requisitos en §Specs de este documento.
- **L2 (usuario).** «te pego el 13 y el 14 que faltan» + §13 (I-1…I-15) y §14 (S-1…S-20) literales.
  Correcciones clave: comentarios y documentación en **español**, claves y código en **inglés**;
  presupuesto 500/350/250 M€; 30 s de votación con −10 % de colaboración; frescura −2 %/−8 % por día;
  35 % de enfermedad bajo 30 % de frescura; canibalización −15…−25 de fiabilidad y avería a 3–6 días
  o 5 eventos.
- **L3 (usuario).** «git init + rama + commits por unidad». Repo creado en `main`; trabajo en
  `feat/the-last-expedition`; sin push ni PR.

- **L4 (cierre).** Implementación terminada y verificada: **83 pruebas** de Node en
  verde y `node tools/smoke.js` sin problemas (carga desde `file://`, flujo
  diseño → lanzamiento → viaje con canvas, cambio de idioma en vivo, sin
  excepciones, sin claves crudas y sin desborde horizontal).
  Commits por unidad en `feat/the-last-expedition` (11 commits, `main` queda en el
  andamiaje inicial). El corte por unidad de trabajo no sigue el tamaño ideal de
  ~400 líneas: el contenido del juego (datos + locales) y la interfaz entraron
  como unidades completas, porque ya venían terminadas al autorizar el commit y
  partirlas habría dejado commits que no arrancan.
- **L5 (revisión nativa, rebanada core).** `gentle_review` sobre `719de3b..9e89c6e`
  (lente `review-reliability`, tier medium, 3.783 líneas) levantó dos hallazgos
  CRITICAL confirmados por el refutador como propios del candidato:
  *R3-RNGSTATE* (el estado guardado serializaba la semilla en caché, así que
  guardar después de comer, canibalizar o votar en solitario rebobinaba el
  generador al restaurar) y *R3-VOTE-PENALTY* (la penalización de S-5 agendaba una
  bandera que ningún código leía ni limpiaba, así que la eficiencia reducida de 2
  días nunca ocurría). Corrección acotada en `15dad45`, con dos pruebas nuevas que
  fallan sin el arreglo y pasan con él; propagada a `feat/the-last-expedition`.
  Suite completa: **85 pruebas en verde**.
- **L6 (hallazgos consultivos del revisor).** La revisión aprobada dejó tres
  hallazgos WARNING no bloqueantes que se corrigieron igual, como trabajo
  posterior y con prueba de regresión cada uno:
  *R3-CREW-DEATH* (un efecto `crewCondition` bajaba la salud a cero sin marcar al
  tripulante como perdido, así que el conteo de vivos lo seguía sumando),
  *R3-RESTORE-COOLDOWN* (un evento pendiente al guardar perdía su enfriamiento al
  restaurar) y *R3-TICK-PENDING* (un tick largo seguía simulando y sorteando
  eventos después del primero, con el reloj por delante de la simulación).
  El reloj ahora avanza subpaso a subpaso. Suite completa: **88 pruebas**.
- **L7 (cadena de revisión nativa).** Slices revisados y **aprobados**, cada uno con
  su linaje y su recibo quemado (`gentle-ai.review-acknowledged/v1`):
  `core` (`review-782ad290cdb701c8`, 2 correcciones), `mission`
  (`review-e8ac91c0b8def597`, 1 corrección), `data` del mundo
  (`review-712a74b32f5f070e`) y `world` (`review-0f9fb2634e80a8c9`), `storage`
  (`review-33be7043f529810a`, 1 corrección). Cada rebanada se partió hasta entrar
  en el presupuesto del revisor: el candidato completo (22.733 líneas) y el commit
  de mundo entero (4.757) se detuvieron con `lens_context_budget_exceeded`.
  Total: 12 ejecuciones de modelo (revisor, refutador y validador), ~505k tokens,
  ~0,18 USD. Suite: **93 pruebas** en verde y humo en Chrome sin problemas.
  Pendientes de revisión: la interfaz (`32df2dc`, ~5.6k líneas) y el contenido
  inicial de datos (`2ab63b4`), ambos por encima del presupuesto sin partir.

- **L8 (cierre de la cadena).** Se partieron las dos rebanadas que faltaban. La
  interfaz quedó en tres commits (shell, pantallas de diseño y viaje, informe y
  ajustes) y el contenido inicial en cuatro (catálogos, objetivos/escenarios/
  despensa, eventos, y cada diccionario por separado). Los siete commits nuevos
  dieron `reviewDue: false` en ASSESS (`nativeRisk: medium`, `under_budget`): el
  proveedor no exige revisión para ellos.
  Sí exigió revisión la rebanada de arneses (`tools/smoke.js` + cobertura de
  claves), que era la que había disparado el riesgo alto del candidato completo
  por lanzar un proceso de shell. Se revisó con **cuatro lentes** dos veces (una
  vez la versión original y otra la corregida) y dejó dos CRITICAL más:
  *R3-001* (`parseArgs` ignoraba en silencio los argumentos desconocidos, así que
  un flag mal escrito hacía correr el humo contra el destino por defecto y podía
  informar éxito) y *R4-001* (el target se navegaba antes de habilitar `Runtime`,
  así que las excepciones del arranque no se veían).
  Total de la cadena: **8 transacciones aprobadas**, 25 ejecuciones de modelo,
  ~820k tokens, ~0,31 USD. Suite: **95 pruebas** en verde y humo sin problemas.

- **L9 (reporte del humano).** «encontre un error muy notable que es que con el jugador 1
  no puedo interactuar con nada esto con la tecla E, no se si pase con el resto de
  jugadores». Reproducido por lectura: `js/ui/travelScreen.js` consume el flanco de
  `interact` sólo para fijar `runtime.selected`; nunca busca el objeto cercano ni
  ejecuta la acción, así que la tecla no hace nada con ninguno de los cuatro
  jugadores y la interacción queda únicamente en los botones del panel.
  Arreglado en `js/ui/travelScreen.js`: el flanco ahora busca el objeto al alcance
  del jugador que pulsó, ejecuta la acción si es única y abre una capa modal con
  etiqueta y consecuencia estimada si hay varias; sin objeto, avisa. El humo
  despacha un `keydown` real de `KeyE` en el viaje y exige una reacción.

- **L11 (rediseño implementado).** Se implementaron las dos direcciones elegidas y el
  tutorial nuevo. Viaje: visor a pantalla completa, HUD flotante por bordes (reloj y
  velocidades, tira de tripulación, cintas de objetivo/enlace/instrumentos, gauges de
  sistemas sin cifras, recursos, dock inferior con inventario y acciones, cinta de
  consecuencias), radial de acciones junto al objeto y **23 siluetas isométricas de
  tres caras** dibujadas en Canvas 2D para los 60 objetos. Diseño de misión: chasis
  único con biseles y tornillos, cabecera de instrumentación, tres columnas y franja
  de permiso de despegue con sello y botón integrado. Tutorial: pasos por pantalla
  (`data/tutorial.json` con `screen`, `target`, `place`), llamada anclada al control,
  contorno sobre el objetivo, «Entendido» / «Después» / «No mostrar más», y salto
  automático al primer paso pendiente de la pantalla activa (ya no queda «paso 1 de 5»
  encima del viaje). El dock inferior se ancla a la ventana y reparte sus secciones en
  columnas para que las acciones no queden dentro de un scroll.
  Suite: **95 pruebas** en verde y humo sin problemas.

- **L12 (cambio de idioma de la documentación).** Pedido del humano: «este repositorio
  está destinado para que lo pueda revisar y ver y probar una institución, en este caso
  la NASA … la documentación actualmente está en español, pero como va a ser visto por
  una institución internacional, supongo que la mejor práctica sería cambiar toda la
  documentación a inglés». Decisión del humano: no se reemplaza el español, se **agrega**
  la edición inglesa; «de cara al repositorio debe estar la versión en inglés ya que es
  lo que primero se va a leer», pero el lector puede elegir idioma. Por lo tanto la regla
  S69/S70 no se deroga: el español sigue siendo la documentación normativa y el inglés es
  la edición de cara al repositorio, con obligación de estar sincronizada. `REQUISITOS.md`
  conserva íntegro su contenido normativo (las 150 filas de trazabilidad no cambian); lo único
  que se le agrega es el banner con el enlace a la edición inglesa, el `T-3` pasa de «95
  pruebas» a `npm test` y el puntero de §14 apunta a `README.es.md`. Los comentarios del código quedan en español por
  ahora (decisión explícita del humano: «vamos a dejar los comentarios en español puesto
  que son muchos cambios»); su traducción por módulos queda como trabajo posterior.
  Bitácora (`odd/tasks/`) y `design/system.md` se quedan en español por decisión del
  humano, y el README los declara artefactos internos de proceso.
  Motivo del candado: el README ya declaraba «95 pruebas» en la cabecera y «83 pruebas»
  en «Verificación»; una copia que envejece es peor que no tenerla, así que la paridad
  pasa a ser una prueba más, como la de claves i18n y la del bundle de datos.
  Entrega: rama `docs/english-edition`, dos rebanadas. `65b86db` documentación (547
  inserciones / 142 borrados: espejo 1:1 de prosa, se revisa leyendo una edición contra la
  otra, no línea por línea). `47dc2cc` la guarda (`tests/docs-parity.test.js`, 135 líneas).
  Prueba de que la guarda muerde: al quitar una fila de la tabla S-n y reintroducir una cifra
  de pruebas en la edición española fallan 3 de sus 5 casos; restaurada, los 5 pasan.
  Suite: **100 pruebas** en verde. Sin push ni PR (decisión del humano).

- **L13 (código de los hallazgos de L12).** La revisión de L12 aprobó y dejó seis hallazgos
  consultivos; el humano autorizó corregirlos antes de subir la rama. Corregidos en
  `5470283`, con prueba de mutación para cada guarda nueva:
  *R2-002/R3-002* — el comparador de decisiones solo veía tokens en negrita, así que el par de
  requisitos comparaba dos arreglos vacíos y pasaba siempre; ahora captura cualquier cita, en
  negrita o en texto plano, y un par que no cita nada falla de forma explícita.
  *R3-003* — el archivo prometía verificar el orden de secciones y solo contaba cantidad y
  filas de tabla; como los títulos están traducidos, el orden viaja ahora en una marca
  explícita `<!-- section: id -->` presente en las dos ediciones.
  *R2-001* — la bitácora afirmaba que `REQUISITOS.md` no se había tocado mientras el mismo
  candidato lo tocaba; ahora dice qué se le agregó.
  *R3-001/R2-003* — las dos ediciones del README decían que el log llegaba a L1–L11 cuando el
  mismo candidato agregaba L12; ahora dicen L1–L12.
  *R2-003* — la regla de comentarios en español citaba §13/I-1 en lugar de §12/T-4.
  Mutaciones probadas en rojo: intercambiar dos bloques de sección en la edición española,
  borrar una marca, quitar una cita `D-1` solo del inglés y vaciar todas las citas de un par.
  Cada una hace fallar su caso y ningún otro; restaurado el archivo, verde.
  Suite: **101 pruebas** en verde. ASSESS del rebanada: `nativeRisk: medium`,
  `reviewDue: false` (`under_budget`), así que el proveedor no exige otra revisión.

- **L14 (comentarios del código al inglés).** El humano pidió seguir con los comentarios y
  propuso repartirlos en varios subagentes «ya que este es solo traducir nada que realmente
  afecte al código». Decisión: sí se reparte, porque son unidades independientes con
  superficies disjuntas, pero con una corrección al razonamiento: una traducción descuidada no
  rompe el código, **lo vuelve mentiroso**, y ninguna prueba detecta prosa falsa. Por eso cada
  rebanada se acepta solo si (a) la suite sigue verde y (b) una auditoría de `git diff -U0`
  demuestra que toda línea tocada es un comentario; cualquier línea de código en el diff se
  rechaza. Además cada worker informa qué comentarios describen contratos (C-1…C-9) y cómo los
  tradujo, porque ahí es donde una paráfrasis inventa una promesa. Regla de convivencia: los
  comentarios de `data/locales/*.json`, las claves i18n y los identificadores no se tocan; el
  producto sigue bilingüe (esto es documentación interna, no UI).
  Reparto medido: 1.214 líneas de comentario en 43 archivos, ocho rebanadas de ~150.

- **L15 (comentarios del código en inglés).** Ocho rebanadas en paralelo sobre `docs/english-comments`,
  una por módulo y con superficies disjuntas: `core` A y B, `world` A y B, `ui` A y B, `storage`+`i18n`,
  `tools`+`css`. Total: **1.214 líneas de comentario en 43 archivos**. Suite **101/101** en verde
  después de cada rebanada y del conjunto.
  *La auditoría fue el defecto, no el trabajo.* El filtro que repartí (`git diff | grep -v` línea que
  empieza con marcador de comentario) no puede ser vacío en dos casos legítimos: comentarios al final
  de una línea de código (`var MAX_STEP = 0.25; // …`, prefijo de código idéntico) y bloques CSS con
  continuación sin `*`. Dos workers devolvieron `partial` en vez de forzar el verde, y probaron
  identidad de código quitando comentarios y comparando bytes. Se reemplazó el método: un verificador
  que borra comentarios respetando cadenas —lo que está dentro de un template literal no es comentario—
  y compara el código de `HEAD` contra el del árbol. Resultado: **44 archivos, 0 con código alterado**.
  Omisiones deliberadas: los comentarios en español dentro del template `String.raw` de
  `tools/smoke.js` (son contenido de un string, no comentarios del archivo) y los literales de consola
  en español (`js/i18n/index.js`, `js/main.js`), que son comportamiento y no documentación.
  Hallazgo preexistente que la traducción dejó a la vista: el comentario de `js/ui/designScreen.js`
  dice «12 grupos de piezas» y `data/parts.json` tiene 12, mientras S15/DM-3 declara nueve. Se tradujo
  como estaba: es una discrepancia de spec, no de idioma.

- **L16 (DM-3, la discrepancia que no era del producto).** El humano recuperó el documento
  original (`documento-origial.md`, **fuera del repo a propósito**: es histórico y va a quedar
  obsoleto a medida que los requisitos cambien, así que no se versiona). DM-3 dice «La nave
  incluye: …» y enumera; **no dice «nueve grupos» en ninguna parte**. La palabra «nueve» la puso
  el índice de esta spec al contar las familias, así que la spec afirmaba algo que el requisito
  nunca dijo, y el mapa de trazabilidad lo delataba con un «(12 grupos)» sin explicación.
  Verificado contra el dato: las doce filas de `data/parts.json` cubren las familias de DM-3, con
  dos de ellas materializadas como sus subsistemas (`life_support` + `thermal`; `galley`,
  `engineering`, `medbay`, `command`) porque DM-6 pide origen por módulo (canibalización) y V-7
  pide ver la degradación de temperatura y agua en la nave. Los instrumentos quedan fuera de
  `parts.json` porque el propio documento los separa (§4.2 componentes, §4.3 instrumentos) y
  DM-7/DM-8 les dan otra forma. DM-7 se cumple exacto: `camera`, `spectrometer`, `radar`,
  `seismometer`, `magnetometer`, `particle_detector`.
  Corregido: S15 cita la enumeración en lugar de contar, y las dos ediciones de la trazabilidad
  llevan la fila «DM-3 · mapeo». No se tocó ninguna otra fila. De paso se corrigieron los estados
  de T16–T23, que habían quedado en «pendiente» por un reemplazo que no se aplicó: el trabajo
  estaba hecho y revisado (L15 y los ocho linajes), y la tabla mentía.

- **L17 (modelo de tiempo: tres ritmos).** El humano reportó que «los días pasan demasiado rápido y a
  veces no hay días suficientes para cumplir las misiones», y eligió atacar el modelo de tiempo
  primero. Diagnóstico medido, no supuesto: los datos sólo cuentan si se **transmiten**
  (`objectives.js`), transmitir exige estar dentro de la ventana, y con 15 s por día una ventana de
  10–60 minutos de misión dura **0,10–0,62 s reales**; a ×8 un cuadro de render avanza 12,8 min de
  misión, más que la ventana entera, así que podía abrirse y cerrarse entre dos repintados. Encima,
  **ninguna acción costaba tiempo de misión** y **nada pausaba el reloj**: leer el tutorial o votar
  consumía días.
  Decisión del humano: 90 s por día a ×1, y **conservar la filosofía de decisiones bajo presión**
  («la idea original del proyecto debería seguir presente»), con la objeción correcta de que pausar
  todo en cada decisión mataría la tensión.
  Diseño acordado (C-10): tres ritmos — lectura pausa, decisión corre a ×1 fijo, movimiento y espera
  a la velocidad elegida — más descenso automático a ×1 al abrirse una ventana, y costo en horas de
  misión para toda acción sustantiva. Con 90 s por día, una ventana de 4 h queda abierta 15 s reales,
  que es tiempo de decidir y no de dudar.
  También se quitó de la cabecera de la trazabilidad la cifra «150 requisitos»: el documento original
  enumera **105** identificadores y la hoja tiene **82 filas** (varias agrupan dos). Era el tercer
  número publicado sin contar; la cabecera ya no publica ninguno.
  Rebanadas: T25 contrato (esta entrada), T26 núcleo con las dos pruebas nuevas en rojo primero, T27
  UI, T28 ajuste jugando.

- **L18 (decisiones de costo compuesto).** El humano propuso que el dominó sea general: reparar el
  soporte vital cuesta tiempo y durante ese tiempo el sistema sigue degradándose; transmitir tarda y
  la ventana puede cerrarse a mitad, y lo no enviado se pierde por memoria limitada; y el rol
  («científico, ingeniero…») debería dar más posibilidades de reparar sin consumir pieza.
  Verificado contra el código: el dominó ya tiene columna vertebral (la degradación se propaga por
  `systems.effects()`, el soporte vital mata despacio por V-8/V-9, canibalizar ya es la opción
  garantizada y dañina de V-10, y la memoria limitada de C-1 ya pierde lo que no entra). Lo que
  faltaba: **toda acción se resuelve al instante y ninguna cuesta tiempo**, `doTransmit` manda de una
  vez sin comparar con el tiempo que queda de ventana, y el rol es un **permiso** (`objects.js:180`),
  no una destreza.
  Discusión de diseño: el humano planteaba probabilidad de éxito; se acordó **tiempo y piezas, sin
  dados** — con dados el jugador no decide, lo roba la tirada, y eso contradice la filosofía de
  decisiones que el proyecto quiere transmitir. Azar sólo en las fallas de la nave, con semilla
  (C-4). Corolario numérico que hace tangible el dilema con los números ya elegidos: con 90 s por
  día, una hora de misión son 3,75 s reales, así que una reparación de 4 h cuesta 15 s y una ventana
  de órbita baja está abierta exactamente 15 s — reparar te come la ventana.
  Escrito: C-11 y S90–S92. Rebanadas nuevas: T29 acciones durativas, T30 transmisión parcial, T31 rol
  como destreza, en ese orden después de T26.
