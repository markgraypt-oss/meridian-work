/**
 * One-time correction of movement tags in the exercise library.
 *
 * WHY. The body map pauses exercises by their movement tag. Twenty-two
 * single-joint exercises carried the tag of a big compound lift, so a stop on
 * that lift paused them too, which is the opposite of what the coach wants:
 *
 *   - hip abduction work (clamshells, side-lying abduction, banded walks, fire
 *     hydrants) was tagged "Hip Hinge", so "hinging hurts" paused the very
 *     glute work a sore knee or back should keep;
 *   - leg curls were tagged "Squat" (or "Hip Hinge"), and band and machine
 *     knee extensions were tagged "Squat".
 *
 * WHAT. Only tags the library already uses:
 *   leg curls           -> "Knee Flexion"   (as Sliding Leg Curl and the machine curls already are)
 *   knee extensions     -> "Knee Extension" (as Machine Single-Leg Extension already is)
 *   hip abduction work  -> the wrong tag is removed, leaving none (as Clamshell
 *                          and Banded Hip Abduction already are)
 *   Side Plank Clamshell -> "Core Anti-Lateral Flexion" (it is a side plank)
 *
 * Each row is matched on id AND name, so a renamed or replaced exercise is left
 * alone. No exercise is added or removed. Runs once (system_flags).
 */
import { pool } from "./db";

const FLAG = 'exercise_movement_tag_fixes_v1';

type Fix = { id: number; name: string; from: string; to: string | null };

const FIXES: Fix[] = [
  // Leg curls
  { id: 98, name: 'Band Lying Leg Curl', from: 'Squat', to: 'Knee Flexion' },
  { id: 801, name: 'Swiss Ball Leg Curl', from: 'Squat', to: 'Knee Flexion' },
  { id: 806, name: 'Swiss Ball Single-Leg Curl', from: 'Squat', to: 'Knee Flexion' },
  { id: 374, name: 'Eccentric Sliding Leg Curl Isometric', from: 'Squat', to: 'Knee Flexion' },
  { id: 602, name: 'Partner Assisted Nordic Hamstring Curl', from: 'Squat', to: 'Knee Flexion' },
  { id: 596, name: 'Nordic Hamstring Curl', from: 'Hip Hinge', to: 'Knee Flexion' },
  // Knee extensions
  { id: 1344, name: 'Terminal Knee Extension', from: 'Squat', to: 'Knee Extension' },
  { id: 327, name: 'Down Dog Terminal Knee Extension', from: 'Squat', to: 'Knee Extension' },
  { id: 1189, name: 'Mini Band Leg Extension', from: 'Squat', to: 'Knee Extension' },
  { id: 555, name: 'Leg Extension Machine', from: 'Squat', to: 'Knee Extension' },
  // Hip abduction and adduction work
  { id: 1014, name: 'Banded Clamshell', from: 'Hip Hinge', to: null },
  { id: 172, name: 'Banded Side-Lying Hip Abduction', from: 'Hip Hinge', to: null },
  { id: 1259, name: 'Side-Lying Hip Abduction', from: 'Hip Hinge', to: null },
  { id: 171, name: 'Banded Seated Hip Abduction', from: 'Hip Hinge', to: null },
  { id: 53, name: 'Backward Lean Banded Hip Abduction', from: 'Hip Hinge', to: null },
  { id: 1260, name: 'Side-Lying Hip Adduction', from: 'Hip Hinge', to: null },
  { id: 152, name: 'Banded Fire Hydrants', from: 'Hip Hinge', to: null },
  { id: 392, name: 'Fire Hydrant', from: 'Hip Hinge', to: null },
  { id: 91, name: 'Band Lateral Walk', from: 'Hip Hinge', to: null },
  { id: 125, name: 'Band Under Feet Lateral Walk', from: 'Hip Hinge', to: null },
  { id: 44, name: 'Ankle Banded Lateral Walk', from: 'Hip Hinge', to: null },
  { id: 1256, name: 'Side Plank Clamshell', from: 'Hip Hinge', to: 'Core Anti-Lateral Flexion' },
];

let ran = false;

