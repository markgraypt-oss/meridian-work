import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  uniqueIndex,
  serial,
  integer,
  boolean,
  real,
  doublePrecision,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

// Session storage table - mandatory for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email"),
  password: varchar("password"),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  companyName: varchar("company_name"),
  companyId: integer("company_id"),
  departmentId: integer("department_id"),
  displayName: varchar("display_name"),
  dateOfBirth: varchar("date_of_birth"),
  gender: varchar("gender"),
  height: real("height"),
  heightUnit: varchar("height_unit").default("cm"),
  profileImageUrl: varchar("profile_image_url"),
  isAdmin: boolean("is_admin").default(false),
  // Super admins see every company. An admin without this flag is a company
  // admin and is pinned to their own company on every /api/admin route.
  isSuperAdmin: boolean("is_super_admin").default(false),
  role: text("role").notNull().default("user"), // 'user' or 'client' (private 1:1 coaching client)
  currentStreak: integer("current_streak").default(0),
  longestStreak: integer("longest_streak").default(0),
  lastStreakActivityDate: varchar("last_streak_activity_date"),
  // Highest day-streak milestone already celebrated. Without this the streak is
  // recalculated on every dashboard read, so the same moment would fire on a
  // loop. Cleared back down if a streak breaks, so rebuilding earns it again.
  lastCelebratedStreakMilestone: integer("last_celebrated_streak_milestone").default(0),
  lastActiveAt: timestamp("last_active_at"), // updated on every app open via GET /api/auth/user
  weightUnit: varchar("weight_unit").default("kg"),
  distanceUnit: varchar("distance_unit").default("km"),
  timeFormat: varchar("time_format").default("24h"),
  dateFormat: varchar("date_format").default("DD/MM/YYYY"),
  restTimerSounds: boolean("rest_timer_sounds").default(true),
  countdownBeeps: boolean("countdown_beeps").default(true),
  intervalVoiceCuesEnabled: boolean("interval_voice_cues_enabled").notNull().default(true),
  intervalAnnounceExerciseNames: boolean("interval_announce_exercise_names").notNull().default(true),
  intervalHalfwayCue: boolean("interval_halfway_cue").notNull().default(true),
  intervalTenSecondWarning: boolean("interval_ten_second_warning").notNull().default(true),
  intervalBeepsEnabled: boolean("interval_beeps_enabled").notNull().default(true),
  breathworkCueStyle: varchar("breathwork_cue_style").default("inhale_exhale"),
  onboardingCompleted: boolean("onboarding_completed").default(false),
  onboardingDismissed: boolean("onboarding_dismissed").default(false),
  onboardingStep: integer("onboarding_step").default(0),
  onboardingData: jsonb("onboarding_data"),
  welcomeSeenAt: timestamp("welcome_seen_at"), // first-run coach welcome bubble dismissed
  movementScreeningFlags: jsonb("movement_screening_flags"),
  dismissedWeeklyCheckinId: integer("dismissed_weekly_checkin_id"),
  dismissedConnectNudge: boolean("dismissed_connect_nudge").default(false),
  firstLoginAt: timestamp("first_login_at"),
  // Location columns drive the weather block inside coach briefings.
  // permissionStatus values: 'never_asked' | 'granted' | 'denied' | 'denied_twice'.
  // We ask once at onboarding, soft re-nudge once later, then never again.
  lastLat: doublePrecision("last_lat"),
  lastLng: doublePrecision("last_lng"),
  locationUpdatedAt: timestamp("location_updated_at"),
  locationPermissionStatus: varchar("location_permission_status").default("never_asked"),
  // IANA timezone string (e.g. "Europe/Tirane", "America/Los_Angeles") written by the
  // mobile app on login and every authed boot via POST /api/users/me/timezone.
  // Used by server-side schedulers to compute reminder windows and day boundaries
  // in the user's local time rather than the server's. Null = treat as UTC (legacy).
  timezone: varchar("timezone"),
  // Public tester sign-up (website /test form). testerConsentAt is the legal
  // basis for the anonymised testers aggregate: set once, server-side, never defaulted.
  testerConsentAt: timestamp("tester_consent_at"),
  testerPhone: varchar("tester_phone"),       // 'ios' | 'android'
  signupSource: varchar("signup_source"),     // 'website-test'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Password reset tokens
export const passwordResetTokens = pgTable("password_reset_tokens", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  token: varchar("token").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Notification Preferences
export const notificationPreferences = pgTable("notification_preferences", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  // Push notification toggles
  // @deprecated — no scheduler; column kept to avoid DROP COLUMN on existing DBs
  workoutReminders: boolean("workout_reminders").default(true),
  habitReminders: boolean("habit_reminders").default(true),
  // @deprecated — no scheduler; column kept to avoid DROP COLUMN on existing DBs
  dailyCheckInPrompts: boolean("daily_check_in_prompts").default(true),
  badgeAlerts: boolean("badge_alerts").default(true),
  // @deprecated — no scheduler; column kept to avoid DROP COLUMN on existing DBs
  programUpdates: boolean("program_updates").default(true),
  // @deprecated — no scheduler; column kept to avoid DROP COLUMN on existing DBs
  hydrationReminders: boolean("hydration_reminders").default(true),
  supplementReminders: boolean("supplement_reminders").default(false),
  supplementTime: varchar("supplement_time").default("08:00"),
  supplementMorningEnabled: boolean("supplement_morning_enabled").default(true),
  supplementMorningTime: varchar("supplement_morning_time").default("08:00"),
  supplementAfternoonEnabled: boolean("supplement_afternoon_enabled").default(true),
  supplementAfternoonTime: varchar("supplement_afternoon_time").default("13:00"),
  supplementEveningEnabled: boolean("supplement_evening_enabled").default(true),
  supplementEveningTime: varchar("supplement_evening_time").default("20:00"),
  bodyMapReassessment: boolean("body_map_reassessment").default(false),
  bodyMapFrequencyDays: integer("body_map_frequency_days").default(14),
  positionRotation: boolean("position_rotation").default(false),
  positionRotationMinutes: integer("position_rotation_minutes").default(30),
  // Schedulable notification toggles — each maps to a prefKey used by notify()
  morningBriefing: boolean("morning_briefing").default(true),
  eveningBriefing: boolean("evening_briefing").default(true),
  weeklyCheckinAvailable: boolean("weekly_checkin_available").default(true),
  burnoutTierChange: boolean("burnout_tier_change").default(true),
  inactivityNudge: boolean("inactivity_nudge").default(true),
  // Email notification preferences (sending is permanently disabled; columns kept
  // so the mobile UI can remove them in a coordinated pass without a DB drop)
  emailWorkoutSummary: boolean("email_workout_summary").default(true),
  emailWeeklyProgress: boolean("email_weekly_progress").default(true),
  emailProgramReminders: boolean("email_program_reminders").default(true),
  // Quiet hours
  quietHoursEnabled: boolean("quiet_hours_enabled").default(false),
  quietHoursStart: varchar("quiet_hours_start").default("22:00"),
  quietHoursEnd: varchar("quiet_hours_end").default("07:00"),
  // Daily delivery cap (0 = unlimited). In-app deliveries are always written;
  // the cap throttles email + push fan-out per user per day.
  dailyCap: integer("daily_cap").default(8),
  // Per-category × per-channel toggles for the notify() fan-out helper.
  // Categories: training | recovery | nutrition | coach | admin.
  // Channels: in-app | email | push.
  inAppTraining: boolean("in_app_training").default(true),
  inAppRecovery: boolean("in_app_recovery").default(true),
  inAppNutrition: boolean("in_app_nutrition").default(true),
  inAppCoach: boolean("in_app_coach").default(true),
  inAppAdmin: boolean("in_app_admin").default(true),
  emailTraining: boolean("email_training").default(false),
  emailRecovery: boolean("email_recovery").default(false),
  emailNutrition: boolean("email_nutrition").default(false),
  emailCoach: boolean("email_coach").default(true),
  emailAdmin: boolean("email_admin").default(true),
  pushTraining: boolean("push_training").default(true),
  pushRecovery: boolean("push_recovery").default(true),
  pushNutrition: boolean("push_nutrition").default(false),
  pushCoach: boolean("push_coach").default(true),
  pushAdmin: boolean("push_admin").default(false),
  // Community (added 10 Aug 2026 — DDL self-heals in community.ts)
  inAppCommunity: boolean("in_app_community").default(true),
  emailCommunity: boolean("email_community").default(false),
  pushCommunity: boolean("push_community").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type NotificationPreferences = typeof notificationPreferences.$inferSelect;
export type InsertNotificationPreferences = typeof notificationPreferences.$inferInsert;

// Master Exercise Library
export const exerciseLibrary = pgTable("exercise_library", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  instructions: text("instructions"), // Exercise coaching cues
  muxPlaybackId: text("mux_playback_id"), // Mux video playback ID
  imageUrl: text("image_url"),
  // Tag categories for filtering
  mainMuscle: text("main_muscle").array(), // All muscles involved (multi-select)
  // The ONE muscle this exercise is for. mainMuscle is a multi-select whose
  // array order is just the order the checkboxes are listed in, so it can never
  // answer "what is this exercise FOR" — bench press is chest, a row is lats,
  // a squat is quads. Backfilled from the exercise name by primaryMuscle.ts.
  primaryMuscle: text("primary_muscle"),
  equipment: text("equipment").array(), // Equipment needed
  movement: text("movement").array(), // Movement patterns
  mechanics: text("mechanics").array(), // Exercise mechanics (compound/isolation)
  level: text("level"), // Difficulty level (single value)
  exerciseType: text("exercise_type").default("strength"), // 'general', 'endurance', 'strength', 'cardio', 'timed', 'timed_strength'
  laterality: text("laterality").default("bilateral"), // 'unilateral' or 'bilateral' - for exercises that need left/right tracking
  videoUrl: text("video_url"), // DEPRECATED: legacy column kept for prod compatibility, do not write
  createdAt: timestamp("created_at").defaultNow(),
});

// Training programs
export const programs = pgTable("programs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  whoItsFor: text("who_its_for"), // Target audience description
  goal: text("goal").notNull(), // 'power', 'max_strength', 'conditioning', 'hiit', 'muscular_endurance', 'active_recovery', 'mobility_stretching', 'recovery', 'hypertrophy', 'general_strength', 'corrective', 'mobility', 'yoga'
  equipment: text("equipment").notNull(), // 'home_gym', 'full_gym', 'bodyweight'
  duration: integer("duration").notNull(), // minutes
  weeks: integer("weeks").notNull(),
  trainingDaysPerWeek: integer("training_days_per_week").notNull().default(3), // how many training days per week (e.g., 3, 5, 7)
  difficulty: text("difficulty").notNull(), // 'beginner', 'intermediate', 'advanced'
  programmeType: text("programme_type").notNull().default("main"), // 'main', 'supplementary', 'stretching', 'corrective'
  sourceType: text("source_type").notNull().default("manual"), // 'manual' (created by admin), 'recovery' (generated from body map), 'user_created' (created by user)
  createdByUserId: varchar("created_by_user_id").references(() => users.id, { onDelete: "cascade" }),
  imageUrl: text("image_url"),
  category: text("category").array(),
  tags: text("tags").array(),
  // AI provenance: 'manual' (default) or 'ai' (generated by Programme Generator)
  source: text("source").notNull().default("manual"),
  generationInputs: jsonb("generation_inputs"), // raw inputs used by AI generator (goal/equipment/duration/etc.)
  visibility: text("visibility").notNull().default("public"), // 'public' (shown in the library) or 'private' (coach-built, client-only)
  archived: boolean("archived").notNull().default(false), // soft-deleted: hidden from library/builder but kept so client history survives
  createdAt: timestamp("created_at").defaultNow(),
});

// Programme weeks - container for each week of the programme
export const programWeeks = pgTable("program_weeks", {
  id: serial("id").primaryKey(),
  programId: integer("program_id").notNull().references(() => programs.id, { onDelete: "cascade" }),
  weekNumber: integer("week_number").notNull(), // 1-based week number
  createdAt: timestamp("created_at").defaultNow(),
});

// Programme days - each day within a week (position 1-7 for Mon-Sun)
export const programDays = pgTable("program_days", {
  id: serial("id").primaryKey(),
  weekId: integer("week_id").notNull().references(() => programWeeks.id, { onDelete: "cascade" }),
  position: integer("position").notNull(), // 1-7 (Monday-Sunday)
  createdAt: timestamp("created_at").defaultNow(),
});

