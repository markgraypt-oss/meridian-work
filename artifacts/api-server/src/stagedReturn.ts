/**
 * Coming back in stages (step 4 of the Body Map rebuild, Mark, 23 Dec 2026:
 * claude/step4-staged-return-build-24dec.md).
 *
 * Before this, a repeat assessment could put a painful exercise straight back
 * in full: the old changes were archived first and only the slots the member
 * re-chose were written again. And at pain 1-3 everything came back in one tap.
 *
 * THE STAGES of an exercise the Body Map changed:
 *   1  off the movement: a different exercise from the lists, or paused
 *   2  a gentler version of the same movement (trainInstead: a `same` step)
 *   3  the original with fewer sets (or, for a floor deadlift after a sore
 *      back, from blocks: bible section 7, "from blocks or rack first")
 *   4  the original in full (no change left)
 *
 * THE RULE, for the movement the ORIGINAL exercise belongs to:
 *   painful             as before: the stand-in moves one step down its list
 *                       when it is itself on the stop list; otherwise it stays
 *   sore but manageable up one stage, no higher than stage 3
 *   fine                the original comes back: stage 3 first when it was at
 *                       stage 1 or 2, in full when it was already at stage 3
 * Moving down is immediate. Moving up waits WAIT_DAYS at the current stage
 * (not for an admin, so it can be tested). An exercise never goes back to full
 * because the member did not choose anything: it stays as it is.
 *
 * One exercise gets one answer: when the same exercise is at different stages
 * in different workouts, the lowest target is used for all of them.
 *
 * Outside the main work (warm-up, cool-down) there is no stage 2 and no stage
 * 3: a paused warm-up exercise comes straight back in full once its movement
 * is sore but manageable or fine.
 */
import { pool as pg } from "./db";
import { evaluateFlag, poolFromOutcome, leaveOutIdsFor, type ExerciseLike, type FlaggingRules, type MovementCheck, type SubstitutionPool } from "./programmeSubstitution";
import { isMainSection } from "./recoveryDay";
import { buildReduction, type Reduction } from "./programmeReduction";
import { TRAIN_INSTEAD_MARK, gentleVersionFor, isGentleVersionOf } from "./trainInstead";

/** reduction_tier on the swap row of a floor deadlift that is back from blocks (stage 3). */
export const RETURN_BLOCKS_MARK = 'return_blocks';
export const WAIT_DAYS = 5;

/** A change the member has now, from their last applied assessment of this body area. */
export interface PriorChange {
  mappingId: number;
  slotId: number;
  workoutId: number;
  originalExerciseId: number;
  action: 'swap' | 'rest' | 'reduce';
  substitutedExerciseId: number | null;
  mark: string | null;
  reducedSets: unknown;
  originalSets: unknown;
  flaggingReason: string | null;
  outcomeId: number;
  createdAt: Date | null;
}

/** The member's active changes for one body area, by slot (the latest row per slot). */
export async function priorChangesForArea(userId: string, enrollmentId: number, sameAreaOutcomeIds: number[]): Promise<Map<number, PriorChange>> {
  const out = new Map<number, PriorChange>();
  if (sameAreaOutcomeIds.length === 0) return out;
  try {
    const r = await pg.query(
      `SELECT m.id, m.exercise_instance_id, m.workout_id, m.original_exercise_id, m.action, m.substituted_exercise_id,
              m.reduction_tier, m.reduced_sets, m.original_sets, m.flagging_reason, m.matched_outcome_id, m.created_at
         FROM exercise_substitution_mappings m
         JOIN programme_modification_records r ON r.id = m.modification_record_id
        WHERE r.user_id = $1 AND r.main_programme_enrollment_id = $2
          AND r.matched_outcome_id = ANY($3::int[])
          AND r.status = 'accepted' AND r.cleared_at IS NULL
          AND m.is_restored = false
        ORDER BY m.created_at DESC NULLS LAST, m.id DESC`,
      [userId, enrollmentId, sameAreaOutcomeIds],
    );
    for (const row of r.rows) {
      const slotId = Number(row.exercise_instance_id);
      if (out.has(slotId)) continue;
      const action = row.action === 'reduce' ? 'reduce' : (row.action === 'rest' || row.substituted_exercise_id == null) ? 'rest' : 'swap';
      out.set(slotId, {
        mappingId: Number(row.id),
        slotId,
        workoutId: Number(row.workout_id),
        originalExerciseId: Number(row.original_exercise_id),
        action,
        substitutedExerciseId: row.substituted_exercise_id != null ? Number(row.substituted_exercise_id) : null,
        mark: row.reduction_tier ?? null,
        reducedSets: row.reduced_sets ?? null,
        originalSets: row.original_sets ?? null,
        flaggingReason: row.flagging_reason ?? null,
        outcomeId: Number(row.matched_outcome_id),
        createdAt: row.created_at ? new Date(row.created_at) : null,
      });
    }
  } catch (e: any) {
    console.error('[staged-return] could not read the current changes:', e?.message || e);
  }
  return out;
}

