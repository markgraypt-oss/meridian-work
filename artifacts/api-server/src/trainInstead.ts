/**
 * "Train this instead": what a member trains when a movement is marked PAINFUL.
 *
 * Before this, a painful movement paused every exercise in it and nothing took
 * its place. Now each paused exercise can be swapped for one that trains the
 * same part of the body without that movement.
 *
 * The lists are Mark's (approved 11 Dec 2026). Sources and the reasoning for
 * every row: claude/train-this-instead-research-11dec.md. Nothing goes into a
 * list without his say-so.
 *
 * RULES
 *   1. Only when the member answered the movement questions. At pain 9-10 or
 *      with a warning sign everything in the area is stopped and nothing is
 *      swapped; an old app build with no answers gets no swaps either.
 *   2. Two choices per row. The first is the one the app picks.
 *   3. A choice is dropped when its own movement is one the member marked
 *      painful (a split squat is no use when lunging hurts too).
 *      One exception: the glute bridge for a sore lower back. The library files
 *      it under "Hip Hinge", but it is McGill's own back exercise and the lower
 *      back recovery exercises already include it.
 *   4. A choice is dropped when the programme does not have the kit: machines
 *      need a full gym programme, dumbbells need a programme with weights.
 *   5. One of each per workout (assignSwaps). Two squat exercises in a workout
 *      become the first choice and the second choice; a third is paused.
 *   6. A swap brings its own sets and reps (swapSets): 3 x 10-12 when the
 *      exercise stands alone. Inside a superset or circuit the number of
 *      rounds stays as it is and only the reps change. Timed work stays timed.
 *
 * Jumping and running, calf raises and hip flexor drills have no row: they are
 * paused, as before.
 *
 * LOWER BACK CORE WORK (23 Dec 2026, claude/step3-question-changes-build-23dec.md).
 * The lower back asks about planks, dead bugs and bird dogs, crunches and leg
 * raises, and carrying, each on its own. Mark: "i routinely have clients with
 * back pain do dead bugs etc but a plank would hurt them." So a painful plank,
 * crunch or carry goes to the Dead Bug, then the Half-Kneeling Pallof Press.
 * When dead bugs and bird dogs are marked painful as well, both drop out and
 * the exercise is paused. Dead bugs and bird dogs themselves have no row.
 *
 * BATCH 2 (17 Dec 2026): shoulder, neck, upper back, elbow, wrist and hand.
 * Mark's correction to the first draft: swapping by whole movement is too
 * broad. "Rows" covers a barbell row and a machine row. So these areas use
 * LADDERS, not flat lists (claude/train-this-instead-batch2-research-11dec.md):
 *   - Step down inside the movement first (a gentler row for a painful row),
 *     change the movement last. A step marked `same` is a gentler version of
 *     the painful movement, so rule 3 does not drop it.
 *   - A ladder is for one kind of exercise (presses, push-ups, rows, pull-ups
 *     and pulldowns), matched on the exercise's name. A lateral raise is filed
 *     under "Horizontal Push" but is not a press: it has no ladder and is
 *     paused, as before. So is an exercise that is two movements at once
 *     (a lunge with an overhead press).
 *   - The member starts from the step after the one they are already on. An
 *     exercise that is already a gentle version (a cable row) skips the
 *     gentle steps.
 *
 * BATCH 1 REWORK, KNEE (22 Dec 2026). The same rule applied to the knee
 * (claude/train-this-instead-batch1-rework-knee-22dec.md): a painful squat
 * steps down to a box squat, then the leg press, and only then to the hip
 * work the flat list gave. Lunges step down to a reverse lunge, then a split
 * squat. Deadlifts step down to an RDL, then the glute bridge.
 *   - An exercise no knee ladder is written for (a reverse Nordic, a hip
 *     thrust, a lunge with an overhead press) keeps the flat list.
 *   - A step can name a version with no weight (`light`). It is used when
 *     the paused exercise had no weight or the programme has none.
 *   - A step can carry a line for the Suggested Changes card (`note`).
 *
 * BATCH 1 REWORK, HIP AND LOWER BACK (22 Dec 2026,
 * claude/train-this-instead-batch1-rework-hip-lower-back-22dec.md). A painful
 * squat steps down to a box squat. A painful lunge steps down to a split squat
 * (not the reverse lunge: the trunk leans forward more in it). A painful
 * deadlift or RDL steps down to the glute bridge, the bottom rung of the
 * bible's hinge ladder. No loaded deadlift step for a sore back, no hip
 * thrust and no leg press: the doc says why. After the step each ladder ends
 * with what the flat list gave.
 *
 * BATCH 1 REWORK, QUADRICEPS, HAMSTRINGS, CALF, ANKLE AND FOOT (23 Dec 2026,
 * claude/train-this-instead-batch1-rework-quads-hamstrings-calf-ankle-23dec.md).
 * The same shape. Squats step down to a box squat. Lunges step down to a split
 * squat, except for a sore thigh, where the reverse lunge comes first (less
 * quad force than a forward lunge). For a sore ankle a single-leg RDL steps
 * down to a two-leg RDL (two legs before one), then the glute bridge. For a
 * sore hamstring a deadlift or RDL steps down to the Dumbbell Glute Bridge:
 * the bodyweight Glute Bridge is already one of the hamstring recovery
 * exercises in the warm-up, so swapping to it would add nothing.
 */

import { evaluateFlag, realPatterns, patternsUnder, PLANK_WORK, type ExerciseLike, type FlaggingRules, type SubstitutionPool } from "./programmeSubstitution";

/** Written to exercise_substitution_mappings.reduction_tier on a swap row made from these lists. */
export const TRAIN_INSTEAD_MARK = 'train_instead';

