/**
 * Body-map programme substitution: what to flag, and what to offer instead.
 *
 * THE COACHING INTENT, in one line: keep people training, safely, out of pain.
 *
 * An assessment produces two lists of movement patterns for the sore area:
 *
 *   STOP       — nothing in this pattern this week. The slot is PAUSED. The
 *                coach's recovery exercises for the area are not slot fillers:
 *                they go into each affected workout ONCE, as a short block at
 *                the end of the warm-up (see recoveryDrillsFor below).
 *   GO EASIER  — same movement, same side, same muscle, one step easier.
 *                If the library has no easier version, the exercise is
 *                reduced (fewer sets/reps) rather than swapped for something
 *                that is not really the same exercise.
 *
 * A substitute is therefore never "any exercise from a list". For GO EASIER it
 * is the closest thing to what the athlete was already doing, one notch down.
 * For STOP there is no substitute at all (9 Dec 2026). The recovery list used
 * to fill every stopped slot, so a programme with 21 stopped exercises became
 * Cat Cow 21 times, each one carrying the sets and rest of the squat or
 * deadlift it replaced. A recovery drill is not a replacement for a lift.
 */

import { prescriptionFor } from "./recoveryPrescriptions";

export interface ExerciseLike {
  id: number;
  name: string;
  imageUrl?: string | null;
  muxPlaybackId?: string | null;
  /** The one muscle the exercise is FOR. */
  primaryMuscle?: string | null;
  mainMuscle?: string[] | null;
  equipment?: string[] | null;
  movement?: string[] | null;
  mechanics?: string[] | null;
  level?: string | null;
  exerciseType?: string | null;
  laterality?: string | null;
}

export type FlagTier = 'stop' | 'easier';

export interface FlaggingRules {
  /** STOP: no version of these patterns may be offered. */
  movementPatterns: string[];
  /** GO EASIER: keep the pattern, offer a gentler version. */
  cautionPatterns: string[];
  /** Legacy AND-refinements on the STOP rule (outcome-level config). */
  muscles: string[];
  equipment: string[];
  levels: string[];
  mechanics: string[];
  /**
   * Per-exercise changes to the patterns, from the questions that name their
   * exercises one by one (MovementCheck.includeIds / excludeIds). See
   * patternsUnder.
   */
  patternEdits?: PatternEdits;
}

/** Keyed by exercise id: patterns the questions add to an exercise, and patterns they take off it. */
export interface PatternEdits {
  add: Record<string, string[]>;
  remove: Record<string, string[]>;
}

/** What the coach configured on the outcome. */
export interface SubstitutionPool {
  /** Kept for old rows; no longer used to derive swaps. */
  allowedPatterns: string[];
  /** Recovery exercises for the area, in coach priority order. Done once per workout, never as slot fillers. */
  substituteExerciseIds: number[];
  coachingNote?: string;
  /** Optional coach-written sets per recovery exercise, keyed by exercise id: { "123": { sets: 3, reps: "6 per side" } } or { sets: 3, duration: "15 sec" }. */
  drillPrescriptions?: Record<string, { sets?: number; reps?: string | number; duration?: string }>;
  /**
   * Exercises the coach never wants given to someone with pain in this body
   * area: not in the recovery block, not as a swap. Set from the area of the
   * assessment (see neverOfferFor), not stored on the outcome.
   */
  neverOffer?: RegExp[];
  /**
   * Recovery exercises left out of THIS member's warm-up: they marked painful a
   * question that names the exercise (a Side Plank when planks are painful, a
   * Bird Dog when dead bugs and bird dogs are). Set from the assessment (see
   * leaveOutIdsFor), not stored on the outcome.
   */
  leaveOutIds?: number[];
}

/**
 * The coach's "never for this body area" list. An exercise named here is kept
 * out of the recovery block and out of the swap suggestions for that area,
 * whatever the area's list or the ranking says.
 *
 * Matched on the exercise NAME, so every version of the exercise is covered.
 */
const NEVER_OFFER_BY_AREA: Record<string, RegExp[]> = {
  // Mark, 9 Dec 2026: "a spanish squat is also a very intense knee exercise, I
  // wouldn't have that anywhere near a knee rehab programme, not least at the
  // beginning."
  // Wall Sit added the same day: with thighs level it sits at the knee angle
  // that loads the kneecap joint most (claude/knee-and-quad-recovery-block-research-9dec.md).
  knee: [/spanish\s+squat/i, /wall\s+sit/i],
  quadriceps: [/spanish\s+squat/i],
};

