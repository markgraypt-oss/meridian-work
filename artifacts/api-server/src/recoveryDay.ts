/**
 * The recovery day.
 *
 * After the pain changes, a workout needs at least MIN_MAIN_EXERCISES main
 * exercises left to still run (Mark, 9 Dec 2026: "three is good"). Below that,
 * the day becomes the body area's recovery session:
 *
 *   - the weeks 1-2 session of the area's corrective programme goes in at the
 *     start of the main work, in place of what was paused;
 *   - the 1 or 2 main exercises that are still fine stay in, after it (coaching
 *     bible section 12: drop the offending movement, keep everything else moving);
 *   - the warm-up recovery block is NOT added that day, the session covers it;
 *   - everything goes back when the member reassesses (the rows are tracked in
 *     programme_added_blocks, like the warm-up block).
 *
 * WHERE THE SESSION COMES FROM. A table in this file, by body area. It is NOT
 * the outcome's recoveryProgrammeId: that field also switches on the older
 * "join this recovery programme" offer and auto-enrolment, which this must not
 * do. Links approved by Mark, 10 Dec 2026 (claude/step2-recovery-day-plan-10dec.md).
 *
 * WHAT IS LEFT OUT OF A SESSION
 *   - a movement the member marked painful, unless the exercise is one the
 *     area's warm-up recovery block would give them anyway (so a sore lower
 *     back keeps its Glute Bridge and Bird Dog, but a calf with calf raises
 *     marked painful does not get the session's calf raises);
 *   - an exercise the coach never wants for that area (NEVER_OFFER_BY_AREA);
 *   - an exercise the workout already has (handled when the rows are written).
 *
 * Six of the programmes have three different sessions in week 1. Recovery days
 * in the same week take them in order.
 */
import { pool } from "./db";
import { evaluateFlag, recoveryDrillsFor, type ExerciseLike, type FlaggingRules, type RecoveryDrill, type SubstitutionPool } from "./programmeSubstitution";

export const MIN_MAIN_EXERCISES = 3;

/** Body area -> the corrective programme its recovery session comes from (title pattern for LIKE). */
const RECOVERY_SOURCE_BY_AREA: Record<string, string> = {
  neck: 'Pain-Free Neck & Upper Back',
  upper_back: 'Pain-Free Neck & Upper Back',
  shoulder: 'Pain-Free Shoulders',
  // Covers both sides of the elbow: its first session is the Tennis Elbow and
  // Golfer's Elbow first sessions combined.
  elbow: 'Pain-Free Wrists & Forearms',
  wrist_hand: 'Pain-Free Wrists & Forearms',
  lower_back: 'Pain-Free Lower Back%General',
  hip: 'Happy Hips',
  // Quad holds plus hip work: also the right start for a sore thigh.
  quadriceps: 'Pain-Free Knees%Front',
  // Built for hamstring pain at the back of the knee: the same muscle.
  hamstrings: 'Pain-Free Knees%Back',
  knee: 'Pain-Free Knees%Front',
  calf: 'Resilient Achilles',
  ankle_foot: 'Supple Ankles & Feet',
};

export function isMainSection(section: string | null | undefined): boolean {
  const s = String(section || 'main').toLowerCase();
  return s !== 'warmup' && s !== 'warm_up' && s !== 'cooldown' && s !== 'cool_down';
}

interface RawSessionExercise {
  exerciseLibraryId: number;
  sets: Array<{ reps?: string; duration?: string }>;
  durationType: 'text' | 'timer';
  notes: string | null;
  rest: string | null;
}

const cache = new Map<string, { at: number; sessions: RawSessionExercise[][] }>();
const CACHE_MS = 10 * 60 * 1000;

/** The week 1 sessions of the area's corrective programme, in day order, identical sessions folded into one. */
async function loadSessions(areaName: string): Promise<RawSessionExercise[][]> {
  const key = String(areaName || '').toLowerCase();
  const title = RECOVERY_SOURCE_BY_AREA[key];
  if (!title) return [];
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.sessions;

  const r = await pool.query(
    `SELECT w.id AS workout_id, b.rest, be.exercise_library_id, be.sets, be.duration_type, be.notes
       FROM programme_workouts w
       JOIN program_days d ON d.id = w.day_id
       JOIN program_weeks pw ON pw.id = d.week_id AND pw.week_number = 1
       JOIN programme_workout_blocks b ON b.workout_id = w.id
       JOIN programme_block_exercises be ON be.block_id = b.id
      WHERE pw.program_id = (SELECT id FROM programs WHERE title LIKE $1 ORDER BY id LIMIT 1)
        AND be.exercise_library_id IS NOT NULL
      ORDER BY d.position, w.position, w.id, b.position, be.position`,
    [title],
  );

  const byWorkout = new Map<number, RawSessionExercise[]>();
  for (const row of r.rows) {
    const list = byWorkout.get(row.workout_id) || [];
    list.push({
      exerciseLibraryId: Number(row.exercise_library_id),
      sets: Array.isArray(row.sets) ? row.sets : [],
      durationType: row.duration_type === 'timer' ? 'timer' : 'text',
      notes: row.notes || null,
      rest: row.rest || null,
    });
    byWorkout.set(row.workout_id, list);
  }
  const sessions: RawSessionExercise[][] = [];
  const seen = new Set<string>();
  for (const list of byWorkout.values()) {
    const sig = list.map((e) => `${e.exerciseLibraryId}:${JSON.stringify(e.sets)}`).join('|');
    if (seen.has(sig)) continue;
    seen.add(sig);
    sessions.push(list);
  }
  cache.set(key, { at: Date.now(), sessions });
  return sessions;
}