export async function applyExerciseTagFixesOnce(): Promise<void> {
  if (ran) return;
  ran = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;

    let changed = 0;
    const missed: string[] = [];
    for (const f of FIXES) {
      const r = f.to
        ? await pool.query(
            `UPDATE exercise_library SET movement = array_replace(movement, $3::text, $4::text)
              WHERE id = $1 AND name = $2 AND $3::text = ANY(movement) AND NOT ($4::text = ANY(movement))`,
            [f.id, f.name, f.from, f.to],
          )
        : await pool.query(
            `UPDATE exercise_library SET movement = array_remove(movement, $3::text)
              WHERE id = $1 AND name = $2 AND $3::text = ANY(movement)`,
            [f.id, f.name, f.from],
          );
      if ((r.rowCount ?? 0) > 0) changed++;
      else missed.push(`${f.id} ${f.name}`);
    }
    console.log(`[startup-migration] exercise movement tags: ${changed} of ${FIXES.length} corrected${missed.length ? `; unchanged: ${missed.join(', ')}` : ''}`);
    // Only flag it done when it found the exercises; otherwise try again next boot.
    if (changed > 0) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] exercise movement tags failed:', e?.message || e);
  }
}

/**
 * Crunches, leg raises and twists get the "Core Flexion" tag (Mark, 23 Dec
 * 2026, claude/step3-question-changes-build-23dec.md).
 *
 * WHY. The lower back asks about "Crunches and leg raises" on its own, by that
 * tag. Seven of these exercises had no movement tag at all, so no answer ever
 * paused them (the plain Crunch among them). Ten were filed under "Core
 * Anti-Extension" with the planks and dead bugs.
 *
 * Matched on id AND name. Only a tag the library already uses. Runs once.
 */
const CORE_FLEXION_FLAG = 'exercise_tags_core_flexion_v1';
let coreFlexionRan = false;

const CORE_FLEXION_ADD: Array<{ id: number; name: string }> = [
  { id: 296, name: 'Crunch' },
  { id: 78, name: 'Band Crunch' },
  { id: 295, name: 'Cross-Body Crunch' },
  { id: 577, name: 'Medicine Ball Crunch' },
  { id: 1377, name: 'Cable Crunch' },
  { id: 662, name: 'Russian Twists' },
  { id: 873, name: 'Weighted Russian Twists' },
];
const CORE_FLEXION_FROM_ANTI_EXTENSION: Array<{ id: number; name: string }> = [
  { id: 652, name: 'Reverse Crunch' },
  { id: 649, name: 'Reverse Crunch On Bench' },
  { id: 650, name: 'Reverse Crunch On Bench with Roller' },
  { id: 651, name: 'Reverse Crunch With Roller' },
  { id: 558, name: 'Leg Raise' },
  { id: 802, name: 'Swiss Ball Leg Raise' },
  { id: 403, name: 'Flutter Kicks' },
  { id: 872, name: 'Weighted Flutter Kicks' },
  { id: 495, name: 'Hollow Body Hold' },
  { id: 496, name: 'Hollow Body Rocks' },
];

export async function applyCoreFlexionTagsOnce(): Promise<void> {
  if (coreFlexionRan) return;
  coreFlexionRan = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [CORE_FLEXION_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    let changed = 0;
    const missed: string[] = [];
    for (const f of CORE_FLEXION_ADD) {
      const r = await pool.query(
        `UPDATE exercise_library SET movement = array_append(COALESCE(movement, '{}'::text[]), 'Core Flexion'::text)
          WHERE id = $1 AND name = $2 AND NOT ('Core Flexion' = ANY(COALESCE(movement, '{}'::text[])))`,
        [f.id, f.name],
      );
      if ((r.rowCount ?? 0) > 0) changed++;
      else missed.push(`${f.id} ${f.name}`);
    }
    for (const f of CORE_FLEXION_FROM_ANTI_EXTENSION) {
      const r = await pool.query(
        `UPDATE exercise_library SET movement = array_replace(movement, 'Core Anti-Extension'::text, 'Core Flexion'::text)
          WHERE id = $1 AND name = $2 AND 'Core Anti-Extension' = ANY(movement) AND NOT ('Core Flexion' = ANY(movement))`,
        [f.id, f.name],
      );
      if ((r.rowCount ?? 0) > 0) changed++;
      else missed.push(`${f.id} ${f.name}`);
    }
    const total = CORE_FLEXION_ADD.length + CORE_FLEXION_FROM_ANTI_EXTENSION.length;
    console.log(`[startup-migration] core flexion tags: ${changed} of ${total} updated${missed.length ? `; unchanged: ${missed.join(', ')}` : ''}`);
    // Only flag it done when it found the exercises; otherwise try again next boot.
    if (changed > 0) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [CORE_FLEXION_FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] core flexion tags failed:', e?.message || e);
  }
}