export function neverOfferFor(bodyPart: string | null | undefined): RegExp[] {
  return NEVER_OFFER_BY_AREA[String(bodyPart || '').toLowerCase()] || [];
}

function isNeverOffered(pool: SubstitutionPool, e: ExerciseLike): boolean {
  return (pool.neverOffer || []).some((rx) => rx.test(e.name || ''));
}

export interface FlagMatch {
  flagged: boolean;
  tier: FlagTier | null;
  /** Human-readable, e.g. "Stop: Horizontal Push" / "Go easier: Horizontal Pull". */
  reason: string;
  reasonType: 'movement_pattern' | 'muscle' | 'equipment' | 'level' | 'mechanics';
  matched: {
    movementPattern: string | null;
    muscle: string | null;
    equipment: string | null;
    level: string | null;
    mechanics: string | null;
  };
}

export function rulesFromOutcome(outcome: any): FlaggingRules {
  return {
    movementPatterns: outcome?.flaggingMovementPatterns || [],
    cautionPatterns: outcome?.cautionMovementPatterns || [],
    muscles: outcome?.flaggingMuscles || [],
    equipment: outcome?.flaggingEquipment || [],
    levels: outcome?.flaggingLevel || [],
    mechanics: outcome?.flaggingMechanics || [],
  };
}

export function poolFromOutcome(outcome: any): SubstitutionPool {
  const raw = outcome?.substitutionRules as any;
  const pool = Array.isArray(raw) ? raw[0] : raw;
  return {
    allowedPatterns: pool?.allowedPatterns || [],
    substituteExerciseIds: pool?.substituteExerciseIds || [],
    coachingNote: pool?.coachingNote || undefined,
    drillPrescriptions: pool?.drillPrescriptions && typeof pool.drillPrescriptions === 'object' ? pool.drillPrescriptions : undefined,
  };
}

export function hasAnyCriteria(rules: FlaggingRules): boolean {
  return rules.movementPatterns.length > 0
    || rules.cautionPatterns.length > 0
    || rules.muscles.length > 0
    || rules.equipment.length > 0
    || rules.levels.length > 0
    || rules.mechanics.length > 0;
}

// ── Library tag hygiene ──────────────────────────────────────────────────────

/**
 * `movement` is not a list of movement patterns. It is a mixed bag: seven in
 * ten exercises carry "Bilateral"/"Unilateral" there, which say how many limbs
 * are involved, not what the movement IS.
 */
const LATERALITY_TAGS = new Set([
  'Bilateral (2 Arms and/or 2 Legs)',
  'Unilateral (Single Arm or Leg)',
  'Alternating',
  'Contralateral (Opposite Side Arm & Leg)',
  'Ipsilateral (Same Side Arm & Leg)',
]);

/** Work that is not training and can never replace training. */
const NON_TRAINING_PATTERNS = new Set(['Mobility', 'Static Stretches', 'Dynamic Stretches']);

export function realPatterns(e: ExerciseLike): string[] {
  return (e.movement || []).filter((m) => m && !LATERALITY_TAGS.has(m));
}

/**
 * The exercise's patterns as the member's questions see them. A question can
 * name exercises its tags miss (a plank has no tag that says "plank") and
 * leave out exercises its tags catch (a bike is "Cardio" but nothing lands).
 */
export function patternsUnder(e: ExerciseLike, edits?: PatternEdits | null): string[] {
  const real = realPatterns(e);
  if (!edits) return real;
  const remove = edits.remove[String(e.id)];
  const add = edits.add[String(e.id)];
  if (!remove && !add) return real;
  const out = remove ? real.filter((p) => !remove.includes(p)) : [...real];
  for (const p of add || []) if (!out.includes(p)) out.push(p);
  return out;
}

function isNonTraining(e: ExerciseLike): boolean {
  const real = realPatterns(e);
  return real.length > 0 && real.every((m) => NON_TRAINING_PATTERNS.has(m));
}