const GLUTE_BRIDGE = 342;   // Dumbbell Glute Bridge
const LEG_CURL = 1367;      // Machine Leg Curl (the seated machine)
const LEG_EXTENSION = 555;  // Leg Extension Machine
const HIP_ABDUCTION = 172;  // Banded Side-Lying Hip Abduction
const SPLIT_SQUAT = 357;    // Dumbbell Split Squat
// Batch 2
const LANDMINE_PRESS = 461;       // Half-Kneeling Landmine Press
const NEUTRAL_DB_PRESS = 463;     // Half-Kneeling Neutral Grip Dumbbell Press
const FLOOR_PRESS = 399;          // Dumbbell Floor Press
const INCLINE_PUSH_UP = 513;      // Incline Push Up
const CS_DB_ROW = 277;            // Chest Supported Dumbbell Row
const PULLDOWN_45 = 453;          // Half-Kneeling 45° Single Arm Pulldown
const BAND_SA_PULLDOWN = 122;     // Band Straight Arm Pulldown
const SINGLE_CABLE_ROW = 1245;    // Seated Single Cable Row
const MACHINE_ROW = 906;          // Machine Row - Neutral (no video on 17 Dec 2026)
const CS_SINGLE_CABLE_ROW = 280;  // Chest Supported Single Cable Row
const NEUTRAL_CABLE_ROW = 1238;   // Seated Neutral Grip Cable Row
const SIDE_LYING_ER = 700;        // Side-Lying Dumbbell External Rotation
const DEAD_BUG = 300;             // Dead Bug
const PALLOF = 465;               // Half-Kneeling Pallof Press
// Knee rework (22 Dec 2026)
const GOBLET_BOX_SQUAT = 343;     // Paused Dumbbell Goblet Box Squat
const LEG_PRESS = 1374;           // Leg Press (no video on 10 Dec 2026; offered anyway, like the other leg machines)
const REVERSE_LUNGE = 354;        // Dumbbell Reverse Lunge
const DB_RDL = 351;               // Dumbbell RDL
// The same steps with no weight
const BW_BOX_SQUAT = 232;         // Bodyweight Box Squat
const BW_REVERSE_LUNGE = 653;     // Reverse Lunge
const BW_SPLIT_SQUAT = 910;       // Split Squat
const BW_GLUTE_BRIDGE = 451;      // Glute Bridge
const BANDED_RDL = 170;          // Banded RDL

/** Done one side at a time, so the reps read "10-12 each side". */
const EACH_SIDE = new Set<number>([
  HIP_ABDUCTION, SPLIT_SQUAT,
  LANDMINE_PRESS, NEUTRAL_DB_PRESS, PULLDOWN_45, SINGLE_CABLE_ROW, CS_SINGLE_CABLE_ROW, SIDE_LYING_ER, DEAD_BUG, PALLOF,
  REVERSE_LUNGE, BW_REVERSE_LUNGE, BW_SPLIT_SQUAT,
]);

/**
 * Reps for a swap that is not 10-12. External rotation and the straight arm
 * pulldown: 12-15 (claude/mobility-corrective-research.md, cuff work 2-3 x
 * 12-15). Dead Bug 8 and Pallof press 10: the doses in Mark's own programmes.
 */
const REPS_BY_ID: Record<number, string> = {
  [SIDE_LYING_ER]: '12-15',
  [BAND_SA_PULLDOWN]: '12-15',
  [DEAD_BUG]: '8',
  [PALLOF]: '10',
};

/** Body area -> the paused exercise's movement -> [first choice, second choice]. */
const LISTS: Record<string, Record<string, number[]>> = {
  lower_back: {
    'Hip Hinge': [GLUTE_BRIDGE, LEG_CURL],
    'Squat': [SPLIT_SQUAT, LEG_EXTENSION],
    'Lunge': [LEG_EXTENSION, GLUTE_BRIDGE],
    // A plank that is also a row or a press (a renegade row): no ladder, this list.
    [PLANK_WORK]: [DEAD_BUG, PALLOF],
    'Core Flexion': [DEAD_BUG, PALLOF],
    'Carry': [DEAD_BUG, PALLOF],
  },
  hip: {
    'Squat': [GLUTE_BRIDGE, LEG_CURL],
    // No leg extension for a hinge: it is quad work, not the back of the body (Mark, 23 Dec 2026).
    'Hip Hinge': [LEG_CURL],
    'Lunge': [GLUTE_BRIDGE, LEG_CURL],
  },
  knee: {
    'Squat': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Lunge': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Hip Hinge': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Knee Flexion': [GLUTE_BRIDGE, HIP_ABDUCTION],
    'Knee Extension': [GLUTE_BRIDGE, HIP_ABDUCTION],
  },
  quadriceps: {
    'Squat': [GLUTE_BRIDGE, LEG_CURL],
    'Lunge': [GLUTE_BRIDGE, LEG_CURL],
    'Knee Extension': [LEG_CURL, GLUTE_BRIDGE],
  },
  // No leg extension for a sore hamstring (Mark, 23 Dec 2026): it is quad work
  // standing in for hamstring work, and sitting with the hip bent while the
  // knee straightens takes the hamstring to its longest on every rep.
  hamstrings: {
    'Hip Hinge': [HIP_ABDUCTION],
    'Knee Flexion': [HIP_ABDUCTION],
    'Lunge': [HIP_ABDUCTION],
  },
  calf: {
    'Squat': [LEG_EXTENSION, HIP_ABDUCTION],
    'Lunge': [LEG_EXTENSION, HIP_ABDUCTION],
  },
  ankle_foot: {
    'Squat': [LEG_EXTENSION, LEG_CURL],
    'Lunge': [LEG_EXTENSION, LEG_CURL],
    'Hip Hinge': [LEG_CURL, HIP_ABDUCTION],
  },
};

