/**
 * "Train this instead": what a member trains when a movement is marked PAINFUL.
 *
 * Before this, a painful movement paused every exercise in it and nothing took
 * its place. Now each paused exercise can be swapped for one that trains the
 * same part of the body without that movement.
 *
 * The lists are Mark's (approved 11 Dec 2026). Sources and the reasoning for
 * every row: claude/train-this-instead-research-11dec.md. Nothing goes into a
 * list without his say-so.
 *
 * RULES
 *   1. Only when the member answered the movement questions. At pain 9-10 or
 *      with a warning sign everything in the area is stopped and nothing is
 *      swapped; an old app build with no answers gets no swaps either.
 *   2. Two choices per row. The first is the one the app picks.
 *   3. A choice is dropped when its own movement is one the member marked
 *      painful (a split squat is no use when lunging hurts too).
 *      One exception: the glute bridge for a sore lower back. The library files
 *      it under "Hip Hinge", but it is McGill's own back exercise and the lower
 *      back recovery exercises already include it.
 *   4. A choice is dropped when the programme does not have the kit: machines
 *      need a full gym programme, dumbbells need a programme with weights.
 *   5. One of each per workout (assignSwaps). Two squat exercises in a workout
 *      become the first choice and the second choice; a third is paused.
 *   6. A swap brings its own sets and reps (swapSets): 3 x 10-12 when the
 *      exercise stands alone. Inside a superset or circuit the number of
 *      rounds stays as it is and only the reps change. Timed work stays timed.
 *
 * Jumping and running, calf raises, hip flexor drills and core work on a sore
 * lower back have no row: they are paused, as before.
 */

import { evaluateFlag, type ExerciseLike, type FlaggingRules, type SubstitutionPool } from "./programmeSubstitution";

/** Written to exercise_substitution_mappings.reduction_tier on a swap row made from these lists. */
export const TRAIN_INSTEAD_MARK = 'train_instead';

const GLUTE_BRIDGE = 342;   // Dumbbell Glute Bridge
const LEG_CURL = 1367;      // Machine Leg Curl (the seated machine)
const LEG_EXTENSION = 555;  // Leg Extension Machine
const HIP_ABDUCTION = 172;  // Banded Side-Lying Hip Abduction
const SPLIT_SQUAT = 357;    // Dumbbell Split Squat

/** Done one side at a time, so the reps read "10-12 each side". */
const EACH_SIDE = new Set<number>([HIP_ABDUCTION, SPLIT_SQUAT]);

/** Body area -> the paused exercise's movement -> [first choice, second choice]. */
const LISTS: Record<string, Record<string, number[]>> = {
  lower_back: {
    'Hip Hinge': [GLUTE_BRIDGE, LEG_CURL],
    'Squat': [SPLIT_SQUAT, LEG_EXTENSION],
    'Lunge': [LEG_EXTENSION, GLUTE_BRIDGE],
  },
  hip: {
    'Squat': [GLUTE_BRIDGE, LEG_CURL],
    'Hip Hinge': [LEG_CURL, LEG_EXTENSION],
    'Lunge': [GLUTE_BRIDGE, LEG_CURL],
  },
  knee: {
    'Squat': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Lunge': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Hip Hinge': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Knee Flexion': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Knee Extension': [GLUTE_BRIDGE, HIP_ABDUCTION],
  },
  quadriceps: {
    'Squat': [GLUTE_BRIDGE, LEG_CURL],
    'Lunge': [GLUTE_BRIDGE, LEG_CURL],
    'Knee Extension': [LEG_CURL, GLUTE_BRIDGE],
  },
  hamstrings: {
    'Hip Hinge': [LEG_EXTENSION, HIP_ABDUCTION],
    'Knee Flexion': [LEG_EXTENSION, HIP_ABDUCTION],
    'Lunge': [LEG_EXTENSION, HIP_ABDUCTION],
  },
  calf: {
    'Squat': [LEG_EXTENSION, HIP_ABDUCTION],
    'Lunge': [LEG_EXTENSION, HIP_ABDUCTION],
  },
  ankle_foot: {
    'Squat': [LEG_EXTENSION, LEG_CURL],
    'Lunge': [LEG_EXTENSION, LEG_CURL],
    'Hip Hinge': [LEG_CURL, HIP_ABDUCTION],
  },
};