/** Single-arm/leg or both — read from the column, falling back to the tags. */
function lateralityOf(e: ExerciseLike): 'unilateral' | 'bilateral' | null {
  const col = e.laterality ? String(e.laterality).toLowerCase() : '';
  if (col === 'unilateral' || col === 'bilateral') return col;
  const tags = e.movement || [];
  if (tags.some((t) => /^Unilateral|^Alternating|^Contralateral|^Ipsilateral/.test(t))) return 'unilateral';
  if (tags.some((t) => /^Bilateral/.test(t))) return 'bilateral';
  return null;
}

// ── Difficulty ladder ────────────────────────────────────────────────────────

const LEVEL_ORDER = ['beginner', 'intermediate', 'advanced'];
const NEVER_OFFER_LEVEL = 'advanced';

function levelIndex(e: ExerciseLike): number | null {
  if (!e.level) return null;
  const i = LEVEL_ORDER.indexOf(String(e.level).toLowerCase());
  return i === -1 ? null : i;
}

/**
 * How demanding the kit is. Barbell is the most demanding thing to hold with a
 * sore joint (fixed path, two hands locked together); bands and bodyweight the
 * least. Accessories (bench, box, ball) say nothing about load and are ignored.
 */
const KIT_RANK: Record<string, number> = {
  'Barbell': 5, 'EZ Bar': 5, 'Landmine': 5,
  'Dumbbell': 4, 'Kettlebell': 4, 'Plate': 4, 'Medicine Ball': 4,
  'Cable': 3, 'Cable Machine': 3, 'Machine': 3, 'TRX': 3,
  'Long Band': 2, 'Short Band': 2, 'Band': 2,
  'Bodyweight': 1,
};

/**
 * Pulling your own bodyweight (chin-up, pull-up, inverted row) is the HARDEST
 * version of a pull, not the easiest, so bodyweight ranks with the barbell
 * for those patterns. For a push, a squat or a lunge it stays the easiest.
 */
const BODYWEIGHT_IS_HEAVY = new Set(['Vertical Pull', 'Horizontal Pull']);

function kitRank(e: ExerciseLike): number | null {
  const heavyBodyweight = realPatterns(e).some((p) => BODYWEIGHT_IS_HEAVY.has(p));
  const ranks = (e.equipment || [])
    .map((k) => (k === 'Bodyweight' && heavyBodyweight ? 5 : KIT_RANK[k]))
    .filter((r): r is number => r != null);
  return ranks.length ? Math.max(...ranks) : null;
}

/** Chest-supported, seated, kneeling: the body is braced, the sore joint has less to stabilise. */
function isSupported(e: ExerciseLike): boolean {
  if ((e.equipment || []).includes('Bench')) return true;
  return /\b(chest[- ]supported|supported|seated|half[- ]kneeling|kneeling|tall[- ]kneeling|incline|lying|prone|floor)\b/i.test(e.name);
}

/**
 * One number, higher = harder. Level dominates, then kit, then support.
 * Unknown level is treated as intermediate so an untagged exercise is neither
 * an automatic "easier" nor automatically excluded.
 */
function difficulty(e: ExerciseLike): number {
  const lvl = levelIndex(e) ?? 1;
  const kit = kitRank(e) ?? 3;
  return lvl * 100 + kit * 10 - (isSupported(e) ? 5 : 0);
}

// ── Flagging ─────────────────────────────────────────────────────────────────

function overlap(a?: string[] | null, b?: string[] | null): string[] {
  if (!a || !b) return [];
  const setB = new Set(b);
  return a.filter((x) => setB.has(x));
}

const NONE: FlagMatch = {
  flagged: false,
  tier: null,
  reason: '',
  reasonType: 'movement_pattern',
  matched: { movementPattern: null, muscle: null, equipment: null, level: null, mechanics: null },
};

/**
 * Does this exercise trip the rules, and at which tier?
 *
 * STOP is checked first: AND across the configured categories, ANY within a
 * category, unconfigured categories impose nothing. Then GO EASIER: a shared
 * real pattern is enough.
 */
/**
 * Warm-up and mobility work is not loaded training. A World's Greatest
 * Stretch is tagged as a hinge and a squat because that is what the body
 * does in it, but "stop hinging" is about deadlifts, not about the warm-up.
 */
function isWarmUpOrMobility(e: ExerciseLike): boolean {
  if ((e.movement || []).some((m) => NON_TRAINING_PATTERNS.has(m))) return true;
  return String(e.exerciseType || '').toLowerCase() === 'general';
}

