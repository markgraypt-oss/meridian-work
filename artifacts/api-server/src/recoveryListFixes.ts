/**
 * One-time change to the coach's recovery lists for the knee and the quadriceps.
 *
 * WHAT
 *   Knee and quadriceps: the Spanish squat comes off.
 *   Knee only: the Wall Sit and the Isometric Split Squat Hold come off, and the
 *   Terminal Knee Extension moves behind the hip exercises, so the block reads
 *   Couch Stretch, Glute Bridge, Banded Side-Lying Hip Abduction, Terminal Knee
 *   Extension.
 *
 * WHY (Mark, 9 Dec 2026, and claude/knee-and-quad-recovery-block-research-9dec.md)
 *   - "a spanish squat is also a very intense knee exercise, I wouldn't have
 *     that anywhere near a knee rehab programme, not least at the beginning."
 *   - A Wall Sit or a split squat hold keeps the knee deep under load, the angle
 *     that loads the kneecap joint most in a weight-bearing exercise.
 *   - For kneecap pain, the commonest sore knee, hip work leads in the early
 *     stage (Willy 2019).
 *
 * The lists are what the recovery block and the curated swap options are built
 * from, and what the admin outcome editor shows. The code also refuses the
 * Spanish squat (knee, quadriceps) and the Wall Sit (knee) for those areas, see
 * NEVER_OFFER_BY_AREA in programmeSubstitution.ts.
 *
 * Nothing is removed from the exercise library. Runs once (system_flags).
 */
import { pool } from "./db";

const FLAG = 'recovery_lists_knee_quad_v2';

export interface ListRoles {
  /** Off the knee list and the quadriceps list. */
  spanishSquat: Set<number>;
  /** Off the knee list. */
  kneeHolds: Set<number>;
  /** Moved to the end of the knee list. */
  terminalKneeExtension: Set<number>;
}

/** The new list for one area. Pure, so it can be checked without a database. */
export function tidyRecoveryList(areaName: string, ids: number[], roles: ListRoles): number[] {
  const area = String(areaName || '').toLowerCase();
  let kept = ids.map(Number).filter((id) => !roles.spanishSquat.has(id));
  if (area === 'knee') {
    kept = kept.filter((id) => !roles.kneeHolds.has(id));
    const tke = kept.filter((id) => roles.terminalKneeExtension.has(id));
    kept = [...kept.filter((id) => !roles.terminalKneeExtension.has(id)), ...tke];
  }
  return kept;
}

let ran = false;

export async function tidyKneeAndQuadRecoveryListsOnce(): Promise<void> {
  if (ran) return;
  ran = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;

    const ex = await pool.query(
      `SELECT id, name FROM exercise_library
        WHERE name ILIKE '%spanish squat%' OR name ILIKE '%split squat hold%'
           OR name = 'Wall Sit' OR name = 'Terminal Knee Extension'`,
    );
    const roles: ListRoles = { spanishSquat: new Set(), kneeHolds: new Set(), terminalKneeExtension: new Set() };
    for (const r of ex.rows) {
      const name = String(r.name).toLowerCase();
      if (name.includes('spanish squat')) roles.spanishSquat.add(Number(r.id));
      else if (name === 'terminal knee extension') roles.terminalKneeExtension.add(Number(r.id));
      else roles.kneeHolds.add(Number(r.id));
    }

    const outcomes = await pool.query(
      `SELECT o.id, a.name AS area, o.substitution_rules AS rules
         FROM body_map_outcomes o
         JOIN body_map_areas a ON a.id = o.body_area_id
        WHERE a.name = ANY($1::text[]) AND o.substitution_rules IS NOT NULL`,
      [['knee', 'quadriceps']],
    );

    let changed = 0;
    for (const row of outcomes.rows) {
      const rules = row.rules;
      const pools: any[] = Array.isArray(rules) ? rules : [rules];
      let touched = false;
      for (const p of pools) {
        if (!p || !Array.isArray(p.substituteExerciseIds)) continue;
        const next = tidyRecoveryList(row.area, p.substituteExerciseIds, roles);
        if (JSON.stringify(next) !== JSON.stringify(p.substituteExerciseIds.map(Number))) {
          p.substituteExerciseIds = next;
          touched = true;
        }
      }
      if (touched) {
        await pool.query(`UPDATE body_map_outcomes SET substitution_rules = $1::jsonb WHERE id = $2`, [JSON.stringify(rules), row.id]);
        changed++;
      }
    }

    console.log(`[startup-migration] recovery lists: ${changed} knee and quadriceps outcome(s) updated`);
    // Only flag it done once the outcomes were found; otherwise try again next boot.
    if (outcomes.rows.length > 0) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] recovery lists (knee and quadriceps) failed:', e?.message || e);
  }
}
