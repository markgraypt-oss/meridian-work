/**
 * Body map: ask about every movement the sore area is involved in.
 *
 * "Which movements hurt?" only tells us the bad news — a pattern that was not
 * ticked might be fine, or might not have crossed the athlete's mind. So the
 * assessment asks about each movement in turn, with a picture of a concrete
 * exercise (their own, from their programme, when there is one), and gets an
 * answer for each: fine / sore but manageable / painful.
 *
 * Those answers are what drive the programme changes. The tier logic itself
 * lives in programmeSubstitution.ts (tiersFromAssessment); this module owns
 * the questions, the pictures, and reading an assessment back.
 */
import { pool } from "./db";
import {
  type MovementCheck,
  type MovementResponse,
  realPatterns,
  patternsUnder,
  patternEditsFor,
  leaveOutIdsFor,
  tiersFromAssessment,
  rulesForAssessment,
  poolFromOutcome,
  neverOfferFor,
  PLANK_WORK,
  BRACING_DRILLS,
  type FlaggingRules,
  type SubstitutionPool,
} from "./programmeSubstitution";
import { PLANK_IDS, BRACING_IDS, CARRY_IDS, NOT_IMPACT_IDS, IMPACT_EXTRA_IDS } from "./bodyMapQuestionLists";

/** Asked before the movement questions. Any of these -> seek assessment, regardless of the number. */
export const RED_FLAGS: Array<{ key: string; label: string }> = [
  { key: 'trauma', label: 'It started with a fall, knock or impact' },
  { key: 'numbness', label: 'Numbness, tingling or weakness nearby' },
  { key: 'night', label: 'Pain that wakes you at night' },
  { key: 'cant_move', label: "Can't move it at all" },
  { key: 'swelling', label: 'Swelling, heat or it looks wrong' },
];

export const MOVEMENT_RESPONSES: Array<{ value: MovementResponse; label: string; hint: string }> = [
  { value: 'fine', label: 'Fine', hint: 'No pain doing this' },
  { value: 'manageable', label: 'Sore but manageable', hint: 'Can do it, feel it' },
  { value: 'painful', label: 'Painful', hint: "Can't do this right now" },
];

/**
 * First-pass shoulder checks. Seeded once; edited in the admin after that.
 * Cue exercise ids are library rows with a video thumbnail; the assessment
 * prefers an exercise from the athlete's own programme and only falls back
 * to these.
 *
 * No "carry" check: nothing in the library carries a Carry pattern yet, so a
 * question about it could not change anything.
 */
export const SHOULDER_CHECKS_V1: MovementCheck[] = [
  { key: 'overhead_push', label: 'Pushing overhead', patterns: ['Vertical Push'], cueExerciseId: 767 },
  { key: 'push', label: 'Pushing away from you', patterns: ['Horizontal Push'], cueExerciseId: 632 },
  { key: 'overhead_pull', label: 'Pulling down from overhead', patterns: ['Vertical Pull'], cueExerciseId: 453 },
  { key: 'pull', label: 'Pulling towards you', patterns: ['Horizontal Pull'], cueExerciseId: 707 },
];

/**
 * First-pass questions for every other area, agreed with the coach. Seeded
 * once, only where the area has none; edited in the admin after that.
 *
 * "Carrying" and "Calf raises" do nothing until the carry and calf raise
 * exercises carry those patterns — the library had neither tagged.
 *
 * STEP 3 (Mark, 23 Dec 2026, claude/step3-question-changes-build-23dec.md):
 *   - The lower back's "Bracing and core work" is four questions: Planks,
 *     Dead bugs and bird dogs, Crunches and leg raises, Carrying. A plank and
 *     a dead bug share a tag, so the first two (and the lower back's Carrying)
 *     name their exercises one by one (bodyMapQuestionLists.ts).
 *   - "Jumping and running" is impact only: bikes, the rower, sleds and
 *     upper-body throws are left out, treadmill sprints are added.
 */