export function evaluateFlag(exercise: ExerciseLike, rules: FlaggingRules): FlagMatch {
  if (!hasAnyCriteria(rules)) return NONE;
  if (isWarmUpOrMobility(exercise)) return NONE;

  const firstOverlap = (values: string[] | null | undefined, wanted: string[]): string | null | undefined => {
    if (wanted.length === 0) return undefined;   // not configured: no constraint
    if (!values || values.length === 0) return null;
    return values.find((v) => wanted.includes(v)) ?? null;
  };

  const stopConfigured = rules.movementPatterns.length > 0 || rules.muscles.length > 0
    || rules.equipment.length > 0 || rules.mechanics.length > 0 || rules.levels.length > 0;

  if (stopConfigured) {
    const movementPattern = firstOverlap(patternsUnder(exercise, rules.patternEdits), rules.movementPatterns);
    const muscle = movementPattern === null ? null : firstOverlap(exercise.mainMuscle, rules.muscles);
    const equipment = muscle === null ? null : firstOverlap(exercise.equipment, rules.equipment);
    const mechanics = equipment === null ? null : firstOverlap(exercise.mechanics, rules.mechanics);
    let level: string | null | undefined = undefined;
    let ok = movementPattern !== null && muscle !== null && equipment !== null && mechanics !== null;
    if (ok && rules.levels.length > 0) {
      if (!exercise.level || !rules.levels.includes(exercise.level)) ok = false;
      else level = exercise.level;
    }
    if (ok) {
      const parts: string[] = [];
      if (movementPattern) parts.push(movementPattern);
      if (muscle) parts.push(`muscle: ${muscle}`);
      if (equipment) parts.push(`equipment: ${equipment}`);
      if (mechanics) parts.push(`mechanics: ${mechanics}`);
      if (level) parts.push(`level: ${level}`);
      return {
        flagged: true,
        tier: 'stop',
        reason: `Stop: ${parts.join(' + ')}`,
        reasonType: movementPattern ? 'movement_pattern' : muscle ? 'muscle' : equipment ? 'equipment' : mechanics ? 'mechanics' : 'level',
        matched: {
          movementPattern: movementPattern ?? null,
          muscle: muscle ?? null,
          equipment: equipment ?? null,
          level: level ?? null,
          mechanics: mechanics ?? null,
        },
      };
    }
  }

  if (rules.cautionPatterns.length > 0) {
    const hit = patternsUnder(exercise, rules.patternEdits).find((p) => rules.cautionPatterns.includes(p));
    if (hit) {
      return {
        flagged: true,
        tier: 'easier',
        reason: `Go easier: ${hit}`,
        reasonType: 'movement_pattern',
        matched: { movementPattern: hit, muscle: null, equipment: null, level: null, mechanics: null },
      };
    }
  }

  return NONE;
}

// ── Ranking ──────────────────────────────────────────────────────────────────

export interface SubstituteCandidate {
  id: number;
  name: string;
  imageUrl: string | null;
  movementPatterns: string[];
  equipment: string[];
  /** 'curated' = the coach's recovery work. 'derived' = same movement, one step easier. */
  source: 'curated' | 'derived';
  reason: string;
  score: number;
}

function thumb(e: ExerciseLike): string | null {
  return e.imageUrl
    || (e.muxPlaybackId ? `https://image.mux.com/${e.muxPlaybackId}/thumbnail.png?width=200` : null);
}

/** Words that say what an exercise IS, once kit and filler are stripped: "bench press", "row", "pulldown". */
const NOISE_WORDS = new Set(['a','an','the','and','or','with','on','of','to','in','from','grip','position','single','dual','double',
  'barbell','dumbbell','dumbbells','db','kettlebell','kb','cable','machine','band','bands','trx','bodyweight','plate','landmine','ez','bar',
  'seated','standing','kneeling','half','tall','prone','supine','lying','incline','decline','flat','floor','chest','supported','bench',
  'alternating','unilateral','bilateral','arm','leg','arms','legs','one','two','left','right','neutral','pronated','supinated','wide','close','narrow','reverse']);
function nameWords(e: ExerciseLike): Set<string> {
  return new Set(e.name.toLowerCase().replace(/[^a-z\s-]/g, ' ').split(/[\s-]+/).filter((w) => w && !NOISE_WORDS.has(w)));
}
function sharedNameWords(a: ExerciseLike, b: ExerciseLike): number {
  const wb = nameWords(b);
  let n = 0;
  for (const w of nameWords(a)) if (wb.has(w)) n++;
  return n;
}