/** Floor deadlifts that come back from blocks first after a sore lower back: original id -> from-blocks id. */
const FROM_BLOCKS: Record<string, Record<number, number>> = {
  lower_back: {
    187: 304,   // Barbell Deadlift -> Barbell Deadlift From Blocks
    896: 823,   // Trap Bar Deadlift -> Trap Bar Deadlift From Blocks
  },
};

export type Stage = 1 | 2 | 3;

export type ReturnDecision =
  /** Left to the normal flagging: the stand-in (or the paused original) is on the stop list. */
  | { kind: 'existing' }
  /** Carried over exactly as it is. `until` is set while it is waiting to move up. */
  | { kind: 'stay'; until?: Date }
  | { kind: 'up'; to: 'gentle' | 'blocks'; exercise: ExerciseLike; note?: string }
  | { kind: 'up'; to: 'reduce'; reduction: Reduction }
  | { kind: 'full' };

export interface ReturnSlot {
  slotId: number;
  workoutId: number;
  /** Main work, not warm-up or cool-down. A gentler version only goes into main work. */
  inMain: boolean;
  /** The programme's own exercise in the slot. */
  original: ExerciseLike;
  sets: unknown;
  prior: PriorChange;
}

export interface ReturnEntry {
  slot: ReturnSlot;
  stage: Stage;
  /** How the original exercise's movement was answered this time. */
  tier: 'stop' | 'easier' | null;
  /** The exercise the member has in the slot now, when it is a swap. */
  standIn: ExerciseLike | null;
  decision: ReturnDecision;
}

export interface ReturnContext {
  area: string | null | undefined;
  severity: number;
  rules: FlaggingRules;
  pool: SubstitutionPool;
  byId: Map<number, ExerciseLike>;
  programmeEquipment: string | null | undefined;
  now: Date;
  /** True for an admin: no wait between stages. */
  skipWait: boolean;
  /** What each workout holds outside these slots (so a gentler version is not put into a workout twice). */
  presentByWorkout: Map<number, Set<number>>;
}

export function stageOf(prior: PriorChange, area: string | null | undefined, original: ExerciseLike, rules?: FlaggingRules): Stage {
  if (prior.action === 'rest') return 1;
  if (prior.action === 'reduce') return 3;
  if (prior.mark === RETURN_BLOCKS_MARK) return 3;
  if (prior.mark === TRAIN_INSTEAD_MARK) {
    return prior.substitutedExerciseId != null && isGentleVersionOf(area, original, prior.substitutedExerciseId, rules) ? 2 : 1;
  }
  // An easier version from a "go easier" answer: the movement was never stopped.
  return 3;
}

