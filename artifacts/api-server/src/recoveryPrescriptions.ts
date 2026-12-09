/**
 * Sets and reps for the recovery exercises a body-map assessment adds to the
 * warm-up of a workout.
 *
 * A recovery exercise is not dosed like a lift, and it is not one number for
 * every exercise either. A spine mobility drill, a trunk endurance hold, a
 * static stretch, a rotator cuff drill and a tendon isometric are each dosed
 * differently in the research and in the coach's own corrective programmes.
 * This file holds those numbers per exercise.
 *
 * ORDER OF AUTHORITY
 *   1. The coach's own numbers on the outcome (drillPrescriptions), if set.
 *   2. The exercise's entry in TABLE below.
 *   3. A default for the exercise's TYPE (stretch / mobility / hold / low-load
 *      strength). Every use of a type default is logged, so the exercise can be
 *      given an entry of its own.
 *
 * WHERE THE NUMBERS COME FROM
 *   The "settle" phase (Phase 1) of the coach's corrective programmes, which is
 *   the phase written for a sore area:
 *     P42  claude/programmes/42-pain-free-shoulders.md
 *     P43  claude/programmes/43-pain-free-neck-upper-back.md
 *     P44  claude/programmes/44-pain-free-lower-back.md
 *     P45  claude/programmes/45-supple-ankles-feet.md
 *     T2   claude/corrective-track-2-research.md (elbow, wrist, knee, Achilles)
 *     BIBLE claude/coaching-bible.md
 *   and, checked on 9 Dec 2026:
 *     McGill  "Enhancing Low Back Health through Stabilization Exercise":
 *             trunk isometric holds no longer than 7-8 seconds, endurance built
 *             by adding repetitions, not by lengthening the hold; cat-camel
 *             5-8 cycles, as motion, not a stretch. The descending 6/4/2 sets
 *             are from his book Back Mechanic.
 *     Rio 2015 (Br J Sports Med 49:1277): isometric 5 x 45 s at 70% effort
 *             reduced patellar tendon pain for at least 45 min (6 athletes).
 *             Not reproduced for the Achilles (O'Neill 2019), so calf holds
 *             here are tolerated loading, not a promised painkiller.
 *     Coombes 2016 (Clin J Pain 32:1069): isometric wrist extension ABOVE the
 *             pain threshold increased tennis elbow pain; below it did not.
 *     ACSM (Guidelines 11th ed.): static stretch 10-30 s, 2-4 repetitions,
 *             about 60 s in total per muscle.
 *     Dube 2024 (JOSPT 54:513, 46 rotator cuff programmes): 1-3 sets of
 *             4-30 repetitions.
 *
 * ONE DELIBERATE DIFFERENCE FROM P44. The programme gives Side Plank as
 * 3 x 15 sec and Bird Dog as 3 x 6. Here the three McGill exercises use his own
 * method: 8 second holds in descending sets. Because this block is a warm-up
 * before training and must not tire the trunk, it is 4 then 2 holds, not the
 * full 6/4/2.
 */
import type { ExerciseLike } from "./programmeSubstitution";

export interface Prescription {
  /** The `sets` JSONB array, in the shape programme exercises use. */
  sets: Array<{ reps: string; duration: string }>;
  durationType: 'text' | 'timer';
  /** For the review screen: "2 x 12", "3 x 6 each side", "4 then 2 each side, 8 sec holds". */
  summary: string;
  /**
   * Shown on the review screen when the numbers alone do not say how to do it.
   * The workout screens do not show exercise notes, so anything the member MUST
   * know mid-workout (hold length, each side) is written into the sets
   * themselves, in the coaching bible's own notation: "4 each side (hold 8 secs)".
   */
  notes: string | null;
  /** Rest between sets, in the library's wording ("2 min"). Null leaves the app's default. */
  rest: string | null;
  /** Which source the numbers came from. */
  source: string;
  /** 'table' = this exercise has its own entry. 'type' = a default for its type. */
  basis: 'coach' | 'table' | 'type';
}

type Built = Omit<Prescription, 'source' | 'basis'>;

const EACH = ' each side';

function reps(n: number | string, sets: number, eachSide = false, notes: string | null = null): Built {
  const r = `${n}${eachSide ? EACH : ''}`;
  return {
    sets: Array.from({ length: sets }, () => ({ reps: r, duration: '' })),
    durationType: 'text',
    summary: `${sets} x ${r}`,
    notes,
    rest: null,
  };
}