/** Tags that describe what any exercise also does, not a separate movement. */
const GENERIC_PATTERNS = new Set(['Core', 'General Conditioning']);
/** Buckets with no shape to match a substitute on. Reduce, never swap. */
const NO_SWAP_PATTERNS = new Set(['Cardio', 'General Conditioning']);

const KIT_WORD: Record<number, string> = { 5: 'barbell', 4: 'dumbbells', 3: 'cable or machine', 2: 'a band', 1: 'bodyweight' };

/** The kit that sets the exercise's load, named as the library names it: "TRX", "a band", "dumbbells". */
function kitName(e: ExerciseLike): string | null {
  const heavy = realPatterns(e).some((p) => BODYWEIGHT_IS_HEAVY.has(p));
  const ranked = (e.equipment || [])
    .map((k) => ({ k, r: k === 'Bodyweight' && heavy ? 5 : KIT_RANK[k] }))
    .filter((x): x is { k: string; r: number } => x.r != null)
    .sort((a, b) => b.r - a.r);
  const k = ranked[0]?.k;
  if (!k) return null;
  const pretty: Record<string, string> = {
    'Barbell': 'a barbell', 'EZ Bar': 'an EZ bar', 'Landmine': 'a landmine', 'Dumbbell': 'dumbbells',
    'Kettlebell': 'a kettlebell', 'Plate': 'a plate', 'Medicine Ball': 'a medicine ball', 'Cable': 'a cable',
    'Cable Machine': 'a cable', 'Machine': 'a machine', 'TRX': 'a TRX', 'Long Band': 'a band', 'Short Band': 'a band',
    'Band': 'a band', 'Bodyweight': 'bodyweight',
  };
  return pretty[k] || k.toLowerCase();
}

/** "Same movement — dumbbells instead of barbell, chest-supported." Built from what changed. */
function describeEasier(original: ExerciseLike, candidate: ExerciseLike): string {
  const changed: string[] = [];
  const ok = kitRank(original), ck = kitRank(candidate);
  if (ok != null && ck != null && ck < ok) changed.push(`${kitName(candidate) || KIT_WORD[ck]} instead of ${kitName(original) || KIT_WORD[ok]}`);
  const ol = levelIndex(original), cl = levelIndex(candidate);
  if (ol != null && cl != null && cl < ol) changed.push(`${LEVEL_ORDER[cl]} rather than ${LEVEL_ORDER[ol]}`);
  if (!isSupported(original) && isSupported(candidate)) changed.push('more supported');
  const muscle = original.primaryMuscle && candidate.primaryMuscle === original.primaryMuscle
    ? `, still works your ${String(original.primaryMuscle).toLowerCase()}` : '';
  return changed.length
    ? `Same movement, one step easier - ${changed.join(', ')}${muscle}.`
    : `Same movement, a gentler version${muscle}.`;
}

/**
 * Rank replacements for one flagged exercise.
 *
 * GO EASIER: hard requirements first — same real pattern (the flagged one),
 * same primary muscle, strictly easier on the ladder, not a stretch, not
 * advanced. Then rank by closeness: the smallest step down wins, same side
 * (single/double arm) strongly preferred, same mechanics and type a nudge.
 * An empty result is meaningful: the library has no easier version, so the
 * caller offers Reduce.
 *
 * STOP: always empty. A stopped exercise is paused, never swapped.
 */
