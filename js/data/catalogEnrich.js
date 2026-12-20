/**
 * Enriquecimiento del catálogo con metadatos MoveKit (CC BY 4.0).
 * Los ids y nombres canónicos de AlphaHome no cambian: historial, plantillas
 * y progresión siguen resolviendo por el nombre original.
 */

import { MOVEKIT_BY_SLUG, MOVEKIT_HOME } from './movekit.js';

export const MOVEKIT_MATCH = {
  incline_press: 'dumbbell-incline-bench-press',
  flat_press: 'dumbbell-bench-press',
  decline_press: 'dumbbell-decline-bench-press',
  incline_fly: 'dumbbell-incline-chest-fly',
  decline_fly: 'dumbbell-decline-chest-fly',
  pushup: 'push-up',
  pullup: 'pull-ups',
  chinup: 'chin-ups',
  chest_row: 'chest-supported-dumbbell-row',
  one_arm_row: 'dumbbell-single-arm-row',
  overhead_press: 'dumbbell-seated-overhead-press',
  lateral_raise: 'dumbbell-lateral-raise',
  face_pull: 'band-high-face-pull',
  rear_delt: 'dumbbell-rear-delt-fly',
  bulgarian: 'dumbbell-goblet-bulgarian-split-squat',
  goblet_squat: 'dumbbell-goblet-squat',
  glute_bridge: 'glute-bridge',
  leg_curl_band: 'band-leg-curl',
  lunge_rotation: 'dumbbell-reverse-lunge',
  incline_curl: 'dumbbell-incline-curl',
  hammer_curl: 'dumbbell-hammer-curl',
  french_press: 'dumbbell-skullcrusher',
  overhead_tricep: 'dumbbell-seated-overhead-tricep-extension',
  tricep_kickback: 'dumbbell-tricep-kickback',
  decline_french_press: 'dumbbell-decline-skullcrusher',
  decline_crunch: 'decline-crunch',
  db_pullover: 'dumbbell-pullover',
  band_pulldown: 'band-kneeling-pulldown',
  band_row: 'band-row',
  band_face_pull_free: 'band-high-face-pull',
  front_plank: 'front-plank',
  side_plank: 'elbow-side-plank',
  pallof_press: 'pallof-press',
  bench_dip: 'bench-dips',
  walking_lunge: 'dumbbell-walking-lunges',
  farmer_carry: 'dumbbell-farmer-carry',
  bear_crawl: 'bear-crawl',
  scapular_hang: 'scapular-pull-up',
  band_dislocation: 'band-shoulder-dislocates'
};

/** Músculos para ejercicios de AlphaHome sin equivalente exacto en MoveKit. */
export const MANUAL_MUSCLE_TAGS = {
  band_fly: { primaryMuscles: ['Chest'], secondaryMuscles: ['Shoulders'] },
  rdl: { primaryMuscles: ['Hamstrings', 'Glutes'], secondaryMuscles: ['Lower Back', 'Core'] },
  hip_thrust: { primaryMuscles: ['Glutes'], secondaryMuscles: ['Hamstrings', 'Core'] },
  band_tricep: { primaryMuscles: ['Triceps'], secondaryMuscles: [] },
  chain_curl: { primaryMuscles: ['Biceps'], secondaryMuscles: ['Forearms'] },
  calf_raise_stand: { primaryMuscles: ['Calves'], secondaryMuscles: [] },
  calf_raise_seated: { primaryMuscles: ['Calves'], secondaryMuscles: [] }
};

function cue(postura, recorrido, error) {
  return [
    ['Postura', postura],
    ['Recorrido', recorrido],
    ['Error común', error]
  ];
}

function musclesLabel(primary, secondary) {
  const labels = [...primary, ...secondary].map((m) => MOVEKIT_HOME.musclesEs[m] || m);
  return [...new Set(labels)].join(' • ');
}