/** Rule 3's exception: allowed for the area even though its own movement is marked painful. */
const ALWAYS_OK_FOR_AREA: Record<string, number[]> = {
  lower_back: [GLUTE_BRIDGE],
};

// ── Batch 2 ladders ──────────────────────────────────────────────────────────

interface Step {
  id: number;
  /** A gentler version of the painful movement itself. Rule 3 does not drop it. */
  same?: boolean;
  /**
   * A `same` step that rule 3 still applies to: the step is filed under a
   * different question from the one it steps down from (a Dead Bug for a
   * painful plank), so it goes when the member marks that question painful too.
   */
  unlessPainful?: boolean;
  /** Used in this step's place while the step's own exercise has no video or picture. */
  untilVideo?: number;
  /** Only when no earlier `same` step made it (the programme has no cable or machine). */
  fallback?: boolean;
  /** The version with no weight: used when the paused exercise had none, or the programme has none. */
  light?: number;
  /** A line for the Suggested Changes card, after the sets and reps. */
  note?: string;
}
interface Ladder {
  /** The kind of exercise the ladder is for, matched on its name. */
  when: RegExp;
  not?: RegExp;
  /** The exercise is already a gentle version: skip the `same` steps. */
  gentleAlready?: (e: ExerciseLike) => boolean;
  steps: Step[];
}

const same = (id: number, extra: Partial<Step> = {}): Step => ({ id, same: true, ...extra });
const move = (id: number, extra: Partial<Step> = {}): Step => ({ id, ...extra });

const ANY = /./;
const OVERHEAD_PRESS = /press/i;
const NOT_A_PRESS = /french|prone/i;         // a triceps exercise; a face-down mobility drill
const PUSH_UP = /push[\s-]?up/i;
const PRESS_AWAY = /press|\bdips?\b|fly|pec deck/i;
const PULL_UP_OR_DOWN = /pull[\s-]?ups?\b|chin[\s-]?ups?\b|pull[\s-]?down/i;
const ROW = /\brows?\b/i;

const kitOf = (e: ExerciseLike) => (e.equipment || []).map((k) => String(k).toLowerCase());
const named = (rx: RegExp) => (e: ExerciseLike) => rx.test(e.name || '');
/** A cable, machine or band row: already at the gentle end of the bible's row ladder. */
const gentleRow = (e: ExerciseLike) =>
  /machine row/i.test(e.name || '') || kitOf(e).some((k) => k === 'cable' || k === 'machine' || k.includes('band'));

const SHOULDER_GIRDLE_OVERHEAD: Ladder = {
  when: OVERHEAD_PRESS, not: NOT_A_PRESS, gentleAlready: named(/landmine|half-kneeling/i),
  steps: [same(LANDMINE_PRESS), move(FLOOR_PRESS), move(CS_DB_ROW)],
};
const SHOULDER_GIRDLE_PULLDOWN: Ladder = {
  when: PULL_UP_OR_DOWN, gentleAlready: named(/straight arm/i),
  steps: [same(PULLDOWN_45), move(CS_DB_ROW), move(SIDE_LYING_ER)],
};
const SHOULDER_GIRDLE_ROW: Ladder = {
  when: ROW, gentleAlready: (e) => /chest supported/i.test(e.name || '') || gentleRow(e),
  steps: [same(CS_DB_ROW), same(SINGLE_CABLE_ROW), move(SIDE_LYING_ER)],
};
// Deadlifts and the like, where the weight hangs from the arms. A hip thrust or
// a back extension carries the "Hip Hinge" tag too but has no ladder here.
const HINGE_NOTHING_IN_THE_HANDS: Ladder = {
  when: /deadlift|\brdl\b|romanian|rack pull|good morning|swing/i,
  steps: [same(GLUTE_BRIDGE), move(LEG_CURL)],
};

// ── Knee (batch 1 rework) ────────────────────────────────────────────────────

/** Depth is what loads the kneecap joint, and the video shows one box height. */
const COMFORT = 'Only go as low as feels comfortable.';
/** Where every knee ladder ends: the flat list's hip work. */
const KNEE_HIP_WORK: Step[] = [move(GLUTE_BRIDGE, { light: BW_GLUTE_BRIDGE }), move(HIP_ABDUCTION)];

const KNEE_LADDERS: Record<string, Ladder[]> = {
  'Squat': [
    // The leg press is the last squat step: nothing gentler to step down to.
    { when: /leg press/i, steps: KNEE_HIP_WORK },
    { when: /box.*squat|hack squat/i, steps: [same(LEG_PRESS, { note: COMFORT }), ...KNEE_HIP_WORK] },
    {
      when: /squat/i, not: /jump|spanish|wall sit|sissy|hold|nordic/i,
      steps: [
        same(GOBLET_BOX_SQUAT, { light: BW_BOX_SQUAT, note: COMFORT }),
        same(LEG_PRESS, { note: COMFORT }),
        ...KNEE_HIP_WORK,
      ],
    },
  ],
  'Lunge': [
    // A plain split squat is the last lunge step.
    { when: /split squat/i, not: /elevated|deficit|hold/i, steps: KNEE_HIP_WORK },
    {
      when: /reverse lunge/i, not: /deficit/i,
      steps: [same(SPLIT_SQUAT, { light: BW_SPLIT_SQUAT, note: COMFORT }), ...KNEE_HIP_WORK],
    },
    {
      when: /lunge|step[\s-]?up|split squat/i, not: /jump|hold/i,
      steps: [
        same(REVERSE_LUNGE, { light: BW_REVERSE_LUNGE, note: COMFORT }),
        same(SPLIT_SQUAT, { light: BW_SPLIT_SQUAT, note: COMFORT }),
        ...KNEE_HIP_WORK,
      ],
    },
  ],
  'Hip Hinge': [
    // An RDL hardly bends the knee: the glute bridge is its step down.
    {
      when: /\brdl\b|romanian|good morning/i,
      steps: [same(GLUTE_BRIDGE, { light: BW_GLUTE_BRIDGE }), move(HIP_ABDUCTION)],
    },
    {
      when: /deadlift|rack pull|swing/i,
      steps: [same(DB_RDL, { light: BANDED_RDL }), same(GLUTE_BRIDGE, { light: BW_GLUTE_BRIDGE }), move(HIP_ABDUCTION)],
    },
  ],
};

