/**
 * The exercises behind the body map questions that name their exercises one by
 * one (Mark, 23 Dec 2026: claude/step3-question-changes-build-23dec.md).
 *
 * WHY LISTS. The library files a plank and a dead bug under the same tag
 * ("Core Anti-Extension"), and a bike and a box jump under "Cardio" and
 * "Plyometrics". Mark: "a plank is very different to a brace such as a dead
 * bug. i routinely have clients with back pain do dead bugs etc but a plank
 * would hurt them." The tags cannot tell these apart, so the questions do.
 *
 * Ids and names are from the library export of 10 Dec 2026. A new exercise
 * joins a question only when it is added to its list here.
 */

/**
 * "Planks": front planks, side planks, rollouts and body saws, and work done
 * in a plank position (shoulder taps, renegade rows). Side planks are here on
 * Mark's word: he treats them the same as a plank. Reverse Plank is not: it is
 * a face-up hold on the back of the body.
 */
export const PLANK_IDS: number[] = [
  13, // Ab Roller
  48, // Assisted Ab Roller
  57, // Band Around Hips - Plank
  80, // Band Around Hips Side Plank
  123, // Band Straight Arm Side Plank
  292, // Copenhagen Plank
  293, // Copenhagen Plank (Knee on Floor)
  892, // Copenhagen Plank - Hip Drops
  353, // Dumbbell Renegade Row
  378, // Elbow and Knee Side Plank
  1094, // Elbow Side Plank
  1095, // Elbow Side Plank with Band Hold
  381, // Elbow Side Plank with Dumbbell Overhead
  418, // Foam Roller Body Saw
  898, // Kettlebell Renegade Row
  1164, // Knees Shoulder Taps
  578, // Medicine Ball Plank
  579, // Medicine Ball Plank Alternating Knee To Chest
  580, // Medicine Ball Plank Knee To Chest
  1203, // Plank - Shoulders 120 Degrees
  606, // Plank Arm Reach
  1204, // Plank Band Kickback
  608, // Plank Cable Row
  1205, // Plank Extra-Range Side-Lying Hip Abduction
  1206, // Plank Jacks
  1207, // Plank On Knees
  613, // Plank Pull Through
  614, // Plank with Leg Abduction
  656, // RKC Plank
  692, // Shoulder Taps
  379, // Side Plank
  901, // Side Plank Cable/Band Row
  1256, // Side Plank Clamshell
  706, // Single Arm Dumbbell Renegade Row
  710, // Single Arm Kettlebell Renegade Row
  1291, // Single-Leg Elbow and Knee Side Plank
  1305, // Single-Leg Straight Arm and Knee Side Plank
  782, // Straight Arm and Knee Side Plank
  1328, // Straight Arm Plank
  1329, // Straight Arm Plank - Band Around Hips
  1330, // Straight Arm Plank - Shoulders 120 Degrees
  1331, // Straight Arm Plank Reach
  783, // Straight Arm Side Plank
  1332, // Straight Arm Side Plank Cable Row
  784, // Straight Arm Side Plank Cable/Band Row
  785, // Straight Arm Side Plank Twist
  786, // Straight Arm Side Plank With Band And Hold
  1334, // Straight Arm Side Plank with Dumbbell Overhead
  799, // Swiss Ball Body Saw
  803, // Swiss Ball Plank
  804, // Swiss Ball Rollouts
  1339, // Swiss Ball Stir The Pot
  829, // TRX Atomic Push-Up
  831, // TRX Body Saw
  884, // TRX Knees To Chest
  885, // TRX Knees To Elbow
  887, // TRX Pike
  888, // TRX Plank
  855, // TRX Side Plank
  856, // TRX Side Plank Knee to Chest
  857, // TRX Single Knee To Chest
  849, // TRX Straight Arm Plank
  870, // Walkout
];

/**
 * "Dead bugs and bird dogs": bracing done lying, on all fours or kneeling, with
 * the spine supported or still. Dead bugs, bird dogs, leg lowering, marches,
 * Pallof presses, chops and lifts, kneeling halos.
 */