export const NEW_HOME_EXERCISES = [
  {
    id: 'floor_press',
    name: 'Press en Suelo con Mancuernas',
    group: 'Pecho',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 8, maxReps: 12, restSec: 90,
    archetype: 'flat_press',
    alternatives: ['Press Plano con Mancuernas', 'Flexiones en Suelo'],
    cues: cue(
      'Acostado en el suelo, escápulas juntas y pies firmes. Codos a unos 45° del torso.',
      'Baja hasta que los tríceps toquen el suelo, pausa y empuja sin rebotar.',
      'Abrir los codos a 90° o despegar la cabeza para ganar recorrido.'
    ),
    movekitSlug: 'floor-press'
  },
  {
    id: 'close_grip_pushup',
    name: 'Flexiones con Agarre Cerrado',
    group: 'Brazos',
    equipment: 'bodyweight',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 8, maxReps: 15, restSec: 75,
    archetype: 'pushup',
    alternatives: ['Flexiones en Suelo', 'Fondos en Banco Lastrados'],
    cues: cue(
      'Manos bajo el pecho, un poco más juntas que los hombros, cuerpo en plancha.',
      'Baja con codos pegados al costado y empuja sin hundir la cadera.',
      'Abrir los codos o dejar caer la zona lumbar.'
    ),
    movekitSlug: 'diamond-push-ups'
  },
  {
    id: 'db_flat_fly',
    name: 'Aperturas Planas con Mancuernas',
    group: 'Pecho',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 1,
    sets: 3, minReps: 12, maxReps: 15, restSec: 60,
    archetype: 'incline_fly',
    alternatives: ['Aperturas Inclinadas con Mancuernas', 'Aperturas con Banda de Resistencia'],
    cues: cue(
      'Banco plano, ligera flexión fija de codos y escápulas retraídas.',
      'Abre en arco hasta un estiramiento cómodo y cierra como en un abrazo.',
      'Convertirlo en press o bajar de más cargando el hombro.'
    ),
    movekitSlug: 'dumbbell-chest-fly'
  },
  {
    id: 'band_assisted_pullup',
    name: 'Dominadas Asistidas con Banda',
    group: 'Espalda',
    equipment: 'bodyweight',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 6, maxReps: 10, restSec: 120,
    archetype: 'pullup',
    alternatives: ['Dominadas Pronas/Neutras en Barra', 'Jalón con Banda en Barra'],
    cues: cue(
      'Banda anclada en la barra y un pie o rodilla dentro. Agarre firme y abdomen activo.',
      'Sube llevando el pecho a la barra y baja controlado hasta extender codos.',
      'Rebotar en la banda o encoger los hombros hacia las orejas.'
    ),
    movekitSlug: 'band-assisted-pull-up'
  },
  {
    id: 'bent_over_row',
    name: 'Remo Inclinado con Mancuernas',
    group: 'Espalda',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 8, maxReps: 12, restSec: 90,
    archetype: 'chest_row',
    alternatives: ['Remo Pecho Apoyado en Banco', 'Remo con Banda'],
    cues: cue(
      'Bisagra de cadera, espalda neutra y mancuernas colgando bajo los hombros.',
      'Lleva los codos hacia la cadera, aprieta escápulas 1s y baja sin redondear.',
      'Usar impulso de torso o encoger trapecios.'
    ),
    movekitSlug: 'dumbbell-neutral-grip-bent-over-row'
  },
  {
    id: 'arnold_press',
    name: 'Press Arnold con Mancuernas',
    group: 'Hombros',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 1,
    sets: 3, minReps: 8, maxReps: 12, restSec: 90,
    archetype: 'overhead_press',
    alternatives: ['Press Militar Sentado en Banco', 'Press Militar de Pie con Mancuernas'],
    cues: cue(
      'Sentado con respaldo alto, mancuernas frente al pecho y palmas hacia ti.',
      'Gira las palmas al subir hasta quedar sobre la cabeza y revierte el giro al bajar.',
      'Arquear la lumbar o chocar las mancuernas arriba.'
    ),
    movekitSlug: 'arnold-press'
  },
  {
    id: 'band_lateral_raise',
    name: 'Elevaciones Laterales con Banda',
    group: 'Hombros',
    equipment: 'band',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 12, maxReps: 15, restSec: 60,
    archetype: 'lateral_raise',
    alternatives: ['Elevaciones Laterales con Mancuerna', 'Pájaros Sentado en Banco'],
    cues: cue(
      'Pisa la banda, torso firme y codos con leve flexión.',
      'Eleva en el plano escapular hasta la altura del hombro y baja en 2s.',
      'Encoger trapecios o balancear el cuerpo.'
    ),
    movekitSlug: 'band-lateral-raise'
  },
  {
    id: 'db_front_raise',
    name: 'Elevaciones Frontales con Mancuernas',
    group: 'Hombros',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 1,
    sets: 3, minReps: 10, maxReps: 15, restSec: 60,
    archetype: 'lateral_raise',
    alternatives: ['Elevaciones Laterales con Mancuerna', 'Press Militar Sentado en Banco'],
    cues: cue(
      'De pie, mancuernas frente a los muslos y costillas firmes.',
      'Eleva al frente hasta la altura de los ojos y baja controlado.',
      'Balancear la cadera o subir más allá de la línea de los hombros con impulso.'
    ),
    movekitSlug: 'dumbbell-front-raise'
  },
  {
    id: 'standing_ohp',
    name: 'Press Militar de Pie con Mancuernas',
    group: 'Hombros',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 8, maxReps: 10, restSec: 120,
    archetype: 'overhead_press',
    alternatives: ['Press Militar Sentado en Banco', 'Press Arnold con Mancuernas'],
    cues: cue(
      'De pie, glúteos y abdomen firmes, mancuernas a la altura de las orejas.',
      'Empuja vertical sin arquear la lumbar y baja controlado.',
      'Usar las piernas como push press o abrir los codos del todo.'
    ),
    movekitSlug: 'standing-dumbbell-overhead-press'
  },
  {
    id: 'db_shrug',
    name: 'Encogimientos con Mancuernas',
    group: 'Espalda',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 10, maxReps: 15, restSec: 60,
    archetype: 'rdl',
    alternatives: ['Paseo del Granjero con Mancuernas', 'Remo Pecho Apoyado en Banco'],
    cues: cue(
      'De pie, mancuernas a los costados y brazos largos.',
      'Eleva los hombros hacia las orejas, pausa 1s y baja completo.',
      'Rodar los hombros o flexionar los codos para ayudarte.'
    ),
    movekitSlug: 'dumbbell-shrug'
  },
  {
    id: 'pike_pushup',
    name: 'Flexiones en Pica',
    group: 'Hombros',
    equipment: 'bodyweight',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 6, maxReps: 12, restSec: 90,
    archetype: 'pushup',
    alternatives: ['Press Militar Sentado en Banco', 'Flexiones en Suelo'],
    cues: cue(
      'Cadera alta en V invertida, manos al ancho de hombros y cabeza entre los brazos.',
      'Baja la coronilla hacia el suelo y empuja hasta extender codos.',
      'Doblar demasiado las rodillas o abrir los codos hacia los lados.'
    ),
    movekitSlug: 'pike-push-up'
  },
  {
    id: 'db_sumo_squat',
    name: 'Sentadilla Sumo con Mancuerna',
    group: 'Pierna / Glúteo',
    equipment: 'dumbbell',
    bilateral: false,
    stepKg: 2,
    sets: 3, minReps: 10, maxReps: 15, restSec: 90,
    archetype: 'goblet_squat',
    alternatives: ['Sentadilla Goblet Talones Elevados', 'Sentadilla Frontal con Mancuernas'],
    cues: cue(
      'Pies más anchos que cadera, puntas hacia fuera y mancuerna colgando entre las piernas.',
      'Baja con rodillas siguiendo las puntas y sube apretando glúteos.',
      'Dejar que las rodillas se metan o redondear la espalda.'
    ),
    movekitSlug: 'dumbbell-sumo-squat'
  },
  {
    id: 'db_front_squat',
    name: 'Sentadilla Frontal con Mancuernas',
    group: 'Pierna / Glúteo',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 8, maxReps: 12, restSec: 90,
    archetype: 'goblet_squat',
    alternatives: ['Sentadilla Goblet Talones Elevados', 'Sentadilla Sumo con Mancuerna'],
    cues: cue(
      'Mancuernas sobre los hombros, codos altos y torso erguido.',
      'Baja profundo manteniendo el pecho alto y empuja el suelo al subir.',
      'Dejar caer los codos o que las rodillas colapsen hacia dentro.'
    ),
    movekitSlug: 'dumbbell-front-squat'
  },
  {
    id: 'db_lateral_lunge',
    name: 'Zancada Lateral con Mancuernas',
    group: 'Pierna / Glúteo',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 8, maxReps: 12, restSec: 90,
    note: 'Por pierna',
    archetype: 'lunge_rotation',
    alternatives: ['Zancadas Atrás con Mancuernas', 'Sentadilla Sumo con Mancuerna'],
    cues: cue(
      'De pie, da un paso amplio al costado y siéntate sobre esa cadera.',
      'La pierna contraria queda casi recta; empuja con el talón para volver.',
      'Dejar que la rodilla se meta o inclinar el pecho en exceso.'
    ),
    movekitSlug: 'dumbbell-lateral-lunge'
  },
  {
    id: 'single_leg_rdl',
    name: 'Peso Muerto Rumano a una Pierna',
    group: 'Pierna / Glúteo',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 1,
    sets: 3, minReps: 8, maxReps: 12, restSec: 90,
    note: 'Por pierna',
    archetype: 'rdl',
    alternatives: ['Peso Muerto Rumano con Mancuernas', 'Peso Muerto Rumano B-Stance'],
    cues: cue(
      'Apoyo en una pierna, leve flexión de rodilla y cadera cuadrada.',
      'Lleva la mancuerna hacia el suelo mientras la pierna libre se alarga atrás.',
      'Rotar la cadera o redondear la lumbar para bajar más.'
    ),
    movekitSlug: 'single-leg-dumbbell-romanian-deadlift'
  },
  {
    id: 'kickstand_rdl',
    name: 'Peso Muerto Rumano B-Stance',
    group: 'Pierna / Glúteo',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 8, maxReps: 12, restSec: 90,
    note: 'Por pierna',
    archetype: 'rdl',
    alternatives: ['Peso Muerto Rumano con Mancuernas', 'Peso Muerto Rumano a una Pierna'],
    cues: cue(
      'Pie de atrás solo de apoyo, la mayor parte del peso en la pierna delantera.',
      'Bisagra de cadera con espalda neutra y sube apretando el glúteo de apoyo.',
      'Cargar la pierna de atrás o flexionar demasiado la rodilla delantera.'
    ),
    movekitSlug: 'kickstand-dumbbell-romanian-deadlift'
  },
  {
    id: 'single_leg_bridge',
    name: 'Puente de Glúteo a una Pierna',
    group: 'Pierna / Glúteo',
    equipment: 'bodyweight',
    bilateral: false,
    stepKg: 2,
    sets: 3, minReps: 10, maxReps: 15, restSec: 60,
    note: 'Por lado',
    archetype: 'glute_bridge',
    alternatives: ['Puente de Glúteo en Suelo', 'Hip Thrust en Banco con Mancuernas'],
    cues: cue(
      'Boca arriba, una pierna apoyada y la otra elevada o cruzada.',
      'Empuja con el talón hasta alinear hombro, cadera y rodilla.',
      'Arquear la lumbar o rotar la pelvis hacia el lado libre.'
    ),
    movekitSlug: 'single-leg-glute-bridge'
  },
  {
    id: 'band_clamshell',
    name: 'Almeja con Banda',
    group: 'Pierna / Glúteo',
    equipment: 'band',
    bilateral: false,
    stepKg: 0,
    sets: 3, minReps: 12, maxReps: 20, restSec: 45,
    note: 'Por lado',
    archetype: 'glute_bridge',
    alternatives: ['Puente de Glúteo en Suelo', 'Plancha Lateral'],
    cues: cue(
      'De lado, cadera y rodillas flexionadas, banda sobre las rodillas.',
      'Abre la rodilla de arriba sin rotar la pelvis y cierra controlado.',
      'Rodar la cadera hacia atrás para ganar recorrido.'
    ),
    movekitSlug: 'banded-clamshell'
  },
  {
    id: 'db_deadlift',
    name: 'Peso Muerto con Mancuernas',
    group: 'Pierna / Glúteo',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 2,
    sets: 3, minReps: 6, maxReps: 10, restSec: 120,
    archetype: 'rdl',
    alternatives: ['Peso Muerto Rumano con Mancuernas', 'Sentadilla Goblet Talones Elevados'],
    cues: cue(
      'Mancuernas a los lados de los pies, cadera atrás y pecho alto.',
      'Empuja el suelo, extiende cadera y rodilla a la vez y baja con control.',
      'Redondear la espalda o alejar las mancuernas del cuerpo.'
    ),
    movekitSlug: 'dumbbell-deadlift'
  },
  {
    id: 'standing_curl',
    name: 'Curl de Bíceps de Pie',
    group: 'Brazos',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 1,
    sets: 3, minReps: 10, maxReps: 12, restSec: 60,
    archetype: 'hammer_curl',
    alternatives: ['Curl Martillo con Mancuernas', 'Curl Inclinado en Banco 45°'],
    cues: cue(
      'De pie, codos pegados al costado y palmas al frente.',
      'Flexiona sin adelantar los codos y baja en 2 segundos.',
      'Balancear la espalda o encoger los hombros.'
    ),
    movekitSlug: 'dumbbell-curl'
  },
  {
    id: 'zottman_curl',
    name: 'Curl Zottman',
    group: 'Brazos',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 1,
    sets: 3, minReps: 8, maxReps: 12, restSec: 60,
    archetype: 'hammer_curl',
    alternatives: ['Curl Martillo con Mancuernas', 'Curl de Bíceps de Pie'],
    cues: cue(
      'De pie, empieza con palmas al frente y codos fijos.',
      'Sube en supinación, gira a pronación arriba y baja así.',
      'Girar demasiado pronto o usar impulso de cadera.'
    ),
    movekitSlug: 'zottman-curl'
  },
  {
    id: 'concentration_curl',
    name: 'Curl Concentrado con Mancuerna',
    group: 'Brazos',
    equipment: 'dumbbell',
    bilateral: false,
    stepKg: 1,
    sets: 3, minReps: 10, maxReps: 12, restSec: 60,
    note: 'Por lado',
    archetype: 'incline_curl',
    alternatives: ['Curl Inclinado en Banco 45°', 'Curl de Bíceps de Pie'],
    cues: cue(
      'Sentado, codo apoyado en la cara interna del muslo y brazo colgando.',
      'Flexiona sin mover el hombro y baja hasta extender casi del todo.',
      'Despegar el codo del muslo o balancear el torso.'
    ),
    movekitSlug: 'dumbbell-concentration-curl'
  },
  {
    id: 'band_curl',
    name: 'Curl con Banda',
    group: 'Brazos',
    equipment: 'band',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 12, maxReps: 15, restSec: 60,
    archetype: 'hammer_curl',
    alternatives: ['Curl de Bíceps de Pie', 'Curl Martillo con Mancuernas'],
    cues: cue(
      'Pisa la banda, codos al costado y palmas al frente.',
      'Flexiona contra la tensión y controla el retorno.',
      'Inclinar el torso o perder tensión abajo.'
    ),
    movekitSlug: 'band-curl'
  },
  {
    id: 'dead_bug',
    name: 'Dead Bug',
    group: 'Core',
    equipment: 'bodyweight',
    bilateral: false,
    stepKg: 0,
    sets: 3, minReps: 8, maxReps: 12, restSec: 45,
    note: 'Por lado',
    archetype: 'decline_crunch',
    alternatives: ['Plancha Frontal', 'Bird Dog'],
    cues: cue(
      'Boca arriba, brazos al techo y cadera/rodillas a 90°. Lumbar pegada al suelo.',
      'Extiende brazo y pierna contrarios sin despegar la zona lumbar.',
      'Arquear la espalda o mover demasiado rápido.'
    ),
    movekitSlug: 'dead-bug'
  },
  {
    id: 'bird_dog',
    name: 'Bird Dog',
    group: 'Core',
    equipment: 'bodyweight',
    bilateral: false,
    stepKg: 0,
    sets: 3, minReps: 8, maxReps: 12, restSec: 45,
    note: 'Por lado',
    archetype: 'pushup',
    alternatives: ['Dead Bug', 'Plancha Frontal'],
    cues: cue(
      'Cuadrupedia, manos bajo hombros y rodillas bajo cadera.',
      'Extiende brazo y pierna contrarios sin rotar la pelvis.',
      'Hundir la lumbar o subir la pierna más allá de la línea del tronco.'
    ),
    movekitSlug: 'bird-dog'
  },
  {
    id: 'hanging_knee_raise',
    name: 'Elevación de Rodillas Colgado',
    group: 'Core',
    equipment: 'bodyweight',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 8, maxReps: 12, restSec: 60,
    archetype: 'pullup',
    alternatives: ['Crunch Declinado en Banco', 'Plancha Frontal'],
    cues: cue(
      'Cuélgate de la barra con hombros activos y piernas juntas.',
      'Lleva las rodillas hacia el pecho sin balancearte y baja controlado.',
      'Usar impulso o encoger los hombros hacia las orejas.'
    ),
    movekitSlug: 'hanging-knee-raises'
  },
  {
    id: 'reverse_crunch',
    name: 'Crunch Inverso',
    group: 'Core',
    equipment: 'bodyweight',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 10, maxReps: 15, restSec: 45,
    archetype: 'decline_crunch',
    alternatives: ['Crunch Declinado en Banco', 'Plancha Frontal'],
    cues: cue(
      'Boca arriba, rodillas flexionadas y manos a los costados.',
      'Lleva las rodillas al pecho despegando un poco la cadera y baja lento.',
      'Balancear las piernas o despegar la cabeza con impulso.'
    ),
    movekitSlug: 'reverse-crunch'
  },
  {
    id: 'band_straight_arm_pulldown',
    name: 'Jalón con Brazos Rectos y Banda',
    group: 'Espalda',
    equipment: 'band',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 10, maxReps: 15, restSec: 60,
    archetype: 'pullup',
    alternatives: ['Jalón con Banda en Barra', 'Pullover con Mancuerna en Banco'],
    cues: cue(
      'Banda anclada arriba, brazos casi rectos y torso ligeramente inclinado.',
      'Lleva las manos hacia los muslos en arco, sin flexionar apenas los codos.',
      'Doblar los codos como en un jalón o arquear la lumbar.'
    ),
    movekitSlug: 'band-straight-arm-pulldown'
  },
  {
    id: 'wall_sit',
    name: 'Sentadilla Isométrica en Pared',
    group: 'Pierna / Glúteo',
    equipment: 'bodyweight',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 20, maxReps: 45, restSec: 45,
    note: 'Segundos',
    archetype: 'goblet_squat',
    alternatives: ['Sentadilla Goblet Talones Elevados', 'Plancha Frontal'],
    cues: cue(
      'Espalda pegada a la pared, rodillas cerca de 90° y pies firmes.',
      'Sostén la posición respirando, sin despegar la lumbar.',
      'Subir la cadera para descansar o juntar las rodillas.'
    ),
    movekitSlug: 'wall-sit'
  },
  {
    id: 'single_leg_hip_thrust',
    name: 'Hip Thrust a una Pierna',
    group: 'Pierna / Glúteo',
    equipment: 'dumbbell',
    bilateral: false,
    stepKg: 1,
    sets: 3, minReps: 8, maxReps: 12, restSec: 75,
    note: 'Por pierna',
    archetype: 'hip_thrust',
    alternatives: ['Hip Thrust en Banco con Mancuernas', 'Puente de Glúteo a una Pierna'],
    cues: cue(
      'Escápulas en el banco, una pierna apoyada y mancuerna estable en la cadera.',
      'Empuja con el talón hasta alinear hombro, cadera y rodilla.',
      'Hiperextender la lumbar o rotar la pelvis.'
    ),
    movekitSlug: 'dumbbell-single-leg-hip-thrust'
  },
  {
    id: 'band_rdl',
    name: 'Peso Muerto Rumano con Banda',
    group: 'Pierna / Glúteo',
    equipment: 'band',
    bilateral: true,
    stepKg: 0,
    sets: 3, minReps: 10, maxReps: 15, restSec: 60,
    archetype: 'rdl',
    alternatives: ['Peso Muerto Rumano con Mancuernas', 'Puente de Glúteo en Suelo'],
    cues: cue(
      'Pisa la banda, rodillas con leve flexión y espalda neutra.',
      'Empuja la cadera atrás y sube apretando glúteos.',
      'Convertirlo en sentadilla o redondear la lumbar.'
    ),
    movekitSlug: 'band-romanian-deadlift'
  },
  {
    id: 'wrist_curl',
    name: 'Curl de Muñeca con Mancuernas',
    group: 'Brazos',
    equipment: 'dumbbell',
    bilateral: true,
    stepKg: 1,
    sets: 3, minReps: 12, maxReps: 15, restSec: 45,
    archetype: 'hammer_curl',
    alternatives: ['Curl Martillo con Mancuernas', 'Paseo del Granjero con Mancuernas'],
    cues: cue(
      'Antebrazos apoyados en el banco, palmas arriba y muñecas fuera del borde.',
      'Flexiona solo las muñecas y baja hasta un estiramiento cómodo.',
      'Mover los codos o usar impulso del antebrazo.'
    ),
    movekitSlug: 'dumbbell-wrist-curl'
  },
  {
    id: 'band_external_rotation',
    name: 'Rotación Externa con Banda',
    group: 'Calentamiento',
    equipment: 'band',
    bilateral: false,
    stepKg: 0,
    sets: 2, minReps: 12, maxReps: 15, restSec: 30,
    note: 'Por lado',
    archetype: 'face_pull',
    alternatives: ['Face Pull con Banda (sin barra)', 'Dislocaciones / Pases con Banda'],
    cues: cue(
      'Codo pegado al costado a 90°, banda en la mano y hombro abajo.',
      'Rota el antebrazo hacia fuera sin despegar el codo y vuelve lento.',
      'Abrir el codo o girar el torso para ganar recorrido.'
    ),
    movekitSlug: 'band-external-rotation'
  },
  {
    id: 'dead_hang',
    name: 'Colgado Pasivo en Barra',
    group: 'Calentamiento',
    equipment: 'bodyweight',
    bilateral: true,
    stepKg: 0,
    sets: 2, minReps: 15, maxReps: 30, restSec: 30,
    note: 'Segundos',
    archetype: 'scapular_hang',
    alternatives: ['Colgadas Escapulares en Barra'],
    cues: cue(
      'Agarre firme, cuerpo relajado y pies sin tocar el suelo si puedes.',
      'Sostén el tiempo marcado con respiración calmada.',
      'Encoger el cuello o balancearte para aguantar más.'
    ),
    movekitSlug: 'dead-hang'
  },
  {
    id: 'band_good_morning',
    name: 'Buenos Días con Banda',
    group: 'Calentamiento',
    equipment: 'band',
    bilateral: true,
    stepKg: 0,
    sets: 2, minReps: 10, maxReps: 12, restSec: 30,
    archetype: 'rdl',
    alternatives: ['Peso Muerto Rumano con Banda', 'Peso Muerto Rumano con Mancuernas'],
    cues: cue(
      'Banda bajo los pies y sobre la espalda alta, rodillas suaves.',
      'Bisagra de cadera con espalda neutra y vuelve a erguirte.',
      'Redondear la lumbar o flexionar demasiado las rodillas.'
    ),
    movekitSlug: 'band-good-morning'
  }
];