/** What happens to every slot the member has a change in. Slots in workout order. */
export function planReturns(slots: ReturnSlot[], ctx: ReturnContext): Map<number, ReturnEntry> {
  const area = String(ctx.area || '').toLowerCase();
  const out = new Map<number, ReturnEntry>();
  const waitMs = WAIT_DAYS * 24 * 60 * 60 * 1000;

  // 1. Where each slot is, and how its movement was answered.
  type Work = ReturnEntry & { standInStopped: boolean; target: number };
  const work: Work[] = slots.map((slot) => {
    const standIn = slot.prior.action === 'swap' && slot.prior.substitutedExerciseId != null
      ? (ctx.byId.get(slot.prior.substitutedExerciseId) || null) : null;
    const flag = evaluateFlag(slot.original, ctx.rules);
    const tier: 'stop' | 'easier' | null = flag.flagged ? (flag.tier === 'stop' ? 'stop' : 'easier') : null;
    const standInStopped = !!standIn && evaluateFlag(standIn, ctx.rules).tier === 'stop';
    const stage = stageOf(slot.prior, area, slot.original, ctx.rules);
    return { slot, stage, tier, standIn, standInStopped, target: stage, decision: { kind: 'stay' } as ReturnDecision };
  });

  // 2. The stage each slot would go to on its own.
  const gentleCache = new Map<number, ReturnType<typeof gentleVersionFor>>();
  const gentleOf = (e: ExerciseLike) => {
    if (!gentleCache.has(e.id)) {
      gentleCache.set(e.id, gentleVersionFor({
        area, original: e, rules: ctx.rules, pool: ctx.pool, byId: ctx.byId, programmeEquipment: ctx.programmeEquipment,
      }));
    }
    return gentleCache.get(e.id) || null;
  };
  for (const w of work) {
    if (w.tier === 'stop') continue;
    if (w.stage === 3) w.target = w.tier === 'easier' ? 3 : 4;
    else w.target = (w.tier === 'easier' && w.stage === 1 && w.slot.inMain && gentleOf(w.slot.original)) ? 2 : 3;
  }

  // 3. One exercise, one answer: the lowest target among its slots.
  const lowest = new Map<number, number>();
  for (const w of work) {
    if (w.tier === 'stop') continue;
    const id = w.slot.original.id;
    lowest.set(id, Math.min(lowest.get(id) ?? 4, w.target));
  }

  // 4. The decision for each slot.
  const taken = new Map<number, Set<number>>();
  const holds = (workoutId: number, id: number) =>
    !!ctx.presentByWorkout.get(workoutId)?.has(id) || !!taken.get(workoutId)?.has(id);
  const take = (workoutId: number, id: number) => {
    if (!taken.has(workoutId)) taken.set(workoutId, new Set());
    taken.get(workoutId)!.add(id);
  };
  for (const w of work) {
    const { slot } = w;
    if (w.tier === 'stop') {
      // Still painful. A stand-in that is not itself on the stop list stays.
      w.decision = slot.prior.action === 'swap' && w.standIn && !w.standInStopped ? { kind: 'stay' } : { kind: 'existing' };
      out.set(slot.slotId, w);
      continue;
    }
    let target = Math.min(w.target, lowest.get(slot.original.id) ?? w.target);
    // Warm-up and cool-down work is low load: it skips the fewer-sets stage and
    // comes straight back in full (Mark, 24 Dec 2026). Three reps off a 1 x 10
    // warm-up drill staged nothing.
    if (!slot.inMain && target === 3 && w.stage < 3) target = 4;
    if (target <= w.stage) {
      w.decision = { kind: 'stay' };
      out.set(slot.slotId, w);
      continue;
    }
    // Moving up waits, unless what the member has now is itself on the stop list.
    const since = slot.prior.createdAt ? ctx.now.getTime() - slot.prior.createdAt.getTime() : Infinity;
    if (!ctx.skipWait && since < waitMs && !w.standInStopped) {
      w.decision = { kind: 'stay', until: new Date(slot.prior.createdAt!.getTime() + waitMs) };
      out.set(slot.slotId, w);
      continue;
    }
    if (target === 2) {
      const gentle = gentleOf(slot.original);
      if (gentle && !holds(slot.workoutId, gentle.exercise.id)) {
        take(slot.workoutId, gentle.exercise.id);
        w.decision = { kind: 'up', to: 'gentle', exercise: gentle.exercise, ...(gentle.note ? { note: gentle.note } : {}) };
      } else {
        // The gentler version is already in this workout: this one waits where it is.
        w.decision = { kind: 'stay' };
      }
    } else if (target === 3) {
      const blocksId = (FROM_BLOCKS[area] || {})[slot.original.id];
      const blocks = blocksId != null ? ctx.byId.get(blocksId) : undefined;
      if (blocks && !holds(slot.workoutId, blocks.id)) {
        take(slot.workoutId, blocks.id);
        w.decision = { kind: 'up', to: 'blocks', exercise: blocks };
      } else {
        const reduction = buildReduction(slot.sets, ctx.severity);
        w.decision = reduction ? { kind: 'up', to: 'reduce', reduction } : { kind: 'full' };
      }
    } else {
      w.decision = { kind: 'full' };
    }
    out.set(slot.slotId, w);
  }
  return out;
}

