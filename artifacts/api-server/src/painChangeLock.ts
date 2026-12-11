/**
 * Which of a member's workouts currently carry Body Map pain changes.
 *
 * WHY. The workout editor loads a workout as the member sees it and, on save,
 * rewrites every row of it (this week and every later week). While pain changes
 * are active that view is not the real workout: paused exercises are missing
 * from it, swapped ones show their stand-in, eased ones show fewer sets, and
 * the recovery exercises are in it. Saving that view made all of it permanent:
 * the paused exercises were deleted, and the recovery exercises could no longer
 * be taken out when the member reassessed.
 *
 * So a workout with pain changes in it cannot be edited until they are cleared
 * (Mark's build list, step 2). The read marks such workouts `painChanges: true`
 * and the save refuses them.
 *
 * A workout counts when either is true:
 *   - one of its programme slots has a swap, pause or reduction that is still
 *     in force (an accepted record that has not been cleared, a row that has
 *     not been restored);
 *   - it holds a block the Body Map added (recovery exercises or a recovery
 *     session).
 *
 * On a database error this returns what it has and logs: the editor then
 * behaves as it did before this file existed.
 */
import { pool } from "./db";

export const PAIN_CHANGES_MESSAGE =
  "This workout has changes from your Body Map check. When the pain has eased, do a new Body Map check for the same area and put your original exercises back. Then you can edit this workout.";

/** Ids of the enrolment's own workouts (enrollment_workouts.id) that carry pain changes. */
export async function workoutsWithPainChanges(enrollmentId: number): Promise<Set<number>> {
  const out = new Set<number>();
  if (!Number.isInteger(enrollmentId)) return out;
  try {
    const changed = await pool.query(
      `SELECT DISTINCT ew.id
         FROM enrollment_workouts ew
         JOIN exercise_substitution_mappings m ON m.workout_id = ew.template_workout_id
         JOIN programme_modification_records rec ON rec.id = m.modification_record_id
        WHERE ew.enrollment_id = $1
          AND rec.main_programme_enrollment_id = $1
          AND rec.status = 'accepted'
          AND rec.cleared_at IS NULL
          AND m.is_restored = false`,
      [enrollmentId],
    );
    for (const r of changed.rows) out.add(Number(r.id));
  } catch (e: any) {
    console.error('[pain-change-lock] could not read active changes:', e?.message || e);
  }
  try {
    const added = await pool.query(
      `SELECT DISTINCT ewb.enrollment_workout_id AS id
         FROM programme_added_blocks pab
         JOIN enrollment_workout_blocks ewb ON ewb.id = pab.enrollment_block_id
         JOIN enrollment_workouts ew ON ew.id = ewb.enrollment_workout_id
        WHERE ew.enrollment_id = $1`,
      [enrollmentId],
    );
    for (const r of added.rows) out.add(Number(r.id));
  } catch (e: any) {
    // The table is created the first time a recovery block is added, so
    // "does not exist" simply means nothing has ever been added.
    if (!/does not exist/i.test(String(e?.message || ''))) {
      console.error('[pain-change-lock] could not read added blocks:', e?.message || e);
    }
  }
  return out;
}