function uniqueNames(values) {
  const seen = new Set();
  const out = [];
  for (const value of values) {
    const text = String(value || '').trim();
    if (!text) continue;
    const key = text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(text);
  }
  return out;
}

export function applyMoveKitEnrichment(catalog) {
  for (const item of catalog) {
    const slug = item.movekitSlug || MOVEKIT_MATCH[item.id];
    const mk = slug ? MOVEKIT_BY_SLUG.get(slug) : null;
    const manual = MANUAL_MUSCLE_TAGS[item.id];

    if (mk) {
      item.movekitSlug = mk.slug;
      item.nameEs = mk.nameEs;
      item.aliases = uniqueNames([item.name, mk.nameEs, mk.name, ...(mk.aliases || []), ...(item.aliases || [])]);
      item.primaryMuscles = [...mk.primaryMuscles];
      item.secondaryMuscles = [...mk.secondaryMuscles];
      item.movementPattern = [...mk.movementPattern];
      item.mechanic = mk.mechanic;
      item.forceType = mk.forceType;
      item.met = mk.met;
      item.movekitEquipment = [...mk.equipment];
    } else if (manual) {
      item.primaryMuscles = [...manual.primaryMuscles];
      item.secondaryMuscles = [...manual.secondaryMuscles];
      item.aliases = uniqueNames([item.name, ...(item.aliases || [])]);
    } else {
      item.primaryMuscles = item.primaryMuscles || [];
      item.secondaryMuscles = item.secondaryMuscles || [];
      item.aliases = uniqueNames([item.name, ...(item.aliases || [])]);
    }

    if ((!item.muscles || item.muscles === '') && item.primaryMuscles?.length) {
      item.muscles = musclesLabel(item.primaryMuscles, item.secondaryMuscles || []);
    }
  }
}

export function fillNewExerciseMuscles(item) {
  const mk = item.movekitSlug ? MOVEKIT_BY_SLUG.get(item.movekitSlug) : null;
  if (!mk) return item;
  item.muscles = musclesLabel(mk.primaryMuscles, mk.secondaryMuscles);
  return item;
}
