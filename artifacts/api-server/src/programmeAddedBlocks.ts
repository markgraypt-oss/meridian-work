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
 * NO DUPLICATES. A recovery exercise is not added to a workout that already
 * has that exercise anywhere in it (a warm-up that already has Cat Cow does
 * not get Cat Cow a second time), or that is getting it as a swap in the same
 * set of changes. Matched on the library id and on the exercise name.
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

/** "Cat-Cow", "Cat Cow" and "cat cow " are the same exercise. */
function nameKey(name: string | null | undefined): string {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}

/**
 * Add the recovery drills to every copy of the given template workouts in this
 * enrolment. One single-exercise block per drill, in the warm-up section, after
 * whatever warm-up is already there. A drill the workout already contains is
 * left out of that workout.
 */
export async function addRecoveryBlocks(opts: {
  modificationRecordId: number;
  enrollmentId: number;
  templateWorkoutIds: number[];
  drills: RecoveryDrill[];
  /** Exercises being swapped INTO a workout by the same set of changes, by template workout. */
  swappedIn?: Array<{ templateWorkoutId: number; exerciseLibraryId: number }>;
  /** Programme slots the same set of changes pauses. A paused exercise does not count as already in the workout. */
  pausedSlotIds?: number[];
}): Promise<{ workouts: number; blocks: number }> {
  const { modificationRecordId, enrollmentId, drills } = opts;
  const templateWorkoutIds = Array.from(new Set(opts.templateWorkoutIds.filter((n) => Number.isInteger(n))));
  if (drills.length === 0 || templateWorkoutIds.length === 0) return { workouts: 0, blocks: 0 };

  const client = await pool.connect();
  try {
    await client.query(ENSURE_SQL);
    await client.query('BEGIN');

    const ew = await client.query(
      `SELECT id, template_workout_id FROM enrollment_workouts
        WHERE enrollment_id = $1 AND template_workout_id = ANY($2::int[])`,
      [enrollmentId, templateWorkoutIds],
    );
    const workoutIds: number[] = ew.rows.map((r: any) => r.id);
    if (workoutIds.length === 0) {
      await client.query('ROLLBACK');
      return { workouts: 0, blocks: 0 };
    }

    // What each workout already contains, so nothing is added twice.
    const hasId = new Map<number, Set<number>>();
    const hasName = new Map<number, Set<string>>();
    for (const wid of workoutIds) { hasId.set(wid, new Set()); hasName.set(wid, new Set()); }
    const present = await client.query(
      `SELECT ewb.enrollment_workout_id AS wid, ebe.exercise_library_id AS lib, el.name AS name,
              ebe.template_exercise_id AS slot
         FROM enrollment_block_exercises ebe
         JOIN enrollment_workout_blocks ewb ON ewb.id = ebe.enrollment_block_id
         LEFT JOIN exercise_library el ON el.id = ebe.exercise_library_id
        WHERE ewb.enrollment_workout_id = ANY($1::int[])`,
      [workoutIds],
    );
    // A paused exercise is hidden from the member, so it is not "already there":
    // the recovery copy still goes in (a sore lower back pauses the warm-up's
    // own Bird Dog, and must still get the session's Bird Dog).
    const pausedSlots = new Set((opts.pausedSlotIds || []).map(Number));
    for (const r of present.rows) {
      if (r.slot != null && pausedSlots.has(Number(r.slot))) continue;
      if (r.lib != null) hasId.get(r.wid)?.add(Number(r.lib));
      if (r.name) hasName.get(r.wid)?.add(nameKey(r.name));
    }
    const swapsByTemplate = new Map<number, Set<number>>();
    for (const sw of opts.swappedIn || []) {
      if (!Number.isInteger(sw.templateWorkoutId) || !Number.isInteger(sw.exerciseLibraryId)) continue;
      if (!swapsByTemplate.has(sw.templateWorkoutId)) swapsByTemplate.set(sw.templateWorkoutId, new Set());
      swapsByTemplate.get(sw.templateWorkoutId)!.add(sw.exerciseLibraryId);
    }
    for (const r of ew.rows) {
      for (const lib of swapsByTemplate.get(Number(r.template_workout_id)) || []) hasId.get(r.id)?.add(lib);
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
    let skipped = 0;
    for (const wid of workoutIds) {
      let position = (maxPos.get(wid) ?? -1) + 1;
      for (const d of drills) {
        if (hasId.get(wid)?.has(d.exerciseLibraryId) || hasName.get(wid)?.has(nameKey(d.name))) {
          skipped++;
          continue;
        }
        const b = await client.query(
          `INSERT INTO enrollment_workout_blocks
             (enrollment_workout_id, template_block_id, section, block_type, position, rest, rounds, rest_after_round)
           VALUES ($1, NULL, 'warmup', 'single', $2, $3, NULL, NULL)
           RETURNING id`,
          [wid, position++, d.rest],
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
    if (skipped > 0) console.log(`[added-blocks] record ${modificationRecordId}: ${blocks} added, ${skipped} left out (already in the workout)`);
    return { workouts: workoutIds.length, blocks };
  } catch (e: any) {
    try { await client.query('ROLLBACK'); } catch { /* nothing to roll back */ }
    console.error('[added-blocks] add failed, programme left unchanged:', e?.message || e);
    return { workouts: 0, blocks: 0 };
  } finally {
    client.release();
  }
}

/**
 * Recovery days: put the area's recovery session at the START of the main work
 * in every copy of the given programme workouts. Recovery days in the same week
 * take the sessions in order. An exercise the workout already has is left out.
 * Tracked as kind 'recovery_session', so clearing the record removes it.
 */
export async function addRecoverySessionBlocks(opts: {
  modificationRecordId: number;
  enrollmentId: number;
  templateWorkoutIds: number[];
  sessions: RecoveryDrill[][];
  /** Programme slots the same set of changes pauses. A paused exercise does not count as already in the workout. */
  pausedSlotIds?: number[];
  /** Exercises being swapped INTO a workout by the same set of changes, by template workout. */
  swappedIn?: Array<{ templateWorkoutId: number; exerciseLibraryId: number }>;
}): Promise<{ workouts: number; blocks: number }> {
  const { modificationRecordId, enrollmentId } = opts;
  const sessions = (opts.sessions || []).filter((sn) => sn.length > 0);
  const templateWorkoutIds = Array.from(new Set(opts.templateWorkoutIds.filter((n) => Number.isInteger(n))));
  if (sessions.length === 0 || templateWorkoutIds.length === 0) return { workouts: 0, blocks: 0 };

  const client = await pool.connect();
  try {
    await client.query(ENSURE_SQL);
    await client.query('BEGIN');

    const ew = await client.query(
      `SELECT id, week_number, template_workout_id FROM enrollment_workouts
        WHERE enrollment_id = $1 AND template_workout_id = ANY($2::int[])
        ORDER BY week_number, day_number, position, id`,
      [enrollmentId, templateWorkoutIds],
    );
    const workoutIds: number[] = ew.rows.map((r: any) => r.id);
    if (workoutIds.length === 0) {
      await client.query('ROLLBACK');
      return { workouts: 0, blocks: 0 };
    }

    const hasId = new Map<number, Set<number>>();
    const hasName = new Map<number, Set<string>>();
    for (const wid of workoutIds) { hasId.set(wid, new Set()); hasName.set(wid, new Set()); }
    const present = await client.query(
      `SELECT ewb.enrollment_workout_id AS wid, ebe.exercise_library_id AS lib, el.name AS name,
              ebe.template_exercise_id AS slot
         FROM enrollment_block_exercises ebe
         JOIN enrollment_workout_blocks ewb ON ewb.id = ebe.enrollment_block_id
         LEFT JOIN exercise_library el ON el.id = ebe.exercise_library_id
        WHERE ewb.enrollment_workout_id = ANY($1::int[])`,
      [workoutIds],
    );
    // A paused exercise is hidden from the member, so it is not "already there":
    // the recovery copy still goes in (a sore lower back pauses the warm-up's
    // own Bird Dog, and must still get the session's Bird Dog).
    const pausedSlots = new Set((opts.pausedSlotIds || []).map(Number));
    for (const r of present.rows) {
      if (r.slot != null && pausedSlots.has(Number(r.slot))) continue;
      if (r.lib != null) hasId.get(r.wid)?.add(Number(r.lib));
      if (r.name) hasName.get(r.wid)?.add(nameKey(r.name));
    }
    // An exercise the same changes swap into the workout is already there too.
    for (const r of ew.rows) {
      for (const sw of opts.swappedIn || []) {
        if (Number(sw.templateWorkoutId) === Number(r.template_workout_id) && Number.isInteger(sw.exerciseLibraryId)) {
          hasId.get(r.id)?.add(sw.exerciseLibraryId);
        }
      }
    }

    // Where the main work starts in each workout: the session goes just before it.
    const firstMain = new Map<number, number>();
    const fm = await client.query(
      `SELECT enrollment_workout_id AS id, MIN(position) AS pos
         FROM enrollment_workout_blocks
        WHERE enrollment_workout_id = ANY($1::int[]) AND section NOT IN ('warmup', 'warm_up')
        GROUP BY enrollment_workout_id`,
      [workoutIds],
    );
    for (const r of fm.rows) firstMain.set(r.id, Number(r.pos));

    let blocks = 0;
    let days = 0;
    const turnInWeek = new Map<number, number>();
    for (const row of ew.rows) {
      const wid: number = row.id;
      const turn = turnInWeek.get(row.week_number) || 0;
      turnInWeek.set(row.week_number, turn + 1);
      const drills = sessions[turn % sessions.length].filter(
        (d) => !hasId.get(wid)?.has(d.exerciseLibraryId) && !hasName.get(wid)?.has(nameKey(d.name)),
      );
      if (drills.length === 0) continue;
      const start = (firstMain.get(wid) ?? 0) - drills.length;
      for (let i = 0; i < drills.length; i++) {
        const d = drills[i];
        const b = await client.query(
          `INSERT INTO enrollment_workout_blocks
             (enrollment_workout_id, template_block_id, section, block_type, position, rest, rounds, rest_after_round)
           VALUES ($1, NULL, 'main', 'single', $2, $3, NULL, NULL)
           RETURNING id`,
          [wid, start + i, d.rest],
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
           VALUES ($1, $2, 'recovery_session')`,
          [modificationRecordId, blockId],
        );
        blocks++;
      }
      days++;
    }

    await client.query('COMMIT');
    return { workouts: days, blocks };
  } catch (e: any) {
    try { await client.query('ROLLBACK'); } catch { /* nothing to roll back */ }
    console.error('[added-blocks] recovery sessions failed, programme left unchanged:', e?.message || e);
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

/**
 * After a partial restore (some exercises put back, some kept paused): take
 * the added blocks out of every workout that has no change of this record left
 * in it. A workout that still has a paused, swapped or eased exercise keeps its
 * recovery work until that exercise is back too.
 */
export async function removeAddedBlocksFromRestoredWorkouts(modificationRecordId: number): Promise<number> {
  if (!Number.isInteger(modificationRecordId)) return 0;
  try {
    await ensureTable();
    const done = await pool.query(
      `SELECT pab.enrollment_block_id AS id
         FROM programme_added_blocks pab
         JOIN enrollment_workout_blocks ewb ON ewb.id = pab.enrollment_block_id
         JOIN enrollment_workouts ew ON ew.id = ewb.enrollment_workout_id
        WHERE pab.modification_record_id = $1
          AND NOT EXISTS (
            SELECT 1 FROM exercise_substitution_mappings m
             WHERE m.modification_record_id = $1
               AND m.is_restored = false
               AND m.workout_id = ew.template_workout_id
          )`,
      [modificationRecordId],
    );
    const blockIds: number[] = done.rows.map((r: any) => r.id);
    if (blockIds.length === 0) return 0;
    await pool.query(`DELETE FROM enrollment_block_exercises WHERE enrollment_block_id = ANY($1::int[])`, [blockIds]);
    await pool.query(`DELETE FROM enrollment_workout_blocks WHERE id = ANY($1::int[])`, [blockIds]);
    await pool.query(
      `DELETE FROM programme_added_blocks WHERE modification_record_id = $1 AND enrollment_block_id = ANY($2::int[])`,
      [modificationRecordId, blockIds],
    );
    return blockIds.length;
  } catch (e: any) {
    console.error('[added-blocks] partial remove failed:', e?.message || e);
    return 0;
  }
}

/**
 * One-time tidy-up. Before the no-duplicates rule above, a recovery exercise
 * could be added to a workout that already had it (Cat Cow twice in a warm-up).
 * This takes out every ADDED block whose exercise the workout also has in a
 * block of its own. The workout's own exercise is never touched.
 */
const DEDUPE_FLAG = 'recovery_block_duplicates_removed_v1';
let dedupeRan = false;

export async function removeDuplicateAddedBlocksOnce(): Promise<void> {
  if (dedupeRan) return;
  dedupeRan = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [DEDUPE_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    await ensureTable();

    const dup = await pool.query(
      `SELECT DISTINCT pab.enrollment_block_id AS id
         FROM programme_added_blocks pab
         JOIN enrollment_workout_blocks ab ON ab.id = pab.enrollment_block_id
         JOIN enrollment_block_exercises ae ON ae.enrollment_block_id = ab.id
         JOIN enrollment_workout_blocks ob ON ob.enrollment_workout_id = ab.enrollment_workout_id AND ob.id <> ab.id
         JOIN enrollment_block_exercises oe ON oe.enrollment_block_id = ob.id AND oe.exercise_library_id = ae.exercise_library_id
        WHERE NOT EXISTS (SELECT 1 FROM programme_added_blocks x WHERE x.enrollment_block_id = ob.id)`,
    );
    const blockIds: number[] = dup.rows.map((r: any) => r.id);
    if (blockIds.length > 0) {
      await pool.query(`DELETE FROM enrollment_block_exercises WHERE enrollment_block_id = ANY($1::int[])`, [blockIds]);
      await pool.query(`DELETE FROM enrollment_workout_blocks WHERE id = ANY($1::int[])`, [blockIds]);
      await pool.query(`DELETE FROM programme_added_blocks WHERE enrollment_block_id = ANY($1::int[])`, [blockIds]);
    }
    console.log(`[startup-migration] recovery block duplicates: ${blockIds.length} added block(s) removed`);
    await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [DEDUPE_FLAG]);
  } catch (e: any) {
    console.error('[startup-migration] recovery block duplicates failed:', e?.message || e);
  }
}