/**
 * A timed hold. The timer shows only a time, so "each side" cannot be written
 * on it: a hold done on both sides is stored as one timed set per side
 * (2 x 30 sec each side = four 30 second sets, alternating sides).
 */
function hold(seconds: number, sets: number, eachSide = false, notes: string | null = null, rest: string | null = null): Built {
  return {
    sets: Array.from({ length: eachSide ? sets * 2 : sets }, () => ({ reps: '', duration: `${seconds} sec` })),
    durationType: 'timer',
    summary: `${sets} x ${seconds} sec${eachSide ? EACH : ''}`,
    notes: [eachSide ? 'Alternate sides: one timed set for each side.' : null, notes].filter(Boolean).join(' ') || null,
    rest,
  };
}

/** Descending sets of short holds: McGill's method for trunk endurance. */
function shortHolds(steps: number[], holdSeconds: number, eachSide = false): Built {
  return {
    sets: steps.map((n) => ({ reps: `${n}${eachSide ? EACH : ''} (hold ${holdSeconds} secs)`, duration: '' })),
    durationType: 'text',
    summary: `${steps.join(' then ')}${eachSide ? EACH : ''}, ${holdSeconds} sec holds`,
    notes: `Hold each rep for ${holdSeconds} seconds, then relax fully before the next one.`,
    rest: null,
  };
}

interface Entry {
  /** Every word must be in the exercise name. Words of 4+ letters also match as the start of a longer word ("slide" matches "slides"). */
  all: string[];
  /** If any of these is in the name, this entry does not apply. */
  none?: string[];
  rx: Built;
  source: string;
}