/** "3 x 12", "3 x 5 each side (hold 10 secs)", or "6 / 4 / 2 ..." when the sets differ. */
function summarise(sets: Array<{ reps?: string; duration?: string }>): string {
  const values = sets.map((s) => String(s.reps || s.duration || '').trim()).filter(Boolean);
  if (values.length === 0) return '';
  if (values.every((v) => v === values[0])) return `${values.length} x ${values[0]}`;
  // "6 (hold 8 secs)", "4 (hold 8 secs)", "2 (hold 8 secs)" -> "6 / 4 / 2 (hold 8 secs)"
  const parts = values.map((v) => v.match(/^(\d+(?:-\d+)?)(\s+\D.*)$/));
  if (parts.every((m) => m && m[2] === parts[0]![2])) return `${parts.map((m) => m![1]).join(' / ')}${parts[0]![2]}`;
  return values.join(' / ');
}

function thumb(e: any): string | null {
  return e?.imageUrl || (e?.muxPlaybackId ? `https://image.mux.com/${e.muxPlaybackId}/thumbnail.png?width=200` : null);
}

/**
 * The recovery sessions for this member's assessment, already stripped of
 * anything they should not be given. Empty when the area has no source, or
 * nothing is left after the filters.
 */
export async function recoverySessionsFor(opts: {
  areaName: string | null | undefined;
  rules: FlaggingRules;
  pool: SubstitutionPool;
  allExercises: ExerciseLike[];
}): Promise<RecoveryDrill[][]> {
  try {
    const raw = await loadSessions(String(opts.areaName || ''));
    if (raw.length === 0) return [];
    const byId = new Map(opts.allExercises.map((e) => [e.id, e]));
    // What the warm-up recovery block would give this member: always allowed.
    const blockIds = new Set(recoveryDrillsFor(opts.pool, opts.allExercises).map((d) => d.exerciseLibraryId));
    const never = opts.pool.neverOffer || [];
    const out: RecoveryDrill[][] = [];
    for (const session of raw) {
      const drills: RecoveryDrill[] = [];
      for (const item of session) {
        const e = byId.get(item.exerciseLibraryId) as any;
        if (!e) continue;
        if (never.some((rx) => rx.test(e.name || ''))) continue;
        if (!blockIds.has(e.id) && evaluateFlag(e, opts.rules).tier === 'stop') continue;
        if (drills.some((d) => d.exerciseLibraryId === e.id)) continue;
        drills.push({
          exerciseLibraryId: e.id,
          name: e.name,
          imageUrl: thumb(e),
          sets: item.sets.map((s) => ({ reps: String(s.reps || ''), duration: String(s.duration || '') })),
          durationType: item.durationType,
          summary: summarise(item.sets),
          notes: item.notes,
          rest: item.rest,
          basis: 'coach',
        });
      }
      if (drills.length > 0) out.push(drills);
    }
    // A session the filters have cut to one or two exercises is not a day's
    // work. Where a fuller one is left, the thin ones drop out of the rotation.
    const full = out.filter((sn) => sn.length >= MIN_MAIN_EXERCISES);
    return full.length > 0 ? full : out;
  } catch (e: any) {
    console.error('[recovery-day] could not load the recovery sessions:', e?.message || e);
    return [];
  }
}

/**
 * Which of these programme workouts fall below the minimum once the given
 * slots are paused. Counts main exercises only; the warm-up never counts.
 */
export async function recoveryDayWorkoutIds(templateWorkoutIds: number[], pausedSlotIds: number[]): Promise<number[]> {
  const ids = Array.from(new Set((templateWorkoutIds || []).filter((n) => Number.isInteger(n))));
  if (ids.length === 0) return [];
  try {
    const r = await pool.query(
      `SELECT b.workout_id, b.section, be.id AS slot_id
         FROM programme_block_exercises be
         JOIN programme_workout_blocks b ON b.id = be.block_id
        WHERE b.workout_id = ANY($1::int[]) AND be.exercise_library_id IS NOT NULL`,
      [ids],
    );
    const paused = new Set(pausedSlotIds || []);
    const left = new Map<number, number>();
    const pausedMain = new Map<number, number>();
    for (const row of r.rows) {
      if (!isMainSection(row.section)) continue;
      const wid = Number(row.workout_id);
      if (paused.has(Number(row.slot_id))) pausedMain.set(wid, (pausedMain.get(wid) || 0) + 1);
      else left.set(wid, (left.get(wid) || 0) + 1);
    }
    return ids.filter((wid) => (pausedMain.get(wid) || 0) > 0 && (left.get(wid) || 0) < MIN_MAIN_EXERCISES);
  } catch (e: any) {
    console.error('[recovery-day] could not count main exercises:', e?.message || e);
    return [];
  }
}