export function rankSubstitutes(opts: {
  original: ExerciseLike;
  rules: FlaggingRules;
  pool: SubstitutionPool;
  allExercises: ExerciseLike[];
  limit?: number;
}): SubstituteCandidate[] {
  const { original, rules, pool, allExercises } = opts;
  const limit = opts.limit ?? 6;
  const byId = new Map(allExercises.map((e) => [e.id, e]));

  const originalFlag = evaluateFlag(original, rules);
  if (!originalFlag.flagged) return [];

  // STOP: the slot is paused. Nothing replaces it. The coach's recovery
  // exercises reach the athlete through recoveryDrillsFor(), once per workout.
  if (originalFlag.tier === 'stop') return [];

  // ── GO EASIER ──
  const flaggedPattern = originalFlag.matched.movementPattern as string;
  // "Cardio" is a bucket, not a movement: a wall ball and an elliptical share
  // the tag and nothing else. There is no "same movement, one step easier"
  // to find, so the honest offer is fewer rounds — the caller falls back to
  // Reduce when this comes back empty.
  if (NO_SWAP_PATTERNS.has(flaggedPattern)) return [];
  const oDiff = difficulty(original);
  const oLat = lateralityOf(original);
  const oPrimary = original.primaryMuscle || null;

  const scored: SubstituteCandidate[] = [];
  for (const candidate of allExercises) {
    if (candidate.id === original.id) continue;
    if (isNonTraining(candidate)) continue;
    if (isNeverOffered(pool, candidate)) continue;
    const cLevel = candidate.level ? String(candidate.level).toLowerCase() : null;
    if (cLevel === NEVER_OFFER_LEVEL) continue;
    if (evaluateFlag(candidate, rules).tier === 'stop') continue;
    if (candidate.exerciseType && original.exerciseType && candidate.exerciseType !== original.exerciseType
        && (candidate.exerciseType === 'general' || original.exerciseType === 'general')) continue;

    // Same movement: the flagged pattern must survive...
    const cPatterns = realPatterns(candidate);
    if (!cPatterns.includes(flaggedPattern)) continue;
    // ...and nothing gets ADDED. A TRX atomic push-up is a push plus a knee
    // tuck; lighter kit than a dumbbell press, but a combination move is
    // never "the same exercise, one step easier".
    const oPatterns = new Set(realPatterns(original));
    if (cPatterns.some((p) => !oPatterns.has(p) && !GENERIC_PATTERNS.has(p))) continue;

    // Same kind of exercise: an isolation move is not replaced by a compound one.
    if (original.mechanics?.length && candidate.mechanics?.length
        && overlap(original.mechanics, candidate.mechanics).length === 0) continue;

    // Same job: primary muscle when both are tagged, else a shared main muscle.
    const cPrimary = candidate.primaryMuscle || null;
    if (oPrimary && cPrimary) {
      if (oPrimary !== cPrimary) continue;
    } else if (overlap(original.mainMuscle, candidate.mainMuscle).length === 0) {
      continue;
    }

    // One step easier: strictly lower on the ladder.
    const cDiff = difficulty(candidate);
    if (cDiff >= oDiff) continue;

    const isCurated = pool.substituteExerciseIds.includes(candidate.id);
    let score = 0;
    // Closest step down first. Gap is at most ~250; keep it dominant but bounded.
    score -= (oDiff - cDiff);
    const cLat = lateralityOf(candidate);
    if (oLat && cLat) score += oLat === cLat ? 40 : -40;
    if (original.exerciseType && candidate.exerciseType === original.exerciseType) score += 8;
    // "Dumbbell Bench Press" for "Barbell Bench Press": the name says it is the same exercise.
    score += Math.min(sharedNameWords(original, candidate), 3) * 8;
    if (cLevel == null) score -= 6;
    if (isCurated) score += 25;

    scored.push({
      id: candidate.id,
      name: candidate.name,
      imageUrl: thumb(candidate),
      movementPatterns: candidate.movement || [],
      equipment: candidate.equipment || [],
      source: isCurated ? 'curated' : 'derived',
      reason: describeEasier(original, candidate),
      score,
    });
  }

  scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return scored.slice(0, limit);
}

// ── Recovery block ───────────────────────────────────────────────────────────

export interface RecoveryDrill {
  exerciseLibraryId: number;
  name: string;
  imageUrl: string | null;
  /** The `sets` JSONB array, in the same shape programme exercises use. */
  sets: Array<{ reps: string; duration: string }>;
  durationType: 'text' | 'timer';
  /** "2 x 12" / "4 then 2 each side, 8 sec holds", for the review screen. */
  summary: string;
  /** How to do it, when the numbers alone do not say (hold length, effort, each side). */
  notes: string | null;
  /** Rest between sets ("2 min"), or null for the app's default. */
  rest: string | null;
  /** Where the numbers came from: the coach, the exercise's own entry, or its type. */
  basis: 'coach' | 'table' | 'type';
}

/** At most this many drills in the block: it is a primer, not a second workout. */
export const MAX_RECOVERY_DRILLS = 5;

/**
 * The coach's recovery exercises for the area, each with a prescription of its
 * own. Added to a workout ONCE, at the end of the warm-up.
 *
 * The numbers are per exercise and come from recoveryPrescriptions.ts: the
 * coach's own numbers on the outcome first (drillPrescriptions), then the
 * exercise's researched entry, then a default for its type.
 */