/**
 * The slots the member has a change in, in workout order, and what each workout
 * holds outside them. `activeSubs` is the stand-in in a slot from any OTHER
 * body area's changes.
 */
export function returnSlotsFor(
  workouts: any[],
  blocksByWorkoutId: Map<number, any[]>,
  byId: Map<number, ExerciseLike>,
  priors: Map<number, PriorChange>,
  activeSubs: Map<number, { substitutedExerciseId: number }>,
): { slots: ReturnSlot[]; present: Map<number, Set<number>> } {
  const slots: ReturnSlot[] = [];
  const present = new Map<number, Set<number>>();
  for (const workout of workouts) {
    const here = new Set<number>();
    present.set(workout.id, here);
    for (const block of blocksByWorkoutId.get(workout.id) || []) {
      for (const be of block.exercises || []) {
        if (!be.exerciseLibraryId) continue;
        const original = byId.get(be.exerciseLibraryId);
        if (!original) continue;
        const prior = priors.get(be.id);
        if (!prior) {
          here.add(activeSubs.get(be.id)?.substitutedExerciseId ?? original.id);
          continue;
        }
        if (prior.action === 'swap' && prior.substitutedExerciseId != null) here.add(prior.substitutedExerciseId);
        slots.push({ slotId: be.id, workoutId: workout.id, inMain: isMainSection(block.section), original, sets: be.sets, prior });
      }
    }
  }
  return { slots, present };
}

/**
 * The recovery list to use. An outcome for pain 1-3 has none of its own, so
 * while the member still has changes, the list of the outcome they came from
 * is used: the warm-up exercises stay until the stopped movements are back.
 */
export async function poolForReturn(
  ctx: { pool: SubstitutionPool; checks: MovementCheck[]; tiers: { stop: string[]; source?: 'responses' | 'ceiling' | 'outcome' } },
  priors: Map<number, PriorChange>,
): Promise<SubstitutionPool> {
  if (ctx.pool.substituteExerciseIds.length > 0 || priors.size === 0) return ctx.pool;
  try {
    const outcomeId = Array.from(priors.values())[0].outcomeId;
    const { storage } = await import("./storage");
    const outcome = await storage.getBodyMapOutcomeById(outcomeId);
    if (!outcome) return ctx.pool;
    const base = poolFromOutcome(outcome);
    if (base.substituteExerciseIds.length === 0) return ctx.pool;
    return { ...base, neverOffer: ctx.pool.neverOffer, leaveOutIds: leaveOutIdsFor(ctx.checks, ctx.tiers, base.substituteExerciseIds) };
  } catch (e: any) {
    console.error('[staged-return] could not read the earlier recovery list:', e?.message || e);
    return ctx.pool;
  }
}

/** True when a change leaves the slot at stage 1 or 2: the workout still holds a stopped movement. */
export function isStoppedStage(row: { action?: string | null; substitutedExerciseId?: number | null; reductionTier?: string | null }): boolean {
  if (row.action === 'rest') return true;
  return row.action === 'swap' && row.reductionTier === TRAIN_INSTEAD_MARK;
}

/** The card lines. Plain and literal; shown on the Suggested Changes card only. */
export const RETURN_LEAD = 'Coming back in stages.';
export const RETURN_LOAD_LINE = 'Start lighter than you left off and build back up.';
