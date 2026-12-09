/**
 * One-time change to the three Pain-Free Lower Back programmes (General,
 * Extension-Biased, Flexion-Biased): the McGill exercises move to McGill's own
 * method.
 *
 * BEFORE  Side Plank 3 x 20 sec each side, every week.
 *         Bird Dog 3 x 6, rising to 3 x 8.
 *         McGill Curl Up 6 / 4 / 2 with no hold length.
 *
 * AFTER   All three: short holds in descending sets. Endurance is built by
 *         adding repetitions, never by lengthening the hold.
 *           weeks 1-2   6 / 4 / 2,  8 second holds
 *           weeks 3-4   7 / 5 / 3,  8 second holds
 *           weeks 5-6   8 / 6 / 4, 10 second holds
 *
 * WHY. McGill ("Enhancing Low Back Health through Stabilization Exercise"):
 * these holds should last no longer than 7-8 seconds, and endurance comes from
 * more repetitions of short holds. 6 / 4 / 2 with 8-10 second holds is the
 * scheme from his book Back Mechanic. The week 3-6 steps are the coach's
 * build-up on that method (Mark, 9 Dec 2026: "I follow his approach").
 *
 * Changes the programme templates AND the copies of members already enrolled,
 * so nobody is left on the old numbers. Runs once (system_flags), touches only
 * these three exercises in programmes whose title starts "Pain-Free Lower Back".
 */
import { pool } from "./db";

const FLAG = 'lower_back_mcgill_short_holds_v1';

const PHASES: Array<{ from: number; to: number; steps: number[]; hold: number }> = [
  { from: 1, to: 2, steps: [6, 4, 2], hold: 8 },
  { from: 3, to: 4, steps: [7, 5, 3], hold: 8 },
  { from: 5, to: 999, steps: [8, 6, 4], hold: 10 },
];

const EXERCISES: Array<{ name: string; eachSide: boolean }> = [
  { name: 'McGill Curl Up', eachSide: false },
  { name: 'Side Plank', eachSide: true },
  { name: 'Bird Dog', eachSide: true },
];

function setsFor(steps: number[], hold: number, eachSide: boolean) {
  return steps.map((n) => ({ reps: `${n}${eachSide ? ' each side' : ''} (hold ${hold} secs)`, duration: '' }));
}

let ran = false;

export async function applyLowerBackMcGillHoldsOnce(): Promise<void> {
  if (ran) return;
  ran = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;

    let templates = 0;
    let enrolled = 0;
    for (const ex of EXERCISES) {
      for (const ph of PHASES) {
        const sets = JSON.stringify(setsFor(ph.steps, ph.hold, ex.eachSide));

        // The programme itself.
        const t = await pool.query(
          `UPDATE programme_block_exercises be
              SET sets = $1::jsonb, duration_type = 'text'
             FROM programme_workout_blocks b, programme_workouts w, program_days d, program_weeks pw, programs p, exercise_library el
            WHERE be.block_id = b.id AND b.workout_id = w.id AND w.day_id = d.id
              AND d.week_id = pw.id AND pw.program_id = p.id
              AND el.id = be.exercise_library_id
              AND p.title LIKE 'Pain-Free Lower Back%'
              AND el.name = $2
              AND pw.week_number BETWEEN $3 AND $4`,
          [sets, ex.name, ph.from, ph.to],
        );
        templates += t.rowCount ?? 0;

        // Members already enrolled: their own copy of each week.
        const e = await pool.query(
          `UPDATE enrollment_block_exercises ebe
              SET sets = $1::jsonb, duration_type = 'text'
             FROM enrollment_workout_blocks ewb, enrollment_workouts ew, user_program_enrollments en, programs p, exercise_library el
            WHERE ebe.enrollment_block_id = ewb.id AND ewb.enrollment_workout_id = ew.id
              AND ew.enrollment_id = en.id AND en.program_id = p.id
              AND el.id = ebe.exercise_library_id
              AND p.title LIKE 'Pain-Free Lower Back%'
              AND el.name = $2
              AND ew.week_number BETWEEN $3 AND $4`,
          [sets, ex.name, ph.from, ph.to],
        );
        enrolled += e.rowCount ?? 0;
      }
    }

    console.log(`[startup-migration] lower back McGill short holds: ${templates} programme rows, ${enrolled} enrolled rows updated`);
    // Only flag it done when it found the programmes; otherwise try again next boot.
    if (templates > 0) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] lower back McGill short holds failed:', e?.message || e);
  }
}