/** Rule 3's exception: allowed for the area even though its own movement is marked painful. */
const ALWAYS_OK_FOR_AREA: Record<string, number[]> = {
  lower_back: [GLUTE_BRIDGE],
};

/** Programme kit levels with no machines and no free weights. */
const NO_WEIGHTS = new Set(['bodyweight', 'no_equipment', 'bands_only']);

function hasKit(e: ExerciseLike, programmeEquipment: string | null | undefined): boolean {
  const kit = (e.equipment || []).map((k) => String(k).toLowerCase());
  const level = String(programmeEquipment || '').toLowerCase();
  if (kit.includes('machine') && level !== 'full_gym') return false;
  if (kit.includes('dumbbell') && NO_WEIGHTS.has(level)) return false;
  return true;
}

export function isTrainInsteadMark(value: unknown): boolean {
  return value === TRAIN_INSTEAD_MARK;
}

/**
 * The swaps for one paused exercise, first choice first. Empty when the area
 * has no row for the movement, or every choice is ruled out.
 */
export function trainInsteadOptions(opts: {
  area: string | null | undefined;
  /** The movement the exercise was stopped for (FlagMatch.matched.movementPattern). */
  pattern: string | null | undefined;
  /** Where the stop list came from. Only 'responses' (the member's own answers) gets swaps. */
  source: 'responses' | 'ceiling' | 'outcome' | undefined;
  rules: FlaggingRules;
  pool: SubstitutionPool;
  byId: Map<number, ExerciseLike>;
  programmeEquipment: string | null | undefined;
  /** The exercise being paused: never offered as its own swap. */
  originalId: number;
}): ExerciseLike[] {
  if (opts.source !== 'responses') return [];
  const area = String(opts.area || '').toLowerCase();
  const ids = (LISTS[area] || {})[String(opts.pattern || '')] || [];
  const alwaysOk = ALWAYS_OK_FOR_AREA[area] || [];
  // The area's own "always fine" exercise is not swapped for something else.
  if (alwaysOk.includes(opts.originalId)) return [];
  const out: ExerciseLike[] = [];
  for (const id of ids) {
    if (id === opts.originalId) continue;
    const e = opts.byId.get(id);
    if (!e) continue;
    if ((opts.pool.neverOffer || []).some((rx) => rx.test(e.name || ''))) continue;
    if (!hasKit(e, opts.programmeEquipment)) continue;
    if (!alwaysOk.includes(id) && evaluateFlag(e, opts.rules).tier === 'stop') continue;
    out.push(e);
  }
  return out;
}

// ── One of each per workout ──────────────────────────────────────────────────

export interface SwapSlot {
  slotId: number;
  /** The swap the member chose for this exercise. */
  chosenId: number;
  /** This exercise's list, first choice first. */
  optionIds: number[];
}

/**
 * Give each paused slot in ONE workout its swap. `slots` in workout order;
 * `present` is every exercise the workout keeps (it is added to as swaps are
 * handed out). A slot gets the member's choice when the workout does not have
 * it yet, otherwise the other choice on its list, otherwise null (paused).
 *
 * The app shows the same result before the member applies anything
 * (meridian-mobile lib/reviewPlan.ts). If this changes, change it there.
 */
export function assignSwaps(slots: SwapSlot[], present: Iterable<number>): Map<number, number | null> {
  const used = new Set<number>(present);
  const out = new Map<number, number | null>();
  for (const s of slots) {
    const pick = !used.has(s.chosenId) && s.optionIds.includes(s.chosenId)
      ? s.chosenId
      : (s.optionIds.find((id) => !used.has(id)) ?? null);
    if (pick != null) used.add(pick);
    out.set(s.slotId, pick);
  }
  return out;
}

// ── Sets and reps ────────────────────────────────────────────────────────────

export const SWAP_SETS = 3;
export const SWAP_REPS = '10-12';

/** "12", "8-10", "10 each side": counted reps. Not "40 sec", "15 cal", "40 m", "AMRAP". */
function isCountedReps(reps: unknown): boolean {
  const r = String(reps ?? '').trim().toLowerCase();
  if (!/^\d/.test(r)) return false;
  return !/(sec|min|cal|km|mile|metre|meter|\bm\b|:)/.test(r);
}