const Q = {
  overhead_push: { key: 'overhead_push', label: 'Pushing overhead', patterns: ['Vertical Push'], cueExerciseId: 767 },
  push:          { key: 'push', label: 'Pushing away from you', patterns: ['Horizontal Push'], cueExerciseId: 632 },
  overhead_pull: { key: 'overhead_pull', label: 'Pulling down from overhead', patterns: ['Vertical Pull'], cueExerciseId: 453 },
  pull:          { key: 'pull', label: 'Pulling towards you', patterns: ['Horizontal Pull'], cueExerciseId: 707 },
  grip_pull:     { key: 'pull', label: 'Pulling and gripping', patterns: ['Horizontal Pull', 'Vertical Pull'], cueExerciseId: 707 },
  // Every carry and standing hold, not only the ones tagged "Carry" (Mark, 24 Dec 2026).
  carry:         { key: 'carry', label: 'Carrying', patterns: ['Carry'], cueExerciseId: 917, includeIds: CARRY_IDS },
  hinge:         { key: 'hinge', label: 'Hinging and deadlifting', patterns: ['Hip Hinge'], cueExerciseId: 187 },
  squat:         { key: 'squat', label: 'Squatting', patterns: ['Squat'], cueExerciseId: 345 },
  lunge:         { key: 'lunge', label: 'Lunging and stepping', patterns: ['Lunge'], cueExerciseId: 28 },
  jump_run:      { key: 'jump_run', label: 'Jumping and running', patterns: ['Plyometrics', 'Cardio'], cueExerciseId: 243, excludeIds: NOT_IMPACT_IDS, includeIds: IMPACT_EXTRA_IDS },
  sprint_jump:   { key: 'jump_run', label: 'Sprinting and jumping', patterns: ['Plyometrics', 'Cardio'], cueExerciseId: 243, excludeIds: NOT_IMPACT_IDS, includeIds: IMPACT_EXTRA_IDS },
  arms:          { key: 'arms', label: 'Curls and tricep work', patterns: ['Elbow Flexion', 'Elbow Extension'], cueExerciseId: 894 },
  curls:         { key: 'curls', label: 'Curls', patterns: ['Elbow Flexion'], cueExerciseId: 894 },
  // The lower back's four core questions. `was: 'core'`: an assessment made
  // before the split answered one question, "Bracing and core work".
  planks:        { key: 'planks', label: 'Planks', patterns: [PLANK_WORK], cueExerciseId: 1203, includeIds: PLANK_IDS, was: 'core' },
  bracing:       { key: 'bracing', label: 'Dead bugs and bird dogs', patterns: [BRACING_DRILLS], cueExerciseId: 300, includeIds: BRACING_IDS, was: 'core' },
  crunches:      { key: 'crunches', label: 'Crunches and leg raises', patterns: ['Core Flexion'], cueExerciseId: 296, was: 'core' },
  back_carry:    { key: 'carry', label: 'Carrying', patterns: ['Carry'], cueExerciseId: 917, includeIds: CARRY_IDS, was: 'core' },
  hip_flex:      { key: 'hip_flex', label: 'Hip flexor drills', patterns: ['Hip Flexion'], cueExerciseId: 769 },
  leg_ext:       { key: 'leg_ext', label: 'Leg extensions', patterns: ['Knee Extension'], cueExerciseId: 1189 },
  leg_curl:      { key: 'leg_curl', label: 'Leg curls', patterns: ['Knee Flexion'], cueExerciseId: 99 },
  knee_iso:      { key: 'knee_iso', label: 'Leg curls and extensions', patterns: ['Knee Flexion', 'Knee Extension'], cueExerciseId: 99 },
  calf:          { key: 'calf', label: 'Calf raises', patterns: ['Calf Raise'], cueExerciseId: 481 },
} satisfies Record<string, MovementCheck>;