// Programme workouts - workouts assigned to specific days
export const programmeWorkouts = pgTable("programme_workouts", {
  id: serial("id").primaryKey(),
  dayId: integer("day_id").notNull().references(() => programDays.id, { onDelete: "cascade" }),
  name: text("name").notNull(), // e.g., "Chest & Back"
  description: text("description"), // Workout notes/description
  workoutType: text("workout_type").notNull().default("regular"), // 'regular', 'interval', 'circuit', 'video'
  category: text("category").notNull().default("strength"), // 'strength', 'cardio', 'hiit', 'mobility', 'recovery'
  difficulty: text("difficulty").notNull().default("beginner"), // 'beginner', 'intermediate', 'advanced'
  duration: integer("duration").notNull().default(30), // estimated duration in minutes
  intervalRounds: integer("interval_rounds"), // number of rounds for interval/circuit workouts; null for regular
  intervalRestAfterRound: text("interval_rest_after_round").default("60 sec"), // rest duration after each round
  imageUrl: text("image_url"), // Cover image URL for the workout
  position: integer("position").notNull(), // order within the day (in case multiple workouts per day)
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Programme exercises - exercises within a workout (legacy flat structure)
export const programExercises = pgTable("programme_exercises", {
  id: serial("id").primaryKey(),
  workoutId: integer("workout_id").notNull().references(() => programmeWorkouts.id, { onDelete: "cascade" }),
  exerciseLibraryId: integer("exercise_library_id").references(() => exerciseLibrary.id, { onDelete: "restrict" }),
  name: text("name"), // optional: can store exercise name directly for custom exercises
  position: integer("position").notNull(), // order within the workout
  sets: text("sets").notNull(), // e.g., "3", "3-4", "AMRAP"
  reps: text("reps").notNull(), // e.g., "8-12", "20", "30 sec"
  rest: text("rest").notNull(), // e.g., "60 sec", "90 sec", "2 min"
  tempo: text("tempo"), // e.g., "3-1-1-0" (eccentric-pause-concentric-pause)
  notes: text("notes"), // additional instructions or coaching cues
  createdAt: timestamp("created_at").defaultNow(),
});

// Programme workout blocks - containers for exercises (single, superset, triset, circuit)
export const programmeWorkoutBlocks = pgTable("programme_workout_blocks", {
  id: serial("id").primaryKey(),
  workoutId: integer("workout_id").notNull().references(() => programmeWorkouts.id, { onDelete: "cascade" }),
  section: text("section").notNull().default('main'), // 'warmup' or 'main'
  blockType: text("block_type").notNull(), // 'single', 'superset', 'triset', 'circuit'
  position: integer("position").notNull(), // order within the workout
  rest: text("rest"), // rest period after the block (e.g., "60 sec", "90 sec")
  rounds: integer("rounds"), // number of rounds for interval mini-circuits
  restAfterRound: text("rest_after_round"), // rest after completing all exercises in mini-circuit (for interval workouts)
  createdAt: timestamp("created_at").defaultNow(),
});

// Programme block exercises - exercises within a block
export const programmeBlockExercises = pgTable("programme_block_exercises", {
  id: serial("id").primaryKey(),
  blockId: integer("block_id").notNull().references(() => programmeWorkoutBlocks.id, { onDelete: "cascade" }),
  exerciseLibraryId: integer("exercise_library_id").references(() => exerciseLibrary.id, { onDelete: "restrict" }),
  position: integer("position").notNull(), // order within the block
  sets: jsonb("sets").notNull(), // array of set objects: [{reps, duration?, rest?}, ...]
  durationType: text("duration_type"), // 'text' for reps only, 'timer' for time-based
  tempo: text("tempo"), // e.g., "3-1-1-0"
  load: text("load"), // e.g., "30kg", "50lbs", "bodyweight"
  notes: text("notes"), // additional instructions
  createdAt: timestamp("created_at").defaultNow(),
});

// Educational videos
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // 'training', 'nutrition', 'breathwork', 'recovery', 'supplements'
  instructor: text("instructor").notNull(),
  duration: integer("duration").notNull(), // seconds
  thumbnailUrl: text("thumbnail_url"),
  muxPlaybackId: text("mux_playback_id"),
  views: integer("views").default(0),
  tags: text("tags").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Recipes
export const recipes = pgTable("recipes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // 'breakfast', 'lunch', 'dinner', 'snack'
  totalTime: integer("total_time").notNull(), // minutes
  servings: integer("servings").notNull(),
  // IMPORTANT: calories and macros below are stored PER SERVING, not totals.
  // The recipe page displays them raw without dividing, so writing totals
  // here will display 4x/6x too high. Library imports and AI generation must
  // both produce per-serving values.
  calories: integer("calories").notNull(), // per serving
  protein: real("protein").notNull(), // grams per serving
  carbs: real("carbs").notNull(), // grams per serving
  fat: real("fat").notNull(), // grams per serving
  imageUrl: text("image_url"),
  ingredients: text("ingredients").array(),
  instructions: text("instructions").array(),
  tags: text("tags").array(),
  allergens: text("allergens").array(),
  dietaryPreferences: text("dietary_preferences").array(),
  keyIngredients: text("key_ingredients").array(),
  difficulty: text("difficulty"), // 'easy', 'medium', 'hard' - shown in admin recipe list
  aiGenerated: boolean("ai_generated").notNull().default(false),
  // Custom user-owned recipes: null = admin/master library recipe (visible to all),
  // set = personal recipe owned by that user (private to them).
  userId: varchar("user_id"),
  // True when this custom recipe was drafted by the AI from an ingredient photo
  // (vs created from scratch by the user).
  aiDraftedFromPhoto: boolean("ai_drafted_from_photo").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Workout Library - individual workouts (not programs)
export const workouts = pgTable("workouts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  category: text("category").notNull(), // legacy: 'strength', 'cardio', 'hiit', 'mobility', 'recovery' — kept for back-compat, mirrored from `goal`
  goal: text("goal"), // 'strength', 'max_strength', 'hypertrophy', 'power', 'functional_strength', 'conditioning', 'hiit', 'mobility', 'corrective', 'yoga' (matches programmes)
  duration: integer("duration").notNull(), // minutes
  difficulty: text("difficulty").notNull(), // 'beginner', 'intermediate', 'advanced'
  equipment: text("equipment").array(), // array of equipment needed (legacy: per-exercise list)
  equipmentLevel: text("equipment_level"), // single equipment level: 'no_equipment', 'bodyweight', 'bands_only', 'kettlebell_only', 'dumbbell_only', 'db_bench_only', 'full_gym'
  categories: text("categories").array(), // ['gym', 'home', 'travel', 'female_specific']
  targetAreas: text("target_areas").array(), // ['full_body','upper_body','lower_body','push','pull','legs','glutes','core']
  imageUrl: text("image_url"),
  muxPlaybackId: text("mux_playback_id"), // main workout video for video workout type
  videoUrl: text("video_url"), // Legacy local upload path; new workouts use muxPlaybackId. Kept for back-compat with admin uploader.
  exercises: jsonb("exercises"), // array of exercise objects with details (legacy - for migration)
  routineType: text("routine_type").notNull().default("workout"), // 'workout', 'stretching', 'corrective'
  workoutType: text("workout_type").notNull().default("regular"), // 'regular', 'interval', 'circuit', 'video'
  intervalRounds: integer("interval_rounds"), // number of rounds for interval/circuit workouts; null for regular
  intervalRestAfterRound: text("interval_rest_after_round").default("60 sec"), // rest duration after each round
  userId: text("user_id"), // null = admin-created library workout, set = user-saved personal workout
  sourceType: text("source_type").default("admin"), // 'admin' (library), 'user' (saved from custom WOD)
  // AI provenance: 'manual' (default) or 'ai' (generated by Workout Generator)
  source: text("source").notNull().default("manual"),
  generationInputs: jsonb("generation_inputs"), // raw inputs used by AI generator
  createdAt: timestamp("created_at").defaultNow(),
});

// Workout blocks - containers for exercises (single, superset, triset, circuit)
export const workoutBlocks = pgTable("workout_blocks", {
  id: serial("id").primaryKey(),
  workoutId: integer("workout_id").notNull().references(() => workouts.id, { onDelete: "cascade" }),
  section: text("section").notNull().default('main'), // 'warmup' or 'main'
  blockType: text("block_type").notNull(), // 'single', 'superset', 'triset', 'circuit'
  position: integer("position").notNull(), // order within the workout
  rest: text("rest"), // rest period after the block (e.g., "60 sec", "90 sec")
  rounds: integer("rounds"), // number of rounds for interval mini-circuits
  restAfterRound: text("rest_after_round"), // rest after completing all exercises in mini-circuit (for interval workouts)
  createdAt: timestamp("created_at").defaultNow(),
});

// Exercises within a block
export const blockExercises = pgTable("block_exercises", {
  id: serial("id").primaryKey(),
  blockId: integer("block_id").notNull().references(() => workoutBlocks.id, { onDelete: "cascade" }),
  exerciseLibraryId: integer("exercise_library_id").references(() => exerciseLibrary.id, { onDelete: "restrict" }),
  position: integer("position").notNull(), // order within the block
  sets: jsonb("sets").notNull(), // array of set objects: [{reps, duration?}, ...]
  durationType: text("duration_type"), // 'text' for reps only, 'timer' for time-based
  tempo: text("tempo"), // e.g., "3-1-1-0"
  load: text("load"), // e.g., "30kg", "50lbs", "bodyweight"
  notes: text("notes"), // additional instructions
  createdAt: timestamp("created_at").defaultNow(),
});

// User progress tracking
export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  workoutsCompleted: integer("workouts_completed").default(0),
  sleepHours: real("sleep_hours"),
  stressLevel: integer("stress_level"), // 1-5 scale
  energyLevel: integer("energy_level"), // 1-5 scale
  healthScore: integer("health_score"), // calculated score
  hrv: real("hrv"), // heart rate variability
  rhr: integer("rhr"), // resting heart rate
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Daily check-ins
export const checkIns = pgTable("check_ins", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  checkInDate: timestamp("check_in_date").notNull(),
  week: integer("week").notNull().default(0),
  // Slider scores (1-5 scale)
  moodScore: integer("mood_score").default(3),
  energyScore: integer("energy_score").default(3),
  stressScore: integer("stress_score").default(3),
  sleepScore: integer("sleep_score").default(3),
  clarityScore: integer("clarity_score").default(3),
  // Yes/No questions
  headache: boolean("headache").default(false),
  alcohol: boolean("alcohol").default(false),
  alcoholCount: integer("alcohol_count"),
  sick: boolean("sick").default(false),
  painOrInjury: boolean("pain_or_injury").default(false),
  emotionallyStable: boolean("emotionally_stable").default(true),
  anxious: boolean("anxious").default(false),
  overwhelmed: boolean("overwhelmed").default(false),
  exercisedYesterday: boolean("exercised_yesterday").default(false),
  caffeineAfter2pm: boolean("caffeine_after_2pm").default(false),
  practicedMindfulness: boolean("practiced_mindfulness").default(false),
  // Conditional fatigue question
  fatigue: boolean("fatigue"),
  fatigueTriggerMet: boolean("fatigue_trigger_met").default(false),
  // Conditional perceived-control question. Only appears when stress is 4-5
  // OR overwhelmed/anxious is checked (Phase 1b step 4 trigger logic, client-side).
  // Captures the learned-helplessness dimension: high stress + low perceived
  // control is a stronger burnout predictor than high stress alone.
  // Score: 1 (not at all able to change it) to 5 (completely able to change it).
  // NULL when the question wasn't shown or the user skipped it.
  perceivedControlScore: integer("perceived_control_score"),
  perceivedControlTriggerMet: boolean("perceived_control_trigger_met").default(false),
  // Legacy fields (kept for backwards compatibility)
  energyLevel: integer("energy_level").notNull().default(4),
  stressManagement: text("stress_management").notNull().default(""),
  goalsProgress: text("goals_progress").array(),
  completed: boolean("completed").default(false),
  notes: text("notes"),
  // Structured AI analysis of the notes field, computed at submission time.
  // Schema:
  //   {
  //     stressorCategories: string[]   // work | training | relationships | health | financial | sleep | family | other
  //     severityLevel: 'none' | 'mild' | 'moderate' | 'high' | 'severe'
  //     severityIndicators: string[]   // verbatim phrases that drove the severity rating
  //     chronicityMarkers: string[]    // verbatim time/duration phrases (e.g. "for weeks now")
  //     protectiveFactors: string[]    // verbatim phrases (e.g. "had a great session")
  //     redFlagPhrases: string[]       // verbatim phrases signalling crisis-level distress
  //     analysedAt: string             // ISO timestamp
  //     analyserVersion: string        // e.g. "v1"
  //     notesHash: string              // hash of source notes to skip re-analysis when unchanged
  //   }
  // NULL when notes are empty or analysis failed. Consumed by the burnout engine
  // (modest score contribution), the AI coach (heavy context input), and the
  // early warning narratives (critical for making explanations specific not generic).
  notesAnalysis: jsonb("notes_analysis"),
  // Answers to the user's custom Y/N check-in questions, keyed by question id,
  // e.g. { "1": true, "2": false }. NULL when the user has no custom questions.
  // The question definitions live in custom_check_in_questions; this stores what
  // the user answered for each on a given day so completed/edit views can show them.
  // Reuses the pre-existing custom_responses column (added in startupMigrations but
  // never wired into the ORM/routes until now).
  customResponses: jsonb("custom_responses"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Body map logs - simplified for everyday users
export const bodyMapLogs = pgTable("body_map_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  bodyPart: text("body_part").notNull(),
  severity: integer("severity").notNull(), // 1-10 scale
  type: text("type"), // optional: "sore" or "stiff"
  x: real("x"), // coordinate on body map (optional for V1 text-based selection)
  y: real("y"), // coordinate on body map (optional for V1 text-based selection)
  view: text("view").notNull().default("front"), // front or back
  answers: jsonb("answers"), // User's answers to diagnostic questions: { questionId: answerValue }
  // V1 Assessment fields
  side: text("side"), // 'left', 'right', 'both'
  movementImpact: text("movement_impact"), // 'none', 'slight', 'significant'
  movementLimitations: text("movement_limitations").array(), // Body area-specific movements that cause discomfort
  trainingImpact: text("training_impact"), // 'none', 'careful', 'modify_avoid'
  primaryTrigger: text("primary_trigger"), // 'rest', 'during_day', 'during_exercise', 'after_sitting', 'all_time'
  duration: text("duration_category"), // 'today', 'few_days', 'one_two_weeks', 'more_than_two_weeks'
  matchedOutcomeId: integer("matched_outcome_id"), // ID of the matched outcome at assessment time
  reassessmentDays: integer("reassessment_days"), // Number of days until reassessment (stored at creation time)
  // Per-movement answers: { [checkKey]: 'fine' | 'manageable' | 'painful' }. Drives the stop / go-easier tiers.
  movementResponses: jsonb("movement_responses"),
  // Red flags ticked before the movement questions (trauma, numbness, night pain...). Any -> seek assessment.
  redFlags: text("red_flags").array(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User favourites (bookmarks)
export const bookmarks = pgTable("bookmarks", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  contentType: text("content_type").notNull(), // 'program', 'video', 'recipe', 'workout'
  contentId: integer("content_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Video workout progress - track where users left off in video workouts
export const videoWorkoutProgress = pgTable("video_workout_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  workoutId: integer("workout_id").notNull().references(() => workouts.id, { onDelete: "cascade" }),
  progressTime: real("progress_time").notNull().default(0), // seconds into the video
  duration: real("duration"), // total video duration in seconds
  completed: boolean("completed").default(false), // whether they've finished watching
  lastWatchedAt: timestamp("last_watched_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// User notes
export const userNotes = pgTable("user_notes", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  contentType: text("content_type").notNull(),
  contentId: integer("content_id").notNull(),
  note: text("note").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User program enrollments - track which programs users have enrolled in
export const userProgramEnrollments = pgTable("user_program_enrollments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  programId: integer("program_id").notNull().references(() => programs.id, { onDelete: "cascade" }),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"), // calculated from start + program weeks, or custom
  status: text("status").notNull().default("scheduled"), // 'scheduled', 'active', 'completed', 'ended' (coach ended/switched early), 'paused'
  completedAt: timestamp("completed_at"), // set when it completes or is ended early; null while active/scheduled
  programType: text("program_type").notNull().default("main"), // 'main' or 'supplementary'
  workoutsCompleted: integer("workouts_completed").notNull().default(0), // track progress
  totalWorkouts: integer("total_workouts").notNull().default(0), // cached from program
  review: jsonb("review"), // cached AI programme review wrapper: { v, review, snapshot, generatedAt }
  orderIndex: integer("order_index").notNull().default(0), // for sequencing multiple enrollments
  createdAt: timestamp("created_at").defaultNow(),
});

// Extra workout sessions - user-added sessions beyond the regular schedule
export const userExtraWorkoutSessions = pgTable("user_extra_workout_sessions", {
  id: serial("id").primaryKey(),
  enrollmentId: integer("enrollment_id").notNull().references(() => userProgramEnrollments.id, { onDelete: "cascade" }),
  dayPosition: integer("day_position").notNull(), // Which day template this refers to (1-7)
  scheduledDate: timestamp("scheduled_date").notNull(), // The date for the extra session
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// User enrollment workout customizations - stores user-specific workout modifications
// This allows users to customize their enrolled programme without affecting the global template
export const userEnrollmentWorkoutCustomizations = pgTable("user_enrollment_workout_customizations", {
  id: serial("id").primaryKey(),
  enrollmentId: integer("enrollment_id").notNull().references(() => userProgramEnrollments.id, { onDelete: "cascade" }),
  templateWorkoutId: integer("template_workout_id").notNull().references(() => programmeWorkouts.id, { onDelete: "cascade" }),
  customName: text("custom_name"), // Override workout name
  customDescription: text("custom_description"), // Override workout description
  isRemoved: boolean("is_removed").default(false), // Mark as removed without deleting
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User enrollment exercise customizations - stores user-specific exercise modifications
export const userEnrollmentExerciseCustomizations = pgTable("user_enrollment_exercise_customizations", {
  id: serial("id").primaryKey(),
  enrollmentId: integer("enrollment_id").notNull().references(() => userProgramEnrollments.id, { onDelete: "cascade" }),
  templateExerciseId: integer("template_exercise_id").notNull().references(() => programExercises.id, { onDelete: "cascade" }),
  customSets: text("custom_sets"), // Override sets
  customReps: text("custom_reps"), // Override reps
  customRest: text("custom_rest"), // Override rest period
  customNotes: text("custom_notes"), // Override exercise notes
  isRemoved: boolean("is_removed").default(false), // Mark as removed without deleting
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enrollment workout snapshots - copies of workout metadata at enrollment time
// These are independent copies that don't change when the template is edited
export const enrollmentWorkouts = pgTable("enrollment_workouts", {
  id: serial("id").primaryKey(),
  enrollmentId: integer("enrollment_id").notNull().references(() => userProgramEnrollments.id, { onDelete: "cascade" }),
  templateWorkoutId: integer("template_workout_id").notNull().references(() => programmeWorkouts.id, { onDelete: "cascade" }),
  weekNumber: integer("week_number").notNull(),
  dayNumber: integer("day_number").notNull(),
  scheduledDateOverride: timestamp("scheduled_date_override"), // Override date when workout is moved
  name: text("name").notNull(),
  description: text("description"),
  workoutType: text("workout_type").notNull().default("regular"),
  category: text("category").notNull().default("strength"),
  difficulty: text("difficulty").notNull().default("beginner"),
  duration: integer("duration").notNull().default(30),
  intervalRounds: integer("interval_rounds"),
  intervalRestAfterRound: text("interval_rest_after_round").default("60 sec"),
  position: integer("position").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Enrollment workout blocks - copies of blocks at enrollment time
export const enrollmentWorkoutBlocks = pgTable("enrollment_workout_blocks", {
  id: serial("id").primaryKey(),
  enrollmentWorkoutId: integer("enrollment_workout_id").notNull().references(() => enrollmentWorkouts.id, { onDelete: "cascade" }),
  templateBlockId: integer("template_block_id"), // reference to original for tracking
  section: text("section").notNull().default('main'),
  blockType: text("block_type").notNull(),
  position: integer("position").notNull(),
  rest: text("rest"),
  rounds: integer("rounds"),
  restAfterRound: text("rest_after_round"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Enrollment block exercises - copies of exercises at enrollment time
export const enrollmentBlockExercises = pgTable("enrollment_block_exercises", {
  id: serial("id").primaryKey(),
  enrollmentBlockId: integer("enrollment_block_id").notNull().references(() => enrollmentWorkoutBlocks.id, { onDelete: "cascade" }),
  templateExerciseId: integer("template_exercise_id"), // reference to original for tracking
  exerciseLibraryId: integer("exercise_library_id").references(() => exerciseLibrary.id, { onDelete: "restrict" }),
  position: integer("position").notNull(),
  sets: jsonb("sets").notNull(),
  durationType: text("duration_type"),
  tempo: text("tempo"),
  load: text("load"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Injury logs - comprehensive tracking per body part
export const injuryLogs = pgTable("injury_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  bodyPart: text("body_part").notNull(),
  side: text("side"), // "left", "right", or null for central areas
  type: text("type").notNull(), // "sore", "stiff", "pain", "injury"
  initialSeverity: integer("initial_severity").notNull(), // 1-10 scale
  currentSeverity: integer("current_severity").notNull(), // 1-10 scale
  currentPlan: text("current_plan").notNull(), // recovery plan/action
  notes: text("notes"),
  x: real("x").notNull(), // coordinate on body map
  y: real("y").notNull(), // coordinate on body map
  view: text("view").notNull().default("front"), // front or back
  status: text("status").notNull().default("active"), // "active", "recovering", "resolved"
  firstLoggedAt: timestamp("first_logged_at").defaultNow(),
  lastUpdatedAt: timestamp("last_updated_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Daily severity check-ins
export const dailySeverityLogs = pgTable("daily_severity_logs", {
  id: serial("id").primaryKey(),
  injuryLogId: integer("injury_log_id").notNull().references(() => injuryLogs.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  severity: integer("severity").notNull(), // 1-10 scale
  notes: text("notes"),
  logDate: timestamp("log_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Recovery exercises/actions assigned to injury areas
export const recoveryActions = pgTable("recovery_actions", {
  id: serial("id").primaryKey(),
  injuryLogId: integer("injury_log_id").notNull().references(() => injuryLogs.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  actionName: text("action_name").notNull(),
  actionType: text("action_type").notNull(), // "exercise", "stretch", "therapy", "rest"
  frequency: text("frequency").notNull(), // "daily", "3x_week", "every_other_day"
  reminderDays: text("reminder_days").array(), // ["monday", "wednesday", "friday"]
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Recovery action compliance tracking
export const recoveryCompliance = pgTable("recovery_compliance", {
  id: serial("id").primaryKey(),
  recoveryActionId: integer("recovery_action_id").notNull().references(() => recoveryActions.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  completedDate: timestamp("completed_date").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Smart feedback triggers and alerts
export const recoveryAlerts = pgTable("recovery_alerts", {
  id: serial("id").primaryKey(),
  injuryLogId: integer("injury_log_id").notNull().references(() => injuryLogs.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  alertType: text("alert_type").notNull(), // "no_improvement", "worsening", "positive_progress"
  alertMessage: text("alert_message").notNull(),
  isRead: boolean("is_read").default(false),
  isDismissed: boolean("is_dismissed").default(false),
  triggeredAt: timestamp("triggered_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Meals/Nutrition tracking
export const meals = pgTable("meals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  mealType: text("meal_type").notNull(), // 'breakfast', 'lunch', 'dinner', 'snack'
  title: text("title").notNull(),
  description: text("description"),
  calories: integer("calories"),
  protein: real("protein"),
  carbs: real("carbs"),
  fat: real("fat"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Progress photos tracking
export const progressPhotos = pgTable("progress_photos", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  photoType: text("photo_type").notNull(), // 'front', 'side', 'back', 'other'
  imageUrl: text("image_url").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Body stats tracking (weight, measurements, etc.)
export const bodyStats = pgTable("body_stats", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  weight: real("weight"), // kg or lbs
  bodyFat: real("body_fat"), // percentage
  muscleMass: real("muscle_mass"), // kg or lbs
  waist: real("waist"), // cm or inches
  chest: real("chest"), // cm or inches
  arms: real("arms"), // cm or inches
  legs: real("legs"), // cm or inches
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Workout sessions (completed workouts)
export const workoutSessions = pgTable("workout_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  programId: integer("program_id").references(() => programs.id),
  enrollmentId: integer("enrollment_id").references(() => userProgramEnrollments.id, { onDelete: "set null" }), // link to specific enrollment
  workoutId: integer("workout_id").references(() => workouts.id), // link to individual workout
  title: text("title").notNull(),
  duration: integer("duration"), // minutes
  exercisesCompleted: integer("exercises_completed"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Recovery plan suggestions - generated from body map assessments
export const recoveryPlanSuggestions = pgTable("recovery_plan_suggestions", {
  id: serial("id").primaryKey(),
  bodyMapLogId: integer("body_map_log_id").references(() => bodyMapLogs.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  bodyPart: text("body_part").notNull(),
  severity: integer("severity").notNull(),
  planTitle: text("plan_title").notNull(),
  planDescription: text("plan_description").notNull(),
  rootCauses: text("root_causes").array(), // 2-3 diagnostic root causes (e.g., "Tight right pec causing shoulder pain")
  recommendedStretches: text("recommended_stretches").array(), // Specific stretches to perform
  movementsToAvoid: text("movements_to_avoid").array(), // Movements that may aggravate the issue
  movementsToModify: text("movements_to_modify").array(), // Movements that need modifications
  relatedVideoIds: integer("related_video_ids").array(), // IDs of helpful educational videos
  generalRecommendations: text("general_recommendations").array(), // General recovery advice
  status: text("status").notNull().default("pending"), // 'pending', 'accepted', 'rejected'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Program modification suggestions - specific exercise changes based on recovery plan
export const programModificationSuggestions = pgTable("program_modification_suggestions", {
  id: serial("id").primaryKey(),
  recoveryPlanId: integer("recovery_plan_id").notNull().references(() => recoveryPlanSuggestions.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  enrollmentId: integer("enrollment_id").notNull().references(() => userProgramEnrollments.id, { onDelete: "cascade" }),
  programExerciseId: integer("program_exercise_id"), // DEPRECATED: legacy FK to old program_exercises, kept for prod compatibility
  blockExerciseId: integer("block_exercise_id").references(() => programmeBlockExercises.id, { onDelete: "set null" }), // New: references block exercises
  modificationType: text("modification_type").notNull(), // 'replace', 'reduce_intensity', 'skip', 'modify_reps', 'modify_sets'
  originalExerciseName: text("original_exercise_name").notNull(),
  suggestedExerciseName: text("suggested_exercise_name"), // for replacements
  suggestedSets: text("suggested_sets"),
  suggestedReps: text("suggested_reps"),
  suggestedRest: text("suggested_rest"),
  reason: text("reason").notNull(), // explanation for the modification
  status: text("status").notNull().default("pending"), // 'pending', 'accepted', 'rejected'
  week: integer("week"),
  day: integer("day"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Schema exports
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type ExerciseLibraryItem = typeof exerciseLibrary.$inferSelect;
export type InsertExerciseLibraryItem = typeof exerciseLibrary.$inferInsert;

export type Program = typeof programs.$inferSelect;
export type InsertProgram = typeof programs.$inferInsert;

export type ProgramWeek = typeof programWeeks.$inferSelect;
export type InsertProgramWeek = typeof programWeeks.$inferInsert;

export type ProgramDay = typeof programDays.$inferSelect;
export type InsertProgramDay = typeof programDays.$inferInsert;

export type ProgramExercise = typeof programExercises.$inferSelect;
export type InsertProgramExercise = typeof programExercises.$inferInsert;

export type ProgrammeWorkoutBlock = typeof programmeWorkoutBlocks.$inferSelect;
export type InsertProgrammeWorkoutBlock = typeof programmeWorkoutBlocks.$inferInsert;

export type ProgrammeBlockExercise = typeof programmeBlockExercises.$inferSelect;
export type InsertProgrammeBlockExercise = typeof programmeBlockExercises.$inferInsert;

export type ProgrammeWorkout = typeof programmeWorkouts.$inferSelect;
export type InsertProgrammeWorkout = typeof programmeWorkouts.$inferInsert;

export type Video = typeof videos.$inferSelect;
export type InsertVideo = typeof videos.$inferInsert;

export type Recipe = typeof recipes.$inferSelect;
export type InsertRecipe = typeof recipes.$inferInsert;

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = typeof userProgress.$inferInsert;

export type CheckIn = typeof checkIns.$inferSelect;
export type InsertCheckIn = typeof checkIns.$inferInsert;

export type BodyMapLog = typeof bodyMapLogs.$inferSelect;
export type InsertBodyMapLog = typeof bodyMapLogs.$inferInsert;

export type Bookmark = typeof bookmarks.$inferSelect;
export type InsertBookmark = typeof bookmarks.$inferInsert;

export type UserNote = typeof userNotes.$inferSelect;
export type InsertUserNote = typeof userNotes.$inferInsert;

export type UserProgramEnrollment = typeof userProgramEnrollments.$inferSelect;
export type InsertUserProgramEnrollment = typeof userProgramEnrollments.$inferInsert;

export type EnrollmentWorkout = typeof enrollmentWorkouts.$inferSelect;
export type InsertEnrollmentWorkout = typeof enrollmentWorkouts.$inferInsert;

export type EnrollmentWorkoutBlock = typeof enrollmentWorkoutBlocks.$inferSelect;
export type InsertEnrollmentWorkoutBlock = typeof enrollmentWorkoutBlocks.$inferInsert;

export type EnrollmentBlockExercise = typeof enrollmentBlockExercises.$inferSelect;
export type InsertEnrollmentBlockExercise = typeof enrollmentBlockExercises.$inferInsert;

export type UserEnrollmentWorkoutCustomization = typeof userEnrollmentWorkoutCustomizations.$inferSelect;
export type InsertUserEnrollmentWorkoutCustomization = typeof userEnrollmentWorkoutCustomizations.$inferInsert;

export type UserEnrollmentExerciseCustomization = typeof userEnrollmentExerciseCustomizations.$inferSelect;
export type InsertUserEnrollmentExerciseCustomization = typeof userEnrollmentExerciseCustomizations.$inferInsert;

export type Workout = typeof workouts.$inferSelect;
export type InsertWorkout = typeof workouts.$inferInsert;

// Insert schemas
// Injury tracking types
export type InjuryLog = typeof injuryLogs.$inferSelect;
export type InsertInjuryLog = typeof injuryLogs.$inferInsert;

export type DailySeverityLog = typeof dailySeverityLogs.$inferSelect;
export type InsertDailySeverityLog = typeof dailySeverityLogs.$inferInsert;

export type RecoveryAction = typeof recoveryActions.$inferSelect;
export type InsertRecoveryAction = typeof recoveryActions.$inferInsert;

export type RecoveryCompliance = typeof recoveryCompliance.$inferSelect;
export type InsertRecoveryCompliance = typeof recoveryCompliance.$inferInsert;

export type RecoveryAlert = typeof recoveryAlerts.$inferSelect;
export type InsertRecoveryAlert = typeof recoveryAlerts.$inferInsert;

export type Meal = typeof meals.$inferSelect;
export type InsertMeal = typeof meals.$inferInsert;

export type ProgressPhoto = typeof progressPhotos.$inferSelect;
export type InsertProgressPhoto = typeof progressPhotos.$inferInsert;

export type BodyStats = typeof bodyStats.$inferSelect;
export type InsertBodyStats = typeof bodyStats.$inferInsert;

export type WorkoutSession = typeof workoutSessions.$inferSelect;
export type InsertWorkoutSession = typeof workoutSessions.$inferInsert;

export type RecoveryPlanSuggestion = typeof recoveryPlanSuggestions.$inferSelect;
export type InsertRecoveryPlanSuggestion = typeof recoveryPlanSuggestions.$inferInsert;

export type ProgramModificationSuggestion = typeof programModificationSuggestions.$inferSelect;
export type InsertProgramModificationSuggestion = typeof programModificationSuggestions.$inferInsert;

// UK English type aliases for backwards compatibility
export type Programme = Program;
export type InsertProgramme = InsertProgram;
export type ProgrammeExercise = ProgramExercise;
export type InsertProgrammeExercise = InsertProgramExercise;
export type ProgrammeModificationSuggestion = ProgramModificationSuggestion;
export type InsertProgrammeModificationSuggestion = InsertProgramModificationSuggestion;

export const insertExerciseLibraryItemSchema = createInsertSchema(exerciseLibrary);
export const insertProgramSchema = createInsertSchema(programs);
export const insertProgramWeekSchema = createInsertSchema(programWeeks).omit({ id: true, createdAt: true });
export const insertProgramDaySchema = createInsertSchema(programDays).omit({ id: true, createdAt: true });
export const insertProgramExerciseSchema = createInsertSchema(programExercises).omit({ id: true, createdAt: true });
export const insertProgrammeWorkoutBlockSchema = createInsertSchema(programmeWorkoutBlocks).omit({ id: true, createdAt: true });
export const insertProgrammeBlockExerciseSchema = createInsertSchema(programmeBlockExercises).omit({ id: true, createdAt: true });
export const insertProgrammeWorkoutSchema = createInsertSchema(programmeWorkouts).omit({ id: true, createdAt: true, updatedAt: true });
export const insertVideoSchema = createInsertSchema(videos);
export const insertRecipeSchema = createInsertSchema(recipes);
export const insertWorkoutSchema = createInsertSchema(workouts).omit({ id: true, createdAt: true });
export const insertUserProgressSchema = createInsertSchema(userProgress);
export const insertCheckInSchema = createInsertSchema(checkIns).omit({ id: true, createdAt: true }).extend({
  checkInDate: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});
export const insertBodyMapLogSchema = createInsertSchema(bodyMapLogs);
export const insertBookmarkSchema = createInsertSchema(bookmarks);
export const insertVideoWorkoutProgressSchema = createInsertSchema(videoWorkoutProgress).omit({ id: true, createdAt: true });
export type VideoWorkoutProgress = typeof videoWorkoutProgress.$inferSelect;
export type InsertVideoWorkoutProgress = z.infer<typeof insertVideoWorkoutProgressSchema>;
export const insertUserNoteSchema = createInsertSchema(userNotes);
export const insertInjuryLogSchema = createInsertSchema(injuryLogs);
export const insertDailySeverityLogSchema = createInsertSchema(dailySeverityLogs);
export const insertRecoveryActionSchema = createInsertSchema(recoveryActions);
export const insertRecoveryComplianceSchema = createInsertSchema(recoveryCompliance);
export const insertRecoveryAlertSchema = createInsertSchema(recoveryAlerts);
export const insertUserProgramEnrollmentSchema = createInsertSchema(userProgramEnrollments).omit({ id: true, createdAt: true });
export const insertMealSchema = createInsertSchema(meals).omit({ id: true, createdAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});
export const insertProgressPhotoSchema = createInsertSchema(progressPhotos).omit({ id: true, createdAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});
export const insertBodyStatsSchema = createInsertSchema(bodyStats).omit({ id: true, createdAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});
export const insertWorkoutSessionSchema = createInsertSchema(workoutSessions).omit({ id: true, createdAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});
export const insertRecoveryPlanSuggestionSchema = createInsertSchema(recoveryPlanSuggestions).omit({ id: true, createdAt: true, updatedAt: true });
export const insertProgramModificationSuggestionSchema = createInsertSchema(programModificationSuggestions).omit({ id: true, createdAt: true, updatedAt: true });

// Programme modification records - tracks user consent for body map outcome modifications
export const programmeModificationRecords = pgTable("programme_modification_records", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  matchedOutcomeId: integer("matched_outcome_id").notNull(), // References body_map_outcomes.id
  mainProgrammeEnrollmentId: integer("main_programme_enrollment_id").notNull().references(() => userProgramEnrollments.id, { onDelete: "cascade" }),
  bodyMapLogId: integer("body_map_log_id").references(() => bodyMapLogs.id, { onDelete: "set null" }),
  status: text("status").notNull().default("pending"), // 'pending', 'accepted', 'declined'
  substitutionsApplied: integer("substitutions_applied").notNull().default(0),
  substitutionsFailed: integer("substitutions_failed").notNull().default(0), // No valid substitute found
  recoveryProgrammeEnrolled: boolean("recovery_programme_enrolled").notNull().default(false),
  recoveryProgrammeEnrollmentId: integer("recovery_programme_enrollment_id").references(() => userProgramEnrollments.id, { onDelete: "set null" }),
  clearedAt: timestamp("cleared_at"), // Step 5: When the issue was cleared by reassessment
  clearedByBodyMapLogId: integer("cleared_by_body_map_log_id").references(() => bodyMapLogs.id, { onDelete: "set null" }), // The reassessment that cleared this
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Exercise substitution mappings - reversible mappings for Step 5 restore
export const exerciseSubstitutionMappings = pgTable("exercise_substitution_mappings", {
  id: serial("id").primaryKey(),
  modificationRecordId: integer("modification_record_id").notNull().references(() => programmeModificationRecords.id, { onDelete: "cascade" }),
  mainProgrammeEnrollmentId: integer("main_programme_enrollment_id").notNull().references(() => userProgramEnrollments.id, { onDelete: "cascade" }),
  workoutId: integer("workout_id").notNull().references(() => programmeWorkouts.id, { onDelete: "cascade" }),
  exerciseInstanceId: integer("exercise_instance_id").notNull(), // References programme_block_exercises.id (the slot)
  originalExerciseId: integer("original_exercise_id").notNull().references(() => exerciseLibrary.id, { onDelete: "cascade" }),
  // Null when action = 'reduce' — a reduction keeps the original exercise.
  substitutedExerciseId: integer("substituted_exercise_id").references(() => exerciseLibrary.id, { onDelete: "cascade" }),
  action: text("action").notNull().default("swap"), // 'swap' | 'reduce'
  reducedSets: jsonb("reduced_sets"),   // replacement sets array, applied at read time
  originalSets: jsonb("original_sets"), // snapshot of what it was, for display and restore
  reductionTier: text("reduction_tier"), // reduce row: 'mild' | 'moderate' | 'high'. Swap row: 'train_instead' when the swap came from the "train this instead" lists (api-server trainInstead.ts)
  matchedOutcomeId: integer("matched_outcome_id").notNull(), // References body_map_outcomes.id
  flaggingReason: text("flagging_reason"), // Why this exercise was flagged (movement pattern, muscle, etc.)
  isRestored: boolean("is_restored").notNull().default(false), // For Step 5 reassessment restore
  restoredAt: timestamp("restored_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type ProgrammeModificationRecord = typeof programmeModificationRecords.$inferSelect;
export type InsertProgrammeModificationRecord = typeof programmeModificationRecords.$inferInsert;
export type ExerciseSubstitutionMapping = typeof exerciseSubstitutionMappings.$inferSelect;
export type InsertExerciseSubstitutionMapping = typeof exerciseSubstitutionMappings.$inferInsert;

export const insertProgrammeModificationRecordSchema = createInsertSchema(programmeModificationRecords).omit({ id: true, createdAt: true, updatedAt: true });
export const insertExerciseSubstitutionMappingSchema = createInsertSchema(exerciseSubstitutionMappings).omit({ id: true, createdAt: true });

// Body Map Configuration Tables - Admin-configurable logic for body assessments

// Body areas/parts configuration
export const bodyMapAreas = pgTable("body_map_areas", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(), // e.g., "neck", "shoulder" - internal ID
  displayName: text("display_name").notNull(), // User-friendly display name
  category: text("category").notNull(), // e.g., "upper_body", "lower_body", "core"
  description: text("description"), // "What's behind this" explanation text
  orderIndex: integer("order_index").notNull().default(0), // For sorting in UI
  isActive: boolean("is_active").notNull().default(true),
  movementQuestion: text("movement_question"), // Configurable Question 2 text, e.g., "Does this limit how you move?"
  movementOptions: jsonb("movement_options"), // Array of {id, label, orderIndex} for Question 2 answers
  // The movements this area is involved in, asked one at a time in the assessment:
  // [{ key, label, patterns: string[], cueExerciseId?: number }]
  movementChecks: jsonb("movement_checks"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Universal guidance rules - apply to all areas based on conditions
export const bodyMapGuidanceRules = pgTable("body_map_guidance_rules", {
  id: serial("id").primaryKey(),
  ruleType: text("rule_type").notNull(), // "training", "daily", "desk", "caution"
  conditionField: text("condition_field").notNull(), // "severity", "trainingImpact", "movementImpact", "trigger", "duration"
  conditionOperator: text("condition_operator").notNull(), // "equals", "min", "max", "range"
  conditionValue: text("condition_value").notNull(), // e.g., "3" for severity, "careful" for trainingImpact
  conditionValueMax: text("condition_value_max"), // For range operator
  guidanceText: text("guidance_text").notNull(),
  priority: integer("priority").notNull().default(0), // Higher priority rules override lower ones
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Diagnostic questions for each body area
export const bodyMapQuestions = pgTable("body_map_questions", {
  id: serial("id").primaryKey(),
  bodyAreaId: integer("body_area_id").notNull().references(() => bodyMapAreas.id, { onDelete: "cascade" }),
  questionText: text("question_text").notNull(),
  questionType: text("question_type").notNull().default("multiple_choice"), // "multiple_choice", "yes_no", "text"
  orderIndex: integer("order_index").notNull().default(0), // Order of questions
  isRequired: boolean("is_required").notNull().default(true),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Answer options for questions
export const bodyMapAnswerOptions = pgTable("body_map_answer_options", {
  id: serial("id").primaryKey(),
  questionId: integer("question_id").notNull().references(() => bodyMapQuestions.id, { onDelete: "cascade" }),
  answerText: text("answer_text").notNull(),
  answerValue: text("answer_value").notNull(), // Value used in logic rules
  orderIndex: integer("order_index").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  triggersFollowUp: boolean("triggers_follow_up").notNull().default(false), // Shows movement limitation follow-up (Question 2b)
  createdAt: timestamp("created_at").defaultNow(),
});

// Movement limitation options per body area - for follow-up questions
export const bodyMapMovementOptions = pgTable("body_map_movement_options", {
  id: serial("id").primaryKey(),
  bodyAreaId: integer("body_area_id").notNull().references(() => bodyMapAreas.id, { onDelete: "cascade" }),
  value: text("value").notNull(), // Internal value e.g., "squatting", "climbing_stairs"
  label: text("label").notNull(), // User-facing label e.g., "Squatting", "Climbing stairs"
  orderIndex: integer("order_index").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Recovery plan templates
export const bodyMapRecoveryTemplates = pgTable("body_map_recovery_templates", {
  id: serial("id").primaryKey(),
  bodyAreaId: integer("body_area_id").notNull().references(() => bodyMapAreas.id, { onDelete: "cascade" }),
  name: text("name").notNull(), // Internal name for the template
  planTitle: text("plan_title").notNull(), // User-facing title
  planDescription: text("plan_description").notNull(),
  rootCauses: text("root_causes").array(), // Array of root cause explanations
  recommendedStretches: text("recommended_stretches").array(),
  movementsToAvoid: text("movements_to_avoid").array(),
  movementsToModify: text("movements_to_modify").array(),
  affectedMovements: text("affected_movements").array(), // Movement patterns to check (e.g., "overhead press")
  relatedVideoIds: integer("related_video_ids").array(), // IDs of helpful videos
  generalRecommendations: text("general_recommendations").array(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Rules for when to apply templates (based on severity and answers)
export const bodyMapTemplateRules = pgTable("body_map_template_rules", {
  id: serial("id").primaryKey(),
  templateId: integer("template_id").notNull().references(() => bodyMapRecoveryTemplates.id, { onDelete: "cascade" }),
  severityMin: integer("severity_min"), // null = no min
  severityMax: integer("severity_max"), // null = no max
  requiredAnswers: jsonb("required_answers"), // {"question_id": "answer_value"} pairs
  priority: integer("priority").notNull().default(0), // Higher priority rules matched first
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Body Map Outcomes - Outcome-based decision framework (replaces scattered rule logic)
// Each outcome represents a coaching scenario a user can land in
export const bodyMapOutcomes = pgTable("body_map_outcomes", {
  id: serial("id").primaryKey(),
  bodyAreaId: integer("body_area_id").notNull().references(() => bodyMapAreas.id, { onDelete: "cascade" }),
  name: text("name").notNull(), // Internal name e.g., "shoulder_manageable", "shoulder_needs_modification"
  displayName: text("display_name").notNull(), // Admin-friendly display name
  priority: integer("priority").notNull().default(0), // Higher priority resolves conflicts when multiple match
  isActive: boolean("is_active").notNull().default(true),
  
  // Conditions - all combined with AND logic
  severityMin: integer("severity_min"), // null = no min
  severityMax: integer("severity_max"), // null = no max
  trainingImpact: text("training_impact"), // "none", "modified", "stopped" - null means any
  triggersFollowUp: boolean("triggers_follow_up").notNull().default(false), // Show Question 2b
  followUpQuestion: text("follow_up_question"), // The follow-up question text when triggersFollowUp is true
  followUpAnswers: jsonb("follow_up_answers"), // Array of answer options: [{value, label, orderIndex}]
  movementImpact: text("movement_impact"), // "none", "some", "significant" - null means any
  duration: text("duration"), // "today", "few_days", "one_two_weeks", "more_than_two_weeks" - null means any
  
  // Content fields - the 6 fixed output sections
  whatsGoingOn: text("whats_going_on"), // "What's going on" explanation
  trainingGuidance: text("training_guidance"), // Training recommendations
  dailyMovement: text("daily_movement"), // Daily movement guidance
  deskWorkTips: text("desk_work_tips"), // Desk and work tips
  thingsToWatch: text("things_to_watch"), // Warning signs to monitor
  checkInAgain: text("check_in_again"), // Legacy: When to reassess (deprecated, use reassessInDays)
  reassessInDays: integer("reassess_in_days"), // 1-30 days for reassessment reminder, null = no reminder
  
  // Programme Impact - controls whether Programme Impact section appears on results page
  showProgrammeImpact: boolean("show_programme_impact").notNull().default(false),
  programmeImpactSummary: text("programme_impact_summary"), // Coach-written summary line
  
  // Flagging rules - define what exercises should be flagged for substitution
  flaggingMovementPatterns: text("flagging_movement_patterns").array(), // STOP: movement patterns to flag
  cautionMovementPatterns: text("caution_movement_patterns").array(), // GO EASIER: keep the pattern, offer a gentler version
  flaggingEquipment: text("flagging_equipment").array(), // Equipment types to flag
  flaggingLevel: text("flagging_level").array(), // Difficulty levels to flag
  flaggingMechanics: text("flagging_mechanics").array(), // Mechanics to flag
  flaggingMuscles: text("flagging_muscles").array(), // Muscles to flag
  flaggingExcludeTags: text("flagging_exclude_tags").array(), // Tags to exclude from flagging
  flaggingNote: text("flagging_note"), // Optional plain language note
  
  // Substitution rules - JSON array of substitution rule objects
  // Each rule: { triggerPattern, allowedPatterns[], substituteExerciseIds[], coachingNote }
  substitutionRules: jsonb("substitution_rules"),
  
  // Recovery programme recommendation
  recommendRecoveryProgramme: boolean("recommend_recovery_programme").notNull().default(false),
  recoveryProgrammeId: integer("recovery_programme_id").references(() => programs.id, { onDelete: "set null" }),
  recoveryProgrammeReason: text("recovery_programme_reason"),
  
  // Reassessment preference (store only)
  restoreOnReassessment: boolean("restore_on_reassessment").notNull().default(true),

  // DEPRECATED: kept for prod compatibility, do not use
  movementQuestion: text("movement_question"),
  movementOptions: jsonb("movement_options"),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Type exports for body map configuration
export type BodyMapArea = typeof bodyMapAreas.$inferSelect;
export type InsertBodyMapArea = typeof bodyMapAreas.$inferInsert;

export type BodyMapQuestion = typeof bodyMapQuestions.$inferSelect;
export type InsertBodyMapQuestion = typeof bodyMapQuestions.$inferInsert;

export type BodyMapAnswerOption = typeof bodyMapAnswerOptions.$inferSelect;
export type InsertBodyMapAnswerOption = typeof bodyMapAnswerOptions.$inferInsert;

export type BodyMapMovementOption = typeof bodyMapMovementOptions.$inferSelect;
export type InsertBodyMapMovementOption = typeof bodyMapMovementOptions.$inferInsert;

export type BodyMapRecoveryTemplate = typeof bodyMapRecoveryTemplates.$inferSelect;
export type InsertBodyMapRecoveryTemplate = typeof bodyMapRecoveryTemplates.$inferInsert;

export type BodyMapTemplateRule = typeof bodyMapTemplateRules.$inferSelect;
export type InsertBodyMapTemplateRule = typeof bodyMapTemplateRules.$inferInsert;

export type BodyMapGuidanceRule = typeof bodyMapGuidanceRules.$inferSelect;
export type InsertBodyMapGuidanceRule = typeof bodyMapGuidanceRules.$inferInsert;

export type BodyMapOutcome = typeof bodyMapOutcomes.$inferSelect;
export type InsertBodyMapOutcome = typeof bodyMapOutcomes.$inferInsert;

// Reassessment Reminders - in-app reminders for body map reassessment
export const reassessmentReminders = pgTable("reassessment_reminders", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  bodyArea: text("body_area").notNull(), // The body area to reassess (e.g., "shoulder", "knee")
  outcomeId: integer("outcome_id").references(() => bodyMapOutcomes.id, { onDelete: "set null" }),
  bodyMapLogId: integer("body_map_log_id").references(() => bodyMapLogs.id, { onDelete: "set null" }), // The assessment that created this reminder
  assessedAt: timestamp("assessed_at").notNull(), // When the original assessment was completed
  dueAt: timestamp("due_at").notNull(), // When the reassessment is due
  status: text("status").notNull().default("scheduled"), // 'scheduled', 'due', 'completed'
  completedAt: timestamp("completed_at"), // When the reminder was completed (new assessment done)
  completedByLogId: integer("completed_by_log_id").references(() => bodyMapLogs.id, { onDelete: "set null" }), // The new assessment that completed this reminder
  dismissedAt: timestamp("dismissed_at"), // When the user dismissed the reminder
  dismissedReason: text("dismissed_reason"), // Optional reason for analytics
  createdAt: timestamp("created_at").defaultNow(),
});

export type ReassessmentReminder = typeof reassessmentReminders.$inferSelect;
export type InsertReassessmentReminder = typeof reassessmentReminders.$inferInsert;
export const insertReassessmentReminderSchema = createInsertSchema(reassessmentReminders).omit({ id: true, createdAt: true });

// Insert schemas for body map configuration
export const insertBodyMapAreaSchema = createInsertSchema(bodyMapAreas).omit({ id: true, createdAt: true, updatedAt: true });
export const insertBodyMapQuestionSchema = createInsertSchema(bodyMapQuestions).omit({ id: true, createdAt: true, updatedAt: true });
export const insertBodyMapAnswerOptionSchema = createInsertSchema(bodyMapAnswerOptions).omit({ id: true, createdAt: true });
export const insertBodyMapMovementOptionSchema = createInsertSchema(bodyMapMovementOptions).omit({ id: true, createdAt: true });
export const insertBodyMapRecoveryTemplateSchema = createInsertSchema(bodyMapRecoveryTemplates).omit({ id: true, createdAt: true, updatedAt: true });
export const insertBodyMapTemplateRuleSchema = createInsertSchema(bodyMapTemplateRules).omit({ id: true, createdAt: true, updatedAt: true });
export const insertBodyMapGuidanceRuleSchema = createInsertSchema(bodyMapGuidanceRules).omit({ id: true, createdAt: true });
export const insertBodyMapOutcomeSchema = createInsertSchema(bodyMapOutcomes).omit({ id: true, createdAt: true, updatedAt: true });

// Goals - user goals (bodyweight, custom, nutrition)
export const goals = pgTable("goals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // 'bodyweight', 'custom', 'nutrition'
  title: text("title").notNull(),
  description: text("description"),
  targetValue: real("target_value"), // For bodyweight goals
  currentValue: real("current_value"), // For bodyweight goals
  startingValue: real("starting_value"), // Initial value when goal was created (for calculating weight loss progress)
  unit: text("unit"), // 'kg', 'lbs', etc.
  startDate: timestamp("start_date").notNull().defaultNow(), // When the goal starts
  deadline: timestamp("deadline"),
  progress: integer("progress").default(0), // Percentage (0-100)
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"), // When the goal was completed
  // Nutrition goal fields
  nutritionCalories: integer("nutrition_calories"), // Daily calorie target
  calorieGoalType: text("calorie_goal_type"), // 'mild_deficit', 'moderate_deficit', 'maintenance', 'mild_surplus', 'moderate_surplus', 'custom'
  macroPreset: text("macro_preset"), // 'balanced', 'high_protein', 'low_carb', 'low_fat', 'custom'
  proteinPercent: integer("protein_percent"), // Protein percentage (0-100)
  carbPercent: integer("carb_percent"), // Carbs percentage (0-100)
  fatPercent: integer("fat_percent"), // Fat percentage (0-100)
  proteinGrams: integer("protein_grams"), // Calculated protein in grams
  carbsGrams: integer("carbs_grams"), // Calculated carbs in grams
  fatGrams: integer("fat_grams"), // Calculated fat in grams
  templateId: text("template_id"), // Links to a goal template (for auto-tracking and habit suggestions)
  trackingMode: text("tracking_mode"), // 'habit' (streak-based) or 'cumulative' (total steps from progress entries)
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Goal Milestones - track progress checkpoints within a goal
export const goalMilestones = pgTable("goal_milestones", {
  id: serial("id").primaryKey(),
  goalId: integer("goal_id").notNull().references(() => goals.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  targetValue: real("target_value").notNull(),
  unit: text("unit"), // e.g., 'kg', 'lbs' - inherited from goal if not specified
  dueDate: timestamp("due_date").notNull(),
  completed: boolean("completed").default(false),
  completedDate: timestamp("completed_date"),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Habit Templates - Library of available habits
export const habitTemplates = pgTable("habit_templates", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(), // e.g., "Eat protein", "Abstain from alcohol"
  description: text("description").notNull(),
  shortDescription: text("short_description"), // One-line summary shown on the tracking page
  category: text("category").notNull(), // 'NEAT', 'NUTRITION 1', 'DAILY MAINTENANCE', 'NUTRITION PORTION GUIDES', 'NUTRITION', 'CUSTOM'
  icon: text("icon"), // Icon name for the list
  hasVideo: boolean("has_video").default(false), // Whether this habit has a video
  videoId: integer("video_id").references(() => videos.id), // Reference to video if hasVideo is true
  hasPortionGuide: boolean("has_portion_guide").default(false), // For nutrition portion guides
  orderIndex: integer("order_index").default(0), // Display order within category
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Habits - user habits (from templates or custom)
export const habits = pgTable("habits", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  templateId: integer("template_id").references(() => habitTemplates.id), // null for custom habits
  goalId: integer("goal_id").references(() => goals.id, { onDelete: "set null" }), // Optional: Link to a goal this habit supports
  title: text("title").notNull(),
  description: text("description"),
  category: text("category"), // Category from template or custom
  icon: text("icon"), // Icon name or emoji
  // "When to Practice" fields
  startDate: timestamp("start_date").notNull().defaultNow(),
  duration: integer("duration").default(3), // Duration in weeks
  daysOfWeek: text("days_of_week").default("everyday"), // 'everyday' or comma-separated days
  // Settings for habit-specific configuration (e.g., portion guide settings, number of meals)
  settings: jsonb("settings"), // Flexible JSON for habit-specific settings
  reminderTime: varchar("reminder_time"), // HH:MM local time for push reminder, null = default 09:00
  reminderTimezoneOffset: integer("reminder_timezone_offset"), // JS Date.getTimezoneOffset() value: minutes of (UTC - local). e.g. CEST = -120. null = treat as UTC.
  // Tracking fields
  isCustom: boolean("is_custom").default(false),
  isActive: boolean("is_active").default(true),
  currentStreak: integer("current_streak").default(0), // Days
  longestStreak: integer("longest_streak").default(0),
  lastCompletedDate: timestamp("last_completed_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

// User Habit Library - personal library of custom habits for reuse
export const userHabitLibrary = pgTable("user_habit_library", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  icon: text("icon"),
  category: text("category"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type UserHabitLibraryEntry = typeof userHabitLibrary.$inferSelect;
export type InsertUserHabitLibraryEntry = typeof userHabitLibrary.$inferInsert;

// Habit Completions - tracking when habits are completed
export const habitCompletions = pgTable("habit_completions", {
  id: serial("id").primaryKey(),
  habitId: integer("habit_id").notNull().references(() => habits.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  completedDate: timestamp("completed_date").notNull().defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Type exports for goals and habits
export type Goal = typeof goals.$inferSelect;
export type InsertGoal = typeof goals.$inferInsert;

export type HabitTemplate = typeof habitTemplates.$inferSelect;
export type InsertHabitTemplate = typeof habitTemplates.$inferInsert;

export type Habit = typeof habits.$inferSelect;
export type InsertHabit = typeof habits.$inferInsert;

export type HabitCompletion = typeof habitCompletions.$inferSelect;
export type InsertHabitCompletion = typeof habitCompletions.$inferInsert;

export type GoalMilestone = typeof goalMilestones.$inferSelect;
export type InsertGoalMilestone = typeof goalMilestones.$inferInsert;

// Insert schemas for goals and habits
export const insertGoalSchema = createInsertSchema(goals).omit({ id: true, createdAt: true, updatedAt: true });
export const insertGoalMilestoneSchema = createInsertSchema(goalMilestones).omit({ id: true, createdAt: true, updatedAt: true });
export const insertHabitTemplateSchema = createInsertSchema(habitTemplates).omit({ id: true, createdAt: true, updatedAt: true });
export const insertHabitSchema = createInsertSchema(habits).omit({ id: true, createdAt: true });
export const insertHabitCompletionSchema = createInsertSchema(habitCompletions).omit({ id: true, createdAt: true });

// Learn Topics - main topics for browsing
export const learnTopics = pgTable("learn_topics", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(), // e.g., "Sleep", "Stress", "Movement"
  slug: text("slug").notNull().unique(), // URL-friendly slug
  description: text("description"),
  icon: text("icon"), // Icon name or emoji
  imageUrl: text("image_url"),
  orderIndex: integer("order_index").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Learn Content Library - canonical source for all educational content
// Videos/PDFs are created once here and can be added to topics and paths
export const learnContentLibrary = pgTable("learn_content_library", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  contentType: text("content_type").notNull(), // 'video', 'pdf', 'swipe_file', 'article'
  contentUrl: text("content_url").notNull(), // URL or path to content
  thumbnailUrl: text("thumbnail_url"),
  muxPlaybackId: text("mux_playback_id"), // Mux video playback ID for video content
  duration: integer("duration"), // seconds (for videos)
  topicId: integer("topic_id").notNull().references(() => learnTopics.id, { onDelete: "cascade" }), // Primary topic for browsing
  tags: text("tags").array(), // Tags for filtering/categorization
  summary: text("summary"),
  keyTakeaways: text("key_takeaways").array(),
  transcript: text("transcript"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Learning Paths - curated educational content paths
export const learningPaths = pgTable("learning_paths", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(), // e.g., "Fix Your Sleep", "Combat Emotional Eating"
  description: text("description").notNull(),
  topicId: integer("topic_id").notNull().references(() => learnTopics.id, { onDelete: "cascade" }),
  category: text("category").notNull(), // 'nutrition', 'mindset', 'exercise', 'stress', 'recovery', 'lifestyle'
  struggles: text("struggles").array(), // e.g., ["insomnia", "emotional eating", "low energy"]
  systems: text("systems").array(), // e.g., ["nervous system", "digestive system", "hormonal"]
  imageUrl: text("image_url"),
  estimatedDuration: integer("estimated_duration"), // minutes to complete
  difficulty: text("difficulty"), // 'beginner', 'intermediate', 'advanced'
  isRecommended: boolean("is_recommended").default(false), // Featured/recommended paths
  orderIndex: integer("order_index").default(0), // order within topic for display
  topics: text("topics").array(), // DEPRECATED: legacy column kept for prod compatibility
  createdAt: timestamp("created_at").defaultNow(),
});

// Topic Content Items - DEPRECATED: Use learnContentLibrary directly (topicId)
// Kept for migration purposes only
export const topicContentItems = pgTable("topic_content_items", {
  id: serial("id").primaryKey(),
  topicId: integer("topic_id").notNull().references(() => learnTopics.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  contentType: text("content_type").notNull(), // 'video', 'pdf', 'swipe_file', 'article'
  contentUrl: text("content_url").notNull(), // URL or path to content
  thumbnailUrl: text("thumbnail_url"),
  muxPlaybackId: text("mux_playback_id"), // Mux video playback ID for video content
  duration: integer("duration"), // minutes (for videos)
  orderIndex: integer("order_index").notNull().default(0), // order within the topic
  tags: text("tags").array(), // Tags for this content item
  libraryItemId: integer("library_item_id").references(() => learnContentLibrary.id, { onDelete: "set null" }), // Link to canonical library item
  createdAt: timestamp("created_at").defaultNow(),
});

// Learning Path Content - join table linking paths to library content items
export const learningPathContent = pgTable("learning_path_content", {
  id: serial("id").primaryKey(),
  pathId: integer("path_id").notNull().references(() => learningPaths.id, { onDelete: "cascade" }),
  libraryItemId: integer("library_item_id").notNull().references(() => learnContentLibrary.id, { onDelete: "cascade" }),
  orderIndex: integer("order_index").notNull(), // order within the path
  isRequired: boolean("is_required").default(true), // required to complete path
  createdAt: timestamp("created_at").defaultNow(),
});

// Path Content Items - LEGACY: Kept for backward compatibility during migration
export const pathContentItems = pgTable("path_content_items", {
  id: serial("id").primaryKey(),
  pathId: integer("path_id").notNull().references(() => learningPaths.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  contentType: text("content_type").notNull(), // 'video', 'pdf', 'swipe_file', 'article'
  contentUrl: text("content_url").notNull(), // URL or path to content
  thumbnailUrl: text("thumbnail_url"),
  muxPlaybackId: text("mux_playback_id"), // Mux video playback ID for video content
  duration: integer("duration"), // minutes (for videos)
  orderIndex: integer("order_index").notNull(), // order within the path
  isRequired: boolean("is_required").default(true), // required to complete path
  tags: text("tags").array(), // Tags for this content item for topic browsing
  libraryItemId: integer("library_item_id").references(() => learnContentLibrary.id, { onDelete: "set null" }), // Link to canonical library item
  createdAt: timestamp("created_at").defaultNow(),
});

// User Path Assignments - which paths are assigned to users
export const userPathAssignments = pgTable("user_path_assignments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  pathId: integer("path_id").notNull().references(() => learningPaths.id, { onDelete: "cascade" }),
  assignedDate: timestamp("assigned_date").defaultNow(),
  startedDate: timestamp("started_date"),
  completedDate: timestamp("completed_date"),
  progress: integer("progress").default(0), // percentage 0-100
  lastAccessedDate: timestamp("last_accessed_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

// User Path Content Progress - LEGACY: tracking individual content item completion
// This tracks completion by pathContentItem id (old structure)
export const userPathContentProgress = pgTable("user_path_content_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  pathId: integer("path_id").notNull().references(() => learningPaths.id, { onDelete: "cascade" }),
  contentItemId: integer("content_item_id").notNull().references(() => pathContentItems.id, { onDelete: "cascade" }),
  completed: boolean("completed").default(false),
  completedDate: timestamp("completed_date"),
  notes: text("notes"), // user notes on the content
  createdAt: timestamp("created_at").defaultNow(),
});

// User Content Progress - UNIFIED completion tracking by library item
// Completion is tracked ONCE per video, shared across all views (topics, paths)
export const userContentProgress = pgTable("user_content_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  libraryItemId: integer("library_item_id").notNull().references(() => learnContentLibrary.id, { onDelete: "cascade" }),
  completed: boolean("completed").default(false),
  completedDate: timestamp("completed_date"),
  watchProgress: integer("watch_progress").default(0), // percentage watched (0-100)
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Type exports for learn content library
export type LearnContentLibraryItem = typeof learnContentLibrary.$inferSelect;
export type InsertLearnContentLibraryItem = typeof learnContentLibrary.$inferInsert;

// Type exports for learning path content (join table)
export type LearningPathContentItem = typeof learningPathContent.$inferSelect;
export type InsertLearningPathContentItem = typeof learningPathContent.$inferInsert;

// Type exports for user content progress (unified)
export type UserContentProgress = typeof userContentProgress.$inferSelect;
export type InsertUserContentProgress = typeof userContentProgress.$inferInsert;

// Type exports for topic content items
export type TopicContentItem = typeof topicContentItems.$inferSelect;
export type InsertTopicContentItem = typeof topicContentItems.$inferInsert;

// Type exports for learn topics
export type LearnTopic = typeof learnTopics.$inferSelect;
export type InsertLearnTopic = typeof learnTopics.$inferInsert;

// Type exports for learning paths
export type LearningPath = typeof learningPaths.$inferSelect;
export type InsertLearningPath = typeof learningPaths.$inferInsert;

export type PathContentItem = typeof pathContentItems.$inferSelect;
export type InsertPathContentItem = typeof pathContentItems.$inferInsert;

export type UserPathAssignment = typeof userPathAssignments.$inferSelect;
export type InsertUserPathAssignment = typeof userPathAssignments.$inferInsert;

export type UserPathContentProgress = typeof userPathContentProgress.$inferSelect;
export type InsertUserPathContentProgress = typeof userPathContentProgress.$inferInsert;

// Insert schemas for learn topics and learning paths
export const insertLearnTopicSchema = createInsertSchema(learnTopics).omit({ id: true, createdAt: true });
export const insertLearningPathSchema = createInsertSchema(learningPaths).omit({ id: true, createdAt: true });
export const insertTopicContentItemSchema = createInsertSchema(topicContentItems).omit({ id: true, createdAt: true });
export const insertPathContentItemSchema = createInsertSchema(pathContentItems).omit({ id: true, createdAt: true });
export const insertUserPathAssignmentSchema = createInsertSchema(userPathAssignments).omit({ id: true, createdAt: true });
export const insertUserPathContentProgressSchema = createInsertSchema(userPathContentProgress).omit({ id: true, createdAt: true });

// Insert schemas for new content library system
export const insertLearnContentLibrarySchema = createInsertSchema(learnContentLibrary).omit({ id: true, createdAt: true });
export const insertLearningPathContentSchema = createInsertSchema(learningPathContent).omit({ id: true, createdAt: true });
export const insertUserContentProgressSchema = createInsertSchema(userContentProgress).omit({ id: true, createdAt: true, updatedAt: true });

// User Favorites - bookmarked learning paths and content items
export const userFavourites = pgTable("user_favorites", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  contentType: text("content_type").notNull(), // 'learning_path' or 'content_item'
  learningPathId: integer("learning_path_id").references(() => learningPaths.id, { onDelete: "cascade" }),
  contentItemId: integer("content_item_id").references(() => learnContentLibrary.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Type exports for favourites
export type UserFavourite = typeof userFavourites.$inferSelect;
export type InsertUserFavourite = typeof userFavourites.$inferInsert;

// Insert schema for favourites
export const insertUserFavouriteSchema = createInsertSchema(userFavourites).omit({ id: true, createdAt: true });

// Hydration Tracker - daily water intake logging
export const hydrationLogs = pgTable("hydration_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(), // Date of the log (set to start of day)
  amountMl: integer("amount_ml").notNull(), // Amount in milliliters
  timeOfDay: text("time_of_day"), // 'morning', 'afternoon', 'evening' (optional)
  fluidType: text("fluid_type").default("water"), // 'water', 'tea', 'coffee', 'electrolyte', 'other'
  notes: text("notes"), // User notes (e.g., "green tea", "electrolyte drink")
  source: text("source").default("manual"), // 'manual', 'wearable', 'apple_health'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Hydration Goals - user's daily hydration targets
export const hydrationGoals = pgTable("hydration_goals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(), // Date the goal is for
  goalMl: integer("goal_ml").notNull(), // Daily goal in milliliters
  baselineGoal: integer("baseline_goal").default(3000), // Default 3L
  adjustmentReason: text("adjustment_reason"), // 'weight', 'training', 'travel', 'climate', 'manual'
  weight: real("weight"), // User weight in kg (for calculation)
  trainingIntensity: text("training_intensity"), // 'light', 'moderate', 'intense', 'none'
  climate: text("climate"), // 'hot', 'temperate', 'cold'
  isManuallySet: boolean("is_manually_set").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Type exports for hydration
export type HydrationLog = typeof hydrationLogs.$inferSelect;
export type InsertHydrationLog = typeof hydrationLogs.$inferInsert;

export type HydrationGoal = typeof hydrationGoals.$inferSelect;
export type InsertHydrationGoal = typeof hydrationGoals.$inferInsert;

// Insert schemas for hydration
export const insertHydrationLogSchema = createInsertSchema(hydrationLogs).omit({ id: true, createdAt: true, updatedAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});

export const insertHydrationGoalSchema = createInsertSchema(hydrationGoals).omit({ id: true, createdAt: true, updatedAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});

// Nutrition Goals - user's daily calorie and macro targets
export const nutritionGoals = pgTable("nutrition_goals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  calorieTarget: integer("calorie_target").notNull().default(2000),
  proteinTarget: integer("protein_target").notNull().default(150), // grams
  carbsTarget: integer("carbs_target").notNull().default(200), // grams
  fatTarget: integer("fat_target").notNull().default(65), // grams
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Food Logs - daily food entries
export const foodLogs = pgTable("food_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  mealCategory: text("meal_category").notNull(), // 'breakfast', 'lunch', 'dinner', 'snacks'
  foodName: text("food_name").notNull(),
  calories: integer("calories").notNull(),
  protein: real("protein").default(0), // grams
  carbs: real("carbs").default(0), // grams
  fat: real("fat").default(0), // grams
  servingSize: real("serving_size"), // serving size per portion
  servingSizeUnit: text("serving_size_unit"), // 'serving', 'g', 'oz', etc.
  servingQuantity: real("serving_quantity"), // number of portions
  notes: text("notes"),
  source: text("source").default("manual"), // 'manual', 'barcode', 'history', 'recipe'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Supplements - user's supplement definitions (persist)
export const supplements = pgTable("supplements", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  dosage: text("dosage"), // e.g., '5g', '1000mg', '2 capsules'
  timeOfDay: text("time_of_day").notNull(), // 'morning', 'afternoon', 'evening'
  frequency: integer("frequency").default(1), // 1=daily, 2=every 2 days, up to 7=once per week
  notes: text("notes"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Supplement Logs - daily supplement taken status (resets daily)
export const supplementLogs = pgTable("supplement_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  supplementId: integer("supplement_id").notNull().references(() => supplements.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  taken: boolean("taken").default(false),
  takenAt: timestamp("taken_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Meal Logs - tracks meals per day with time (Breakfast, Lunch, Dinner, Snack, or custom Meal 1, Meal 2, etc.)
export const mealLogs = pgTable("meal_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").notNull(),
  mealName: text("meal_name").notNull(), // 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Meal 1', etc.
  mealTime: text("meal_time"), // '08:30', '12:00', etc.
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Meal Food Entries - individual food items within a meal
export const mealFoodEntries = pgTable("meal_food_entries", {
  id: serial("id").primaryKey(),
  mealLogId: integer("meal_log_id").notNull().references(() => mealLogs.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  foodName: text("food_name").notNull(),
  brand: text("brand"), // e.g., 'M&S', 'Sainsbury's'
  servingSize: real("serving_size").notNull().default(100), // base serving size
  servingSizeUnit: text("serving_size_unit").notNull().default('gram'), // 'gram', 'ml', 'piece', 'container', 'cup', 'tablespoon', etc.
  servingQuantity: real("serving_quantity").notNull().default(1), // number of servings (supports fractions like 1.75)
  calories: integer("calories").notNull(), // per total servings
  protein: real("protein").default(0), // grams per total servings
  carbs: real("carbs").default(0), // grams per total servings
  fat: real("fat").default(0), // grams per total servings
  sourceType: text("source_type").default('manual'), // 'manual', 'history', 'recipe', 'saved_meal'
  sourceId: integer("source_id"), // reference to recipe.id or savedMealTemplate.id if applicable
  createdAt: timestamp("created_at").defaultNow(),
});

// User Food History - foods users have logged for quick re-use
export const userFoodHistory = pgTable("user_food_history", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  foodName: text("food_name").notNull(),
  brand: text("brand"),
  defaultServingSize: real("default_serving_size").notNull().default(100),
  defaultServingSizeUnit: text("default_serving_size_unit").notNull().default('gram'),
  caloriesPer100: integer("calories_per_100").notNull(), // calories per 100g/ml for scaling
  proteinPer100: real("protein_per_100").default(0),
  carbsPer100: real("carbs_per_100").default(0),
  fatPer100: real("fat_per_100").default(0),
  timesUsed: integer("times_used").default(1),
  lastUsedAt: timestamp("last_used_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Saved Meal Templates - user's custom saved meals for quick logging
export const savedMealTemplates = pgTable("saved_meal_templates", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(), // e.g., 'My Breakfast Bowl', 'Post-Workout Shake'
  description: text("description"),
  defaultServings: real("default_servings").default(1),
  totalCalories: integer("total_calories").default(0), // calculated sum
  totalProtein: real("total_protein").default(0),
  totalCarbs: real("total_carbs").default(0),
  totalFat: real("total_fat").default(0),
  timesUsed: integer("times_used").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Saved Meal Items - individual food items within a saved meal template
export const savedMealItems = pgTable("saved_meal_items", {
  id: serial("id").primaryKey(),
  savedMealId: integer("saved_meal_id").notNull().references(() => savedMealTemplates.id, { onDelete: "cascade" }),
  foodName: text("food_name").notNull(),
  brand: text("brand"),
  servingSize: real("serving_size").notNull().default(100),
  servingSizeUnit: text("serving_size_unit").notNull().default('gram'),
  servingQuantity: real("serving_quantity").notNull().default(1),
  calories: integer("calories").notNull(),
  protein: real("protein").default(0),
  carbs: real("carbs").default(0),
  fat: real("fat").default(0),
  recipeId: integer("recipe_id").references(() => recipes.id, { onDelete: "set null" }), // optional link to recipe
  foodHistoryId: integer("food_history_id").references(() => userFoodHistory.id, { onDelete: "set null" }), // optional link to food history
  createdAt: timestamp("created_at").defaultNow(),
});

// User Meal Categories - customizable meal slots (Breakfast, Lunch, etc.)
export const userMealCategories = pgTable("user_meal_categories", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(), // 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Meal 1', etc.
  displayOrder: integer("display_order").notNull().default(0), // order to show in UI
  isDefault: boolean("is_default").default(false), // true for the 4 default categories
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Type exports for enhanced nutrition
export type MealLog = typeof mealLogs.$inferSelect;
export type InsertMealLog = typeof mealLogs.$inferInsert;
export type MealFoodEntry = typeof mealFoodEntries.$inferSelect;
export type InsertMealFoodEntry = typeof mealFoodEntries.$inferInsert;
export type UserFoodHistoryItem = typeof userFoodHistory.$inferSelect;
export type InsertUserFoodHistoryItem = typeof userFoodHistory.$inferInsert;
export type SavedMealTemplate = typeof savedMealTemplates.$inferSelect;
export type InsertSavedMealTemplate = typeof savedMealTemplates.$inferInsert;
export type SavedMealItem = typeof savedMealItems.$inferSelect;
export type InsertSavedMealItem = typeof savedMealItems.$inferInsert;
export type UserMealCategory = typeof userMealCategories.$inferSelect;
export type InsertUserMealCategory = typeof userMealCategories.$inferInsert;

// Insert schemas for enhanced nutrition
export const insertMealLogSchema = createInsertSchema(mealLogs).omit({ id: true, createdAt: true, updatedAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});
export const insertMealFoodEntrySchema = createInsertSchema(mealFoodEntries).omit({ id: true, createdAt: true });
export const insertUserFoodHistorySchema = createInsertSchema(userFoodHistory).omit({ id: true, createdAt: true, lastUsedAt: true });
export const insertSavedMealTemplateSchema = createInsertSchema(savedMealTemplates).omit({ id: true, createdAt: true, updatedAt: true });
export const insertSavedMealItemSchema = createInsertSchema(savedMealItems).omit({ id: true, createdAt: true });
export const insertUserMealCategorySchema = createInsertSchema(userMealCategories).omit({ id: true, createdAt: true, updatedAt: true });

// Type exports for nutrition (legacy)
export type NutritionGoal = typeof nutritionGoals.$inferSelect;
export type InsertNutritionGoal = typeof nutritionGoals.$inferInsert;
export type FoodLog = typeof foodLogs.$inferSelect;
export type InsertFoodLog = typeof foodLogs.$inferInsert;
export type Supplement = typeof supplements.$inferSelect;
export type InsertSupplement = typeof supplements.$inferInsert;
export type SupplementLog = typeof supplementLogs.$inferSelect;
export type InsertSupplementLog = typeof supplementLogs.$inferInsert;

// Insert schemas for nutrition (legacy)
export const insertNutritionGoalSchema = createInsertSchema(nutritionGoals).omit({ id: true, createdAt: true, updatedAt: true });
export const insertFoodLogSchema = createInsertSchema(foodLogs).omit({ id: true, createdAt: true, updatedAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});
export const insertSupplementSchema = createInsertSchema(supplements).omit({ id: true, createdAt: true, updatedAt: true });
export const insertSupplementLogSchema = createInsertSchema(supplementLogs).omit({ id: true, createdAt: true }).extend({
  date: z.string().or(z.date()).transform(val => typeof val === 'string' ? new Date(val) : val)
});

// Audio Sessions - "Coach Says" audio tracking
export const audioSessions = pgTable("audio_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  audioUrl: text("audio_url").notNull(),
  duration: integer("duration").notNull(), // seconds
  category: text("category").notNull(), // 'motivation', 'coaching', 'recovery'
  isPlayed: boolean("is_played").default(false),
  playedAt: timestamp("played_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Video Progress - track watch percentage for videos
export const videoProgress = pgTable("video_progress", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  videoId: integer("video_id").notNull().references(() => videos.id, { onDelete: "cascade" }),
  watchedPercentage: integer("watched_percentage").default(0), // 0-100
  lastWatchedAt: timestamp("last_watched_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Breath Sessions - daily breath work tracking
export const breathSessions = pgTable("breath_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  duration: integer("duration").notNull(), // seconds
  category: text("category").notNull(), // 'stress', 'focus', 'sleep', 'energy'
  scheduledDate: timestamp("scheduled_date"), // Date scheduled for (null = not scheduled)
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Daily Quotes
export const dailyQuotes = pgTable("daily_quotes", {
  id: serial("id").primaryKey(),
  quote: text("quote").notNull(),
  author: text("author"),
  category: text("category").notNull(), // 'motivation', 'mindset', 'recovery', 'performance'
  date: timestamp("date").notNull(), // Date the quote is for
  createdAt: timestamp("created_at").defaultNow(),
});

// Check-in Schedule - when users have scheduled check-ins
export const checkInSchedules = pgTable("check_in_schedules", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  dayOfWeek: text("day_of_week").notNull(), // 'monday', 'tuesday', etc.
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Scheduled Workouts - when users schedule individual or programme workouts for future dates
export const scheduledWorkouts = pgTable("scheduled_workouts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  workoutId: integer("workout_id").notNull(), // ID of the workout being scheduled
  workoutType: text("workout_type").notNull(), // 'individual' or 'programme'
  workoutName: text("workout_name").notNull(), // Store workout name for display
  scheduledDate: timestamp("scheduled_date").notNull(), // Date scheduled for
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Block-based workout types
export type WorkoutBlock = typeof workoutBlocks.$inferSelect;
export type InsertWorkoutBlock = typeof workoutBlocks.$inferInsert;

export type BlockExercise = typeof blockExercises.$inferSelect;
export type InsertBlockExercise = typeof blockExercises.$inferInsert;

// Insert schemas for blocks
export const insertWorkoutBlockSchema = createInsertSchema(workoutBlocks).omit({ id: true, createdAt: true });
export type InsertWorkoutBlockInput = z.infer<typeof insertWorkoutBlockSchema>;

export const insertBlockExerciseSchema = createInsertSchema(blockExercises).omit({ id: true, createdAt: true });
export type InsertBlockExerciseInput = z.infer<typeof insertBlockExerciseSchema>;

// Type exports
export type AudioSession = typeof audioSessions.$inferSelect;
export type InsertAudioSession = typeof audioSessions.$inferInsert;

export type VideoProgress = typeof videoProgress.$inferSelect;
export type InsertVideoProgress = typeof videoProgress.$inferInsert;

export type BreathSession = typeof breathSessions.$inferSelect;
export type InsertBreathSession = typeof breathSessions.$inferInsert;

export type DailyQuote = typeof dailyQuotes.$inferSelect;
export type InsertDailyQuote = typeof dailyQuotes.$inferInsert;

export type CheckInSchedule = typeof checkInSchedules.$inferSelect;
export type InsertCheckInSchedule = typeof checkInSchedules.$inferInsert;

export type ScheduledWorkout = typeof scheduledWorkouts.$inferSelect;
export type InsertScheduledWorkout = typeof scheduledWorkouts.$inferInsert;

// Insert schemas
export const insertAudioSessionSchema = createInsertSchema(audioSessions).omit({ id: true, createdAt: true });
export const insertVideoProgressSchema = createInsertSchema(videoProgress).omit({ id: true, createdAt: true, updatedAt: true });
export const insertBreathSessionSchema = createInsertSchema(breathSessions).omit({ id: true, createdAt: true });
export const insertDailyQuoteSchema = createInsertSchema(dailyQuotes).omit({ id: true, createdAt: true });
export const insertCheckInScheduleSchema = createInsertSchema(checkInSchedules).omit({ id: true, createdAt: true, updatedAt: true });
export const insertScheduledWorkoutSchema = createInsertSchema(scheduledWorkouts).omit({ id: true, createdAt: true, updatedAt: true });

// Workout Logs - tracks actual workout sessions performed by users
export const workoutLogs = pgTable("workout_logs", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  workoutId: integer("workout_id"),
  workoutType: text("workout_type").notNull(), // 'individual' or 'programme'
  workoutName: text("workout_name").notNull(),
  programmeId: integer("programme_id"),
  enrollmentId: integer("enrollment_id"), // Link to user's programme enrollment
  week: integer("week"), // Week number if from a programme
  day: integer("day"), // Day number if from a programme
  notes: text("notes"),
  startedAt: timestamp("started_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
  duration: integer("duration"), // in seconds
  status: text("status").notNull().default("in_progress"), // 'in_progress', 'completed', 'cancelled'
  createdAt: timestamp("created_at").defaultNow(),
  // Circuit workout fields
  workoutStyle: text("workout_style"), // 'regular', 'circuit', 'interval', 'video'
  intervalRounds: integer("interval_rounds"),
  intervalRestAfterRound: text("interval_rest_after_round"),
  // Post-workout rating and auto-calculated fields
  workoutRating: integer("workout_rating"), // 1-10 subjective difficulty rating
  autoCalculatedVolume: real("auto_calculated_volume"), // Total volume (weight x reps) in kg
  autoCalculatedTime: integer("auto_calculated_time"), // Total time under tension in seconds
  // AI post-workout review (one-shot, persisted so it doesn't regenerate on revisit)
  aiReviewText: text("ai_review_text"),
  aiReviewedAt: timestamp("ai_reviewed_at"),
  // Offline training: the device mints a session id before it has any server
  // row, and /api/workout-logs/sync upserts on it. Unique (partial index, see
  // startupMigrations) so a retried or duplicated push can never log the same
  // workout twice.
  clientSessionId: text("client_session_id"),
});

// Workout Exercise Logs - tracks each exercise performed in a workout session
export const workoutExerciseLogs = pgTable("workout_exercise_logs", {
  id: serial("id").primaryKey(),
  workoutLogId: integer("workout_log_id").notNull(),
  exerciseLibraryId: integer("exercise_library_id"),
  exerciseName: text("exercise_name").notNull(),
  blockType: text("block_type").default("single"), // 'single', 'superset', 'triset', 'circuit'
  blockGroupId: text("block_group_id"), // Groups exercises in the same superset/triset/circuit block
  section: text("section").default("main"), // 'warmup', 'main'
  position: integer("position").notNull().default(0),
  restPeriod: text("rest_period"),
  durationType: text("duration_type").default("text"), // 'text' (weight) or 'timer' (time)
  exerciseType: text("exercise_type").default("strength"), // 'general', 'endurance', 'strength', 'cardio', 'timed', 'timed_strength'
  kind: text("kind").default("exercise"), // 'exercise' or 'rest' - distinguishes rest blocks from exercises
  restDuration: integer("rest_duration"), // Duration in seconds for rest blocks
  targetDuration: text("target_duration"), // Duration for interval exercises
  targetReps: text("target_reps"), // Target reps for interval exercises
  createdAt: timestamp("created_at").defaultNow(),
});

// Workout Set Logs - tracks each set performed with actual reps, weight, time
export const workoutSetLogs = pgTable("workout_set_logs", {
  id: serial("id").primaryKey(),
  exerciseLogId: integer("exercise_log_id").notNull(),
  setNumber: integer("set_number").notNull(),
  targetReps: text("target_reps"), // From workout template (e.g., "8-12")
  actualReps: integer("actual_reps"),
  targetWeight: real("target_weight"), // Optional preset weight
  actualWeight: real("actual_weight"), // User's actual weight in kg
  targetDuration: text("target_duration"), // For timer exercises (e.g., "30 sec")
  actualDuration: text("actual_duration"), // User's actual duration (e.g., "30sec", "45sec")
  actualDurationMinutes: integer("actual_duration_minutes"),
  actualDurationSeconds: integer("actual_duration_seconds"),
  speed: real("speed"), // Cardio sets: machine speed (e.g. treadmill km/h)
  isCompleted: boolean("is_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  // Enhanced logging fields
  side: text("side").default("bilateral"), // 'left', 'right', 'bilateral' for unilateral exercises
  setDifficultyRating: text("set_difficulty_rating"), // 'easy', 'medium', 'hard' - one-tap rating
  painFlag: boolean("pain_flag").default(false), // Did user experience pain during this set?
  failureFlag: boolean("failure_flag").default(false), // Did user reach muscular failure?
});

// Exercise Snapshots - stores latest and best performance per user/exercise for quick access
export const exerciseSnapshots = pgTable("exercise_snapshots", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  exerciseLibraryId: integer("exercise_library_id").notNull(),
  // Last performance (most recent)
  lastReps: integer("last_reps"),
  lastWeight: real("last_weight"),
  lastTimeSeconds: integer("last_time_seconds"),
  lastPerformedAt: timestamp("last_performed_at"),
  // Personal bests
  bestReps: integer("best_reps"),
  bestWeight: real("best_weight"),
  bestVolume: real("best_volume"), // Best single set volume (weight x reps)
  bestTimeSeconds: integer("best_time_seconds"),
  // Frequency tracking
  totalSets: integer("total_sets").default(0),
  totalReps: integer("total_reps").default(0),
  totalVolume: real("total_volume").default(0), // Lifetime volume
  frequencyCount7Days: integer("frequency_count_7_days").default(0),
  frequencyCount30Days: integer("frequency_count_30_days").default(0),
  // Timestamps
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Workout log types
export type WorkoutLog = typeof workoutLogs.$inferSelect;
export type InsertWorkoutLog = typeof workoutLogs.$inferInsert;
export type WorkoutExerciseLog = typeof workoutExerciseLogs.$inferSelect;
export type InsertWorkoutExerciseLog = typeof workoutExerciseLogs.$inferInsert;
export type WorkoutSetLog = typeof workoutSetLogs.$inferSelect;
export type InsertWorkoutSetLog = typeof workoutSetLogs.$inferInsert;
export type ExerciseSnapshot = typeof exerciseSnapshots.$inferSelect;
export type InsertExerciseSnapshot = typeof exerciseSnapshots.$inferInsert;

export const insertWorkoutLogSchema = createInsertSchema(workoutLogs).omit({ id: true, createdAt: true });
export const insertWorkoutExerciseLogSchema = createInsertSchema(workoutExerciseLogs).omit({ id: true, createdAt: true });
export const insertWorkoutSetLogSchema = createInsertSchema(workoutSetLogs).omit({ id: true, createdAt: true });
export const insertExerciseSnapshotSchema = createInsertSchema(exerciseSnapshots).omit({ id: true, createdAt: true, updatedAt: true });

// =====================================================
// PROGRESS TRACKING TABLES
// =====================================================

// Bodyweight Entries - historical weight tracking
export const bodyweightEntries = pgTable("bodyweight_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  weight: real("weight").notNull(), // Weight in kg
  date: timestamp("date").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Body Measurements - tracking body circumferences
export const bodyMeasurements = pgTable("body_measurements", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  neck: real("neck"), // centerline measurements (no L/R)
  shoulders: real("shoulders"),
  chest: real("chest"),
  waist: real("waist"), // in cm
  hips: real("hips"),
  leftArm: real("left_arm"), // DEPRECATED: legacy column kept for prod compatibility
  rightArm: real("right_arm"), // DEPRECATED: legacy column kept for prod compatibility
  leftBicep: real("left_bicep"), // bilateral measurements
  rightBicep: real("right_bicep"),
  leftForearm: real("left_forearm"),
  rightForearm: real("right_forearm"),
  leftThigh: real("left_thigh"),
  rightThigh: real("right_thigh"),
  leftCalf: real("left_calf"),
  rightCalf: real("right_calf"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Progress Pictures - photo timeline (3 linked angles per set)
export const progressPictures = pgTable("progress_pictures", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  photoSetId: text("photo_set_id").notNull(), // Groups front/side/back photos together
  imageUrl: text("image_url").notNull(),
  category: text("category").default("front").notNull(), // 'front', 'side', 'back'
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Sleep Entries - sleep duration and quality tracking
export const sleepEntries = pgTable("sleep_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  quality: integer("quality"),
  bedTime: text("bed_time"),
  wakeTime: text("wake_time"),
  deepSleepMinutes: integer("deep_sleep_minutes"),
  lightSleepMinutes: integer("light_sleep_minutes"),
  remSleepMinutes: integer("rem_sleep_minutes"),
  awakeMinutes: integer("awake_minutes"),
  sleepScore: integer("sleep_score"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Step Entries - daily step count
export const stepEntries = pgTable("step_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  steps: integer("steps").notNull(),
  distance: real("distance"), // Optional: distance in km
  activeMinutes: integer("active_minutes"), // Optional
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Stress/Burnout Entries - weekly stress and mood tracking
export const stressEntries = pgTable("stress_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  stressScore: integer("stress_score").notNull(), // 1-10 scale (1=low stress, 10=high stress)
  mood: text("mood"), // 'great', 'good', 'okay', 'poor', 'bad'
  energyLevel: integer("energy_level"), // 1-10
  recoveryScore: integer("recovery_score"), // 1-10 (how recovered do they feel?)
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Body Fat Percentage tracking
export const bodyFatEntries = pgTable("body_fat_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  percentage: real("percentage").notNull(), // Body fat percentage
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Resting Heart Rate tracking
export const restingHREntries = pgTable("resting_hr_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  bpm: integer("bpm").notNull(), // Beats per minute
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Blood Pressure tracking
export const bloodPressureEntries = pgTable("blood_pressure_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  systolic: integer("systolic").notNull(), // Top number (mmHg)
  diastolic: integer("diastolic").notNull(), // Bottom number (mmHg)
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Lean Body Mass tracking
export const leanBodyMassEntries = pgTable("lean_body_mass_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  mass: real("mass").notNull(), // Lean body mass in kg
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Caloric Intake tracking
export const caloricIntakeEntries = pgTable("caloric_intake_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  calories: integer("calories").notNull(), // Total calories consumed
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Caloric Burn tracking
export const caloricBurnEntries = pgTable("caloric_burn_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  calories: integer("calories").notNull(), // Total calories burned
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Exercise Minutes tracking
export const exerciseMinutesEntries = pgTable("exercise_minutes_entries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  date: timestamp("date").notNull(),
  minutes: integer("minutes").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Progress tracking types
export type BodyweightEntry = typeof bodyweightEntries.$inferSelect;
export type InsertBodyweightEntry = typeof bodyweightEntries.$inferInsert;
export type BodyMeasurement = typeof bodyMeasurements.$inferSelect;
export type InsertBodyMeasurement = typeof bodyMeasurements.$inferInsert;
export type ProgressPicture = typeof progressPictures.$inferSelect;
export type InsertProgressPicture = typeof progressPictures.$inferInsert;
export type SleepEntry = typeof sleepEntries.$inferSelect;
export type InsertSleepEntry = typeof sleepEntries.$inferInsert;
export type StepEntry = typeof stepEntries.$inferSelect;
export type InsertStepEntry = typeof stepEntries.$inferInsert;
export type StressEntry = typeof stressEntries.$inferSelect;
export type InsertStressEntry = typeof stressEntries.$inferInsert;
export type BodyFatEntry = typeof bodyFatEntries.$inferSelect;
export type InsertBodyFatEntry = typeof bodyFatEntries.$inferInsert;
export type RestingHREntry = typeof restingHREntries.$inferSelect;
export type InsertRestingHREntry = typeof restingHREntries.$inferInsert;
export type BloodPressureEntry = typeof bloodPressureEntries.$inferSelect;
export type InsertBloodPressureEntry = typeof bloodPressureEntries.$inferInsert;
export type LeanBodyMassEntry = typeof leanBodyMassEntries.$inferSelect;
export type InsertLeanBodyMassEntry = typeof leanBodyMassEntries.$inferInsert;
export type CaloricIntakeEntry = typeof caloricIntakeEntries.$inferSelect;
export type InsertCaloricIntakeEntry = typeof caloricIntakeEntries.$inferInsert;
export type CaloricBurnEntry = typeof caloricBurnEntries.$inferSelect;
export type InsertCaloricBurnEntry = typeof caloricBurnEntries.$inferInsert;
export type ExerciseMinutesEntry = typeof exerciseMinutesEntries.$inferSelect;
export type InsertExerciseMinutesEntry = typeof exerciseMinutesEntries.$inferInsert;

// Unified display types: manual entry merged with wearable data at read time.
// source tells the frontend whether the value came from a wearable or was self-logged.
export type SleepEntryWithSource = SleepEntry & { source: "wearable" | "manual" };
export type StepEntryWithSource = StepEntry & { source: "wearable" | "manual" };
export type RestingHREntryWithSource = RestingHREntry & { source: "wearable" | "manual" };
export type ExerciseMinutesEntryWithSource = ExerciseMinutesEntry & { source: "wearable" | "manual" };

export const insertBodyweightEntrySchema = createInsertSchema(bodyweightEntries).omit({ id: true, createdAt: true });
export const insertBodyMeasurementSchema = createInsertSchema(bodyMeasurements).omit({ id: true, createdAt: true });
export const insertProgressPictureSchema = createInsertSchema(progressPictures).omit({ id: true, createdAt: true });
export const insertSleepEntrySchema = createInsertSchema(sleepEntries).omit({ id: true, createdAt: true });
export const insertStepEntrySchema = createInsertSchema(stepEntries).omit({ id: true, createdAt: true });
export const insertStressEntrySchema = createInsertSchema(stressEntries).omit({ id: true, createdAt: true });
export const insertBodyFatEntrySchema = createInsertSchema(bodyFatEntries).omit({ id: true, createdAt: true });
export const insertRestingHREntrySchema = createInsertSchema(restingHREntries).omit({ id: true, createdAt: true });
export const insertBloodPressureEntrySchema = createInsertSchema(bloodPressureEntries).omit({ id: true, createdAt: true });
export const insertLeanBodyMassEntrySchema = createInsertSchema(leanBodyMassEntries).omit({ id: true, createdAt: true });
export const insertCaloricIntakeEntrySchema = createInsertSchema(caloricIntakeEntries).omit({ id: true, createdAt: true });
export const insertCaloricBurnEntrySchema = createInsertSchema(caloricBurnEntries).omit({ id: true, createdAt: true });
export const insertExerciseMinutesEntrySchema = createInsertSchema(exerciseMinutesEntries).omit({ id: true, createdAt: true });

// ============================================
// BREATH WORK TABLES
// ============================================

// Breath Techniques - pre-seeded with 12 techniques
export const breathTechniques = pgTable("breath_techniques", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  benefits: text("benefits").array(),
  category: text("category").notNull(), // 'relaxation', 'energy', 'focus', 'recovery', 'performance'
  difficulty: text("difficulty").notNull(), // 'beginner', 'intermediate', 'advanced'
  defaultDurationMinutes: integer("default_duration_minutes").notNull().default(5),
  inhaleSeconds: integer("inhale_seconds").notNull(),
  holdAfterInhaleSeconds: integer("hold_after_inhale_seconds").notNull().default(0),
  exhaleSeconds: integer("exhale_seconds").notNull(),
  holdAfterExhaleSeconds: integer("hold_after_exhale_seconds").notNull().default(0),
  defaultRounds: integer("default_rounds").notNull().default(4),
  instructions: text("instructions").array(),
  tips: text("tips").array(),
  iconName: text("icon_name"), // lucide icon name
  gradientColors: text("gradient_colors").array(), // [inhale start, inhale end, exhale start, exhale end]
  muxPlaybackId: text("mux_playback_id"),
  videoUrl: text("video_url"), // DEPRECATED: legacy column kept for prod compatibility
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Breath Work Session Logs - track user completed breathing sessions
export const breathWorkSessionLogs = pgTable("breath_work_session_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  techniqueId: integer("technique_id").references(() => breathTechniques.id, { onDelete: "set null" }),
  routineId: integer("routine_id"), // references custom routine if used
  durationSeconds: integer("duration_seconds").notNull(),
  roundsCompleted: integer("rounds_completed").notNull(),
  completedAt: timestamp("completed_at").notNull(),
  notes: text("notes"),
  mood: text("mood"), // 'calm', 'energized', 'focused', 'relaxed', 'neutral'
  createdAt: timestamp("created_at").defaultNow(),
});

// Custom Breath Routines - user-created breathing routines
export const customBreathRoutines = pgTable("custom_breath_routines", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  totalDurationMinutes: integer("total_duration_minutes").notNull(),
  isPublic: boolean("is_public").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Breath Routine Phases - individual phases within a custom routine
export const breathRoutinePhases = pgTable("breath_routine_phases", {
  id: serial("id").primaryKey(),
  routineId: integer("routine_id").notNull().references(() => customBreathRoutines.id, { onDelete: "cascade" }),
  phaseName: text("phase_name").notNull(),
  inhaleSeconds: integer("inhale_seconds").notNull(),
  holdAfterInhaleSeconds: integer("hold_after_inhale_seconds").notNull().default(0),
  exhaleSeconds: integer("exhale_seconds").notNull(),
  holdAfterExhaleSeconds: integer("hold_after_exhale_seconds").notNull().default(0),
  rounds: integer("rounds").notNull(),
  restBetweenRoundsSeconds: integer("rest_between_rounds_seconds").notNull().default(0),
  position: integer("position").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Breath Favourites - bookmarked techniques
export const breathFavourites = pgTable("breath_favourites", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  techniqueId: integer("technique_id").notNull().references(() => breathTechniques.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Breath Work Types
export type BreathTechnique = typeof breathTechniques.$inferSelect;
export type InsertBreathTechnique = typeof breathTechniques.$inferInsert;
export type BreathWorkSessionLog = typeof breathWorkSessionLogs.$inferSelect;
export type InsertBreathWorkSessionLog = typeof breathWorkSessionLogs.$inferInsert;
export type CustomBreathRoutine = typeof customBreathRoutines.$inferSelect;
export type InsertCustomBreathRoutine = typeof customBreathRoutines.$inferInsert;
export type BreathRoutinePhase = typeof breathRoutinePhases.$inferSelect;
export type InsertBreathRoutinePhase = typeof breathRoutinePhases.$inferInsert;
export type BreathFavourite = typeof breathFavourites.$inferSelect;
export type InsertBreathFavourite = typeof breathFavourites.$inferInsert;

// Breath Work Insert Schemas
export const insertBreathTechniqueSchema = createInsertSchema(breathTechniques).omit({ id: true, createdAt: true });
export const insertBreathWorkSessionLogSchema = createInsertSchema(breathWorkSessionLogs).omit({ id: true, createdAt: true });
export const insertCustomBreathRoutineSchema = createInsertSchema(customBreathRoutines).omit({ id: true, createdAt: true, updatedAt: true });
export const insertBreathRoutinePhaseSchema = createInsertSchema(breathRoutinePhases).omit({ id: true, createdAt: true });
export const insertBreathFavouriteSchema = createInsertSchema(breathFavourites).omit({ id: true, createdAt: true });

// ============================================
// MEDITATION & GRATITUDE TABLES
// ============================================

export const meditationSessionLogs = pgTable("meditation_session_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  meditationTitle: text("meditation_title").notNull(),
  category: text("category").notNull(),
  durationSeconds: integer("duration_seconds").notNull(),
  completedAt: timestamp("completed_at").defaultNow(),
});

export const gratitudeEntries = pgTable("gratitude_entries", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  prompt: text("prompt"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type MeditationSessionLog = typeof meditationSessionLogs.$inferSelect;
export type InsertMeditationSessionLog = typeof meditationSessionLogs.$inferInsert;
export type GratitudeEntry = typeof gratitudeEntries.$inferSelect;
export type InsertGratitudeEntry = typeof gratitudeEntries.$inferInsert;

export const insertMeditationSessionLogSchema = createInsertSchema(meditationSessionLogs).omit({ id: true, completedAt: true });
export const insertGratitudeEntrySchema = createInsertSchema(gratitudeEntries).omit({ id: true, createdAt: true });

// ============================================
// MEAL PLAN TABLES
// ============================================

// Meal slot type: { type: 'breakfast'|'main'|'snack', sides?: 0|1|2 }
// For 'main' type meals, sides indicates how many side dishes (0-2)
export const mealPlans = pgTable("meal_plans", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  caloriesPerDay: integer("calories_per_day").notNull(),
  macroSplit: text("macro_split").notNull(), // 'balanced', 'low_carb', 'low_fat', 'high_protein'
  mealsPerDay: integer("meals_per_day").notNull().default(4), // 2-5 meals (legacy, derived from mealSlots.length)
  mealSlots: jsonb("meal_slots").$type<{ type: string; sides?: number }[]>(), // Array of meal slot configurations
  dietaryPreference: text("dietary_preference").notNull().default("no_preference"), // 'no_preference', 'vegan', 'vegetarian', 'pescatarian', 'paleo'
  excludedIngredients: text("excluded_ingredients").array(), // ['fish', 'shellfish', 'soy', 'dairy', etc.]
  maxPrepTime: integer("max_prep_time"), // optional cap in minutes; null = no preference
  aiGenerated: boolean("ai_generated").notNull().default(false),
  useAi: boolean("use_ai").notNull().default(true),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Meal Plan Days - each day in the 3-day plan
export const mealPlanDays = pgTable("meal_plan_days", {
  id: serial("id").primaryKey(),
  mealPlanId: integer("meal_plan_id").notNull().references(() => mealPlans.id, { onDelete: "cascade" }),
  dayIndex: integer("day_index").notNull(), // 1, 2, or 3
  totalCalories: integer("total_calories").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Meal Plan Meals - individual meals assigned to each day
export const mealPlanMeals = pgTable("meal_plan_meals", {
  id: serial("id").primaryKey(),
  mealPlanDayId: integer("meal_plan_day_id").notNull().references(() => mealPlanDays.id, { onDelete: "cascade" }),
  mealType: text("meal_type").notNull(), // 'breakfast', 'lunch', 'dinner', 'snack'
  recipeId: integer("recipe_id").notNull().references(() => recipes.id, { onDelete: "cascade" }),
  calories: integer("calories").notNull(),
  protein: real("protein").notNull(),
  carbs: real("carbs").notNull(),
  fat: real("fat").notNull(),
  ateToday: boolean("ate_today").notNull().default(false),
  ateTodayDate: timestamp("ate_today_date"),
  position: integer("position").notNull().default(0), // for ordering within day
  locked: boolean("locked").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Meal Plan Types
export type MealPlan = typeof mealPlans.$inferSelect;
export type InsertMealPlan = typeof mealPlans.$inferInsert;
export type MealPlanDay = typeof mealPlanDays.$inferSelect;
export type InsertMealPlanDay = typeof mealPlanDays.$inferInsert;
export type MealPlanMeal = typeof mealPlanMeals.$inferSelect;
export type InsertMealPlanMeal = typeof mealPlanMeals.$inferInsert;

// Meal Plan Insert Schemas
export const insertMealPlanSchema = createInsertSchema(mealPlans).omit({ id: true, createdAt: true, updatedAt: true });
export const insertMealPlanDaySchema = createInsertSchema(mealPlanDays).omit({ id: true, createdAt: true });
export const insertMealPlanMealSchema = createInsertSchema(mealPlanMeals).omit({ id: true, createdAt: true });

// Shopping list - aggregated ingredients for a meal plan
export type ShoppingListItem = {
  name: string;
  quantity?: string; // human-readable e.g. "2 cups", "300g"
  // Meal-grouping fields (preferred). Items without these fall into "Extras".
  mealPlanMealId?: number; // which meal in the plan this ingredient belongs to
  recipeId?: number;       // recipe the ingredient came from
  dayIndex?: number;       // 1-based day for sorting
  mealType?: string;       // 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'main' | 'side'
  recipeTitle?: string;    // recipe title for display
  // Legacy fields (kept for back-compat with old lists; new code should not rely on them)
  section?: string;        // 'produce' | 'protein' | ... (legacy food-type grouping)
  recipeIds?: number[];    // recipe ids that contributed to this item (legacy aggregated)
  // True for items the user added by hand (so rebuilds keep them; generated items are replaced).
  manual?: boolean;
  checked: boolean;
};

export const shoppingLists = pgTable("shopping_lists", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  mealPlanId: integer("meal_plan_id").notNull().references(() => mealPlans.id, { onDelete: "cascade" }),
  items: jsonb("items").$type<ShoppingListItem[]>().notNull().default([]),
  aiGenerated: boolean("ai_generated").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type ShoppingList = typeof shoppingLists.$inferSelect;
export type InsertShoppingList = typeof shoppingLists.$inferInsert;
export const insertShoppingListSchema = createInsertSchema(shoppingLists).omit({ id: true, createdAt: true, updatedAt: true });

// ============================================
// WORKDAY ENGINE TABLES
// ============================================

// Working Positions Library - admin managed
export const workdayPositions = pgTable("workday_positions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // 'Seated', 'Standing', 'Kneeling', etc.
  description: text("description").notNull(), // When to use this position
  imageUrl: text("image_url"), // Visual representation
  setupCues: text("setup_cues").array(), // Key setup cues
  positionType: text("position_type").notNull().default('seated'), // 'seated' | 'standing' | 'alternative'
  minDuration: integer("min_duration").default(30), // DEPRECATED: legacy column kept for prod compatibility
  maxDuration: integer("max_duration").default(90), // DEPRECATED: legacy column kept for prod compatibility
  orderIndex: integer("order_index").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Desk Micro-Resets - admin managed movement library
export const workdayMicroResets = pgTable("workday_micro_resets", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  targetArea: text("target_area").notNull(), // 'neck', 'upper_back', 'lower_back', 'hips', 'wrists'
  exerciseType: text("exercise_type").notNull().default("timed"), // 'timed' (seconds) or 'reps' (count)
  duration: integer("duration").notNull().default(60), // Suggested default value (seconds if timed, count if reps); user can adjust
  steps: text("steps").array(), // Movement steps/instructions
  imageUrl: text("image_url"),
  muxPlaybackId: text("mux_playback_id"),
  videoUrl: text("video_url"), // DEPRECATED: legacy column kept for prod compatibility
  orderIndex: integer("order_index").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Desk Aches & Fixes - admin managed guidance
export const workdayAchesFixes = pgTable("workday_aches_fixes", {
  id: serial("id").primaryKey(),
  issueType: text("issue_type").notNull(), // 'lower_back', 'neck', 'shoulder', 'wrist', 'hip'
  title: text("title").notNull(), // e.g., 'Lower Back Stiffness'
  description: text("description").notNull(),
  contributors: text("contributors").array(), // Likely desk-related contributors
  setupFactors: text("setup_factors").array(), // Setup factors that may help
  positionChanges: text("position_changes").array(), // Position changes that may help
  movementOptions: text("movement_options").array(), // Movement-based options
  imageUrl: text("image_url"),
  orderIndex: integer("order_index").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Desk Setup Tips - editable feedback messages for analysis
export const workdayDeskTips = pgTable("workday_desk_tips", {
  id: serial("id").primaryKey(),
  issueCode: text("issue_code").notNull().unique(), // e.g., 'monitor_low', 'shoulder_elevated', 'hip_angle_tight'
  title: text("title").notNull(), // Short issue title
  feedbackMessage: text("feedback_message").notNull(), // The feedback shown to users
  recommendation: text("recommendation"), // Additional recommendation
  priority: integer("priority").default(1), // 1=high, 2=medium, 3=low
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Workday Schedule Block (shared between mobile and web)
export const scheduleBlockSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(["position", "movement_break"]),
  positionId: z.string().min(1).nullable(),
  durationMinutes: z.number().int().min(5).max(240),
  label: z.string().max(80).nullable(),
}).superRefine((block, ctx) => {
  if (block.type === "position" && block.positionId === null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["positionId"],
      message: "positionId is required when type is 'position'",
    });
  }
  if (block.type === "movement_break" && block.positionId !== null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["positionId"],
      message: "positionId must be null when type is 'movement_break'",
    });
  }
});
export type ScheduleBlock = z.infer<typeof scheduleBlockSchema>;

const WORKDAY_DAY_VALUES = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;
export const workdayDayEnum = z.enum(WORKDAY_DAY_VALUES);
export type WorkdayDay = z.infer<typeof workdayDayEnum>;

// User's Workday Engine Profile - stores preferences
export const workdayUserProfiles = pgTable("workday_user_profiles", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }).unique(),
  deskType: text("desk_type"), // 'fixed', 'sit_stand', 'laptop_only', 'external_monitor', 'dual_monitor'
  preferredPositions: text("preferred_positions").array(), // Array of position IDs in user's rotation list (managed on Working Positions page)
  activePositions: text("active_positions").array(), // Array of position IDs currently active in the rotation (managed on Rotation Planning page); subset of preferredPositions
  rotationInterval: integer("rotation_interval").default(60), // Minutes between position changes
  notificationsEnabled: boolean("notifications_enabled").default(false),
  workdayStart: text("workday_start"), // 'HH:MM' 24h
  workdayEnd: text("workday_end"), // 'HH:MM' 24h
  workdayDays: text("workday_days").array(), // subset of ['sun','mon','tue','wed','thu','fri','sat']
  scheduleBlocks: jsonb("schedule_blocks").$type<ScheduleBlock[] | null>().default(sql`null`),
  scheduleRepeats: integer("schedule_repeats"), // null = loop until workdayEnd; 1-10 = run schedule N times
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User's Desk Scans - history of desk setup analysis
export const workdayDeskScans = pgTable("workday_desk_scans", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  deskType: text("desk_type").notNull(),
  positionType: text("position_type").notNull(), // 'seated', 'standing', 'alternative'
  imageUrl: text("image_url"), // Captured image
  observations: text("observations").array(), // Key observations/feedback
  score: integer("score"), // 1-10 ergonomic score
  analysis: jsonb("analysis"), // Full structured AI analysis (issues w/ coordinates + confidence, summary, priorityFixes)
  scanDate: timestamp("scan_date").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Workday Engine Types
export type WorkdayPosition = typeof workdayPositions.$inferSelect;
export type InsertWorkdayPosition = typeof workdayPositions.$inferInsert;
export type WorkdayMicroReset = typeof workdayMicroResets.$inferSelect;
export type InsertWorkdayMicroReset = typeof workdayMicroResets.$inferInsert;
export type WorkdayAchesFix = typeof workdayAchesFixes.$inferSelect;
export type InsertWorkdayAchesFix = typeof workdayAchesFixes.$inferInsert;
export type WorkdayDeskTip = typeof workdayDeskTips.$inferSelect;
export type InsertWorkdayDeskTip = typeof workdayDeskTips.$inferInsert;
export type WorkdayUserProfile = typeof workdayUserProfiles.$inferSelect;
export type InsertWorkdayUserProfile = typeof workdayUserProfiles.$inferInsert;
export type WorkdayDeskScan = typeof workdayDeskScans.$inferSelect;
export type InsertWorkdayDeskScan = typeof workdayDeskScans.$inferInsert;

// Workday Engine Insert Schemas
export const insertWorkdayPositionSchema = createInsertSchema(workdayPositions).omit({ id: true, createdAt: true, updatedAt: true });
export const insertWorkdayMicroResetSchema = createInsertSchema(workdayMicroResets).omit({ id: true, createdAt: true, updatedAt: true });
export const insertWorkdayAchesFixSchema = createInsertSchema(workdayAchesFixes).omit({ id: true, createdAt: true, updatedAt: true });
export const insertWorkdayDeskTipSchema = createInsertSchema(workdayDeskTips).omit({ id: true, createdAt: true, updatedAt: true });
const HHMM_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;
export const insertWorkdayUserProfileSchema = createInsertSchema(workdayUserProfiles, {
  workdayStart: z.string().regex(HHMM_REGEX, "workdayStart must be HH:MM (24h)").optional().nullable(),
  workdayEnd: z.string().regex(HHMM_REGEX, "workdayEnd must be HH:MM (24h)").optional().nullable(),
  workdayDays: z.array(workdayDayEnum)
    .max(7)
    .refine((arr) => new Set(arr).size === arr.length, { message: "workdayDays must not contain duplicates" })
    .optional()
    .nullable(),
  scheduleBlocks: z.array(scheduleBlockSchema).max(50).optional().nullable(),
  scheduleRepeats: z.number().int().min(1).max(10).optional().nullable(),
})
  .omit({ id: true, createdAt: true, updatedAt: true })
  .superRefine((profile, ctx) => {
    if (profile.workdayStart && profile.workdayEnd && !(profile.workdayStart < profile.workdayEnd)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["workdayEnd"],
        message: "workdayEnd must be after workdayStart (no wrap-around)",
      });
    }
  });
export const insertWorkdayDeskScanSchema = createInsertSchema(workdayDeskScans).omit({ id: true, createdAt: true });

// Per-user action items generated from a desk scan ("Add to my plan")
export const userDeskFixTasks = pgTable("user_desk_fix_tasks", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  scanId: integer("scan_id").references(() => workdayDeskScans.id, { onDelete: "set null" }),
  category: text("category").notNull(),
  observation: text("observation").notNull(),
  recommendation: text("recommendation").notNull(),
  status: text("status").notNull().default("todo"), // 'todo' | 'done'
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export type UserDeskFixTask = typeof userDeskFixTasks.$inferSelect;
export type InsertUserDeskFixTask = typeof userDeskFixTasks.$inferInsert;
export const insertUserDeskFixTaskSchema = createInsertSchema(userDeskFixTasks).omit({ id: true, createdAt: true, completedAt: true });

// AI Coaching Settings - admin-configurable prompts for AI features
export const aiCoachingSettings = pgTable("ai_coaching_settings", {
  id: serial("id").primaryKey(),
  feature: text("feature").notNull().unique(),
  provider: text("provider").default("anthropic"),
  model: text("model").default("claude-sonnet-4-5"),
  coachingVoice: text("coaching_voice"),
  customGuidelines: text("custom_guidelines"),
  priorityFactors: text("priority_factors").array(),
  brandRecommendations: text("brand_recommendations"),
  coachingRules: text("coaching_rules"),
  thingsToNeverDo: text("things_to_never_do"),
  responseStyle: text("response_style"),
  featureContext: text("feature_context"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type AiCoachingSetting = typeof aiCoachingSettings.$inferSelect;
export type InsertAiCoachingSetting = typeof aiCoachingSettings.$inferInsert;
export const insertAiCoachingSettingSchema = createInsertSchema(aiCoachingSettings).omit({ id: true, createdAt: true, updatedAt: true });

// Badges and Milestones System
export const badges = pgTable("badges", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // 'workout', 'supplement', 'breathwork', 'checkin', 'hydration', 'nutrition', 'streak'
  tier: text("tier").notNull().default("bronze"), // 'bronze', 'silver', 'gold', 'platinum'
  icon: text("icon").notNull(), // Emoji or icon identifier
  requirement: text("requirement").notNull(), // JSON string with criteria e.g. {"type": "count", "target": 10, "metric": "workouts"}
  collection: varchar("collection").notNull().default("current"), // 'current' (active gamified set) or 'legacy' (pre-engagement-foundation)
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userBadges = pgTable("user_badges", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  badgeId: integer("badge_id").notNull().references(() => badges.id, { onDelete: "cascade" }),
  earnedAt: timestamp("earned_at").defaultNow(),
  notified: boolean("notified").default(false), // Whether user has seen the notification
});

export type Badge = typeof badges.$inferSelect;
export type InsertBadge = typeof badges.$inferInsert;
export const insertBadgeSchema = createInsertSchema(badges).omit({ id: true, createdAt: true });

export type UserBadge = typeof userBadges.$inferSelect;
export type InsertUserBadge = typeof userBadges.$inferInsert;
export const insertUserBadgeSchema = createInsertSchema(userBadges).omit({ id: true, earnedAt: true });

// AI Feedback - thumbs up/down on AI responses across all features
export const aiFeedback = pgTable("ai_feedback", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  feature: text("feature").notNull(), // "recovery_coach", "coach_chat", "desk_analyzer"
  rating: text("rating").notNull(), // "positive" or "negative"
  aiMessage: text("ai_message").notNull(),
  userMessage: text("user_message"),
  context: jsonb("context"), // additional context like assessment data, outcome ID, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export type AiFeedback = typeof aiFeedback.$inferSelect;
export type InsertAiFeedback = typeof aiFeedback.$inferInsert;
export const insertAiFeedbackSchema = createInsertSchema(aiFeedback).omit({ id: true, createdAt: true });

// Coach conversation history
export const coachConversations = pgTable("coach_conversations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  messages: jsonb("messages").notNull(), // Array of {role, content}
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type CoachConversation = typeof coachConversations.$inferSelect;
export type InsertCoachConversation = typeof coachConversations.$inferInsert;

// Coach recommendations — one row per card the coach shows in chat, with
// tap-through recorded in tapped_at. Originally education-only ('video' |
// 'path'); now universal: item_type is any recommendation domain key
// ('video', 'path', 'micro_reset', 'position', 'ache_fix', 'programme',
// 'action', ...). item_id holds numeric ids; item_key holds slug/action keys
// (one of the two is set). route stores the resolved deep link so analytics
// never need per-domain joins. Feeds engagement reporting and the
// gamification system (points for acting on recommended content).
export const coachRecommendations = pgTable("coach_recommendations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  itemType: text("item_type").notNull(), // recommendation domain key
  itemId: integer("item_id"), // numeric content id (null for slug/action recs)
  itemKey: text("item_key"), // slug or action key (null for numeric recs)
  route: text("route"), // resolved deep-link route shown to the user
  source: text("source").notNull().default("chat"), // 'chat' now; 'briefing' etc. later
  shownAt: timestamp("shown_at").defaultNow(),
  tappedAt: timestamp("tapped_at"),
});

export type CoachRecommendationRow = typeof coachRecommendations.$inferSelect;
export type InsertCoachRecommendationRow = typeof coachRecommendations.$inferInsert;

// Proactive coach briefings (morning + evening)
export const coachBriefings = pgTable("coach_briefings", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  briefingDate: text("briefing_date").notNull(), // ISO yyyy-mm-dd, in user's local day
  type: text("type").notNull(), // 'morning' | 'evening'
  content: jsonb("content").notNull(), // { summary, focus, nudges[], tomorrow? }
  contextSnapshot: jsonb("context_snapshot"), // small snapshot of inputs used (burnout, sleep, etc.)
  source: text("source").notNull().default("ai"), // 'ai' | 'fallback'
  readAt: timestamp("read_at"),
  dismissedAt: timestamp("dismissed_at"),
  conversationId: integer("conversation_id"),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  uniqueIndex("coach_briefings_user_date_type_idx").on(t.userId, t.briefingDate, t.type),
  index("coach_briefings_user_created_idx").on(t.userId, t.createdAt),
]);

export type CoachBriefing = typeof coachBriefings.$inferSelect;
export type InsertCoachBriefing = typeof coachBriefings.$inferInsert;
export const insertCoachBriefingSchema = createInsertSchema(coachBriefings).omit({ id: true, createdAt: true });

// Per-user persistent coach memory (preferences, contraindications, things tried)
export const coachMemory = pgTable("coach_memory", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  key: text("key").notNull(), // short slug e.g. "preferred_training_time"
  value: text("value").notNull(), // human-readable fact
  category: text("category").notNull().default("general"), // 'preference' | 'constraint' | 'tried' | 'goal' | 'general'
  source: text("source").notNull().default("chat"), // 'chat' | 'manual' | 'briefing'
  importance: integer("importance").notNull().default(3), // 1-5, top-N injection ranking
  updatedAt: timestamp("updated_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  uniqueIndex("coach_memory_user_key_idx").on(t.userId, t.key),
  index("coach_memory_user_updated_idx").on(t.userId, t.updatedAt),
]);

export type CoachMemory = typeof coachMemory.$inferSelect;
export type InsertCoachMemory = typeof coachMemory.$inferInsert;
export const insertCoachMemorySchema = createInsertSchema(coachMemory).omit({ id: true, createdAt: true, updatedAt: true });

// Coach access consent — a coach/admin requests read access to a coaching
// client's progress data; the client (role='client') grants or declines, and
// can revoke afterwards. Latest row per client wins.
// Statuses: 'pending' | 'granted' | 'denied' | 'revoked'.
export const coachAccessRequests = pgTable("coach_access_requests", {
  id: serial("id").primaryKey(),
  clientUserId: varchar("client_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  coachUserId: varchar("coach_user_id").references(() => users.id, { onDelete: "set null" }),
  status: text("status").notNull().default("pending"),
  requestedAt: timestamp("requested_at").defaultNow(),
  respondedAt: timestamp("responded_at"),
}, (t) => [
  index("coach_access_client_idx").on(t.clientUserId),
]);

export type CoachAccessRequest = typeof coachAccessRequests.$inferSelect;
export type InsertCoachAccessRequest = typeof coachAccessRequests.$inferInsert;
export const insertCoachAccessRequestSchema = createInsertSchema(coachAccessRequests).omit({ id: true, requestedAt: true, respondedAt: true });

// Recommendation feedback loop - tracks recommendation outcomes for AI learning
export const recommendationEvents = pgTable("recommendation_events", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  programId: integer("program_id").notNull().references(() => programs.id, { onDelete: "cascade" }),
  eventType: text("event_type").notNull(), // 'recommended', 'enrolled', 'skipped', 'abandoned', 'completed'
  source: text("source"), // 'rule_based', 'ai', 'manual_browse'
  intakeSnapshot: jsonb("intake_snapshot"), // user's training params at time of recommendation
  completionPercent: integer("completion_percent"), // 0-100, updated on abandon/complete
  weeksCompleted: integer("weeks_completed"),
  totalWeeks: integer("total_weeks"),
  enrollmentId: integer("enrollment_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type RecommendationEvent = typeof recommendationEvents.$inferSelect;
export type InsertRecommendationEvent = typeof recommendationEvents.$inferInsert;
export const insertRecommendationEventSchema = createInsertSchema(recommendationEvents).omit({ id: true, createdAt: true });

// Burnout Early Warning - daily computed scores
export const burnoutScores = pgTable("burnout_scores", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  score: integer("score").notNull(), // 0-100
  trajectory: text("trajectory").notNull(), // 'stable', 'rising', 'elevated', 'recovering'
  confidence: text("confidence").notNull(), // 'low', 'medium', 'high'
  topDrivers: jsonb("top_drivers").notNull(), // [{key, label, explanation, trend, weight}]
  rollingWindowDays: integer("rolling_window_days").notNull().default(30),
  computedDate: timestamp("computed_date").notNull(),
  checkInCount: integer("check_in_count").notNull().default(0),
  dataSourceCount: integer("data_source_count").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow(),
});

export type BurnoutScore = typeof burnoutScores.$inferSelect;
export type InsertBurnoutScore = typeof burnoutScores.$inferInsert;
export const insertBurnoutScoreSchema = createInsertSchema(burnoutScores).omit({ id: true, createdAt: true });

// Burnout settings - recovery mode and preferences
export const burnoutSettings = pgTable("burnout_settings", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  recoveryModeEnabled: boolean("recovery_mode_enabled").default(false),
  recoveryModeStartedAt: timestamp("recovery_mode_started_at"),
  recoveryModeExpiresAt: timestamp("recovery_mode_expires_at"),
  alertDismissedAt: timestamp("alert_dismissed_at"),
  // Tracks when the user has seen the exit report for the most recently
  // completed Recovery Mode. Compared against the most recent activation's
  // started/expires/deactivated timestamps to decide whether to show the
  // exit report on next app load.
  recoveryModeReportSeenAt: timestamp("recovery_mode_report_seen_at"),
  // When the user last dismissed an auto-suggestion banner. Used to suppress
  // the suggestion for 7 days so we don't nag.
  suggestionDismissedAt: timestamp("suggestion_dismissed_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type BurnoutSettings = typeof burnoutSettings.$inferSelect;
export type InsertBurnoutSettings = typeof burnoutSettings.$inferInsert;

// Permanent history of every Recovery Mode period. One row per activation.
// Populated on activation, completed (endedAt + endReason) on deactivation or
// expiry. Used to compute the exit report and to track patterns over time
// (how many activations, how long each lasted, did the score improve, etc.)
// without ever overwriting historical data.
export const recoveryModePeriods = pgTable("recovery_mode_periods", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  startedAt: timestamp("started_at").notNull(),
  scheduledEndAt: timestamp("scheduled_end_at").notNull(),
  endedAt: timestamp("ended_at"),
  endReason: varchar("end_reason"),
  scoreAtStart: integer("score_at_start"),
  tierAtStart: varchar("tier_at_start"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type RecoveryModePeriod = typeof recoveryModePeriods.$inferSelect;
export type InsertRecoveryModePeriod = typeof recoveryModePeriods.$inferInsert;

// ====================================================================
// USER PHYSIOLOGICAL BASELINES
// ====================================================================
// Rolling personal baselines for HRV, RHR, and sleep duration.
// Recomputed nightly by background job. Used by the burnout engine to score
// deviations from personal normal rather than absolute thresholds — because
// HRV/RHR/sleep needs are highly individual and absolute numbers are meaningless.
//
// Windows:
//   HRV          - 60-day rolling median (noisy day-to-day, needs longer to stabilise)
//   RHR          - 28-day rolling median (more stable, adapts faster to fitness changes)
//   Sleep duration - 28-day rolling median (habits shift, captures current pattern)
//
// Minimum 14 samples required before a baseline is considered calibrated and
// can contribute to the burnout score. Users still calibrating get the
// existing check-in-only experience plus a UI message about calibration progress.
export const userPhysiologicalBaselines = pgTable("user_physiological_baselines", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),

  // HRV baseline (60-day rolling median + standard deviation, in milliseconds)
  hrvBaselineMs: real("hrv_baseline_ms"),
  hrvStdDevMs: real("hrv_std_dev_ms"),
  hrvSampleCount: integer("hrv_sample_count").notNull().default(0),

  // Resting HR baseline (28-day rolling median + standard deviation, in bpm)
  rhrBaselineBpm: real("rhr_baseline_bpm"),
  rhrStdDevBpm: real("rhr_std_dev_bpm"),
  rhrSampleCount: integer("rhr_sample_count").notNull().default(0),

  // Sleep duration baseline (28-day rolling median + standard deviation, in minutes)
  sleepDurationBaselineMinutes: real("sleep_duration_baseline_minutes"),
  sleepDurationStdDevMinutes: real("sleep_duration_std_dev_minutes"),
  sleepDurationSampleCount: integer("sleep_duration_sample_count").notNull().default(0),

  // Steps baseline (28-day rolling median + standard deviation)
  stepsBaseline: real("steps_baseline"),
  stepsStdDev: real("steps_std_dev"),
  stepsSampleCount: integer("steps_sample_count").notNull().default(0),

  // Active minutes baseline (28-day rolling median + standard deviation)
  activeMinutesBaseline: real("active_minutes_baseline"),
  activeMinutesStdDev: real("active_minutes_std_dev"),
  activeMinutesSampleCount: integer("active_minutes_sample_count").notNull().default(0),

  // Calories burned baseline (28-day rolling median + standard deviation)
  caloriesBurnedBaseline: real("calories_burned_baseline"),
  caloriesBurnedStdDev: real("calories_burned_std_dev"),
  caloriesBurnedSampleCount: integer("calories_burned_sample_count").notNull().default(0),

  // Calibration state - gates whether physiological readiness contributes to score
  isCalibrated: boolean("is_calibrated").notNull().default(false),
  calibrationStartedAt: timestamp("calibration_started_at"),
  calibrationCompletedAt: timestamp("calibration_completed_at"),
  daysUntilCalibrated: integer("days_until_calibrated"),

  // Audit
  lastComputedAt: timestamp("last_computed_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => ({
  userIdx: uniqueIndex("user_physiological_baselines_user_idx").on(t.userId),
}));

export type UserPhysiologicalBaselines = typeof userPhysiologicalBaselines.$inferSelect;
export type InsertUserPhysiologicalBaselines = typeof userPhysiologicalBaselines.$inferInsert;
export const insertUserPhysiologicalBaselinesSchema = createInsertSchema(userPhysiologicalBaselines).omit({ id: true, createdAt: true, updatedAt: true });

// ====================================================================
// PHYSIOLOGICAL SNAPSHOTS
// ====================================================================
// The evidence foundation for the Early Warning system (revolutionary
// requirement #1: prove physiological warnings precede burnout tier changes
// more often than chance).
//
// Unlike burnoutCalibrationEvents (which records DISCRETE transition events),
// this table records a snapshot on EVERY burnout computation — including the
// quiet days when nothing changes. That is the whole point: to prove a warning
// PRECEDES a transition, we must have recorded the days before the transition,
// not just the transition itself.
//
// Written forward on every computation. Analysed backward later: for each tier
// transition, we look at the snapshots in the preceding days and ask whether
// warning signals were already present. Accumulates silently for weeks before
// it has enough paired data to compute predictive validity.
export const physiologicalSnapshots = pgTable("physiological_snapshots", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),

  // When this snapshot was taken (one per burnout computation)
  computedAt: timestamp("computed_at").notNull().defaultNow(),

  // Physiological deviation from personal baseline, in standard deviations.
  // hrvZ negative = HRV below baseline (bad). rhrZ positive = RHR above
  // baseline (bad). Null when the metric was unavailable or baseline
  // uncalibrated. Computed from the same EWMA + z-score method the burnout
  // engine uses internally.
  hrvZScore: real("hrv_z_score"),
  rhrZScore: real("rhr_z_score"),

  // Whether the baseline was calibrated at snapshot time. When false, z-scores
  // are not yet trustworthy and the row should be excluded from analysis.
  baselineCalibrated: boolean("baseline_calibrated").notNull().default(false),

  // Whether an early-warning condition was met at this snapshot, and which.
  // warningFlags e.g. ["hrv_suppressed", "rhr_elevated"]. Empty array when none.
  warningFired: boolean("warning_fired").notNull().default(false),
  warningFlags: jsonb("warning_flags").notNull().default(sql`'[]'::jsonb`),

  // The burnout state at snapshot time (the "before" picture for analysis).
  score: integer("score"),
  tier: text("tier"), // optimal | balanced | strained | overloaded | sustained_overload

  createdAt: timestamp("created_at").defaultNow(),
}, (t) => ({
  userComputedIdx: index("physiological_snapshots_user_computed_idx").on(t.userId, t.computedAt),
}));

export type PhysiologicalSnapshot = typeof physiologicalSnapshots.$inferSelect;
export type InsertPhysiologicalSnapshot = typeof physiologicalSnapshots.$inferInsert;
export const insertPhysiologicalSnapshotSchema = createInsertSchema(physiologicalSnapshots).omit({ id: true, createdAt: true });

// Weekly AI Check-in - generated weekly summary per user (idempotent per ISO week)
export const weeklyCheckins = pgTable("weekly_checkins", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  weekStart: timestamp("week_start").notNull(), // Monday 00:00 UTC of the ISO week
  payload: jsonb("payload").notNull(), // { summary: { wins, concerns, trajectory }, suggestions: [...], metrics: {...} }
  acceptedSuggestions: text("accepted_suggestions").array().notNull().default(sql`ARRAY[]::text[]`),
  dismissedSuggestions: text("dismissed_suggestions").array().notNull().default(sql`ARRAY[]::text[]`),
  pointsAwardedAt: timestamp("points_awarded_at"),
  generatedAt: timestamp("generated_at").defaultNow().notNull(),
});
// The unique constraint on (user_id, week_start) is created and maintained by
// `runSchemaSelfHealOnce` in server/startupMigrations.ts — it dedupes any
// existing rows before creating the index, which drizzle-kit cannot do on its
// own (db:push fails outright when duplicates exist). Keeping the constraint
// out of the schema declaration prevents drizzle-kit from trying to manage it.

export type WeeklyCheckin = typeof weeklyCheckins.$inferSelect;
export type InsertWeeklyCheckin = typeof weeklyCheckins.$inferInsert;
export const insertWeeklyCheckinSchema = createInsertSchema(weeklyCheckins).omit({ id: true, generatedAt: true });

// Health integration status - ready for mobile day-one
export const healthIntegrations = pgTable("health_integrations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: text("provider").notNull(), // 'apple_health', 'google_health'
  status: text("status").notNull().default("disconnected"), // 'disconnected', 'pending', 'connected'
  connectedAt: timestamp("connected_at"),
  lastSyncAt: timestamp("last_sync_at"),
  scopes: jsonb("scopes"), // requested data scopes
  createdAt: timestamp("created_at").defaultNow(),
});

export type HealthIntegration = typeof healthIntegrations.$inferSelect;
export type InsertHealthIntegration = typeof healthIntegrations.$inferInsert;

// Companies
export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  industry: varchar("industry"),
  planRate: varchar("plan_rate"),
  primaryContactEmail: varchar("primary_contact_email"),
  primaryContactName: varchar("primary_contact_name"),
  joinDate: timestamp("join_date").defaultNow(),
  desiredReportingDate: varchar("desired_reporting_date"),
  notes: text("notes"),
  status: varchar("status").notNull().default("active"),
  maxUsers: integer("max_users"),
  contractStartDate: timestamp("contract_start_date"),
  contractEndDate: timestamp("contract_end_date"),
  renewalDate: timestamp("renewal_date"),
  billingCycle: varchar("billing_cycle"),
  accountManagerName: varchar("account_manager_name"),
  accountManagerEmail: varchar("account_manager_email"),
  logoUrl: varchar("logo_url"),
  reportingCadence: varchar("reporting_cadence"),
  lastReportSentAt: timestamp("last_report_sent_at"),
  engagementAlertThreshold: integer("engagement_alert_threshold"),
  // Wellbeing contact button (Burnout Index -> Talk to Your Manager).
  // enabled=false is a kill switch for a client whose legal team opts out,
  // independent of whether any contacts exist.
  wellbeingContactEnabled: boolean("wellbeing_contact_enabled").notNull().default(true),
  wellbeingButtonLabel: varchar("wellbeing_button_label"),
  wellbeingIntroText: text("wellbeing_intro_text"),
  // Company branding in the mobile app. When any of these are set, the app
  // swaps Meridian's colours and logo for the company's own. Colours are
  // 6-digit hex (#RRGGBB). logoUrl above is the logo.
  brandPrimaryColor: varchar("brand_primary_color"),
  brandSecondaryColor: varchar("brand_secondary_color"),
  brandBackgroundColor: varchar("brand_background_color"),
  brandWelcomeMessage: text("brand_welcome_message"),
  // Community: staff at this company can create challenges for colleagues.
  staffChallengesEnabled: boolean("staff_challenges_enabled").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

const brandHex = z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Colour must be a 6-digit hex like #1A2B3C").nullable().optional();

export const insertCompanySchema = createInsertSchema(companies)
  .omit({ id: true, createdAt: true, updatedAt: true })
  .extend({
    joinDate: z.coerce.date().nullable().optional(),
    contractStartDate: z.coerce.date().nullable().optional(),
    contractEndDate: z.coerce.date().nullable().optional(),
    renewalDate: z.coerce.date().nullable().optional(),
    brandPrimaryColor: brandHex,
    brandSecondaryColor: brandHex,
    brandBackgroundColor: brandHex,
  });
export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type Company = typeof companies.$inferSelect;

// Company Departments
export const departments = pgTable("departments", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDepartmentSchema = createInsertSchema(departments).omit({ id: true, createdAt: true });
export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;
export type Department = typeof departments.$inferSelect;

// Company Invites (for bulk user onboarding)
export const companyInvites = pgTable("company_invites", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  email: varchar("email").notNull(),
  status: varchar("status").notNull().default("pending"),
  invitedAt: timestamp("invited_at").defaultNow(),
  acceptedAt: timestamp("accepted_at"),
});

export const insertCompanyInviteSchema = createInsertSchema(companyInvites).omit({ id: true, invitedAt: true, acceptedAt: true });
export type InsertCompanyInvite = z.infer<typeof insertCompanyInviteSchema>;
export type CompanyInvite = typeof companyInvites.$inferSelect;

// Usage Alerts
export const usageAlerts = pgTable("usage_alerts", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  type: varchar("type").notNull(),
  message: text("message"),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUsageAlertSchema = createInsertSchema(usageAlerts).omit({ id: true, createdAt: true });
export type InsertUsageAlert = z.infer<typeof insertUsageAlertSchema>;
export type UsageAlert = typeof usageAlerts.$inferSelect;

// Company Benefits
export const companyBenefits = pgTable("company_benefits", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  title: varchar("title").notNull(),
  description: text("description"),
  category: varchar("category").notNull(),
  link: varchar("link"),
  contactInfo: varchar("contact_info"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCompanyBenefitSchema = createInsertSchema(companyBenefits).omit({ id: true, createdAt: true });
export type InsertCompanyBenefit = z.infer<typeof insertCompanyBenefitSchema>;
export type CompanyBenefit = typeof companyBenefits.$inferSelect;

// Company Wellbeing Contacts - the people an employee can ask to check in with
// them from Burnout Index -> Talk to Your Manager. Deliberately SEPARATE from
// companies.primaryContactEmail / accountManagerEmail, which are the billing and
// account contacts and are the wrong people to email about someone's wellbeing.
export const companyWellbeingContacts = pgTable("company_wellbeing_contacts", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  role: varchar("role"),
  email: varchar("email").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tester feedback prompts (day 7 / day 21 / review) and their push nudges.
// One row per event: 'notified' (push sent), 'dismissed', 'answered'.
// Spec: claude/tester-feedback-prompts-spec-08oct.md
export const testerPromptEvents = pgTable("tester_prompt_events", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  promptKey: varchar("prompt_key").notNull(),   // 'day7' | 'day21' | 'review'
  action: varchar("action").notNull(),          // 'notified' | 'dismissed' | 'answered'
  answers: jsonb("answers"),
  createdAt: timestamp("created_at").defaultNow(),
});
export type TesterPromptEvent = typeof testerPromptEvents.$inferSelect;

// Founding Five waitlist (website /#apply form). One row per sign-up; the
// Resend "Waitlist" segment mirrors it for broadcasts. Spec: claude/waitlist-endpoint-spec-10oct.md
export const waitlistSignups = pgTable("waitlist_signups", {
  id: serial("id").primaryKey(),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name"),
  email: varchar("email").notNull(),
  company: varchar("company").notNull(),
  role: varchar("role"),
  staffBand: varchar("staff_band"),   // 'under50' | '50-99' | '100-249' | '250plus'
  source: varchar("source"),          // 'website' (waitlist) | 'application' (applied from 13 Jan)
  appliedAt: timestamp("applied_at"), // set when they apply for a Founding Five place
  createdAt: timestamp("created_at").defaultNow(),
});
export type WaitlistSignup = typeof waitlistSignups.$inferSelect;

// Workforce Load Diagnostic: one row per user per period (calendar quarter).
// Spec: claude/load-diagnostic-baseline-spec-11oct.md
export const loadDiagnosticResponses = pgTable("load_diagnostic_responses", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  version: integer("version").notNull().default(1),
  periodKey: varchar("period_key").notNull(),   // e.g. '2026-Q4'
  answers: jsonb("answers").notNull(),           // { commute_time: '45_90', ... }
  completedAt: timestamp("completed_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
export type LoadDiagnosticResponse = typeof loadDiagnosticResponses.$inferSelect;

export const insertCompanyWellbeingContactSchema = createInsertSchema(companyWellbeingContacts)
  .omit({ id: true, createdAt: true, updatedAt: true });
export type InsertCompanyWellbeingContact = z.infer<typeof insertCompanyWellbeingContactSchema>;
export type CompanyWellbeingContact = typeof companyWellbeingContacts.$inferSelect;

// Wellbeing Contact Requests - audit log of "please check in with me" requests.
// Powers the 7-day rate limit and the "already sent" state in the app, and gives
// us a record if a client ever disputes that someone reached out. Records THAT a
// request was made, never why - no health data is stored here.
export const wellbeingContactRequests = pgTable("wellbeing_contact_requests", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  companyId: integer("company_id"),
  contactId: integer("contact_id"),
  // Snapshots so the sent-state still renders if the contact is later deleted.
  contactName: varchar("contact_name"),
  contactEmail: varchar("contact_email"),
  status: text("status").notNull().default("sent"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertWellbeingContactRequestSchema = createInsertSchema(wellbeingContactRequests)
  .omit({ id: true, createdAt: true });
export type InsertWellbeingContactRequest = z.infer<typeof insertWellbeingContactRequestSchema>;
export type WellbeingContactRequest = typeof wellbeingContactRequests.$inferSelect;

// Burnout Calibration Events - tracks outcome signals for threshold validation
// Each event records a user's score transition, enabling automated analysis of
// whether our threshold bands (Optimal/Balanced/Strained/Overloaded/Sustained Overload)
// correctly predict real-world burnout trajectories.
export const burnoutCalibrationEvents = pgTable("burnout_calibration_events", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  eventType: text("event_type").notNull(), // 'level_transition', 'recovery_mode_activated', 'sustained_high', 'rapid_improvement'
  fromLevel: text("from_level"), // 'optimal', 'balanced', 'strained', 'overloaded', 'sustained_overload'
  toLevel: text("to_level"),
  fromScore: integer("from_score"),
  toScore: integer("to_score"),
  daysInLevel: integer("days_in_level"), // how long user stayed in the fromLevel before transitioning
  metadata: jsonb("metadata"), // additional context (e.g., recovery mode active, data source count)
  createdAt: timestamp("created_at").defaultNow(),
});

export type BurnoutCalibrationEvent = typeof burnoutCalibrationEvents.$inferSelect;
export type InsertBurnoutCalibrationEvent = typeof burnoutCalibrationEvents.$inferInsert;
export const insertBurnoutCalibrationEventSchema = createInsertSchema(burnoutCalibrationEvents).omit({ id: true, createdAt: true });

// ====================================================================
// WEARABLES INTEGRATION
// ====================================================================
// Per-user OAuth/upload connection to a wearable provider
export const wearableConnections = pgTable("wearable_connections", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: text("provider").notNull(), // 'oura' | 'whoop' | 'google_fit' | 'apple_health'
  status: text("status").notNull().default("connected"), // 'connected' | 'disconnected' | 'error' | 'needs_reauth'
  // Tokens are AES-256-GCM encrypted at rest. Format: base64(iv|authTag|ciphertext)
  accessTokenEnc: text("access_token_enc"),
  refreshTokenEnc: text("refresh_token_enc"),
  tokenExpiresAt: timestamp("token_expires_at"),
  providerUserId: text("provider_user_id"), // external account id (eg Oura user id)
  scopes: text("scopes").array(),
  connectedAt: timestamp("connected_at").defaultNow(),
  lastSyncAt: timestamp("last_sync_at"),
  lastSyncStatus: text("last_sync_status"), // 'ok' | 'error'
  lastSyncError: text("last_sync_error"),
  meta: jsonb("meta"), // provider-specific metadata
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type WearableConnection = typeof wearableConnections.$inferSelect;
export type InsertWearableConnection = typeof wearableConnections.$inferInsert;

// Normalised daily metrics from wearables. Idempotent per (user, date, provider).
export const wearableMetricsDaily = pgTable("wearable_metrics_daily", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: text("provider").notNull(), // source provider
  date: text("date").notNull(), // YYYY-MM-DD (local day per provider)
  sleepMinutes: integer("sleep_minutes"),
  sleepDeepMinutes: integer("sleep_deep_minutes"),
  sleepRemMinutes: integer("sleep_rem_minutes"),
  sleepLightMinutes: integer("sleep_light_minutes"),
  sleepAwakeMinutes: integer("sleep_awake_minutes"),
  sleepScore: integer("sleep_score"), // 0-100 if provided
  hrvMs: integer("hrv_ms"),
  restingHrBpm: integer("resting_hr_bpm"),
  steps: integer("steps"),
  activeMinutes: integer("active_minutes"),
  caloriesBurned: integer("calories_burned"),
  readinessScore: integer("readiness_score"), // 0-100 (Oura) / recovery (Whoop)
  strainScore: integer("strain_score"), // Whoop strain 0-21 stored *10 -> 0-210
  workoutCount: integer("workout_count"),
  vo2MaxMlKgMin: real("vo2_max_ml_kg_min"),
  raw: jsonb("raw"), // raw provider payload for audit
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => ({
  userDateProvider: uniqueIndex("wearable_metrics_user_date_provider_idx").on(t.userId, t.date, t.provider),
}));

export type WearableMetricsDaily = typeof wearableMetricsDaily.$inferSelect;
export type InsertWearableMetricsDaily = typeof wearableMetricsDaily.$inferInsert;

// Per-workout records synced from wearable providers (e.g. Apple Watch runs).
// Separate from workoutLogs which tracks in-app workouts.
// Unique per (userId, provider, startedAt) — safe for idempotent mobile re-sends.
export const wearableWorkouts = pgTable("wearable_workouts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: text("provider").notNull(), // 'apple_health'
  startedAt: timestamp("started_at").notNull(),
  endedAt: timestamp("ended_at"),
  type: text("type"), // 'running', 'cycling', 'walking', 'strength_training', etc.
  durationMinutes: integer("duration_minutes"),
  distanceMeters: integer("distance_meters"),
  activeEnergyKcal: integer("active_energy_kcal"),
  averageHeartRate: integer("average_heart_rate"),
  raw: jsonb("raw"), // original payload for audit
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => ({
  userProviderStarted: uniqueIndex("wearable_workouts_user_provider_started_idx").on(t.userId, t.provider, t.startedAt),
}));

export type WearableWorkout = typeof wearableWorkouts.$inferSelect;
export type InsertWearableWorkout = typeof wearableWorkouts.$inferInsert;
export const insertWearableWorkoutSchema = createInsertSchema(wearableWorkouts).omit({ id: true, createdAt: true, updatedAt: true });

// Per-sync log of fetch attempts (visible to user/admin for debugging)
export const wearableSyncLogs = pgTable("wearable_sync_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: text("provider").notNull(),
  status: text("status").notNull(), // 'ok' | 'error' | 'partial'
  startedAt: timestamp("started_at").defaultNow(),
  completedAt: timestamp("completed_at"),
  daysSynced: integer("days_synced").default(0),
  errorMessage: text("error_message"),
  trigger: text("trigger"), // 'manual' | 'scheduled' | 'oauth_callback'
});

export type WearableSyncLog = typeof wearableSyncLogs.$inferSelect;
export type InsertWearableSyncLog = typeof wearableSyncLogs.$inferInsert;

// Mindfulness Tools
export const mindfulnessTools = pgTable("mindfulness_tools", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  duration: integer("duration"),
  instructions: text("instructions"),
  imageUrl: text("image_url"),
  orderIndex: integer("order_index").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type MindfulnessTool = typeof mindfulnessTools.$inferSelect;
export type InsertMindfulnessTool = typeof mindfulnessTools.$inferInsert;
export const insertMindfulnessToolSchema = createInsertSchema(mindfulnessTools).omit({ id: true, createdAt: true, updatedAt: true });

// ============================================================================
// Notifications System (in-app + email + web push)
// ============================================================================

// Notification categories used across the platform.
// Keep this list small and meaningful — each category maps to a user toggle.
export const NOTIFICATION_CATEGORIES = [
  "training",   // workout reminders, programme updates
  "recovery",   // body map, recovery plan, breath/mindfulness
  "nutrition",  // hydration, supplements, meal plan, weekly recap
  "coach",      // AI coach proactive nudges, briefings, weekly check-in
  "admin",      // account/system: welcome, security, badges
  "community",  // community announcements, challenge lifecycle (added 10 Aug 2026)
] as const;

export type NotificationCategory = typeof NOTIFICATION_CATEGORIES[number];

// In-app notification rows. One row per delivered notification per user.
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  category: text("category").notNull(), // NotificationCategory
  title: text("title").notNull(),
  body: text("body").notNull(),
  // Optional structured payload (e.g. { route: '/training/main-programme' })
  data: jsonb("data"),
  // Per-channel delivery tracking
  inAppDeliveredAt: timestamp("in_app_delivered_at").defaultNow(),
  emailDeliveredAt: timestamp("email_delivered_at"),
  pushDeliveredAt: timestamp("push_delivered_at"),
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;
export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
  inAppDeliveredAt: true,
  emailDeliveredAt: true,
  pushDeliveredAt: true,
  readAt: true,
});

// Workday desk reference images (one image per posture position). Maintained via
// admin UI in `server/routes.ts` and read by the desk setup feature. Defined here
// so drizzle-kit push doesn't see it as drift / propose to drop it.
export const workdayDeskReferences = pgTable("workday_desk_references", {
  position: text("position").primaryKey(),
  imageUrl: text("image_url").notNull(),
  updatedBy: text("updated_by"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type WorkdayDeskReference = typeof workdayDeskReferences.$inferSelect;
export type InsertWorkdayDeskReference = typeof workdayDeskReferences.$inferInsert;

// Web push subscriptions. A user can have multiple (one per browser/device).
export const pushSubscriptions = pgTable("push_subscriptions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  endpoint: text("endpoint").notNull().unique(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type PushSubscription = typeof pushSubscriptions.$inferSelect;
export type InsertPushSubscription = typeof pushSubscriptions.$inferInsert;
export const insertPushSubscriptionSchema = createInsertSchema(pushSubscriptions).omit({
  id: true,
  createdAt: true,
});

// Expo push tokens (mobile)
export const userPushTokens = pgTable("user_push_tokens", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  token: text("token").notNull(),
  platform: varchar("platform", { length: 10 }).notNull().$type<"ios" | "android">(),
  createdAt: timestamp("created_at").defaultNow(),
  lastSeenAt: timestamp("last_seen_at").defaultNow(),
}, (t) => ({
  uniqUserToken: uniqueIndex("idx_user_push_token_unique").on(t.userId, t.token),
}));

export type UserPushToken = typeof userPushTokens.$inferSelect;
export type InsertUserPushToken = typeof userPushTokens.$inferInsert;
export const insertUserPushTokenSchema = createInsertSchema(userPushTokens).omit({
  id: true,
  createdAt: true,
  lastSeenAt: true,
});

// AI Call Logs - records every routed AI call for observability and cost tracking
export const aiCallLogs = pgTable("ai_call_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id"), // null for system / eval calls
  feature: text("feature").notNull(),
  provider: text("provider"),
  model: text("model"),
  promptHash: varchar("prompt_hash"),
  promptTokens: integer("prompt_tokens"), // TOTAL input incl. cached reads + cache writes
  completionTokens: integer("completion_tokens"),
  totalTokens: integer("total_tokens"),
  cachedPromptTokens: integer("cached_prompt_tokens").default(0), // prompt-cache reads (billed ~0.1x)
  cacheWriteTokens: integer("cache_write_tokens").default(0), // prompt-cache writes (billed 1.25x on Anthropic)
  latencyMs: integer("latency_ms"),
  validationOutcome: text("validation_outcome"), // 'valid', 'repaired', 'invalid', 'no_schema', 'error', 'timeout'
  safetyFlags: text("safety_flags").array(),
  errorMessage: text("error_message"),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_ai_call_logs_feature").on(table.feature),
  index("idx_ai_call_logs_created_at").on(table.createdAt),
]);

export type AiCallLog = typeof aiCallLogs.$inferSelect;
export type InsertAiCallLog = typeof aiCallLogs.$inferInsert;
export const insertAiCallLogSchema = createInsertSchema(aiCallLogs).omit({ id: true, createdAt: true });

// Admin Reports — configurable thresholds (singleton row id=1 holds the
// platform-wide defaults; future per-company overrides can use companyName.)
export const reportSettings = pgTable("report_settings", {
  id: serial("id").primaryKey(),
  companyName: varchar("company_name"), // null = global default
  minCohortSize: integer("min_cohort_size").notNull().default(5),
  minActiveUsers: integer("min_active_users").notNull().default(10),
  severityThreshold: integer("severity_threshold").notNull().default(4),
  trendThreshold: real("trend_threshold").notNull().default(0.2),
  burnoutBands: jsonb("burnout_bands").notNull().$type<number[]>().default([20, 40, 60, 80] as any),
  narrativeMaxAgeMinutes: integer("narrative_max_age_minutes").notNull().default(60),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (table) => [
  uniqueIndex("idx_report_settings_company").on(table.companyName),
  // Enforce at most one global default row (companyName IS NULL).
  uniqueIndex("idx_report_settings_global_singleton")
    .on(table.companyName)
    .where(sql`${table.companyName} IS NULL`),
]);

export type ReportSettings = typeof reportSettings.$inferSelect;
export type InsertReportSettings = typeof reportSettings.$inferInsert;
export const insertReportSettingsSchema = createInsertSchema(reportSettings).omit({ id: true, updatedAt: true });

// Cached AI executive narratives keyed by snapshot hash.
export const reportNarratives = pgTable("report_narratives", {
  id: serial("id").primaryKey(),
  companyName: varchar("company_name").notNull(),
  windowKey: varchar("window_key").notNull(), // e.g. "30d", "custom:2025-01-01_2025-01-31"
  snapshotHash: varchar("snapshot_hash").notNull(),
  narrative: jsonb("narrative").notNull(),
  provider: varchar("provider"),
  model: varchar("model"),
  validationOutcome: varchar("validation_outcome"), // 'valid' | 'repaired' | 'invalid' | etc.
  safetyFlags: text("safety_flags").array(),
  cohortSize: integer("cohort_size").notNull(),
  suppressed: boolean("suppressed").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  uniqueIndex("idx_report_narrative_unique").on(table.companyName, table.windowKey, table.snapshotHash),
  index("idx_report_narrative_company").on(table.companyName),
]);

export type ReportNarrative = typeof reportNarratives.$inferSelect;
export type InsertReportNarrative = typeof reportNarratives.$inferInsert;

// Admin feedback on AI-generated narratives. Linked to the snapshot hash so we
// can reproduce the exact aggregate inputs that produced the flagged output.
export const reportNarrativeFeedback = pgTable("report_narrative_feedback", {
  id: serial("id").primaryKey(),
  narrativeId: integer("narrative_id").references(() => reportNarratives.id, { onDelete: "set null" }),
  companyName: varchar("company_name").notNull(),
  windowKey: varchar("window_key").notNull(),
  snapshotHash: varchar("snapshot_hash").notNull(),
  reportedByUserId: varchar("reported_by_user_id").references(() => users.id, { onDelete: "set null" }),
  category: varchar("category").notNull(), // 'inaccurate' | 'unsafe' | 'off_topic' | 'tone' | 'other'
  comment: text("comment"),
  provider: varchar("provider"),
  model: varchar("model"),
  validationOutcome: varchar("validation_outcome"),
  safetyFlags: text("safety_flags").array(),
  status: varchar("status").notNull().default("open"), // 'open' | 'reviewed' | 'resolved'
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_narrative_feedback_company").on(table.companyName),
  index("idx_narrative_feedback_snapshot").on(table.snapshotHash),
  index("idx_narrative_feedback_status").on(table.status),
]);

export type ReportNarrativeFeedback = typeof reportNarrativeFeedback.$inferSelect;
export type InsertReportNarrativeFeedback = typeof reportNarrativeFeedback.$inferInsert;
export const insertReportNarrativeFeedbackSchema = createInsertSchema(reportNarrativeFeedback).omit({
  id: true,
  createdAt: true,
  status: true,
  reportedByUserId: true,
  provider: true,
  model: true,
  validationOutcome: true,
  safetyFlags: true,
  narrativeId: true,
});

// ============================================
// MEDITATIONS CATALOG
// ============================================
export const meditations = pgTable("meditations", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  durationMin: integer("duration_min").notNull(),
  audioUrl: text("audio_url"),
  coverImageUrl: text("cover_image_url"),
  tags: text("tags").array(),
  isActive: boolean("is_active").notNull().default(true),
  orderIndex: integer("order_index").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});
export type Meditation = typeof meditations.$inferSelect;
export type InsertMeditation = typeof meditations.$inferInsert;
export const insertMeditationSchema = createInsertSchema(meditations).omit({ id: true, createdAt: true });

// ============================================
// SMART RECOMMENDATIONS
// ============================================
// One row per (user, contentType, contentId) recommendation. We blow away and
// re-insert the rows for a user when we regenerate, so this acts as the
// "current recommendations" cache rather than a long-term log.
export const recommendations = pgTable("recommendations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  contentType: text("content_type").notNull(), // 'meditation' | 'recipe' | 'video'
  contentId: integer("content_id").notNull(),
  score: integer("score").notNull().default(50), // 0-100
  rationale: text("rationale").notNull(),
  rank: integer("rank").notNull().default(0),
  source: text("source").notNull().default("ai"), // 'ai' | 'rule_based'
  generatedAt: timestamp("generated_at").notNull().defaultNow(),
}, (table) => [
  index("idx_recommendations_user").on(table.userId),
  index("idx_recommendations_user_type").on(table.userId, table.contentType),
  uniqueIndex("uniq_recommendations_user_content").on(table.userId, table.contentType, table.contentId),
]);
export type Recommendation = typeof recommendations.$inferSelect;
export type InsertRecommendation = typeof recommendations.$inferInsert;
export const insertRecommendationSchema = createInsertSchema(recommendations).omit({ id: true, generatedAt: true });

export const recommendationDismissals = pgTable("recommendation_dismissals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  contentType: text("content_type").notNull(),
  contentId: integer("content_id").notNull(),
  until: timestamp("until").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_rec_dismissals_user").on(table.userId),
  uniqueIndex("uniq_rec_dismissals_user_content").on(table.userId, table.contentType, table.contentId),
]);
export type RecommendationDismissal = typeof recommendationDismissals.$inferSelect;
export type InsertRecommendationDismissal = typeof recommendationDismissals.$inferInsert;

// Programme/workout AI generations - audit trail for the AI Programme & Workout Generator.
// One row per accepted (saved) generation; aiCallLogs already records the underlying call.
export const programGenerations = pgTable("program_generations", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id"), // requesting user (admin or end user)
  kind: text("kind").notNull(), // 'programme' | 'workout'
  inputs: jsonb("inputs").notNull(), // structured inputs used to generate
  rawResponse: jsonb("raw_response"), // parsed JSON returned by the model
  provider: text("provider"),
  model: text("model"),
  programId: integer("program_id"), // set when kind='programme' and saved
  workoutId: integer("workout_id"), // set when kind='workout' and saved
  aiCallLogId: integer("ai_call_log_id"), // FK-ish to aiCallLogs.id
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index("idx_program_generations_user").on(table.userId),
  index("idx_program_generations_created_at").on(table.createdAt),
]);

export type ProgramGeneration = typeof programGenerations.$inferSelect;
export type InsertProgramGeneration = typeof programGenerations.$inferInsert;

// =============================================
// ENGAGEMENT FOUNDATION (Points/XP, Streaks, Levels)
// =============================================

// Tunables (point values, level thresholds, streak tracks). Edited via admin UI / seeded by code.
export const engagementConfig = pgTable("engagement_config", {
  key: varchar("key").primaryKey(),
  value: jsonb("value").notNull(),
  description: text("description"),
  updatedAt: timestamp("updated_at").defaultNow(),
});
export type EngagementConfig = typeof engagementConfig.$inferSelect;
export type InsertEngagementConfig = typeof engagementConfig.$inferInsert;

// Per-user totals + level. One row per user.
export const userPoints = pgTable("user_points", {
  userId: varchar("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  totalPoints: integer("total_points").notNull().default(0),
  weekPoints: integer("week_points").notNull().default(0),
  weekStart: varchar("week_start"), // YYYY-MM-DD (Monday)
  level: integer("level").notNull().default(1),
  levelName: varchar("level_name").notNull().default("Explorer"),
  updatedAt: timestamp("updated_at").defaultNow(),
});
export type UserPoints = typeof userPoints.$inferSelect;
export type InsertUserPoints = typeof userPoints.$inferInsert;

// Append-only ledger of every points award.
export const pointsTransactions = pgTable("points_transactions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  activityType: varchar("activity_type").notNull(), // 'daily_checkin', 'workout', 'meal_photo', 'meditation', etc.
  basePoints: integer("base_points").notNull(),
  multiplier: real("multiplier").notNull().default(1),
  awardedPoints: integer("awarded_points").notNull(),
  cappedReason: varchar("capped_reason"), // null | 'daily_cap' | 'weekly_soft_cap_500' | 'weekly_soft_cap_1000' | 'workout_3rd' | 'workout_4th_plus'
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_points_tx_user_date").on(t.userId, t.createdAt),
]);
export type PointsTransaction = typeof pointsTransactions.$inferSelect;
export type InsertPointsTransaction = typeof pointsTransactions.$inferInsert;

// Per-user, per-track streaks (Check-in, Movement, Recovery, Nutrition).
export const userTrackStreaks = pgTable("user_track_streaks", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  track: varchar("track").notNull(), // 'checkin' | 'movement' | 'recovery' | 'nutrition'
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastActivityDate: varchar("last_activity_date"), // YYYY-MM-DD
  freezesAvailable: integer("freezes_available").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  uniqueIndex("idx_user_track_streak_unique").on(t.userId, t.track),
]);
export type UserTrackStreak = typeof userTrackStreaks.$inferSelect;
export type InsertUserTrackStreak = typeof userTrackStreaks.$inferInsert;

// =============================================
// DAILY READINESS (Beta, User-Only)
// =============================================
// Personal 0-100 readiness score computed nightly from sleep / pain /
// energy / nutrition / movement / recovery inputs. Strictly user-facing —
// never aggregated into admin reports, CSV exports, or AI narrators.
// One row per (user, date). Inputs are persisted alongside the score so
// the algorithm can be re-run on historical data when v2 lands.
export const dailyReadinessHistory = pgTable("daily_readiness_history", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: varchar("date").notNull(), // YYYY-MM-DD (local day)
  // Normalised 0-10 inputs. Null when no signal was available that day.
  sleepInput: real("sleep_input"),
  painInput: real("pain_input"),       // legacy — no longer written by v2 algorithm
  energyInput: real("energy_input"),
  nutritionInput: real("nutrition_input"), // legacy — no longer written by v2 algorithm
  movementInput: real("movement_input"),   // legacy — no longer written by v2 algorithm
  recoveryInput: real("recovery_input"),
  trainingLoadInput: real("training_load_input"),  // v2: backward-looking load stress (inverted: high load = lower score)
  hrvInput: real("hrv_input"),                     // v2: HRV normalised 0-10 (higher = better)
  rhrInput: real("rhr_input"),                     // v2: RHR normalised 0-10 (lower bpm = higher score)
  // Raw input values, kept alongside the normalised 0-10 `*Input` values
  // so the per-user readiness detail page can show real units (HRV in ms,
  // RHR in bpm, sleep score 0-100, energy 1-5, etc.) rather than the
  // 0-10 values used internally by the composite formula.
  //
  //   sleepRaw         - sleep score 0-100, OR minutes of sleep, OR check-in 1-5
  //                      (presentation layer picks the right interpretation
  //                      based on which `sources` field is non-null)
  //   energyRaw        - check-in energy score 1-5
  //   hrvRaw           - HRV in milliseconds (wearable)
  //   rhrRaw           - resting heart rate in beats per minute (wearable)
  //   trainingLoadRaw  - WHOOP strain 0-21, OR averaged 0-10 activity score,
  //                      OR yesterday's steps, OR workout duration in minutes
  sleepRaw: real("sleep_raw"),
  energyRaw: real("energy_raw"),
  hrvRaw: real("hrv_raw"),
  rhrRaw: real("rhr_raw"),
  trainingLoadRaw: real("training_load_raw"),
  inputCount: integer("input_count").notNull().default(0),
  // 0-100. Null when fewer than the minimum required inputs were available.
  score: integer("score"),
  algorithmVersion: varchar("algorithm_version").notNull().default("v1"),
  locked: boolean("locked").notNull().default(false),
  lockedAt: timestamp("locked_at"),
  sourcesSnapshot: jsonb("sources_snapshot"), // frozen source labels at lock time
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
}, (t) => [
  uniqueIndex("idx_daily_readiness_user_date").on(t.userId, t.date),
  index("idx_daily_readiness_user").on(t.userId),
]);
export type DailyReadinessHistory = typeof dailyReadinessHistory.$inferSelect;
export type InsertDailyReadinessHistory = typeof dailyReadinessHistory.$inferInsert;
export const insertDailyReadinessHistorySchema = createInsertSchema(dailyReadinessHistory).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// AI Prompt Library — admin-curated, executive-wellness presets exposed inside
// the AI Workout Builder and AI Programme Builder surfaces. `prefill` is a
// JSON object mirroring the wizard form fields (goal, equipment, weeks, etc.)
// so picking a prompt jumps the user straight to a populated draft.
export const aiPrompts = pgTable("ai_prompts", {
  id: serial("id").primaryKey(),
  kind: varchar("kind").notNull(), // 'workout' | 'programme'
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  iconName: varchar("icon_name").default("Sparkles"),
  promptBody: text("prompt_body").notNull(),
  prefill: jsonb("prefill"),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => [
  index("idx_ai_prompts_kind_order").on(t.kind, t.sortOrder),
]);
export type AiPrompt = typeof aiPrompts.$inferSelect;
export type InsertAiPrompt = typeof aiPrompts.$inferInsert;
export const insertAiPromptSchema = createInsertSchema(aiPrompts).omit({
  id: true,
  createdAt: true,
});

// ============================================
// DEPRECATED LEGACY TABLES
// Kept in schema solely so the publish-time diff against production does not
// generate destructive DROP TABLE statements. Scheduled for removal in a
// follow-up cleanup publish once the additive publish lands.
// ============================================

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  date: timestamp("date").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  appointmentType: text("appointment_type"),
  location: text("location"),
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Desk Setups - the "how do I actually set this up" guides. Distinct from
// workday_positions, which is rotation planning (which posture, for how long).
// This is the reference you follow once, with a tape measure, then come back to.
export const workdayDeskSetups = pgTable("workday_desk_setups", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  deskType: text("desk_type").notNull(),
  positionType: text("position_type").notNull(),
  description: text("description"),
  // Nullable now. It was NOT NULL when a setup was only ever a still; a setup
  // led by video may have no separate image at all.
  imageUrl: text("image_url"),
  muxPlaybackId: text("mux_playback_id"),
  // Setups are filmed from whatever angle shows the thing, and those angles are
  // not the same shape: an overhead of keyboard-and-mouse is wide, a side-on of
  // monitor height is tall. One hard-coded ratio would letterbox half the
  // library, so each setup carries its own. '3:4' | '1:1' | '16:9' | '9:16'.
  //
  // Default is 3:4 rather than 4:5 because 4:5 is not a ratio the video model
  // can output — asking for it means generating 3:4 and cropping, which loses
  // the top and bottom of a shot framed to hold floor-to-monitor exactly.
  aspectRatio: text("aspect_ratio").default('3:4'),
  // 'side' | 'overhead' | 'close' - shown as a badge, and it tells the person
  // what they are about to look at before it loads.
  viewAngle: text("view_angle").default('side'),
  keyAdjustments: text("key_adjustments").array(),
  orderIndex: integer("order_index").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type WorkdayDeskSetup = typeof workdayDeskSetups.$inferSelect;
export type InsertWorkdayDeskSetup = typeof workdayDeskSetups.$inferInsert;
export const insertWorkdayDeskSetupSchema = createInsertSchema(workdayDeskSetups).omit({ id: true, createdAt: true, updatedAt: true });

// Coach-voice lines for exercise swaps.
//
// The substitution engine already writes a true, factual reason ("Same movement,
// works your chest - dumbbell instead of barbell"). This holds the version
// written in Mark's voice, which is the bit a person actually reads.
//
// Keyed on (outcome, original, substitute) and NOT on the user, because the line
// depends only on those three things. That makes the cache shared across every
// user in the app: the library is finite, so the same swap is written once ever
// and every later assessment reads it for free. It is what keeps this feature
// from being a per-user AI cost.
export const exerciseSwapLines = pgTable("exercise_swap_lines", {
  id: serial("id").primaryKey(),
  outcomeId: integer("outcome_id").notNull(),
  originalExerciseId: integer("original_exercise_id").notNull(),
  substituteExerciseId: integer("substitute_exercise_id").notNull(),
  line: text("line").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => ({
  uniquePair: uniqueIndex("exercise_swap_lines_pair_uq")
    .on(t.outcomeId, t.originalExerciseId, t.substituteExerciseId),
}));

export type ExerciseSwapLine = typeof exerciseSwapLines.$inferSelect;

export const exerciseSwapJudgements = pgTable("exercise_swap_judgements", {
  id: serial("id").primaryKey(),
  outcomeId: integer("outcome_id").notNull(),
  originalExerciseId: integer("original_exercise_id").notNull(),
  answersHash: text("answers_hash").notNull(),
  candidatesHash: text("candidates_hash").notNull(),
  verdict: jsonb("verdict").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (t) => ({
  uniqueKey: uniqueIndex("exercise_swap_judgements_uq")
    .on(t.outcomeId, t.originalExerciseId, t.answersHash, t.candidatesHash),
}));

export type ExerciseSwapJudgement = typeof exerciseSwapJudgements.$inferSelect;

export const legacyProgramExercises = pgTable("program_exercises", {
  id: serial("id").primaryKey(),
  programId: integer("program_id").notNull(),
  exerciseLibraryId: integer("exercise_library_id").notNull(),
  week: integer("week").notNull(),
  day: integer("day").notNull(),
  orderIndex: integer("order_index").notNull(),
  sets: text("sets").notNull(),
  reps: text("reps").notNull(),
  rest: text("rest").notNull(),
  tempo: text("tempo"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Workday Break Logs - tracks when users respond to break/movement reminders
export const workdayBreakLogs = pgTable("workday_break_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  breakType: text("break_type").notNull().default("reminder"), // 'reminder', 'manual', 'rotation', 'micro_reset'
  // Set when the break was a micro reset done from Desk Health, so the AI
  // coach can see what the person actually did for their neck, back, hips.
  microResetId: integer("micro_reset_id"),
  microResetName: text("micro_reset_name"),
  targetArea: text("target_area"),
  durationSeconds: integer("duration_seconds"),
  loggedAt: timestamp("logged_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});
export type WorkdayBreakLog = typeof workdayBreakLogs.$inferSelect;
export type InsertWorkdayBreakLog = typeof workdayBreakLogs.$inferInsert;
export const insertWorkdayBreakLogSchema = createInsertSchema(workdayBreakLogs).omit({ id: true, createdAt: true });

// AI Insight Reads - tracks when users open/read AI-generated insights
export const aiInsightReads = pgTable("ai_insight_reads", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  insightType: text("insight_type").notNull(), // 'nutrition', 'recovery', 'burnout', 'workout'
  insightKey: text("insight_key"), // optional dedup key
  readAt: timestamp("read_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});
export type AiInsightRead = typeof aiInsightReads.$inferSelect;
export type InsertAiInsightRead = typeof aiInsightReads.$inferInsert;
export const insertAiInsightReadSchema = createInsertSchema(aiInsightReads).omit({ id: true, createdAt: true });

// ====================================================================
// CYCLE TRACKER
// ====================================================================
// Private, opt-in menstrual cycle tracking. Mobile-only feature.
// PRIVACY INVARIANT: this data must never appear in company reports,
// leadership dashboards, or any aggregated output. Per-user API access only.

export const cycleSettings = pgTable("cycle_settings", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  enabled: boolean("enabled").notNull().default(false),
  avgCycleLength: integer("avg_cycle_length").notNull().default(28),
  avgPeriodLength: integer("avg_period_length").notNull().default(5),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type CycleSettings = typeof cycleSettings.$inferSelect;
export type InsertCycleSettings = typeof cycleSettings.$inferInsert;

// One row per logged period. Dates stored as plain YYYY-MM-DD text (local
// date, no timezone) — same pattern as wearable_metrics_daily.date, and
// avoids the UTC one-day-back shift with timestamp columns.
export const cycleLogs = pgTable("cycle_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  periodStart: text("period_start").notNull(), // YYYY-MM-DD
  periodEnd: text("period_end"), // YYYY-MM-DD, null while ongoing
  flow: varchar("flow"), // 'light' | 'medium' | 'heavy' | null
  symptoms: text("symptoms").array(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type CycleLog = typeof cycleLogs.$inferSelect;
export type InsertCycleLog = typeof cycleLogs.$inferInsert;

// Chat models for AI conversations
export * from "./models/chat";