function hasTime(set: any): boolean {
  const d = set?.duration;
  if (typeof d === 'number') return d > 0;
  return String(d ?? '').trim() !== '';
}

function repsFor(substituteId: number): string {
  return EACH_SIDE.has(substituteId) ? `${SWAP_REPS} each side` : SWAP_REPS;
}

/** A block of one exercise in a normal workout: the exercise stands alone. */
export function standsAlone(blockType: string | null | undefined, workoutType: string | null | undefined): boolean {
  const b = String(blockType || 'single').toLowerCase();
  const w = String(workoutType || 'regular').toLowerCase();
  return b === 'single' && w !== 'circuit' && w !== 'interval';
}

/**
 * The swap's own sets, from the sets of the exercise it replaces.
 *   standing alone:        3 sets of 10-12
 *   in a superset/circuit: same number of sets, counted reps become 10-12
 *   timed or measured work (40 sec, 15 cal, 40 m): left exactly as it is
 */
export function swapSets(originalSets: unknown, substituteId: number, alone: boolean): any[] {
  const sets: any[] = Array.isArray(originalSets) ? originalSets : [];
  const reps = repsFor(substituteId);
  if (sets.length === 0) {
    return Array.from({ length: SWAP_SETS }, () => ({ reps, duration: '' }));
  }
  const counted = (s: any) => !hasTime(s) && isCountedReps(s?.reps);
  if (!sets.some(counted)) return sets;
  if (alone) {
    const model = sets.find(counted);
    return Array.from({ length: SWAP_SETS }, () => ({ ...model, reps }));
  }
  return sets.map((s) => (counted(s) ? { ...s, reps } : s));
}

/** "3 x 10-12", "4 x 10-12 each side", or null when the sets were left as they are. */
export function swapSummary(originalSets: unknown, substituteId: number, alone: boolean): string | null {
  const before: any[] = Array.isArray(originalSets) ? originalSets : [];
  const after = swapSets(originalSets, substituteId, alone);
  if (after === before && before.length > 0) return null;
  const reps = repsFor(substituteId);
  if (!after.every((s) => String(s?.reps ?? '') === reps)) return null;
  return `${after.length} x ${reps}`;
}

/**
 * The swapped exercise as the workout shows it. `exercise` is the slot's own
 * row with the swap's library id, name and picture already in place. The load,
 * tempo and notes belonged to the exercise that was paused, so they go.
 */
export function withSwapPrescription<T extends Record<string, any>>(
  exercise: T,
  substituteId: number,
  blockType: string | null | undefined,
  workoutType: string | null | undefined,
): T {
  return {
    ...exercise,
    sets: swapSets(exercise.sets, substituteId, standsAlone(blockType, workoutType)),
    isTrainInstead: true,
    load: null,
    tempo: null,
    notes: null,
  };
}

// ── Rest ─────────────────────────────────────────────────────────────────────

/** Coaching bible section 8, rest hierarchy: "90s mid accessory". */
export const SWAP_REST = '90 sec';
const SWAP_REST_SECONDS = 90;

/** "3 min" -> 180, "90 sec" -> 90, "2-3 min" -> 120, 45 -> 45. Null when it cannot be read. */
function restSeconds(rest: unknown): number | null {
  if (typeof rest === 'number') return Number.isFinite(rest) ? rest : null;
  const m = String(rest ?? '').trim().toLowerCase().match(/^(\d+(?:\.\d+)?)\s*(?:-\s*\d+(?:\.\d+)?\s*)?(min|m|sec|s)?/);
  if (!m) return null;
  const n = Number(m[1]);
  return m[2] === 'min' || m[2] === 'm' ? n * 60 : n;
}

/**
 * The rest for a block whose exercise is now a "train this instead" swap. A
 * back squat rests 3 minutes; the glute bridge in its place does not. Only a
 * swap that stands alone, and only ever shortened: a rest of 90 seconds or
 * less is left as it is.
 */
export function withSwapRest<T extends Record<string, any>>(block: T, workoutType: string | null | undefined): T {
  if (!standsAlone(block.blockType, workoutType)) return block;
  if (!(block.exercises || []).some((e: any) => e?.isTrainInstead)) return block;
  const seconds = restSeconds(block.rest);
  return seconds != null && seconds > SWAP_REST_SECONDS ? { ...block, rest: SWAP_REST } : block;
}