export const AREA_CHECKS_V1: Record<string, MovementCheck[]> = {
  shoulder:   SHOULDER_CHECKS_V1,
  neck:       [Q.overhead_push, Q.overhead_pull, Q.pull, Q.hinge, Q.carry],
  elbow:      [Q.push, Q.overhead_push, Q.pull, Q.overhead_pull, Q.arms],
  wrist_hand: [Q.push, Q.overhead_push, Q.grip_pull, Q.curls, Q.carry],
  upper_back: [Q.pull, Q.overhead_pull, Q.overhead_push, Q.push, Q.hinge],
  lower_back: [Q.hinge, Q.squat, Q.lunge, Q.planks, Q.bracing, Q.crunches, Q.back_carry, Q.jump_run],
  hip:        [Q.squat, Q.hinge, Q.lunge, Q.jump_run, Q.hip_flex],
  quadriceps: [Q.squat, Q.lunge, Q.jump_run, Q.leg_ext],
  hamstrings: [Q.hinge, Q.leg_curl, Q.lunge, Q.sprint_jump],
  knee:       [Q.squat, Q.lunge, Q.jump_run, Q.hinge, Q.knee_iso],
  calf:       [Q.calf, Q.jump_run, Q.lunge, Q.squat],
  ankle_foot: [Q.jump_run, Q.lunge, Q.squat, Q.calf, Q.hinge],
};

let hasSeeded = false;
const SEED_FLAG = 'movement_checks_seed_v2';

/** Give every area its first questions, once. Never overwrites an area that already has some. */
export async function seedShoulderMovementChecksOnce(): Promise<void> {
  if (hasSeeded) return;
  hasSeeded = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [SEED_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    let seeded = 0;
    for (const [name, checks] of Object.entries(AREA_CHECKS_V1)) {
      const r = await pool.query(
        `UPDATE body_map_areas SET movement_checks = $1::jsonb WHERE name = $2 AND movement_checks IS NULL`,
        [JSON.stringify(checks), name],
      );
      seeded += r.rowCount ?? 0;
    }
    console.log(`[startup-migration] movement checks seeded for ${seeded} area(s)`);
    await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [SEED_FLAG]);
  } catch (e: any) {
    console.error('[startup-migration] movement checks seed failed:', e?.message || e);
  }
}

const STEP3_FLAG = 'movement_checks_step3_questions_v1';
let step3Ran = false;

/**
 * One-time change to the questions already in the database (Mark, 23 Dec 2026).
 * The seed above never touches an area that has questions, so the live ones
 * are changed here:
 *   - lower back: the question with key "core" is replaced, where it stands,
 *     by Planks, Dead bugs and bird dogs, Crunches and leg raises, Carrying;
 *   - every area: the question with key "jump_run" gets its two lists.
 * Labels, pictures and order are otherwise left as the admin has them. Marked
 * done once the lower back has the new questions.
 */
export async function applyStep3QuestionChangesOnce(): Promise<void> {
  if (step3Ran) return;
  step3Ran = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [STEP3_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    const areas = await pool.query(`SELECT id, name, movement_checks FROM body_map_areas WHERE movement_checks IS NOT NULL`);
    let split = false;
    let narrowed = 0;
    for (const row of areas.rows) {
      const before: any[] = Array.isArray(row.movement_checks) ? row.movement_checks : [];
      let after: any[] = before.map((c) => (c && c.key === 'jump_run' && !Array.isArray(c.excludeIds)
        ? { ...c, excludeIds: NOT_IMPACT_IDS, includeIds: IMPACT_EXTRA_IDS }
        : c));
      const jumpChanged = after.some((c, i) => c !== before[i]);
      let didSplit = false;
      if (row.name === 'lower_back') {
        const at = after.findIndex((c) => c && c.key === 'core');
        if (at >= 0) {
          const have = new Set(after.map((c) => c?.key));
          const fresh = [Q.planks, Q.bracing, Q.crunches, Q.back_carry].filter((c) => !have.has(c.key));
          after = [...after.slice(0, at), ...fresh, ...after.slice(at + 1)];
          didSplit = true;
        }
        if (didSplit || after.some((c) => c && c.key === 'planks')) split = true;
      }
      if (!jumpChanged && !didSplit) continue;
      await pool.query(`UPDATE body_map_areas SET movement_checks = $1::jsonb WHERE id = $2`, [JSON.stringify(after), row.id]);
      if (jumpChanged) narrowed++;
    }
    console.log(`[startup-migration] step 3 questions: lower back core question ${split ? 'split into four' : 'NOT found, left as it is'}; "Jumping and running" narrowed in ${narrowed} area(s)`);
    if (split) {
      await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [STEP3_FLAG]);
    }
  } catch (e: any) {
    console.error('[startup-migration] step 3 questions failed:', e?.message || e);
  }
}