// ── Hip and lower back (batch 1 rework) ──────────────────────────────────────

const FREE_SQUAT = /squat/i;
const NOT_A_FREE_SQUAT = /jump|spanish|wall sit|sissy|hold|nordic/i;
const BOX_SQUAT = /box.*squat/i;
const PLAIN_SPLIT_SQUAT = /split squat/i;
const NOT_A_PLAIN_SPLIT_SQUAT = /elevated|deficit|hold/i;
const LUNGE_OR_STEP = /lunge|step[\s-]?up|split squat/i;
const NOT_A_LUNGE = /jump|hold/i;
const DEADLIFT_OR_RDL = /deadlift|\brdl\b|romanian|rack pull|good morning|swing/i;

const BOX_SQUAT_STEP = same(GOBLET_BOX_SQUAT, { light: BW_BOX_SQUAT, note: COMFORT });
const BRIDGE = { light: BW_GLUTE_BRIDGE };
const SPLIT = { light: BW_SPLIT_SQUAT, note: COMFORT };

/** A box squat, then the flat list. A box squat already: the flat list. */
function boxSquatThenList(list: Step[]): Ladder[] {
  return [
    { when: BOX_SQUAT, steps: list },
    { when: FREE_SQUAT, not: NOT_A_FREE_SQUAT, steps: [BOX_SQUAT_STEP, ...list] },
  ];
}

/** A split squat, then the flat list. A plain split squat already: the flat list. */
function splitSquatThenList(list: Step[]): Ladder[] {
  return [
    { when: PLAIN_SPLIT_SQUAT, not: NOT_A_PLAIN_SPLIT_SQUAT, steps: list },
    { when: LUNGE_OR_STEP, not: NOT_A_LUNGE, steps: [same(SPLIT_SQUAT, SPLIT), ...list] },
  ];
}

/** A reverse lunge, then a split squat, then the flat list (the knee's lunge ladder). */
function reverseLungeThenSplitSquat(list: Step[]): Ladder[] {
  return [
    { when: PLAIN_SPLIT_SQUAT, not: NOT_A_PLAIN_SPLIT_SQUAT, steps: list },
    { when: /reverse lunge/i, not: /deficit/i, steps: [same(SPLIT_SQUAT, SPLIT), ...list] },
    {
      when: LUNGE_OR_STEP, not: NOT_A_LUNGE,
      steps: [same(REVERSE_LUNGE, { light: BW_REVERSE_LUNGE, note: COMFORT }), same(SPLIT_SQUAT, SPLIT), ...list],
    },
  ];
}

function stepThenList(squatList: Step[], lungeList: Step[], hinge: Step[]): Record<string, Ladder[]> {
  return {
    'Squat': boxSquatThenList(squatList),
    'Lunge': splitSquatThenList(lungeList),
    'Hip Hinge': [{ when: DEADLIFT_OR_RDL, steps: hinge }],
  };
}

const LOWER_BACK_LADDERS: Record<string, Ladder[]> = {
  ...stepThenList(
    [move(SPLIT_SQUAT, SPLIT), move(LEG_EXTENSION)],
    [move(LEG_EXTENSION), move(GLUTE_BRIDGE, BRIDGE)],
    [same(GLUTE_BRIDGE, BRIDGE), move(LEG_CURL)],
  ),
  // Planks step down to the bracing a sore back usually tolerates (Mark, 23 Dec 2026).
  [PLANK_WORK]: [{
    when: ANY,
    steps: [same(DEAD_BUG, { unlessPainful: true }), same(PALLOF, { unlessPainful: true })],
  }],
};
const HIP_LADDERS = stepThenList(
  [move(GLUTE_BRIDGE, BRIDGE), move(LEG_CURL)],
  [move(GLUTE_BRIDGE, BRIDGE), move(LEG_CURL)],
  [same(GLUTE_BRIDGE, BRIDGE), move(LEG_CURL)],
);

// ── Quadriceps, hamstrings, calf, ankle and foot (batch 1 rework) ────────────

const QUADRICEPS_LADDERS: Record<string, Ladder[]> = {
  'Squat': boxSquatThenList([move(GLUTE_BRIDGE, BRIDGE), move(LEG_CURL)]),
  'Lunge': reverseLungeThenSplitSquat([move(GLUTE_BRIDGE, BRIDGE), move(LEG_CURL)]),
};

// No bodyweight version of the bridge here: Glute Bridge (451) is a hamstring
// recovery exercise, so the warm-up already has it.
const HAMSTRING_LADDERS: Record<string, Ladder[]> = {
  'Hip Hinge': [{ when: DEADLIFT_OR_RDL, steps: [same(GLUTE_BRIDGE), move(HIP_ABDUCTION)] }],
  'Lunge': splitSquatThenList([move(HIP_ABDUCTION)]),
};

