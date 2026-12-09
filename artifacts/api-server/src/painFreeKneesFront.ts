/**
 * One-time change to the Pain-Free Knees · Front programme: the Banded Spanish
 * Squat comes out of weeks 1-4 and a leg extension takes its place.
 *
 * BEFORE  weeks 1-2  Banded Spanish Squat 5 x 40 sec (first exercise)
 *         weeks 3-4  Banded Spanish Squat 2 x 45 sec (first exercise)
 *
 * AFTER   weeks 1-2  Mini Band Leg Extension 3 x 5 each side, 10 second holds,
 *                    knee half bent
 *         weeks 3-4  Mini Band Leg Extension 3 x 6 each side, lowering for
 *                    5 seconds
 *
 * WHY. Mark, 9 Dec 2026: "a spanish squat is also a very intense knee exercise,
 * I wouldn't have that anywhere near a knee rehab programme, not least at the
 * beginning." His replacement is a leg extension done as holds or with a very
 * slow lowering phase. Holds come first, slow lowering is the next stage; he
 * approved these numbers the same day. Evidence and reasoning:
 * claude/knee-and-quad-recovery-block-research-9dec.md and
 * claude/calf-block-and-knee-programme-check-9dec.md.
 *
 * Same kit the programme already uses (bench and long band). The two workout
 * descriptions that talk about the Spanish squat are rewritten to match.
 *
 * Changes the programme AND the copies of members already enrolled. Runs once
 * (system_flags). Touches only this programme and only this exercise.
 */
import { pool } from "./db";

const FLAG = 'pain_free_knees_front_no_spanish_squat_v1';
const TITLE_LIKE = 'Pain-Free Knees%Front';

const PHASES: Array<{ from: number; to: number; sets: Array<{ reps: string; duration: string }>; description: string }> = [
  {
    from: 1,
    to: 2,
    sets: Array.from({ length: 3 }, () => ({ reps: '5 each side (hold 10 secs, knee half bent)', duration: '' })),
    description:
      'Calm the knee and load it without provoking it. The leg extension hold works the quad with the knee half bent, ' +
      'the position that is easiest on the kneecap. Hold each one for 10 seconds at a firm effort with no pain, then relax fully. ' +
      'Add gentle hip work; strong hips are the backbone of a happy knee. Most days.',
  },
  {
    from: 3,
    to: 4,
    sets: Array.from({ length: 3 }, () => ({ reps: '6 each side (lower for 5 secs)', duration: '' })),
    description:
      'Build the strength that actually fixes the knee, heavy-slow through range (about 3 seconds down, 3 up), leaving 1-2 in the tank. ' +
      'Start with the leg extension, lowering for 5 seconds on every rep. ' +
      'If the front of the kneecap is the problem, lean on the step-downs and hip work; if it is the tendon, judge everything by the next morning.',
  },
];

let ran = false;

export async function removeSpanishSquatFromPainFreeKneesFrontOnce(): Promise<void> {
  if (ran) return;
  ran = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;

    const from = await pool.query(`SELECT id FROM exercise_library WHERE name = 'Banded Spanish Squat' LIMIT 1`);
    const to = await pool.query(`SELECT id FROM exercise_library WHERE name = 'Mini Band Leg Extension' LIMIT 1`);
    if (!from.rows[0] || !to.rows[0]) {
      console.log('[startup-migration] Pain-Free Knees Front: an exercise is missing from the library, nothing changed');
      return;
    }
    const fromId: number = from.rows[0].id;
    const toId: number = to.rows[0].id;

    let templates = 0;
    let enrolled = 0;
    let descriptions = 0;
    for (const ph of PHASES) {
      const sets = JSON.stringify(ph.sets);

      // The programme itself.
      const t = await pool.query(
        `UPDATE programme_block_exercises be
            SET exercise_library_id = $1, sets = $2::jsonb, duration_type = 'text'
           FROM programme_workout_blocks b, programme_workouts w, program_days d, program_weeks pw, programs p
          WHERE be.block_id = b.id AND b.workout_id = w.id AND w.day_id = d.id
            AND d.week_id = pw.id AND pw.program_id = p.id
            AND p.title LIKE $3
            AND be.exercise_library_id = $4
            AND pw.week_number BETWEEN $5 AND $6`,
        [toId, sets, TITLE_LIKE, fromId, ph.from, ph.to],
      );
      templates += t.rowCount ?? 0;

      // Members already enrolled: their own copy of each week.
      const e = await pool.query(
        `UPDATE enrollment_block_exercises ebe
            SET exercise_library_id = $1, sets = $2::jsonb, duration_type = 'text'
           FROM enrollment_workout_blocks ewb, enrollment_workouts ew, user_program_enrollments en, programs p
          WHERE ebe.enrollment_block_id = ewb.id AND ewb.enrollment_workout_id = ew.id
            AND ew.enrollment_id = en.id AND en.program_id = p.id
            AND p.title LIKE $3
            AND ebe.exercise_library_id = $4
            AND ew.week_number BETWEEN $5 AND $6`,
        [toId, sets, TITLE_LIKE, fromId, ph.from, ph.to],
      );
      enrolled += e.rowCount ?? 0;

      // The workout descriptions that talk about the Spanish squat.
      const dt = await pool.query(
        `UPDATE programme_workouts w
            SET description = $1
           FROM program_days d, program_weeks pw, programs p
          WHERE w.day_id = d.id AND d.week_id = pw.id AND pw.program_id = p.id
            AND p.title LIKE $2
            AND pw.week_number BETWEEN $3 AND $4
            AND w.description ILIKE '%spanish squat%'`,
        [ph.description, TITLE_LIKE, ph.from, ph.to],
      );
      const de = await pool.query(
        `UPDATE enrollment_workouts ew
            SET description = $1
           FROM user_program_enrollments en, programs p
          WHERE ew.enrollment_id = en.id AND en.program_id = p.id
            AND p.title LIKE $2
            AND ew.week_number BETWEEN $3 AND $4
            AND ew.description ILIKE '%spanish squat%'`,
        [ph.description, TITLE_LIKE, ph.from, ph.to],
      );
      descriptions += (dt.rowCount ?? 0) + (de.rowCount ?? 0);
    }

    console.log(`[startup-migration] Pain-Free Knees Front: Spanish squat replaced in ${templates} programme rows and ${enrolled} enrolled rows; ${descriptions} workout descriptions rewritten`);
    // Only flag it done when it found the programme; otherwise try again next boot.
    if (templates > 0) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] Pain-Free Knees Front (Spanish squat) failed:', e?.message || e);
  }
}