export function recoveryDrillsFor(pool: SubstitutionPool, allExercises: ExerciseLike[]): RecoveryDrill[] {
  const byId = new Map(allExercises.map((e) => [e.id, e]));
  const out: RecoveryDrill[] = [];
  // The coach's list, in the coach's order, up to the cap. Exercises that load
  // the same tissue share a group and only ONE of a group is taken: the
  // gentlest stage on the list (lowest rank), the coach's order settling a tie.
  const listed: Array<{ e: ExerciseLike; rx: ReturnType<typeof prescriptionFor> }> = [];
  for (const id of pool.substituteExerciseIds) {
    const e = byId.get(id);
    if (!e || listed.some((l) => l.e.id === e.id)) continue;
    if (isNeverOffered(pool, e)) continue;
    // Named by a question this member marked painful: not in their warm-up.
    if ((pool.leaveOutIds || []).includes(e.id)) continue;
    listed.push({ e, rx: prescriptionFor(e, pool.drillPrescriptions?.[String(id)]) });
  }
  const groupPick = new Map<string, number>();
  for (const l of listed) {
    if (!l.rx.group) continue;
    const current = groupPick.get(l.rx.group);
    const currentRank = current == null ? Infinity : listed.find((x) => x.e.id === current)!.rx.rank;
    if (l.rx.rank < currentRank) groupPick.set(l.rx.group, l.e.id);
  }
  const taken: Array<{ drill: RecoveryDrill; stage: number; order: number }> = [];
  for (const { e, rx } of listed) {
    if (taken.length >= MAX_RECOVERY_DRILLS) break;
    if (rx.group && groupPick.get(rx.group) !== e.id) continue;
    taken.push({
      stage: rx.stage,
      order: taken.length,
      drill: {
        exerciseLibraryId: e.id,
        name: e.name,
        imageUrl: thumb(e),
        sets: rx.sets,
        durationType: rx.durationType,
        summary: rx.summary,
        notes: rx.notes,
        rest: rx.rest,
        basis: rx.basis,
      },
    });
  }
  // Warm-up order: soft tissue, then mobility, then stretches, then holds and
  // activation. Within a stage the coach's own order stands.
  taken.sort((a, b) => a.stage - b.stage || a.order - b.order);
  for (const t of taken) out.push(t.drill);
  return out;
}

// ── Tiers from an assessment ─────────────────────────────────────────────────

export type MovementResponse = 'fine' | 'manageable' | 'painful';

export interface MovementCheck {
  key: string;
  label: string;
  patterns: string[];
  /** Library exercise shown as the picture when the athlete has no programme exercise for it. */
  cueExerciseId?: number | null;
  /**
   * Exercises this question covers whatever their tags say. They are treated
   * as carrying the question's first pattern. A question made only of a list
   * has one made-up pattern no exercise carries (PLANK_WORK, BRACING_DRILLS).
   */
  includeIds?: number[];
  /** Exercises that carry one of the patterns but are NOT covered by this question. */
  excludeIds?: number[];
  /**
   * The key of the question this one was split from. An assessment made before
   * the split has an answer under the old key only; that answer is used.
   */
  was?: string;
}

/**
 * Pattern names that belong to a question, not to the library: no exercise is
 * tagged with them. The exercises come from the question's own list
 * (bodyMapQuestionLists.ts).
 */
export const PLANK_WORK = 'Plank Work';
export const BRACING_DRILLS = 'Bracing Drills';

/** The per-exercise pattern changes that an area's questions ask for. */
export function patternEditsFor(checks: MovementCheck[] | null | undefined): PatternEdits | undefined {
  const add: Record<string, string[]> = {};
  const remove: Record<string, string[]> = {};
  const put = (into: Record<string, string[]>, id: number, patterns: string[]) => {
    const list = into[String(id)] || (into[String(id)] = []);
    for (const p of patterns) if (!list.includes(p)) list.push(p);
  };
  for (const c of checks || []) {
    const own = (c.patterns || [])[0];
    if (own) for (const id of c.includeIds || []) put(add, id, [own]);
    for (const id of c.excludeIds || []) put(remove, id, c.patterns || []);
  }
  return Object.keys(add).length > 0 || Object.keys(remove).length > 0 ? { add, remove } : undefined;
}