const CALF_LADDERS: Record<string, Ladder[]> = {
  'Squat': boxSquatThenList([move(LEG_EXTENSION), move(HIP_ABDUCTION)]),
  'Lunge': splitSquatThenList([move(LEG_EXTENSION), move(HIP_ABDUCTION)]),
};

/** Balancing on a sore ankle is the hard part: two legs before one. */
const SINGLE_LEG_HINGE = /single[\s-]?leg.*(\brdl\b|romanian|deadlift)|(\brdl\b|romanian|deadlift).*single[\s-]?leg/i;
const ANKLE_HINGE_LIST: Step[] = [same(GLUTE_BRIDGE, BRIDGE), move(LEG_CURL), move(HIP_ABDUCTION)];
const ANKLE_LADDERS: Record<string, Ladder[]> = {
  'Squat': boxSquatThenList([move(LEG_EXTENSION), move(LEG_CURL)]),
  'Lunge': splitSquatThenList([move(LEG_EXTENSION), move(LEG_CURL)]),
  'Hip Hinge': [
    { when: SINGLE_LEG_HINGE, steps: [same(DB_RDL, { light: BANDED_RDL }), ...ANKLE_HINGE_LIST] },
    { when: DEADLIFT_OR_RDL, steps: ANKLE_HINGE_LIST },
  ],
};

/** Body area -> the paused exercise's movement -> ladders (the first whose `when` fits is used). */
const LADDERS: Record<string, Record<string, Ladder[]>> = {
  knee: KNEE_LADDERS,
  lower_back: LOWER_BACK_LADDERS,
  hip: HIP_LADDERS,
  quadriceps: QUADRICEPS_LADDERS,
  hamstrings: HAMSTRING_LADDERS,
  calf: CALF_LADDERS,
  ankle_foot: ANKLE_LADDERS,
  shoulder: {
    'Vertical Push': [{
      when: OVERHEAD_PRESS, not: NOT_A_PRESS, gentleAlready: named(/landmine|half-kneeling/i),
      steps: [same(LANDMINE_PRESS), same(NEUTRAL_DB_PRESS), move(FLOOR_PRESS)],
    }],
    'Horizontal Push': [
      { when: PUSH_UP, gentleAlready: named(/incline|knees/i),
        steps: [same(INCLINE_PUSH_UP), same(FLOOR_PRESS), move(CS_DB_ROW)] },
      { when: PRESS_AWAY, gentleAlready: named(/floor press/i),
        steps: [same(FLOOR_PRESS), same(LANDMINE_PRESS), move(CS_DB_ROW)] },
    ],
    'Vertical Pull': [{
      when: PULL_UP_OR_DOWN, gentleAlready: named(/straight arm/i),
      steps: [same(PULLDOWN_45), same(BAND_SA_PULLDOWN), move(CS_DB_ROW)],
    }],
    'Horizontal Pull': [{
      when: ROW, gentleAlready: gentleRow,
      steps: [
        same(SINGLE_CABLE_ROW),
        same(MACHINE_ROW, { untilVideo: CS_SINGLE_CABLE_ROW }),
        same(CS_DB_ROW, { fallback: true }),
        move(SIDE_LYING_ER),
      ],
    }],
  },
  neck: {
    'Vertical Push': [SHOULDER_GIRDLE_OVERHEAD],
    'Vertical Pull': [SHOULDER_GIRDLE_PULLDOWN],
    'Horizontal Pull': [SHOULDER_GIRDLE_ROW],
    'Hip Hinge': [HINGE_NOTHING_IN_THE_HANDS],
    'Carry': [{ when: ANY, steps: [move(DEAD_BUG), move(PALLOF)] }],
  },
  upper_back: {
    'Vertical Push': [SHOULDER_GIRDLE_OVERHEAD],
    'Vertical Pull': [SHOULDER_GIRDLE_PULLDOWN],
    'Horizontal Pull': [SHOULDER_GIRDLE_ROW],
    'Hip Hinge': [HINGE_NOTHING_IN_THE_HANDS],
    'Horizontal Push': [{
      when: /press|\bdips?\b|fly|pec deck|push[\s-]?up/i, gentleAlready: named(/floor press/i),
      steps: [same(FLOOR_PRESS), same(LANDMINE_PRESS), move(CS_DB_ROW)],
    }],
  },
  // Grip and palm-down lifting are what aggravate a sore elbow, so the gentle
  // version is the palms-in one. Curls and tricep work have no ladder.
  elbow: {
    'Horizontal Pull': [{ when: ROW, gentleAlready: named(/neutral/i), steps: [same(NEUTRAL_CABLE_ROW)] }],
    'Vertical Pull': [{ when: PULL_UP_OR_DOWN, steps: [same(PULLDOWN_45)] }],
    'Horizontal Push': [{
      when: /press|\bdips?\b|push[\s-]?up/i, gentleAlready: named(/floor press/i),
      steps: [same(FLOOR_PRESS), move(CS_DB_ROW)],
    }],
    'Vertical Push': [{
      when: OVERHEAD_PRESS, not: NOT_A_PRESS, gentleAlready: named(/neutral/i),
      steps: [same(NEUTRAL_DB_PRESS), move(CS_DB_ROW)],
    }],
  },
  // A dumbbell held palms in keeps the wrist straight. Pulling, gripping and
  // curls have no ladder: every step down is still a grip.
  wrist_hand: {
    'Horizontal Push': [{
      when: /press|\bdips?\b|push[\s-]?up/i, gentleAlready: named(/floor press/i),
      steps: [same(FLOOR_PRESS), move(CS_DB_ROW)],
    }],
    'Vertical Push': [{
      when: OVERHEAD_PRESS, not: NOT_A_PRESS, gentleAlready: named(/neutral/i),
      steps: [same(NEUTRAL_DB_PRESS), move(CS_DB_ROW)],
    }],
    'Carry': [{ when: ANY, steps: [move(DEAD_BUG)] }],
  },
};

