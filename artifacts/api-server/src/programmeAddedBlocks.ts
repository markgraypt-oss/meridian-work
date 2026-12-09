/**
 * Blocks added to a member's own copy of a programme workout by a body-map
 * modification, and removed again when that modification is cleared.
 *
 * First use: the recovery block. The coach's recovery exercises for a sore area
 * go into each affected workout ONCE, at the end of the warm-up, instead of
 * standing in for every stopped exercise.
 *
 * HOW. The rows are real rows in the enrolment's snapshot tables
 * (enrollment_workout_blocks / enrollment_block_exercises), written the same
 * way the existing "add exercise to my workout" feature writes them, so the
 * workout screens, the player and logging need no changes. They carry no
 * template ids, so no swap, pause or reduction can ever land on them.
 *
 * `programme_added_blocks` only remembers which blocks belong to which
 * modification record, so they can be taken out again. The shared programme
 * template is never touched.
 *
 * Everything here is best-effort: a failure leaves the member's programme
 * exactly as it was and is logged, never thrown.
 */
import { pool } from "./db";
import type { RecoveryDrill } from "./programmeSubstitution";

const ENSURE_SQL = `CREATE TABLE IF NOT EXISTS programme_added_blocks (
  id serial PRIMARY KEY,
  modification_record_id integer NOT NULL,
  enrollment_block_id integer NOT NULL,
  kind text NOT NULL DEFAULT 'recovery',
  created_at timestamp DEFAULT now()
)`;

let ensured = false;
async function ensureTable(): Promise<void> {
  if (ensured) return;
  await pool.query(ENSURE_SQL);
  ensured = true;
}

/**
 * Add the recovery drills to every copy of the given template workouts in this
 * enrolment. One single-exercise block per drill, in the warm-up section, after
 * whatever warm-up is already there.
 */
export async function addRecoveryBlocks(opts: {
  modificationRecordId: number;
  enrollmentId: number;
  templateWorkoutIds: number[];
  drills: RecoveryDrill[];
}): Promise<{ workouts: number; blocks: number }> {
  const { modificationRecordId, enrollmentId, drills } = opts;
  const templateWorkoutIds = Array.from(new Set(opts.templateWorkoutIds.filter((n) => Number.isInteger(n))));
  if (drills.length === 0 || templateWorkoutIds.length === 0) return { workouts: 0, blocks: 0 };

  const client = await pool.connect();
  try {
    await client.query(ENSURE_SQL);
    await client.query('BEGIN');

    const ew = await client.query(
      `SELECT id FROM enrollment_workouts
        WHERE enrollment_id = $1 AND template_workout_id = ANY($2::int[])`,
      [enrollmentId, templateWorkoutIds],
    );
    const workoutIds: number[] = ew.rows.map((r: any) => r.id);
    if (workoutIds.length === 0) {
      await client.query('ROLLBACK');
      return { workouts: 0, blocks: 0 };
    }

    // Where the existing warm-up ends in each workout.
    const maxPos = new Map<number, number>();
    const mp = await client.query(
      `SELECT enrollment_workout_id AS id, MAX(position) AS pos
         FROM enrollment_workout_blocks
        WHERE enrollment_workout_id = ANY($1::int[]) AND section IN ('warmup', 'warm_up')
        GROUP BY enrollment_workout_id`,
      [workoutIds],
    );
    for (const r of mp.rows) maxPos.set(r.id, Number(r.pos));

    let blocks = 0;
    for (const wid of workoutIds) {
      const base = (maxPos.get(wid) ?? -1) + 1;
      for (let i = 0; i < drills.length; i++) {
        const d = drills[i];
        const b = await client.query(
          `INSERT INTO enrollment_workout_blocks
             (enrollment_workout_id, template_block_id, section, block_type, position, rest, rounds, rest_after_round)
           VALUES ($1, NULL, 'warmup', 'single', $2, $3, NULL, NULL)
           RETURNING id`,
          [wid, base + i, d.rest],
        );
        const blockId: number = b.rows[0].id;
        await client.query(
          `INSERT INTO enrollment_block_exercises
             (enrollment_block_id, template_exercise_id, exercise_library_id, position, sets, duration_type, notes)
           VALUES ($1, NULL, $2, 0, $3::jsonb, $4, $5)`,
          [blockId, d.exerciseLibraryId, JSON.stringify(d.sets), d.durationType, d.notes],
        );
        await client.query(
          `INSERT INTO programme_added_blocks (modification_record_id, enrollment_block_id, kind)
           VALUES ($1, $2, 'recovery')`,
          [modificationRecordId, blockId],
        );
        blocks++;
      }
    }

    await client.query('COMMIT');
    return { workouts: workoutIds.length, blocks };
  } catch (e: any) {
    try { await client.query('ROLLBACK'); } catch { /* nothing to roll back */ }
    console.error('[added-blocks] add failed, programme left unchanged:', e?.message || e);
    return { workouts: 0, blocks: 0 };
  } finally {
    client.release();
  }
}

/** Take out every block these modification records added. Safe to call with records that added none. */
export async function removeAddedBlocks(modificationRecordIds: number[]): Promise<number> {
  const ids = Array.from(new Set((modificationRecordIds || []).filter((n) => Number.isInteger(n))));
  if (ids.length === 0) return 0;
  try {
    await ensureTable();
    const tracked = await pool.query(
      `SELECT enrollment_block_id AS id FROM programme_added_blocks WHERE modification_record_id = ANY($1::int[])`,
      [ids],
    );
    const blockIds: number[] = tracked.rows.map((r: any) => r.id);
    if (blockIds.length > 0) {
      await pool.query(`DELETE FROM enrollment_block_exercises WHERE enrollment_block_id = ANY($1::int[])`, [blockIds]);
      await pool.query(`DELETE FROM enrollment_workout_blocks WHERE id = ANY($1::int[])`, [blockIds]);
    }
    await pool.query(`DELETE FROM programme_added_blocks WHERE modification_record_id = ANY($1::int[])`, [ids]);
    return blockIds.length;
  } catch (e: any) {
    console.error('[added-blocks] remove failed:', e?.message || e);
    return 0;
  }
}
