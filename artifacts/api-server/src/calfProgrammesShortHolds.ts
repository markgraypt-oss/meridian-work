/**
 * One-time change to Resilient Achilles and Pain-Free Heel: in weeks 1-2 the
 * Single-Leg Calf Isometrics move from 5 x 45 sec to short holds.
 *
 * BEFORE  Single-Leg Calf Isometrics 5 x 45 sec
 * AFTER   Single-Leg Calf Isometrics 3 x 5 each side, 10 second holds
 *
 * WHY. Heavy 45 second calf holds gave no pain relief in Achilles tendinopathy
 * (O'Neill 2019; van der Vlist 2020, 91 people, no better than sitting still).
 * The calf warm-up block moved to short holds on 9 Dec 2026 for that reason and
 * Mark asked for the two programmes to match (10 Dec 2026). The calf raises in
 * Resilient Achilles stay: slow loading within tolerance is what the Achilles
 * guideline backs. Evidence: claude/calf-block-and-knee-programme-check-9dec.md.
 *
 * The two workout descriptions said long holds "ease tendon pain" and "settle
 * the pain"; they are rewritten so the app does not promise that.
 *
 * Changes the programmes AND the copies of members already enrolled. Runs once
 * (system_flags). Touches only this exercise in these two programmes.
 */
import { pool } from "./db";

const FLAG = 'calf_programmes_short_holds_v1';

const SETS = JSON.stringify(Array.from({ length: 3 }, () => ({ reps: '5 each side (hold 10 secs)', duration: '' })));

const PROGRAMMES: Array<{ title: string; description: string }> = [
  {
    title: 'Resilient Achilles',
    description:
      'Calm the tendon and start loading it gently. Short calf holds load the tendon without the fast, bouncy loading that provokes it: ' +
      '10 seconds each, with no pain building, and both feet down if one leg is too much. ' +
      'Keep the raises to a comfortable range, if your pain is right where the tendon meets the heel bone (insertional), ' +
      'do NOT drop the heel below level, keep everything on flat ground. Most days.',
  },
  {
    title: 'Pain-Free Heel',
    description:
      'Calm the heel and take the edge off the morning pain. Roll the sole gently, keep the big toe and calf mobile, ' +
      'and use short calf holds to load the calf without hard, fast loading: 10 seconds each, with no pain building. ' +
      'Ease off any stretch that sharpens the pain. Most days.',
  },
];

let ran = false;

export async function applyCalfProgrammeShortHoldsOnce(): Promise<void> {
  if (ran) return;
  ran = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;

    // The name was "Singe-Leg" until the spelling fix; match either.
    const ex = await pool.query(`SELECT id FROM exercise_library WHERE name IN ('Single-Leg Calf Isometrics', 'Singe-Leg Calf Isometrics')`);
    const ids: number[] = ex.rows.map((r: any) => Number(r.id));
    if (ids.length === 0) {
      console.log('[startup-migration] calf programmes: Single-Leg Calf Isometrics is not in the library, nothing changed');
      return;
    }

    let templates = 0;
    let enrolled = 0;
    let descriptions = 0;
    for (const prog of PROGRAMMES) {
      const t = await pool.query(
        `UPDATE programme_block_exercises be
            SET sets = $1::jsonb, duration_type = 'text'
           FROM programme_workout_blocks b, programme_workouts w, program_days d, program_weeks pw, programs p
          WHERE be.block_id = b.id AND b.workout_id = w.id AND w.day_id = d.id
            AND d.week_id = pw.id AND pw.program_id = p.id
            AND p.title = $2
            AND be.exercise_library_id = ANY($3::int[])
            AND pw.week_number BETWEEN 1 AND 2`,
        [SETS, prog.title, ids],
      );
      templates += t.rowCount ?? 0;

      const e = await pool.query(
        `UPDATE enrollment_block_exercises ebe
            SET sets = $1::jsonb, duration_type = 'text'
           FROM enrollment_workout_blocks ewb, enrollment_workouts ew, user_program_enrollments en, programs p
          WHERE ebe.enrollment_block_id = ewb.id AND ewb.enrollment_workout_id = ew.id
            AND ew.enrollment_id = en.id AND en.program_id = p.id
            AND p.title = $2
            AND ebe.exercise_library_id = ANY($3::int[])
            AND ew.week_number BETWEEN 1 AND 2`,
        [SETS, prog.title, ids],
      );
      enrolled += e.rowCount ?? 0;

      const dt = await pool.query(
        `UPDATE programme_workouts w
            SET description = $1
           FROM program_days d, program_weeks pw, programs p
          WHERE w.day_id = d.id AND d.week_id = pw.id AND pw.program_id = p.id
            AND p.title = $2
            AND pw.week_number BETWEEN 1 AND 2
            AND w.description ILIKE '%long calf isometric holds%'`,
        [prog.description, prog.title],
      );
      const de = await pool.query(
        `UPDATE enrollment_workouts ew
            SET description = $1
           FROM user_program_enrollments en, programs p
          WHERE ew.enrollment_id = en.id AND en.program_id = p.id
            AND p.title = $2
            AND ew.week_number BETWEEN 1 AND 2
            AND ew.description ILIKE '%long calf isometric holds%'`,
        [prog.description, prog.title],
      );
      descriptions += (dt.rowCount ?? 0) + (de.rowCount ?? 0);
    }

    console.log(`[startup-migration] calf programmes: short holds in ${templates} programme rows and ${enrolled} enrolled rows; ${descriptions} workout descriptions rewritten`);
    // Only flag it done when it found the programmes; otherwise try again next boot.
    if (templates > 0) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] calf programmes (short holds) failed:', e?.message || e);
  }
}