const CARRY_FLAG = 'movement_checks_carry_lists_v1';
let carryRan = false;

/**
 * One-time change to the questions already in the database (Mark, 24 Dec 2026):
 * the neck's and the wrist and hand's "Carrying" question gets the full list of
 * carries the lower back's has. Going by the "Carry" tag alone it missed 15
 * carries and holds that are not tagged. Any other area with a "carry" question
 * and no list gets it too. Marked done once it has run.
 */
export async function applyCarryListsOnce(): Promise<void> {
  if (carryRan) return;
  carryRan = true;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS system_flags (key text PRIMARY KEY, created_at timestamp DEFAULT now())`);
    const seen = await pool.query(`SELECT 1 FROM system_flags WHERE key = $1 LIMIT 1`, [CARRY_FLAG]);
    if ((seen.rowCount ?? 0) > 0) return;
    const areas = await pool.query(`SELECT id, name, movement_checks FROM body_map_areas WHERE movement_checks IS NOT NULL`);
    const done: string[] = [];
    for (const row of areas.rows) {
      const before: any[] = Array.isArray(row.movement_checks) ? row.movement_checks : [];
      const after = before.map((c) => (c && c.key === 'carry' && !Array.isArray(c.includeIds)
        ? { ...c, includeIds: CARRY_IDS }
        : c));
      if (!after.some((c, i) => c !== before[i])) continue;
      await pool.query(`UPDATE body_map_areas SET movement_checks = $1::jsonb WHERE id = $2`, [JSON.stringify(after), row.id]);
      done.push(String(row.name));
    }
    console.log(`[startup-migration] carrying questions: full list of carries added in ${done.length} area(s)${done.length ? ` (${done.join(', ')})` : ''}`);
    await pool.query(`INSERT INTO system_flags (key) VALUES ($1) ON CONFLICT (key) DO NOTHING`, [CARRY_FLAG]);
  } catch (e: any) {
    console.error('[startup-migration] carrying questions failed:', e?.message || e);
  }
}

function idList(raw: any): number[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const ids = raw.map(Number).filter((n) => Number.isInteger(n) && n > 0);
  return ids.length > 0 ? ids : undefined;
}

function parseChecks(raw: any): MovementCheck[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((c) => c && typeof c.key === 'string' && Array.isArray(c.patterns) && c.patterns.length > 0)
    .map((c) => {
      const includeIds = idList(c.includeIds);
      const excludeIds = idList(c.excludeIds);
      return {
        key: String(c.key),
        label: String(c.label || c.key),
        patterns: c.patterns.map(String),
        cueExerciseId: c.cueExerciseId != null ? Number(c.cueExerciseId) : null,
        ...(includeIds ? { includeIds } : {}),
        ...(excludeIds ? { excludeIds } : {}),
        ...(typeof c.was === 'string' && c.was ? { was: c.was } : {}),
      };
    });
}

export async function getAreaChecks(areaName: string): Promise<{ areaId: number; checks: MovementCheck[] } | null> {
  const r = await pool.query(`SELECT id, movement_checks FROM body_map_areas WHERE name = $1 LIMIT 1`, [areaName]);
  if (!r.rows[0]) return null;
  return { areaId: r.rows[0].id, checks: parseChecks(r.rows[0].movement_checks) };
}

/**
 * Every pain outcome that belongs to the same body area as this one. A body
 * area has several outcomes (lower back has five, by pain score and answers),
 * and a member who reassesses can land on a different one. Their earlier
 * changes for that AREA must be replaced, not left running beside the new ones.
 */
export async function outcomeIdsForSameArea(outcomeId: number): Promise<number[]> {
  try {
    const r = await pool.query(
      `SELECT id FROM body_map_outcomes
        WHERE body_area_id = (SELECT body_area_id FROM body_map_outcomes WHERE id = $1)`,
      [outcomeId],
    );
    const ids = r.rows.map((row: any) => Number(row.id));
    return ids.includes(outcomeId) ? ids : [outcomeId, ...ids];
  } catch (e: any) {
    console.error('[programme-modifications] same-area outcome lookup failed:', e?.message || e);
    return [outcomeId];
  }
}

export interface ResolvedCheck extends MovementCheck {
  cue: {
    exerciseId: number;
    name: string;
    imageUrl: string | null;
    /** True when the picture is one of the athlete's own programme exercises. */
    fromProgramme: boolean;
  } | null;
}

function thumbOf(row: { image_url: string | null; mux_playback_id: string | null }): string | null {
  return row.image_url
    || (row.mux_playback_id ? `https://image.mux.com/${row.mux_playback_id}/thumbnail.png?width=400` : null);
}