/** Most specific first: the first entry that matches wins. */
const TABLE: Entry[] = [
  // ── Lower back ─────────────────────────────────────────────────────────────
  { all: ['cat', 'cow'], rx: reps(8, 1), source: 'P44; McGill (5-8 cycles)' },
  { all: ['cat', 'camel'], rx: reps(8, 1), source: 'P44; McGill (5-8 cycles)' },
  { all: ['curl', 'up'], none: ['wrist', 'biceps', 'bicep', 'leg', 'hamstring', 'nordic'], rx: shortHolds([4, 2], 8), source: 'McGill (holds of 7-8 s, descending sets)' },
  { all: ['side', 'plank'], none: ['copenhagen'], rx: shortHolds([4, 2], 8, true), source: 'McGill (holds of 7-8 s, descending sets)' },
  { all: ['bird', 'dog'], rx: shortHolds([4, 2], 8, true), source: 'McGill (holds of 7-8 s, descending sets)' },
  { all: ['dead', 'bug'], rx: reps(6, 3, true), source: 'P44' },
  { all: ['single', 'glute', 'bridge'], rx: reps(8, 2, true), source: 'P44' },
  { all: ['glute', 'bridge'], rx: reps(12, 2), source: 'P44' },
  { all: ['hip', 'thrust'], rx: reps(12, 2), source: 'P44' },
  { all: ['hip', 'flexor', 'stretch'], rx: hold(30, 2, true), source: 'P44; ACSM' },
  { all: ['dowell', 'hinge'], rx: reps(10, 2), source: 'P44' },
  { all: ['dowel', 'hinge'], rx: reps(10, 2), source: 'P44' },
  { all: ['childs', 'pose'], rx: hold(20, 3), source: 'P44' },
  { all: ['knee', 'to', 'chest'], rx: reps(8, 1), source: 'P44' },
  { all: ['prone', 'press', 'up'], rx: reps(8, 1), source: 'P44' },
  { all: ['cobra'], rx: reps(8, 1), source: 'P44' },
  { all: ['standing', 'back', 'extension'], rx: reps(8, 1), source: 'P44' },

  // ── Shoulder and upper back ────────────────────────────────────────────────
  { all: ['foam', 'roller', 'thoracic', 'extension'], rx: reps(10, 1), source: 'P42' },
  { all: ['foam', 'roller', 'thread', 'needle'], rx: reps(8, 1, true), source: 'P42' },
  { all: ['foam', 'roller', 'angels'], rx: reps(10, 2), source: 'P43' },
  { all: ['foam', 'roller', 'calf'], rx: hold(45, 1, true), source: 'P45' },
  { all: ['foam', 'roller'], rx: hold(45, 1), source: 'P42' },
  { all: ['lacrosse', 'ball'], rx: hold(45, 1), source: 'BIBLE (warm-up soft tissue)' },
  { all: ['open', 'book'], rx: reps(8, 1, true), source: 'P42' },
  { all: ['thread', 'needle'], rx: reps(8, 1, true), source: 'P43' },
  { all: ['prone', 'external', 'rotation'], rx: reps(10, 2), source: 'P43' },
  { all: ['side', 'lying', 'external', 'rotation'], rx: reps(12, 2), source: 'P42' },
  { all: ['external', 'rotation', '90'], rx: reps(12, 2), source: 'P42' },
  { all: ['external', 'rotation'], rx: reps('15 (hold the last rep 20 secs)', 3), source: 'P42; Dube 2024' },
  { all: ['internal', 'rotation'], rx: reps(15, 2), source: 'P42' },
  { all: ['wall', 'slide'], rx: reps(10, 2), source: 'P42' },
  { all: ['pec', 'stretch'], rx: hold(30, 2), source: 'P42; ACSM' },
  { all: ['pull', 'apart'], rx: reps(15, 2), source: 'P42, P43' },
  { all: ['prone', 'y'], rx: reps(10, 2), source: 'P42, P43' },
  { all: ['prone', 't'], rx: reps(10, 2), source: 'P42, P43' },
  { all: ['prone', 'w'], rx: reps(10, 2), source: 'P42' },
  { all: ['face', 'pull'], rx: reps(15, 2), source: 'P42, P43' },
  { all: ['one', 'arm', 'band', 'row'], rx: reps(15, 2, true), source: 'P43' },
  { all: ['suitcase', 'carry'], rx: reps('20 m', 2, true), source: 'P42, P43' },

  // ── Neck (gentle range only, never loaded) ─────────────────────────────────
  { all: ['cars'], rx: reps('3 each direction', 1, false, 'Slow and controlled. Stay in a range with no pain.'), source: 'P43' },
  { all: ['neck', 'lateral', 'flexion'], rx: reps(6, 1, true), source: 'P43' },
  { all: ['levator', 'stretch'], rx: hold(25, 2, true), source: 'P43; ACSM' },
  { all: ['upper', 'trap', 'stretch'], rx: hold(25, 2, true), source: 'P43; ACSM' },

  // ── Knee and tendon isometrics ─────────────────────────────────────────────
  { all: ['wall', 'sit'], rx: hold(45, 5, false, 'About 70% effort. Rest 2 minutes between holds.', '2 min'), source: 'T2; Rio 2015' },
  { all: ['spanish', 'squat'], rx: hold(45, 5, false, 'About 70% effort. Rest 2 minutes between holds.', '2 min'), source: 'T2; Rio 2015' },
  { all: ['isometric', 'knee', 'extension'], rx: hold(45, 5, false, 'About 70% effort. Rest 2 minutes between holds.', '2 min'), source: 'T2; Rio 2015' },
  { all: ['isometric', 'calf'], rx: hold(45, 5, false, 'A firm effort you can hold without pain building.'), source: 'T2 (Achilles evidence is weaker: O\'Neill 2019)' },

  // ── Elbow and wrist ────────────────────────────────────────────────────────
  { all: ['isometric', 'wrist'], rx: hold(30, 4, false, 'Keep the effort below the point where it hurts.'), source: 'T2; Coombes 2016' },
  { all: ['tyler', 'twist'], rx: reps(15, 3, false, 'Lower for 4 seconds.'), source: 'T2 (Tyler 2010)' },
  { all: ['eccentric', 'wrist'], rx: reps(15, 3, false, 'Lower for 4 seconds.'), source: 'T2 (Tyler 2010)' },

  // ── Ankle and foot ─────────────────────────────────────────────────────────
  { all: ['ankle', 'distraction'], rx: reps(10, 2, true), source: 'P45' },
  { all: ['knee', 'to', 'wall'], rx: reps(10, 2, true), source: 'P45' },
  { all: ['calf', 'stretch'], rx: hold(30, 2, true), source: 'P45; ACSM' },
  { all: ['soleus', 'stretch'], rx: hold(30, 2, true), source: 'P45; ACSM' },
  { all: ['calf', 'raise'], rx: reps(12, 2, false, 'Full range. Lower for 3 seconds.'), source: 'P45' },
  { all: ['tibialis', 'raise'], rx: reps(15, 2), source: 'P45' },
  { all: ['deep', 'squat', 'hold'], rx: hold(30, 2), source: 'P45' },
  { all: ['toe', 'extension', 'stretch'], rx: hold(20, 2, true), source: 'P45' },
  { all: ['short', 'foot'], rx: reps(8, 2, true), source: 'P45' },
  { all: ['single', 'balance'], rx: hold(20, 3, true), source: 'P45' },

  // ── Hip ────────────────────────────────────────────────────────────────────
  { all: ['clamshell'], rx: reps(25, 1, true), source: 'BIBLE (activation: clamshell x 25)' },
];