/** The gentle versions for an area: allowed even though their own movement is marked painful. */
function gentleIdsFor(area: string): Set<number> {
  const out = new Set<number>();
  for (const ladders of Object.values(LADDERS[area] || {})) {
    for (const ladder of ladders) {
      for (const st of ladder.steps) {
        if (!st.same || st.fallback || st.unlessPainful) continue;
        out.add(st.id);
        if (st.untilVideo != null) out.add(st.untilVideo);
        if (st.light != null) out.add(st.light);
      }
    }
  }
  return out;
}

/** Tags that say what else an exercise does, not a second movement. */
function isSecondaryPattern(p: string): boolean {
  return p.startsWith('Core') || p === 'General Conditioning';
}

function hasMedia(e: ExerciseLike): boolean {
  return !!(e.muxPlaybackId || e.imageUrl);
}

/** Programme kit levels with no machines and no free weights. */
const NO_WEIGHTS = new Set(['bodyweight', 'no_equipment', 'bands_only']);

/** A weight in the kit list or in the name ("Trap Bar RDL" has an empty kit list). */
const WEIGHT_KIT = ['barbell', 'dumbbell', 'kettlebell', 'machine', 'landmine', 'plate', 'cable', 'medicine ball'];
const WEIGHT_NAME = /barbell|dumbbell|kettlebell|\bdb\b|\bkb\b|\bbb\b|trap bar|landmine|goblet|machine|zercher|leg press|hack squat/i;
function hasNoWeight(e: ExerciseLike): boolean {
  return !kitOf(e).some((k) => WEIGHT_KIT.includes(k)) && !WEIGHT_NAME.test(e.name || '');
}

function hasKit(e: ExerciseLike, programmeEquipment: string | null | undefined): boolean {
  const kit = (e.equipment || []).map((k) => String(k).toLowerCase());
  const level = String(programmeEquipment || '').toLowerCase();
  if (kit.includes('machine') && level !== 'full_gym') return false;
  if (kit.includes('landmine') && level !== 'full_gym') return false;
  // A cable exercise with a band version (Pallof press) can be done anywhere.
  if (kit.includes('cable') && !kit.some((k) => k.includes('band')) && level !== 'full_gym') return false;
  if (kit.includes('dumbbell') && NO_WEIGHTS.has(level)) return false;
  return true;
}

export function isTrainInsteadMark(value: unknown): boolean {
  return value === TRAIN_INSTEAD_MARK;
}

export interface SwapStep {
  exercise: ExerciseLike;
  /** True for a gentler version of the painful movement, false for a different movement. */
  sameMovement: boolean;
  /** A line for the Suggested Changes card, after the sets and reps. */
  note?: string;
}

interface SwapQuery {
  area: string | null | undefined;
  /** The movement the exercise was stopped for (FlagMatch.matched.movementPattern). */
  pattern: string | null | undefined;
  /** Where the stop list came from. Only 'responses' (the member's own answers) gets swaps. */
  source: 'responses' | 'ceiling' | 'outcome' | undefined;
  rules: FlaggingRules;
  pool: SubstitutionPool;
  byId: Map<number, ExerciseLike>;
  programmeEquipment: string | null | undefined;
  /** The exercise being paused: never offered as its own swap. */
  originalId: number;
}

/**
 * The swaps for one paused exercise, first choice first. Empty when the area
 * has no row for the movement, or every choice is ruled out.
 */
export function trainInsteadSteps(opts: SwapQuery): SwapStep[] {
  if (opts.source !== 'responses') return [];
  const area = String(opts.area || '').toLowerCase();
  const pattern = String(opts.pattern || '');
  const never = opts.pool.neverOffer || [];
  const usable = (e: ExerciseLike | undefined): e is ExerciseLike =>
    !!e && e.id !== opts.originalId && !never.some((rx) => rx.test(e.name || '')) && hasKit(e, opts.programmeEquipment);

  // A ladder, when one is written for this kind of exercise.
  const original = opts.byId.get(opts.originalId);
  const name = original?.name || '';
  // Two movements in one exercise (a lunge with an overhead press): no ladder.
  const twoMovements = !!original && realPatterns(original).some((p) => p !== pattern && !isSecondaryPattern(p));
  const ladder = original && !twoMovements
    ? ((LADDERS[area] || {})[pattern] || []).find((l) => l.when.test(name) && !(l.not && l.not.test(name)))
    : undefined;

  // Flat lists (batch 1), and any exercise in a ladder area with no ladder of its own.
  if (!original || !ladder) {
    const ids = (LISTS[area] || {})[pattern];
    if (!ids) return [];
    const alwaysOk = ALWAYS_OK_FOR_AREA[area] || [];
    // A member already on the list's first choice (the glute bridge for a sore
    // lower back) who still marks the movement painful moves on to the next one.
    const out: SwapStep[] = [];
    for (const id of ids) {
      const e = opts.byId.get(id);
      if (!usable(e)) continue;
      if (!alwaysOk.includes(id) && evaluateFlag(e, opts.rules).tier === 'stop') continue;
      out.push({ exercise: e, sameMovement: false });
    }
    return out;
  }

  let steps = ladder.steps;
  const at = steps.findIndex((st) => !st.fallback
    && (st.id === original.id || st.untilVideo === original.id || st.light === original.id));
  if (at >= 0) steps = steps.slice(at + 1).filter((st) => !st.fallback);       // already on the ladder: start after it
  else if (ladder.gentleAlready?.(original)) steps = steps.filter((st) => !st.same);   // already a gentle version

  const gentle = gentleIdsFor(area);
  const noWeight = hasNoWeight(original);
  const out: SwapStep[] = [];
  let sameSteps = 0;
  for (const st of steps) {
    if (st.fallback && sameSteps > 0) continue;
    let e = opts.byId.get(st.id);
    if (st.untilVideo != null && (!e || !hasMedia(e))) e = opts.byId.get(st.untilVideo);
    // The version with no weight, for an exercise that had none or a programme that has none.
    if (st.light != null && (noWeight || !e || !hasKit(e, opts.programmeEquipment))) e = opts.byId.get(st.light) ?? e;
    if (!usable(e)) continue;
    if (out.some((o) => o.exercise.id === e!.id)) continue;
    if ((!st.same || st.unlessPainful) && !gentle.has(e.id) && evaluateFlag(e, opts.rules).tier === 'stop') continue;
    out.push({ exercise: e, sameMovement: !!st.same, ...(st.note ? { note: st.note } : {}) });
    if (st.same) sameSteps++;
  }
  return out;
}