/**
 * The checks for an area, each with the exercise to show. Their own programme
 * first — "does THIS hurt?" next to the press they are doing this week is the
 * question we are really asking — then the area's fallback.
 */
export async function resolveChecksForUser(areaName: string, userId: string | null): Promise<ResolvedCheck[]> {
  const area = await getAreaChecks(areaName);
  if (!area || area.checks.length === 0) return [];

  // The athlete's own programme exercises, in programme order, with patterns.
  let programmeRows: Array<{ id: number; name: string; image_url: string | null; mux_playback_id: string | null; movement: string[] | null; exercise_type: string | null }> = [];
  if (userId) {
    try {
      const r = await pool.query(
        `SELECT DISTINCT ON (el.id) el.id, el.name, el.image_url, el.mux_playback_id, el.movement, el.exercise_type,
                pw.week_number, pd.position AS day_pos, b.position AS block_pos, be.position AS ex_pos
           FROM user_program_enrollments e
           JOIN program_weeks pw ON pw.program_id = e.program_id
           JOIN program_days pd ON pd.week_id = pw.id
           JOIN programme_workouts w ON w.day_id = pd.id
           JOIN programme_workout_blocks b ON b.workout_id = w.id
           JOIN programme_block_exercises be ON be.block_id = b.id
           JOIN exercise_library el ON el.id = be.exercise_library_id
          WHERE e.user_id = $1 AND e.status = 'active' AND e.program_type = 'main'
          ORDER BY el.id, pw.week_number, pd.position, b.position, be.position`,
        [userId],
      );
      programmeRows = r.rows
        .sort((a: any, b: any) => a.week_number - b.week_number || a.day_pos - b.day_pos || a.block_pos - b.block_pos || a.ex_pos - b.ex_pos);
    } catch (e: any) {
      console.error('[body-map checks] programme lookup failed:', e?.message || e);
    }
  }

  const fallbackIds = area.checks.map((c) => c.cueExerciseId).filter((id): id is number => !!id);
  const fallback = new Map<number, { id: number; name: string; image_url: string | null; mux_playback_id: string | null }>();
  if (fallbackIds.length) {
    const r = await pool.query(`SELECT id, name, image_url, mux_playback_id FROM exercise_library WHERE id = ANY($1::int[])`, [fallbackIds]);
    for (const row of r.rows) fallback.set(row.id, row);
  }

  // A stretch or mobility drill is the wrong picture for "does deadlifting
  // hurt?" even when it is tagged as a hinge. Prefer a real training exercise
  // with a video; fall back to programme order after that.
  const NON_TRAINING = new Set(['Mobility', 'Static Stretches', 'Dynamic Stretches']);
  const isTraining = (row: { movement: string[] | null; exercise_type?: string | null }) => {
    const real = realPatterns({ id: 0, name: '', movement: row.movement });
    if (real.length > 0 && real.every((m) => NON_TRAINING.has(m))) return false;
    if (row.exercise_type === 'general') return false;
    return true;
  };
  // The questions' own exercise lists count here too: the picture for "Planks"
  // is a plank from their programme, not anything with a core tag.
  const edits = patternEditsFor(area.checks);
  return area.checks.map((full) => {
    // The lists are the server's business; the app gets the question.
    const { includeIds: _in, excludeIds: _out, was: _was, ...c } = full;
    const candidates = programmeRows.filter((row) => patternsUnder({ id: row.id, name: row.name, movement: row.movement }, edits).some((p) => c.patterns.includes(p)));
    const own = candidates.find((row) => isTraining(row) && thumbOf(row))
      || candidates.find((row) => isTraining(row))
      || candidates.find((row) => thumbOf(row))
      || candidates[0];
    if (own) {
      return { ...c, cue: { exerciseId: own.id, name: own.name, imageUrl: thumbOf(own), fromProgramme: true } };
    }
    const fb = c.cueExerciseId ? fallback.get(c.cueExerciseId) : null;
    return { ...c, cue: fb ? { exerciseId: fb.id, name: fb.name, imageUrl: thumbOf(fb), fromProgramme: false } : null };
  });
}

