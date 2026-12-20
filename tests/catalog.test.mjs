/**
 * Catálogo enriquecido: ids estables, plantillas resolubles y atribución MoveKit.
 * Corre con: node tests/catalog.test.mjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EXERCISE_CATALOG, CATALOG_BY_NAME, findCatalogExercise } from '../js/data/catalog.js';
import { ROUTINE_TEMPLATES, buildAlphaHomeDays } from '../js/data/templates.js';
import { MOVEKIT_ATTRIBUTION, MOVEKIT_HOME } from '../js/data/movekit.js';
import { weeklyMuscleVolume, suggestMuscleSwaps } from '../js/engine/muscles.js';
import { normalizeState } from '../js/state.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];

function check(name, fn) {
  try {
    fn();
    console.log('ok  ', name);
  } catch (err) {
    failures.push(name);
    console.error('FAIL', name);
    console.error(err);
  }
}

const ORIGINAL_IDS = [
  'incline_press', 'flat_press', 'decline_press', 'incline_fly', 'decline_fly',
  'band_fly', 'pushup', 'pullup', 'chinup', 'chest_row', 'one_arm_row',
  'overhead_press', 'lateral_raise', 'face_pull', 'rear_delt', 'bulgarian',
  'goblet_squat', 'rdl', 'hip_thrust', 'glute_bridge', 'leg_curl_band',
  'lunge_rotation', 'incline_curl', 'hammer_curl', 'french_press', 'band_tricep',
  'overhead_tricep', 'tricep_kickback', 'decline_french_press', 'decline_crunch',
  'db_pullover', 'band_pulldown', 'band_row', 'band_face_pull_free', 'front_plank',
  'side_plank', 'pallof_press', 'calf_raise_stand', 'calf_raise_seated',
  'bench_dip', 'chain_curl', 'walking_lunge', 'farmer_carry', 'bear_crawl',
  'scapular_hang', 'band_dislocation'
];

const ORIGINAL_NAMES = {
  incline_press: 'Press Inclinado con Mancuernas',
  flat_press: 'Press Plano con Mancuernas',
  pullup: 'Dominadas Pronas/Neutras en Barra',
  goblet_squat: 'Sentadilla Goblet Talones Elevados',
  rdl: 'Peso Muerto Rumano con Mancuernas',
  hip_thrust: 'Hip Thrust en Banco con Mancuernas',
  chain_curl: 'Curl con Cadena Ligera'
};

check('ids y nombres originales siguen estables', () => {
  const byId = new Map(EXERCISE_CATALOG.map((item) => [item.id, item]));
  for (const id of ORIGINAL_IDS) {
    assert.ok(byId.has(id), `falta id ${id}`);
  }
  for (const [id, name] of Object.entries(ORIGINAL_NAMES)) {
    assert.equal(byId.get(id).name, name);
  }
  const ids = EXERCISE_CATALOG.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

check('cada ejercicio de plantilla resuelve en el catálogo', () => {
  const contexts = [
    {},
    { equipment: { hasBench: true, hasDeclineBench: true, hasBands: true, bandCount: 4, maxDumbbellKg: 24, hasPullupBar: true } },
    { equipment: { hasBench: true, hasDeclineBench: false, hasBands: true, bandCount: 2, maxDumbbellKg: 20, hasPullupBar: false } },
    { space: { hasHallway: true } }
  ];
  const names = new Set();
  for (const tpl of ROUTINE_TEMPLATES) {
    for (const ctx of contexts) {
      for (const day of tpl.build(ctx)) {
        for (const ex of day.exercises || []) names.add(ex.name);
        for (const w of day.warmup || []) names.add(w.name);
      }
    }
  }
  for (const day of buildAlphaHomeDays()) {
    for (const ex of day.exercises) names.add(ex.name);
  }
  for (const name of names) {
    const cat = CATALOG_BY_NAME.get(String(name).toLowerCase());
    if (!cat) {
      // Algunos calentamientos son texto libre y se resuelven por guía, no por nombre exacto.
      const warmupOnly = /pull-apart|bombeo|muñeca|aproximaci|círculo|circulo|rotación|rotacion|sentadilla al aire|zancada con rotación|bisagra|puente de glúteo/i.test(name);
      assert.ok(warmupOnly, `plantilla sin catálogo: ${name}`);
    }
  }
  for (const day of buildAlphaHomeDays()) {
    for (const ex of day.exercises) {
      assert.ok(findCatalogExercise(ex.name), ex.name);
    }
  }
});

check('enriquecimiento MoveKit y ejercicios nuevos de casa', () => {
  const incline = findCatalogExercise('Press Inclinado con Mancuernas');
  assert.equal(incline.movekitSlug, 'dumbbell-incline-bench-press');
  assert.ok(incline.primaryMuscles.includes('Chest'));
  assert.ok(incline.aliases.some((a) => /press de banca inclinado/i.test(a)));
  assert.ok(incline.movementPattern.includes('Push'));
  assert.equal(typeof incline.met, 'number');

  const floor = findCatalogExercise('Press en Suelo con Mancuernas');
  assert.ok(floor);
  assert.equal(floor.needs.bench, false);
  assert.equal(floor.needs.dumbbell, true);

  const assisted = findCatalogExercise('Dominadas Asistidas con Banda');
  assert.equal(assisted.needs.bar, true);
  assert.equal(assisted.needs.bands, true);

  const names = EXERCISE_CATALOG.map((i) => i.name.toLowerCase()).join(' | ');
  assert.equal(/muscle[\s-]?up/.test(names), false);
  assert.ok(EXERCISE_CATALOG.length > ORIGINAL_IDS.length);
  assert.ok(EXERCISE_CATALOG.length < 90);
});

check('el subconjunto MoveKit no trae medios ni coaching', () => {
  const blob = JSON.stringify(MOVEKIT_HOME);
  assert.equal(blob.includes('previews.movekit.com'), false);
  assert.equal(blob.includes('"poster"'), false);
  assert.equal(blob.includes('"preview"'), false);
  assert.equal(blob.includes('"description"'), false);
  for (const item of MOVEKIT_HOME.exercises) {
    assert.equal(item.poster, undefined);
    assert.equal(item.preview, undefined);
    assert.equal(item.url, undefined);
    assert.ok(item.nameEs);
    assert.ok(item.primaryMuscles.length);
  }
});

check('atribución visible en ajustes, guía y README', () => {
  const expected = 'Datos de ejercicios por MoveKit (https://movekit.com), bajo licencia CC BY 4.0';
  assert.equal(MOVEKIT_ATTRIBUTION, expected);
  const settings = readFileSync(join(root, 'js/ui/settingsView.js'), 'utf8');
  const modal = readFileSync(join(root, 'js/svg/modal.js'), 'utf8');
  const readme = readFileSync(join(root, 'README.md'), 'utf8');
  assert.ok(settings.includes('MOVEKIT_ATTRIBUTION'));
  assert.ok(modal.includes('MOVEKIT_ATTRIBUTION'));
  assert.ok(readme.includes(expected));
});

check('volumen muscular y cambios por músculo', () => {
  const history = [{
    date: new Date().toISOString(),
    exercises: [{
      name: 'Press Inclinado con Mancuernas',
      sets: [{ done: true }, { done: true }, { done: true }]
    }]
  }];
  const rows = weeklyMuscleVolume(history);
  assert.ok(rows.some((r) => r.id === 'Chest' && r.sets === 3));
  const swaps = suggestMuscleSwaps(
    'Press Inclinado con Mancuernas',
    { maxDumbbellKg: 24, hasBench: true, hasDeclineBench: true, hasBands: true, bandCount: 4, hasPullupBar: true },
    { hasHallway: false }
  );
  assert.ok(swaps.length > 0);
  assert.equal(swaps.includes('Press Inclinado con Mancuernas'), false);
});

check('migración no altera el historial al enriquecer el catálogo', () => {
  const history = [{
    id: 'w_keep',
    date: '2024-01-02T12:00:00.000Z',
    dayId: 'day1',
    dayName: 'Día 1',
    exercises: [{ name: 'Press Inclinado con Mancuernas', sets: [{ weight: 18.1, reps: 8, done: true }] }]
  }];
  const next = normalizeState({
    schemaVersion: 2,
    history,
    routines: buildAlphaHomeDays(),
    profile: { name: 'Oswaldo', onboardingCompleted: true }
  }, { isExistingUser: true });
  assert.equal(JSON.stringify(next.history), JSON.stringify(history));
  assert.equal(next.history[0].exercises[0].name, 'Press Inclinado con Mancuernas');
});

if (failures.length) {
  console.error(`\n${failures.length} prueba(s) fallaron`);
  process.exit(1);
}
console.log('\nTodas las pruebas de catálogo pasaron');