export function trainInsteadOptions(opts: SwapQuery): ExerciseLike[] {
  return trainInsteadSteps(opts).map((st) => st.exercise);
}

// ── Coming back in stages (stagedReturn.ts) ──────────────────────────────────

/** The ladders written for this exercise in this area, whatever movement it was stopped for. */
function laddersFor(area: string, original: ExerciseLike, rules?: FlaggingRules): Ladder[] {
  const name = original.name || '';
  const mine = patternsUnder(original, rules?.patternEdits);
  const out: Ladder[] = [];
  for (const [pattern, ladders] of Object.entries(LADDERS[area] || {})) {
    if (rules && !mine.includes(pattern)) continue;
    // Two movements in one exercise: no ladder (as in trainInsteadSteps).
    if (realPatterns(original).some((p) => p !== pattern && !isSecondaryPattern(p))) continue;
    const ladder = ladders.find((l) => l.when.test(name) && !(l.not && l.not.test(name)));
    if (ladder) out.push(ladder);
  }
  return out;
}

/**
 * True when `candidateId` is a gentler version of the same movement for this
 * exercise: a `same` step on a ladder written for it. A member on one is at
 * stage 2 of the way back; on anything else from the lists, stage 1.
 */
export function isGentleVersionOf(areaName: string | null | undefined, original: ExerciseLike, candidateId: number, rules?: FlaggingRules): boolean {
  const area = String(areaName || '').toLowerCase();
  return laddersFor(area, original, rules).some((ladder) => ladder.steps.some((st) =>
    st.same && (st.id === candidateId || st.untilVideo === candidateId || st.light === candidateId)));
}

/**
 * The gentler version of the same movement an exercise comes back as (stage 2):
 * the first `same` step on its ladder that this programme can use. Null when
 * the exercise has no ladder, is already a gentle version, or has none usable.
 */
export function gentleVersionFor(opts: {
  area: string | null | undefined;
  original: ExerciseLike;
  rules: FlaggingRules;
  pool: SubstitutionPool;
  byId: Map<number, ExerciseLike>;
  programmeEquipment: string | null | undefined;
}): SwapStep | null {
  const area = String(opts.area || '').toLowerCase();
  const original = opts.original;
  const never = opts.pool.neverOffer || [];
  const noWeight = hasNoWeight(original);
  for (const ladder of laddersFor(area, original, opts.rules)) {
    if (ladder.gentleAlready?.(original)) continue;
    if (ladder.steps.some((st) => st.id === original.id || st.untilVideo === original.id || st.light === original.id)) continue;
    for (const st of ladder.steps) {
      if (!st.same) continue;
      let e = opts.byId.get(st.id);
      if (st.untilVideo != null && (!e || !hasMedia(e))) e = opts.byId.get(st.untilVideo);
      if (st.light != null && (noWeight || !e || !hasKit(e, opts.programmeEquipment))) e = opts.byId.get(st.light) ?? e;
      if (!e || e.id === original.id) continue;
      if (never.some((rx) => rx.test(e!.name || ''))) continue;
      if (!hasKit(e, opts.programmeEquipment)) continue;
      // Filed under a different question from the one it steps down from (a
      // Dead Bug for a plank): not when that question is marked painful.
      if (st.unlessPainful && evaluateFlag(e, opts.rules).tier === 'stop') continue;
      return { exercise: e, sameMovement: true, ...(st.note ? { note: st.note } : {}) };
    }
  }
  return null;
}

// ── One of each per workout ──────────────────────────────────────────────────

export interface SwapSlot {
  slotId: number;
  /** The swap the member chose for this exercise. */
  chosenId: number;
  /** This exercise's list, first choice first. */
  optionIds: number[];
}

/**
 * Give each paused slot in ONE workout its swap. `slots` in workout order;
 * `present` is every exercise the workout keeps (it is added to as swaps are
 * handed out). A slot gets the member's choice when the workout does not have
 * it yet, otherwise the other choice on its list, otherwise null (paused).
 *
 * The app shows the same result before the member applies anything
 * (meridian-mobile lib/reviewPlan.ts). If this changes, change it there.
 */
export function assignSwaps(slots: SwapSlot[], present: Iterable<number>): Map<number, number | null> {
  const used = new Set<number>(present);
  const out = new Map<number, number | null>();
  for (const s of slots) {
    const pick = !used.has(s.chosenId) && s.optionIds.includes(s.chosenId)
      ? s.chosenId
      : (s.optionIds.find((id) => !used.has(id)) ?? null);
    if (pick != null) used.add(pick);
    out.set(s.slotId, pick);
  }
  return out;
}

