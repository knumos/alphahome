/**
 * Volumen semanal por grupo muscular y sugerencias de cambio
 * a partir de los músculos primarios/secundarios del catálogo.
 */

import { EXERCISE_CATALOG, findCatalogExercise } from '../data/catalog.js';
import { MOVEKIT_HOME } from '../data/movekit.js';
import { movementFits } from './adapt.js';

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function muscleLabel(slug) {
  return MOVEKIT_HOME.musclesEs[slug] || slug;
}

export function weeklyMuscleVolume(history, now = Date.now()) {
  const cutoff = now - WEEK_MS;
  const totals = new Map();

  for (const session of history || []) {
    const ts = Date.parse(session?.date);
    if (!Number.isFinite(ts) || ts < cutoff) continue;
    for (const ex of session.exercises || []) {
      const cat = findCatalogExercise(ex.name);
      if (!cat) continue;
      const doneSets = (ex.sets || []).filter((s) => s && s.done !== false).length;
      if (!doneSets) continue;
      for (const muscle of cat.primaryMuscles || []) {
        totals.set(muscle, (totals.get(muscle) || 0) + doneSets);
      }
      for (const muscle of cat.secondaryMuscles || []) {
        totals.set(muscle, (totals.get(muscle) || 0) + doneSets * 0.5);
      }
    }
  }

  return [...totals.entries()]
    .map(([id, sets]) => ({ id, label: muscleLabel(id), sets: Math.round(sets * 10) / 10 }))
    .sort((a, b) => b.sets - a.sets || a.label.localeCompare(b.label, 'es'));
}

function overlapScore(source, candidate) {
  const primary = new Set(source.primaryMuscles || []);
  const secondary = new Set(source.secondaryMuscles || []);
  let score = 0;
  for (const muscle of candidate.primaryMuscles || []) {
    if (primary.has(muscle)) score += 3;
    else if (secondary.has(muscle)) score += 1;
  }
  for (const muscle of candidate.secondaryMuscles || []) {
    if (primary.has(muscle)) score += 1;
  }
  if (source.movementPattern && candidate.movementPattern) {
    const shared = candidate.movementPattern.filter((p) => source.movementPattern.includes(p));
    score += shared.length;
  }
  if (source.forceType && source.forceType === candidate.forceType) score += 1;
  return score;
}

export function suggestMuscleSwaps(exerciseName, equipment, space, limit = 4) {
  const source = findCatalogExercise(exerciseName);
  if (!source?.primaryMuscles?.length) return [];
  const taken = String(exerciseName || '').trim().toLowerCase();

  return EXERCISE_CATALOG
    .filter((item) => item.group !== 'Calentamiento')
    .filter((item) => item.name.toLowerCase() !== taken)
    .filter((item) => movementFits(item.name, equipment, space))
    .map((item) => ({ item, score: overlapScore(source, item) }))
    .filter((row) => row.score >= 3)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, 'es'))
    .slice(0, limit)
    .map((row) => row.item.name);
}