function tokens(name: string): string[] {
  return name.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
}

function hasWord(toks: string[], word: string): boolean {
  // Short words must match exactly ("up" must not match "upper", "t" must not match "thoracic").
  return word.length < 4 ? toks.includes(word) : toks.some((t) => t === word || t.startsWith(word));
}

function isUnilateral(e: ExerciseLike): boolean {
  if (String(e.laterality || '').toLowerCase() === 'unilateral') return true;
  return (e.movement || []).some((t) => /^Unilateral|^Alternating|^Contralateral|^Ipsilateral/.test(t));
}

/** The default for an exercise with no entry of its own, from what KIND of drill it is. */
function typeDefault(e: ExerciseLike, toks: string[]): { rx: Built; source: string; kind: string } {
  const each = isUnilateral(e);
  const movement = e.movement || [];
  const type = String(e.exerciseType || '').toLowerCase();

  if (movement.includes('Static Stretches') || hasWord(toks, 'stretch')) {
    // ACSM: 10-30 s, 2-4 repetitions, about 60 s in total. The coach's programmes use 2 x 25-30 s.
    return { rx: hold(30, 2, each), source: 'ACSM; P42-P45 (static stretches 2 x 25-30 s)', kind: 'static stretch' };
  }
  if (movement.includes('Mobility') || movement.includes('Dynamic Stretches') || type === 'general') {
    // Motion, not a stretch: one easy set. The coach's programmes and warm-ups use 8-10.
    return { rx: reps(8, 1, each), source: 'P42-P45 (mobility drills 1 x 8-10); McGill', kind: 'mobility' };
  }
  if (type === 'timed' || type === 'timed_strength' || toks.includes('isometric') || toks.includes('hold') || toks.includes('plank')) {
    // Phase 1 holds in the coach's programmes run 15-30 s.
    return { rx: hold(20, 3, each), source: 'P44, P45 (Phase 1 holds 15-30 s)', kind: 'timed hold' };
  }
  // Low-load strength or activation: Phase 1 in the coach's programmes is 2 x 10-15.
  return { rx: reps(12, 2, each), source: 'P42-P45 (Phase 1 low-load work 2 x 10-15); Dube 2024', kind: 'low-load strength' };
}

/** Coach-written numbers on the outcome win over everything in this file. */
function fromCoach(rx: { sets?: number; reps?: string | number; duration?: string }): Built {
  const count = Math.max(1, Math.min(6, Number(rx.sets) || 1));
  if (rx.duration) {
    return {
      sets: Array.from({ length: count }, () => ({ reps: '', duration: String(rx.duration) })),
      durationType: 'timer',
      summary: `${count} x ${rx.duration}`,
      notes: null,
      rest: null,
    };
  }
  return reps(String(rx.reps ?? 10), count);
}

export function prescriptionFor(
  exercise: ExerciseLike,
  coach?: { sets?: number; reps?: string | number; duration?: string } | null,
): Prescription {
  if (coach && (coach.reps != null || coach.duration)) {
    return { ...fromCoach(coach), source: 'coach', basis: 'coach' };
  }
  const toks = tokens(exercise.name || '');
  for (const entry of TABLE) {
    if (!entry.all.every((w) => hasWord(toks, w))) continue;
    if (entry.none && entry.none.some((w) => hasWord(toks, w))) continue;
    return { ...entry.rx, source: entry.source, basis: 'table' };
  }
  const d = typeDefault(exercise, toks);
  console.warn(`[recovery-prescription] no entry for "${exercise.name}" (id ${exercise.id}); used the ${d.kind} default ${d.rx.summary}`);
  return { ...d.rx, source: d.source, basis: 'type' };
}