/**
 * Recovery exercises to leave out of this member's warm-up: the ones a question
 * names in its own list, when the member marked that question painful. Only
 * from the member's own answers, not at pain 9-10.
 */
export function leaveOutIdsFor(
  checks: MovementCheck[] | null | undefined,
  tiers: { stop: string[]; source?: 'responses' | 'ceiling' | 'outcome' },
  recoveryIds: number[],
): number[] {
  if (tiers.source !== 'responses') return [];
  const out: number[] = [];
  for (const c of checks || []) {
    if (!c.includeIds || c.includeIds.length === 0) continue;
    if (!(c.patterns || []).every((p) => tiers.stop.includes(p))) continue;
    for (const id of c.includeIds) if (recoveryIds.includes(id) && !out.includes(id)) out.push(id);
  }
  return out;
}

/**
 * Turn what the athlete told us into STOP / GO EASIER lists.
 *
 *   painful     -> stop
 *   manageable  -> go easier
 *   fine        -> nothing at 1-6; go easier at 7-8 (an 8/10 shoulder does not
 *                  get heavy rows because rows did not hurt at that moment)
 *   9-10, or any red flag -> stop everything the area is involved in
 *
 * With no responses (older app build, or an area with no checks configured)
 * the outcome's own flag lists are used unchanged.
 */
export function tiersFromAssessment(opts: {
  severity: number;
  redFlags?: string[] | null;
  responses?: Record<string, MovementResponse> | null;
  checks?: MovementCheck[] | null;
  outcome?: any;
}): { stop: string[]; easier: string[]; source: 'responses' | 'ceiling' | 'outcome' } {
  const { severity, outcome } = opts;
  const checks = opts.checks || [];
  const responses = opts.responses || {};
  const allPatterns = Array.from(new Set(checks.flatMap((c) => c.patterns || [])));
  const redFlagged = (opts.redFlags || []).some((f) => f && f !== 'none');

  if (checks.length > 0 && (severity >= 9 || redFlagged)) {
    return { stop: allPatterns, easier: [], source: 'ceiling' };
  }

  // A question split from an older one takes the older answer until the member reassesses.
  const answerTo = (c: MovementCheck): MovementResponse | undefined =>
    responses[c.key] ?? (c.was ? responses[c.was] : undefined);
  const answered = checks.filter((c) => answerTo(c));
  if (answered.length > 0) {
    const stop = new Set<string>();
    const easier = new Set<string>();
    for (const c of checks) {
      const r = answerTo(c);
      const eff: MovementResponse | null =
        r === 'painful' ? 'painful'
        : r === 'manageable' ? 'manageable'
        : r === 'fine' ? (severity >= 7 ? 'manageable' : 'fine')
        : (severity >= 7 ? 'manageable' : null);   // unanswered at high severity: caution
      if (eff === 'painful') c.patterns.forEach((p) => stop.add(p));
      else if (eff === 'manageable') c.patterns.forEach((p) => easier.add(p));
    }
    for (const p of stop) easier.delete(p);
    return { stop: Array.from(stop), easier: Array.from(easier), source: 'responses' };
  }

  return {
    stop: outcome?.flaggingMovementPatterns || [],
    easier: outcome?.cautionMovementPatterns || [],
    source: 'outcome',
  };
}

/** Rules for the engine, from an assessment: per-person tiers replace the outcome's pattern lists. */
export function rulesForAssessment(
  outcome: any,
  tiers: { stop: string[]; easier: string[]; source?: 'responses' | 'ceiling' | 'outcome' },
  checks?: MovementCheck[] | null,
): FlaggingRules {
  const base = rulesFromOutcome(outcome);
  if (tiers.source === 'outcome') return base;
  const edits = patternEditsFor(checks);
  return {
    ...base,
    // At pain 9-10 or with a warning sign everything is stopped, as before:
    // the exercises a question leaves out (bikes, sleds) are stopped too.
    patternEdits: edits && tiers.source === 'ceiling' ? { add: edits.add, remove: {} } : edits,
    movementPatterns: tiers.stop,
    cautionPatterns: tiers.easier,
    // The coach's refinements (barbell only, advanced only) belong to the
    // coach's own lists. Per-person tiers are whole patterns.
    muscles: [], equipment: [], levels: [], mechanics: [],
  };
}
