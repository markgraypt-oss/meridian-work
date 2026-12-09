/**
 * One-time change to the coach's recovery lists for the knee and the quadriceps:
 * the Spanish squat comes off both.
 *
 * WHY. Mark, 9 Dec 2026: "a spanish squat is also a very intense knee exercise,
 * I wouldn't have that anywhere near a knee rehab programme, not least at the
 * beginning." The lists are what the recovery block and the curated swap
 * options are built from, and what the admin outcome editor shows.
 *
 * The code also refuses it for these two areas (NEVER_OFFER_BY_AREA in
 * programmeSubstitution.ts), so it cannot come back through the swap ranking.
 * Nothing is removed from the exercise library. Runs once (system_flags).
 */
import { pool } from "./db";

const FLAG = 'recovery_lists_spanish_squat_removed_v1';
const AREAS = ['knee', 'quadriceps'];

let ran = false;

export async function removeSpanishSquatFromKneeListsOnce(): Promise<void> {
  if (ran) return;
  ran = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;

    const ex = await pool.query(`SELECT id FROM exercise_library WHERE name ILIKE '%spanish squat%'`);
    const remove = new Set<number>(ex.rows.map((r: any) => Number(r.id)));
    if (remove.size === 0) {
      console.log('[startup-migration] recovery lists: no Spanish squat in the library, nothing to do');
      return;
    }

    const outcomes = await pool.query(
      `SELECT o.id, o.substitution_rules AS rules
         FROM body_map_outcomes o
         JOIN body_map_areas a ON a.id = o.body_area_id
        WHERE a.name = ANY($1::text[]) AND o.substitution_rules IS NOT NULL`,
      [AREAS],
    );

    let changed = 0;
    for (const row of outcomes.rows) {
      const rules = row.rules;
      const pools: any[] = Array.isArray(rules) ? rules : [rules];
      let touched = false;
      for (const p of pools) {
        if (!p || !Array.isArray(p.substituteExerciseIds)) continue;
        const kept = p.substituteExerciseIds.filter((id: any) => !remove.has(Number(id)));
        if (kept.length !== p.substituteExerciseIds.length) {
          p.substituteExerciseIds = kept;
          touched = true;
        }
      }
      if (touched) {
        await pool.query(`UPDATE body_map_outcomes SET substitution_rules = $1::jsonb WHERE id = $2`, [JSON.stringify(rules), row.id]);
        changed++;
      }
    }

    console.log(`[startup-migration] recovery lists: Spanish squat removed from ${changed} knee and quadriceps outcome(s)`);
    // Only flag it done once the outcomes were found; otherwise try again next boot.
    if (outcomes.rows.length > 0) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] recovery lists (Spanish squat) failed:', e?.message || e);
  }
}