export const BRACING_IDS: number[] = [
  14, // Active Leg Lowering
  15, // Active Leg Lowering To Bolster
  21, // Alternate March
  22, // Alternate March - Hips 90 Degrees
  39, // Alternating Leg Lowering - Hover To Tap
  40, // Alternating Leg Lowering - Slides
  51, // Assisted Leg Lowering
  52, // Assisted Leg Lowering To Bolster
  141, // Banded Bird Dog
  148, // Banded Dead Bug
  1018, // Banded Knee Bent Dead Bug
  167, // Banded Psoas March
  230, // Bird Dog
  221, // Bird Dog - Knee To Elbow
  226, // Bird Dog - Leg Slide + Lift
  229, // Bird Dog Single-Arm Dumbbell Row
  264, // Cable Rope Rotations (Mid Height)
  300, // Dead Bug
  908, // Dead Bug (Knee Push Iso)
  440, // Full Kneeling Kettlebell Halos
  441, // Full-Kneeling Pallof Press
  442, // Full-Kneeling Pallof Press Hold
  443, // Full-Kneeling Rope Chop
  445, // Full-Kneeling Rope Lift
  459, // Half-Kneeling Kettlebell Halos
  465, // Half-Kneeling Pallof Press
  466, // Half-kneeling Pallof Press Hold
  467, // Half-Kneeling Rope Chop
  469, // Half-Kneeling Rope Lift
  1119, // Ipsilateral Dead Bug
  1120, // Ipsilateral Isometric Dead Bug
  1122, // Ipsilateral Knee Bent Iso Dead Bug
  1123, // Ipsilateral Knee Bent Iso Dead Bug - Alternating
  1124, // Isometric Dead Bug
  536, // Knee Bent Dead Bug
  553, // Lateral Banded Dead Bug
  564, // Loaded Dead Bug
  1186, // McGill Curl Up Isometric
  759, // Split Stance Pallof Press
  760, // Split Stance Pallof Press Hold
  778, // Standing Pallof Press
  779, // Standing Pallof Press Hold
  800, // Swiss Ball Deadbug
  1353, // Trunk Stability Rotation Knees Flexed
  1357, // Two Leg Slides
  1358, // Two Legs Hover To Tap
];

/**
 * "Carrying" (lower back, neck, wrist and hand): every loaded carry and
 * standing hold, whether or not the library tags it "Carry".
 */
export const CARRY_IDS: number[] = [
  204, // Barbell Suitcase Hold
  917, // Dumbbell Farmers Carry
  1084, // Dumbbell Front Rack Carry
  350, // Dumbbell Overhead Carry
  359, // Dumbbell Suitcase Carry
  360, // Dumbbell Suitcase Hold
  911, // Kettlebell Farmers Carry
  1140, // Kettlebell Hold
  1143, // Kettlebell Overhead Carry
  1144, // Kettlebell Overhead Hold
  1145, // Kettlebell Rack Carry
  1152, // Kettlebell Suitcase Carry
  1153, // Kettlebell Suitcase Hold
  598, // Offset Carry - Kettlebell Suitcase
  1199, // Offset Carry - Kettlebell Suitcase, Rack
  1224, // Rack Single Kettlebell Hold
  715, // Single Arm Overhead Kettlebell Carry
  716, // Single Arm Overhead Kettlebell Hold
  1272, // Single Kettlebell Rack Carry
  1282, // Single-Arm Overhead Dumbbell Carry
  1283, // Single-Arm Overhead Dumbbell Hold
  895, // Trap Bar Carry
];

/**
 * Tagged "Cardio" or "Plyometrics" but nothing lands: bikes and machines,
 * sleds, upper-body throws and slams, crawls. "Jumping and running" leaves
 * them alone. (Wall Ball is still covered by "Squatting".)
 */
export const NOT_IMPACT_IDS: number[] = [
  54, // Ball Slam
  942, // Battle Rope
  939, // Bear Crawl
  319, // Depth Push Up
  924, // Echo Bike
  930, // Elliptical
  941, // Inchworm
  571, // Lying Chest Throw
  582, // Medicine Ball Slam From Knees
  616, // Plyometric Push-Up
  925, // Rower
  945, // Sled Drag
  944, // Sled Pull
  943, // Sled Push
  929, // Spin Bike
  927, // Stairmaster
  928, // Versaclimber
  947, // Wall Ball
];

/**
 * Running that carries neither tag. "Jumping and running" covers them.
 */
export const IMPACT_EXTRA_IDS: number[] = [
  305, // Deadmill Sprints
  826, // Treadmill Sprints
];