export interface AssessmentContext {
  severity: number;
  logId: number | null;
  bodyPart: string | null;
  side: string | null;
  redFlags: string[];
  responses: Record<string, MovementResponse>;
  checks: MovementCheck[];
  tiers: { stop: string[]; easier: string[]; source: 'responses' | 'ceiling' | 'outcome' };
  rules: FlaggingRules;
  pool: SubstitutionPool;
}

/**
 * Everything the programme-modification routes need, read from the athlete's
 * latest assessment for this outcome. Nothing about the numbers comes from
 * the client. Falls back to the outcome's own lists when the assessment has
 * no per-movement answers (older app build, or an area with no checks yet).
 */
export async function assessmentContextFor(userId: string, outcomeId: number, outcome: any): Promise<AssessmentContext> {
  let severity = 5;
  let logId: number | null = null;
  let bodyPart: string | null = null;
  let redFlags: string[] = [];
  let side: string | null = null;
  let responses: Record<string, MovementResponse> = {};
  try {
    const r = await pool.query(
      `SELECT id, severity, body_part, side, red_flags, movement_responses FROM body_map_logs
        WHERE user_id = $1 AND matched_outcome_id = $2
        ORDER BY created_at DESC LIMIT 1`,
      [userId, outcomeId],
    );
    const row = r.rows[0];
    if (row) {
      logId = row.id;
      if (row.severity != null) severity = Number(row.severity);
      bodyPart = row.body_part || null;
      side = row.side || null;
      redFlags = Array.isArray(row.red_flags) ? row.red_flags : [];
      responses = row.movement_responses && typeof row.movement_responses === 'object' ? row.movement_responses : {};
    }
  } catch (e: any) {
    console.error('[programme-modifications] assessment lookup failed:', e?.message || e);
  }

  let checks: MovementCheck[] = [];
  if (bodyPart) {
    const area = await getAreaChecks(bodyPart).catch(() => null);
    checks = area?.checks || [];
  }

  const tiers = tiersFromAssessment({ severity, redFlags, responses, checks, outcome });
  const outcomePool = poolFromOutcome(outcome);
  return {
    severity, logId, bodyPart, side, redFlags, responses, checks, tiers,
    rules: rulesForAssessment(outcome, tiers, checks),
    // The coach's "never for this area" exercises ride along with the pool,
    // and so do the recovery exercises this member's answers rule out.
    pool: {
      ...outcomePool,
      neverOffer: neverOfferFor(bodyPart),
      leaveOutIds: leaveOutIdsFor(checks, tiers, outcomePool.substituteExerciseIds),
    },
  };
}