// ── Sets and reps ────────────────────────────────────────────────────────────

export const SWAP_SETS = 3;
export const SWAP_REPS = '10-12';

/** "12", "8-10", "10 each side": counted reps. Not "40 sec", "15 cal", "40 m", "AMRAP". */
function isCountedReps(reps: unknown): boolean {
  const r = String(reps ?? '').trim().toLowerCase();
  if (!/^\d/.test(r)) return false;
  return !/(sec|min|cal|km|mile|metre|meter|\bm\b|:)/.test(r);
}

/** "40 m", "500m", "15 cal": a distance or calories. It means nothing on the swap (a 40 m Dead Bug). */
function isDistanceOrCalories(reps: unknown): boolean {
  const r = String(reps ?? '').trim().toLowerCase();
  return /^\d/.test(r) && /(cal|km|mile|metre|meter|\d\s*m\b)/.test(r) && !/(sec|min|:)/.test(r);
}

function hasTime(set: any): boolean {
  const d = set?.duration;
  if (typeof d === 'number') return d > 0;
  return String(d ?? '').trim() !== '';
}

function repsFor(substituteId: number): string {
  const reps = REPS_BY_ID[substituteId] ?? SWAP_REPS;
  return EACH_SIDE.has(substituteId) ? `${reps} each side` : reps;
}

/** "10-12", "12-15 each side": the reps a swap is given. */
export function swapRepsText(substituteId: number): string {
  return repsFor(substituteId);
}

/** A block of one exercise in a normal workout: the exercise stands alone. */
export function standsAlone(blockType: string | null | undefined, workoutType: string | null | undefined): boolean {
  const b = String(blockType || 'single').toLowerCase();
  const w = String(workoutType || 'regular').toLowerCase();
  return b === 'single' && w !== 'circuit' && w !== 'interval';
}

/**
 * The swap's own sets, from the sets of the exercise it replaces.
 *   standing alone:        3 sets of 10-12
 *   in a superset/circuit: same number of sets, counted reps become 10-12
 *   a distance or calories (40 m, 15 cal): treated as counted reps
 *   timed work (40 sec) and open-ended work (AMRAP): left exactly as it is
 * ("10-12" is the usual number; a few swaps have their own, see REPS_BY_ID.)
 */
export function swapSets(originalSets: unknown, substituteId: number, alone: boolean): any[] {
  const sets: any[] = Array.isArray(originalSets) ? originalSets : [];
  const reps = repsFor(substituteId);
  if (sets.length === 0) {
    return Array.from({ length: SWAP_SETS }, () => ({ reps, duration: '' }));
  }
  const counted = (s: any) => !hasTime(s) && (isCountedReps(s?.reps) || isDistanceOrCalories(s?.reps));
  if (!sets.some(counted)) return sets;
  if (alone) {
    const model = sets.find(counted);
    return Array.from({ length: SWAP_SETS }, () => ({ ...model, reps }));
  }
  return sets.map((s) => (counted(s) ? { ...s, reps } : s));
}

/** "3 x 10-12", "4 x 10-12 each side", or null when the sets were left as they are. */
export function swapSummary(originalSets: unknown, substituteId: number, alone: boolean): string | null {
  const before: any[] = Array.isArray(originalSets) ? originalSets : [];
  const after = swapSets(originalSets, substituteId, alone);
  if (after === before && before.length > 0) return null;
  const reps = repsFor(substituteId);
  if (!after.every((s) => String(s?.reps ?? '') === reps)) return null;
  return `${after.length} x ${reps}`;
}

/**
 * The swapped exercise as the workout shows it. `exercise` is the slot's own
 * row with the swap's library id, name and picture already in place. The load,
 * tempo and notes belonged to the exercise that was paused, so they go.
 */
export function withSwapPrescription<T extends Record<string, any>>(
  exercise: T,
  substituteId: number,
  blockType: string | null | undefined,
  workoutType: string | null | undefined,
): T {
  return {
    ...exercise,
    sets: swapSets(exercise.sets, substituteId, standsAlone(blockType, workoutType)),
    isTrainInstead: true,
    load: null,
    tempo: null,
    notes: null,
  };
}

// ── Rest ─────────────────────────────────────────────────────────────────────

/** Coaching bible section 8, rest hierarchy: "90s mid accessory". */
export const SWAP_REST = '90 sec';
const SWAP_REST_SECONDS = 90;

/** "3 min" -> 180, "90 sec" -> 90, "2-3 min" -> 120, 45 -> 45. Null when it cannot be read. */
function restSeconds(rest: unknown): number | null {
  if (typeof rest === 'number') return Number.isFinite(rest) ? rest : null;
  const m = String(rest ?? '').trim().toLowerCase().match(/^(\d+(?:\.\d+)?)\s*(?:-\s*\d+(?:\.\d+)?\s*)?(min|m|sec|s)?/);
  if (!m) return null;
  const n = Number(m[1]);
  return m[2] === 'min' || m[2] === 'm' ? n * 60 : n;
}

/**
 * The rest for a block whose exercise is now a "train this instead" swap. A
 * back squat rests 3 minutes; the glute bridge in its place does not. Only a
 * swap that stands alone, and only ever shortened: a rest of 90 seconds or
 * less is left as it is.
 */
export function withSwapRest<T extends Record<string, any>>(block: T, workoutType: string | null | undefined): T {
  if (!standsAlone(block.blockType, workoutType)) return block;
  if (!(block.exercises || []).some((e: any) => e?.isTrainInstead)) return block;
  const seconds = restSeconds(block.rest);
  return seconds != null && seconds > SWAP_REST_SECONDS ? { ...block, rest: SWAP_REST } : block;
}