/**
 * One-time spelling fix in the exercise library: "Singe-Leg Calf Isometrics"
 * becomes "Single-Leg Calf Isometrics". The name shows to members in the calf
 * recovery block. Matched on id AND the misspelt name, so nothing else can be
 * renamed. Runs once (system_flags).
 */
const NAME_FLAG = 'exercise_name_fix_single_leg_calf_isometrics_v1';
let nameFixRan = false;

export async function fixSingleLegCalfIsometricsNameOnce(): Promise<void> {
  if (nameFixRan) return;
  nameFixRan = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [NAME_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    const clash = await pool.query(`SELECT 1 FROM exercise_library WHERE name = 'Single-Leg Calf Isometrics' LIMIT 1`);
    if ((clash.rowCount ?? 0) > 0) {
      console.log('[startup-migration] exercise name fix: "Single-Leg Calf Isometrics" already exists, nothing renamed');
    } else {
      const r = await pool.query(
        `UPDATE exercise_library SET name = 'Single-Leg Calf Isometrics' WHERE id = 1264 AND name = 'Singe-Leg Calf Isometrics'`,
      );
      console.log(`[startup-migration] exercise name fix: ${r.rowCount ?? 0} exercise renamed to "Single-Leg Calf Isometrics"`);
    }
    await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [NAME_FLAG]);
  } catch (e: any) {
    console.error('[startup-migration] exercise name fix failed:', e?.message || e);
  }
}

/**
 * One-time spelling fix in the exercise library: "Dowell Hip Hinge" becomes
 * "Dowel Hip Hinge", like every other dowel exercise. Matched on id AND the
 * misspelt name, so nothing else can be renamed. Runs once (system_flags).
 */
const DOWEL_FLAG = 'exercise_name_fix_dowel_hip_hinge_v1';
let dowelFixRan = false;

export async function fixDowelHipHingeNameOnce(): Promise<void> {
  if (dowelFixRan) return;
  dowelFixRan = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [DOWEL_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    const clash = await pool.query(`SELECT 1 FROM exercise_library WHERE name = 'Dowel Hip Hinge' LIMIT 1`);
    if ((clash.rowCount ?? 0) > 0) {
      console.log('[startup-migration] exercise name fix: "Dowel Hip Hinge" already exists, nothing renamed');
    } else {
      const r = await pool.query(
        `UPDATE exercise_library SET name = 'Dowel Hip Hinge' WHERE id = 1080 AND name = 'Dowell Hip Hinge'`,
      );
      console.log(`[startup-migration] exercise name fix: ${r.rowCount ?? 0} exercise renamed to "Dowel Hip Hinge"`);
    }
    await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [DOWEL_FLAG]);
  } catch (e: any) {
    console.error('[startup-migration] dowel name fix failed:', e?.message || e);
  }
}

/**
 * "Machine Row - Neutral" (id 906) had no movement tag and no equipment tag, so
 * the app could not see it as a row or as a machine. Mark, 17 Dec 2026: add
 * "Horizontal Pull" and "Machine". It is the second step for a sore shoulder
 * with painful rows (trainInstead.ts). Matched on id AND name. Runs once.
 */
const MACHINE_ROW_FLAG = 'exercise_tags_machine_row_neutral_v1';
let machineRowRan = false;

export async function tagMachineRowNeutralOnce(): Promise<void> {
  if (machineRowRan) return;
  machineRowRan = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [MACHINE_ROW_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    const r = await pool.query(
      `UPDATE exercise_library SET
          movement = CASE WHEN 'Horizontal Pull' = ANY(COALESCE(movement, '{}'::text[])) THEN movement
                          ELSE array_append(COALESCE(movement, '{}'::text[]), 'Horizontal Pull'::text) END,
          equipment = CASE WHEN 'Machine' = ANY(COALESCE(equipment, '{}'::text[])) THEN equipment
                           ELSE array_append(COALESCE(equipment, '{}'::text[]), 'Machine'::text) END
        WHERE id = 906 AND name = 'Machine Row - Neutral'`,
    );
    console.log(`[startup-migration] Machine Row - Neutral tags: ${r.rowCount ?? 0} exercise updated`);
    await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [MACHINE_ROW_FLAG]);
  } catch (e: any) {
    console.error('[startup-migration] Machine Row - Neutral tags failed:', e?.message || e);
  }
}
