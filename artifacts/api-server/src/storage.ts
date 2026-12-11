import {
  users,
  passwordResetTokens,
  exerciseLibrary,
  programs,
  programWeeks,
  programDays,
  programExercises,
  programmeWorkouts,
  programmeWorkoutBlocks,
  programmeBlockExercises,
  enrollmentWorkouts,
  enrollmentWorkoutBlocks,
  enrollmentBlockExercises,
  videos,
  recipes,
  workouts,
  userProgress,
  checkIns,
  bodyMapLogs,
  bookmarks,
  userNotes,
  userProgramEnrollments,
  userEnrollmentWorkoutCustomizations,
  userEnrollmentExerciseCustomizations,
  injuryLogs,
  dailySeverityLogs,
  recoveryActions,
  recoveryCompliance,
  recoveryAlerts,
  meals,
  progressPhotos,
  bodyStats,
  workoutSessions,
  recoveryPlanSuggestions,
  programModificationSuggestions,
  bodyMapAreas,
  bodyMapQuestions,
  bodyMapAnswerOptions,
  bodyMapMovementOptions,
  bodyMapRecoveryTemplates,
  bodyMapTemplateRules,
  hydrationLogs,
  hydrationGoals,
  goalMilestones,
  exerciseSubstitutionMappings,
  programmeModificationRecords,
  reassessmentReminders,
  userExtraWorkoutSessions,
  meditations,
  type Meditation,
  type InsertMeditation,
  recommendations,
  type Recommendation,
  type InsertRecommendation,
  recommendationDismissals,
  type RecommendationDismissal,
  type InsertRecommendationDismissal,
  type User,
  type UpsertUser,
  type ExerciseLibraryItem,
  type InsertExerciseLibraryItem,
  type Program,
  type InsertProgram,
  type ProgramWeek,
  type InsertProgramWeek,
  type ProgramDay,
  type InsertProgramDay,
  type ProgramExercise,
  type InsertProgramExercise,
  type ProgrammeWorkout,
  type InsertProgrammeWorkout,
  type Video,
  type InsertVideo,
  type Recipe,
  type InsertRecipe,
  type Workout,
  type InsertWorkout,
  type UserProgress,
  type InsertUserProgress,
  type CheckIn,
  type InsertCheckIn,
  type BodyMapLog,
  type InsertBodyMapLog,
  type ReassessmentReminder,
  type InsertReassessmentReminder,
  type Bookmark,
  type InsertBookmark,
  type UserNote,
  type InsertUserNote,
  type InjuryLog,
  type InsertInjuryLog,
  type DailySeverityLog,
  type InsertDailySeverityLog,
  type RecoveryAction,
  type InsertRecoveryAction,
  type RecoveryCompliance,
  type InsertRecoveryCompliance,
  type RecoveryAlert,
  type InsertRecoveryAlert,
  type Meal,
  type InsertMeal,
  type ProgressPhoto,
  type InsertProgressPhoto,
  type BodyStats,
  type InsertBodyStats,
  type WorkoutSession,
  type InsertWorkoutSession,
  type RecoveryPlanSuggestion,
  type InsertRecoveryPlanSuggestion,
  type ProgramModificationSuggestion,
  type InsertProgramModificationSuggestion,
  type BodyMapArea,
  type InsertBodyMapArea,
  type BodyMapQuestion,
  type InsertBodyMapQuestion,
  type BodyMapAnswerOption,
  type InsertBodyMapAnswerOption,
  type BodyMapMovementOption,
  type InsertBodyMapMovementOption,
  type BodyMapRecoveryTemplate,
  type InsertBodyMapRecoveryTemplate,
  type BodyMapTemplateRule,
  type InsertBodyMapTemplateRule,
  type BodyMapGuidanceRule,
  type InsertBodyMapGuidanceRule,
  bodyMapGuidanceRules,
  bodyMapOutcomes,
  type BodyMapOutcome,
  type InsertBodyMapOutcome,
  goals,
  habitTemplates,
  habits,
  habitCompletions,
  type Goal,
  type InsertGoal,
  type GoalMilestone,
  type InsertGoalMilestone,
  type HabitTemplate,
  type InsertHabitTemplate,
  type Habit,
  type InsertHabit,
  type HabitCompletion,
  type InsertHabitCompletion,
  userHabitLibrary,
  type UserHabitLibraryEntry,
  type InsertUserHabitLibraryEntry,
  learnTopics,
  learningPaths,
  pathContentItems,
  topicContentItems,
  userPathAssignments,
  userFavourites,
  userPathContentProgress,
  learnContentLibrary,
  learningPathContent,
  userContentProgress,
  type LearnTopic,
  type InsertLearnTopic,
  type LearningPath,
  type InsertLearningPath,
  type PathContentItem,
  type InsertPathContentItem,
  type TopicContentItem,
  type InsertTopicContentItem,
  type UserPathAssignment,
  type InsertUserPathAssignment,
  type UserFavourite,
  type InsertUserFavourite,
  type UserPathContentProgress,
  type InsertUserPathContentProgress,
  type LearnContentLibraryItem,
  type InsertLearnContentLibraryItem,
  type LearningPathContentItem,
  type InsertLearningPathContentItem,
  type UserContentProgress,
  type InsertUserContentProgress,
  type HydrationLog,
  type InsertHydrationLog,
  type HydrationGoal,
  type InsertHydrationGoal,
  nutritionGoals,
  foodLogs,
  supplements,
  supplementLogs,
  mealLogs,
  mealFoodEntries,
  userFoodHistory,
  savedMealTemplates,
  savedMealItems,
  userMealCategories,
  type NutritionGoal,
  type InsertNutritionGoal,
  type FoodLog,
  type InsertFoodLog,
  type Supplement,
  type InsertSupplement,
  type SupplementLog,
  type InsertSupplementLog,
  type MealLog,
  type InsertMealLog,
  type MealFoodEntry,
  type InsertMealFoodEntry,
  type UserFoodHistoryItem,
  type InsertUserFoodHistoryItem,
  type SavedMealTemplate,
  type InsertSavedMealTemplate,
  type SavedMealItem,
  type InsertSavedMealItem,
  type UserMealCategory,
  type InsertUserMealCategory,
  type UserEnrollmentWorkoutCustomization,
  badges,
  userBadges,
  type Badge,
  type InsertBadge,
  type UserBadge,
  type InsertUserBadge,
  type InsertUserEnrollmentWorkoutCustomization,
  type UserEnrollmentExerciseCustomization,
  type InsertUserEnrollmentExerciseCustomization,
  scheduledWorkouts,
  type ScheduledWorkout,
  type InsertScheduledWorkout,
  workoutBlocks,
  type WorkoutBlock,
  type InsertWorkoutBlock,
  blockExercises,
  type BlockExercise,
  type InsertBlockExercise,
  workoutLogs,
  workoutExerciseLogs,
  workoutSetLogs,
  exerciseSnapshots,
  type WorkoutLog,
  type InsertWorkoutLog,
  type WorkoutExerciseLog,
  type InsertWorkoutExerciseLog,
  type WorkoutSetLog,
  type InsertWorkoutSetLog,
  type ExerciseSnapshot,
  type InsertExerciseSnapshot,
  videoWorkoutProgress,
  type VideoWorkoutProgress,
  bodyweightEntries,
  bodyMeasurements,
  progressPictures,
  sleepEntries,
  stepEntries,
  stressEntries,
  bodyFatEntries,
  restingHREntries,
  bloodPressureEntries,
  leanBodyMassEntries,
  caloricIntakeEntries,
  caloricBurnEntries,
  exerciseMinutesEntries,
  type BodyweightEntry,
  type InsertBodyweightEntry,
  type BodyMeasurement,
  type InsertBodyMeasurement,
  type ProgressPicture,
  type InsertProgressPicture,
  type SleepEntry,
  type InsertSleepEntry,
  type StepEntry,
  type InsertStepEntry,
  type StressEntry,
  type InsertStressEntry,
  type BodyFatEntry,
  type InsertBodyFatEntry,
  type RestingHREntry,
  type InsertRestingHREntry,
  type BloodPressureEntry,
  type InsertBloodPressureEntry,
  type LeanBodyMassEntry,
  type InsertLeanBodyMassEntry,
  type CaloricIntakeEntry,
  type InsertCaloricIntakeEntry,
  type CaloricBurnEntry,
  type InsertCaloricBurnEntry,
  type ExerciseMinutesEntry,
  type InsertExerciseMinutesEntry,
  wearableMetricsDaily,
  type WearableMetricsDaily,
  type SleepEntryWithSource,
  type StepEntryWithSource,
  type RestingHREntryWithSource,
  type ExerciseMinutesEntryWithSource,
  breathTechniques,
  breathWorkSessionLogs,
  customBreathRoutines,
  breathRoutinePhases,
  breathFavourites,
  type BreathTechnique,
  type InsertBreathTechnique,
  type BreathWorkSessionLog,
  type InsertBreathWorkSessionLog,
  type CustomBreathRoutine,
  type InsertCustomBreathRoutine,
  type BreathRoutinePhase,
  type InsertBreathRoutinePhase,
  type BreathFavourite,
  type InsertBreathFavourite,
  meditationSessionLogs,
  type MeditationSessionLog,
  type InsertMeditationSessionLog,
  gratitudeEntries,
  type GratitudeEntry,
  type InsertGratitudeEntry,
  mealPlans,
  mealPlanDays,
  mealPlanMeals,
  shoppingLists,
  type MealPlan,
  type InsertMealPlan,
  type MealPlanDay,
  type InsertMealPlanDay,
  type MealPlanMeal,
  type InsertMealPlanMeal,
  type ShoppingList,
  type InsertShoppingList,
  type ShoppingListItem,
  workdayPositions,
  workdayDeskSetups,
  workdayMicroResets,
  workdayAchesFixes,
  workdayDeskTips,
  workdayUserProfiles,
  workdayDeskScans,
  userDeskFixTasks,
  type UserDeskFixTask,
  type InsertUserDeskFixTask,
  type WorkdayPosition,
  type InsertWorkdayPosition,
  type WorkdayDeskSetup,
  type InsertWorkdayDeskSetup,
  type WorkdayMicroReset,
  type InsertWorkdayMicroReset,
  type WorkdayAchesFix,
  type InsertWorkdayAchesFix,
  type WorkdayDeskTip,
  type InsertWorkdayDeskTip,
  type WorkdayUserProfile,
  type InsertWorkdayUserProfile,
  type ScheduleBlock,
  type WorkdayDeskScan,
  type InsertWorkdayDeskScan,
  aiCoachingSettings,
  type AiCoachingSetting,
  type InsertAiCoachingSetting,
  notificationPreferences,
  type NotificationPreferences,
  type InsertNotificationPreferences,
  notifications,
  type Notification,
  type InsertNotification,
  pushSubscriptions,
  type PushSubscription,
  type InsertPushSubscription,
  userPushTokens,
  type UserPushToken,
  coachConversations,
  type CoachConversation,
  coachBriefings,
  type CoachBriefing,
  type InsertCoachBriefing,
  coachMemory,
  type CoachMemory,
  type InsertCoachMemory,
  recommendationEvents,
  type RecommendationEvent,
  type InsertRecommendationEvent,
  burnoutScores,
  burnoutSettings,
  weeklyCheckins,
  healthIntegrations,
  type BurnoutScore,
  type InsertBurnoutScore,
  type BurnoutSettings,
  type InsertBurnoutSettings,
  type WeeklyCheckin,
  type InsertWeeklyCheckin,
  type HealthIntegration,
  type InsertHealthIntegration,
  companies,
  companyBenefits,
  type Company,
  type InsertCompany,
  type CompanyBenefit,
  type InsertCompanyBenefit,
  companyWellbeingContacts,
  type CompanyWellbeingContact,
  type InsertCompanyWellbeingContact,
  wellbeingContactRequests,
  type WellbeingContactRequest,
  type InsertWellbeingContactRequest,
  departments,
  insertDepartmentSchema,
  type Department,
  type InsertDepartment,
  companyInvites,
  insertCompanyInviteSchema,
  type CompanyInvite,
  type InsertCompanyInvite,
  usageAlerts,
  insertUsageAlertSchema,
  type UsageAlert,
  type InsertUsageAlert,
  mindfulnessTools,
  type MindfulnessTool,
  type InsertMindfulnessTool,
  aiPrompts,
  type AiPrompt,
  type InsertAiPrompt,
  workdayBreakLogs,
  aiInsightReads,
  dailyReadinessHistory,
  userPhysiologicalBaselines,
  type UserPhysiologicalBaselines,
} from "@workspace/db";
import { db, pool } from "./db";
import { calculateServerWorkoutDuration } from "./workoutDuration";
import { describeSets } from "./programmeReduction";
import { removeAddedBlocks, removeAddedBlocksFromRestoredWorkouts } from "./programmeAddedBlocks";
import { workoutsWithPainChanges } from "./painChangeLock";
import { isTrainInsteadMark, withSwapPrescription, withSwapRest } from "./trainInstead";

/**
 * The programme slot a workout exercise came from, or null when it has none.
 *
 * Body-map swaps, pauses and reductions are stored against the TEMPLATE slot id.
 * A row from a member's own copy carries that id in templateExerciseId. A row
 * the member added themselves, or one a recovery block added, has no template
 * slot, and must never be matched by its own row id: that id is from a
 * different table, so a match would be a coincidence that hides or swaps the
 * wrong exercise. Only a legacy template row (no enrollmentBlockId) uses `id`.
 */
function templateSlotKey(exercise: any): number | null {
  if (exercise?.templateExerciseId != null) return exercise.templateExerciseId;
  if (exercise?.enrollmentBlockId != null) return null;
  return exercise?.id ?? null;
}
import { eq, ne, desc, and, ilike, or, gte, lte, inArray, lt, gt, asc, sql, isNull, isNotNull, aliasedTable, type SQL } from "drizzle-orm";

// One row of the Burnout Index "Monthly Trend Log": a whole month, not a sample
// day from it. `score` is the month's average and `trajectory` is that average
// against the previous month's. `partial` marks the month still in progress.
export interface MonthlyBurnoutLogEntry {
  id: number;
  score: number;
  trajectory: string;
  computedDate: string;
  partial: boolean;
  dayCount: number;
}

// How many computed days the CURRENT month needs before we are willing to put a
// direction on it. Below this it reports 'pending'.
const MONTH_TRAJECTORY_MIN_DAYS = 7;

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  destroyAllSessionsForUser(userId: string): Promise<number>;
  deleteUserCompletely(userId: string): Promise<{ deletedTables: string[] }>;
  exportUserData(userId: string): Promise<Record<string, any[]>>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByEmailWithPassword(email: string): Promise<User | undefined>;
  getUserByIdentifierWithPassword(identifier: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  createUser(user: { email: string; password?: string; firstName?: string; lastName?: string; isAdmin?: boolean; role?: string; companyName?: string }): Promise<User>;
  updateUser(id: string, data: Partial<typeof users.$inferInsert>): Promise<User>;
  markFirstLogin(userId: string): Promise<boolean>;
  deleteUser(id: string): Promise<void>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Streak operations
  updateUserStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; isNewDay: boolean }>;
  getUserStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; lastActivityDate: string | null }>;

  // Password reset operations
  createPasswordResetToken(data: { userId: string; token: string; expiresAt: Date }): Promise<void>;
  getPasswordResetToken(token: string): Promise<{ userId: string; token: string; expiresAt: Date; usedAt: Date | null } | undefined>;
  markPasswordResetTokenUsed(token: string): Promise<void>;

  // Notification preferences operations
  getNotificationPreferences(userId: string): Promise<NotificationPreferences | undefined>;
  upsertNotificationPreferences(userId: string, data: Partial<InsertNotificationPreferences>): Promise<NotificationPreferences>;

  // Notifications (in-app feed)
  listUserNotifications(userId: string, opts?: { limit?: number; unreadOnly?: boolean }): Promise<Notification[]>;
  countUnreadNotifications(userId: string): Promise<number>;
  markNotificationRead(id: number, userId: string): Promise<void>;
  markAllNotificationsRead(userId: string): Promise<void>;

  // Push subscriptions (web)
  upsertPushSubscription(data: InsertPushSubscription): Promise<PushSubscription>;
  deletePushSubscriptionByEndpoint(userId: string, endpoint: string): Promise<void>;
  listPushSubscriptions(userId: string): Promise<PushSubscription[]>;

  // Expo push tokens (mobile)
  upsertExpoPushToken(userId: string, token: string, platform: "ios" | "android"): Promise<UserPushToken>;
  deleteExpoPushToken(userId: string, token: string): Promise<void>;
  listExpoPushTokens(userId: string): Promise<UserPushToken[]>;

  // Exercise Library operations
  getExercises(filters?: {
    mainMuscle?: string[];
    equipment?: string[];
    movement?: string[];
    mechanics?: string[];
    level?: string[];
    limit?: number;
    offset?: number;
  }): Promise<ExerciseLibraryItem[]>;
  getExerciseById(id: number): Promise<ExerciseLibraryItem | undefined>;
  searchExercises(query: string): Promise<ExerciseLibraryItem[]>;
  createExercise(exercise: InsertExerciseLibraryItem): Promise<ExerciseLibraryItem>;
  updateExercise(id: number, exercise: Partial<InsertExerciseLibraryItem>): Promise<ExerciseLibraryItem>;
  deleteExercise(id: number): Promise<void>;

  // Program operations
  getPrograms(filters?: {
    goal?: string;
    equipment?: string;
    duration?: string;
    programmeType?: string;
  }): Promise<Program[]>;
  getProgramById(id: number): Promise<Program | undefined>;
  getProgramsByIds(ids: number[]): Promise<Program[]>;
  createProgram(program: InsertProgram): Promise<Program>;
  updateProgram(id: number, program: Partial<InsertProgram>): Promise<Program>;
  deleteProgram(id: number): Promise<void>;

  // Workout operations
  getWorkouts(filters?: {
    category?: string;
    difficulty?: string;
    routineType?: string;
  }): Promise<Workout[]>;
  getWorkoutById(id: number): Promise<Workout | undefined>;
  getWorkoutFirstExerciseImage(workoutId: number): Promise<string | null>;
  getWorkoutFirstExerciseImagesBatch(workoutIds: number[]): Promise<Map<number, string | null>>;
  getWorkoutsByIds(ids: number[]): Promise<Workout[]>;
  createWorkout(workout: InsertWorkout): Promise<Workout>;
  updateWorkout(id: number, workout: Partial<InsertWorkout>): Promise<Workout>;
  deleteWorkout(id: number): Promise<void>;

  // Program exercise operations (block-based only)
  getProgramExercises(workoutId: number): Promise<any[]>;
  getAllProgramExercises(programId: number): Promise<any[]>;
  getWorkoutIdsByName(workoutName: string, programId: number): Promise<number[]>;
  getProgramIdFromWorkoutId(workoutId: number): Promise<number | null>;

  // Program week and day lookups
  getProgramWeekById(id: number): Promise<ProgramWeek | undefined>;
  getProgramDayById(id: number): Promise<ProgramDay | undefined>;
  
  // Program workouts operations
  getProgrammeWorkouts(programId: number): Promise<ProgrammeWorkout[]>;
  getProgrammeWorkoutById(id: number): Promise<ProgrammeWorkout | undefined>;
  createProgrammeWorkout(programId: number, workout: { 
    name: string; 
    description?: string;
    workoutType?: string;
    category?: string;
    difficulty?: string;
    duration?: number;
    intervalRounds?: number;
    intervalRestAfterRound?: string;
  }): Promise<ProgrammeWorkout>;
  updateProgrammeWorkout(id: number, workout: { 
    name?: string; 
    description?: string | null;
    workoutType?: string;
    category?: string;
    difficulty?: string;
    duration?: number;
    intervalRounds?: number;
    intervalRestAfterRound?: string;
  }): Promise<ProgrammeWorkout>;
  deleteProgrammeWorkout(workoutId: number): Promise<void>;

  // Program enrollment operations
  enrollUserInProgram(userId: string, programId: number, startDate?: Date, programType?: 'main' | 'supplementary', forceReplace?: boolean, allowQueue?: boolean): Promise<any>;
  scheduleProgram(userId: string, programId: number, startDate: Date, programType?: 'main' | 'supplementary'): Promise<any>;
  getUserEnrolledPrograms(userId: string): Promise<any[]>;
  isUserEnrolledInProgram(userId: string, programId: number): Promise<boolean>;
  getEnrollmentById(enrollmentId: number): Promise<any | null>;
  getUserProgramTimeline(userId: string): Promise<any>;
  getEnrolledProgramDetails(userId: string, enrollmentId: number): Promise<any>;
  updateEnrollmentProgress(enrollmentId: number, workoutsCompleted: number): Promise<any>;
  calculateProgramTotalWorkouts(programId: number): Promise<number>;
  removeSupplementaryProgram(userId: string): Promise<void>;
  unenrollFromProgram(userId: string, enrollmentId: number): Promise<void>;
  rescheduleEnrollment(userId: string, enrollmentId: number, newStartDate: Date): Promise<any>;
  getTodayWorkout(userId: string): Promise<any>;
  getAllWorkoutsForDate(userId: string, date: Date): Promise<any[]>;
  backfillEnrollmentSnapshots(): Promise<{ processed: number; skipped: number }>;
  getEnrollmentWorkoutBlocks(enrollmentWorkoutId: number): Promise<any[]>;
  getEnrollmentWorkoutsForUser(enrollmentId: number): Promise<any[]>;
  addExerciseToEnrollmentWorkouts(enrollmentId: number, templateWorkoutId: number, exerciseLibraryId: number, config: { sets: any; durationType?: string; tempo?: string; load?: string; notes?: string; section?: string }, applyScope: 'next' | 'all_future', currentWeekNumber: number, currentDayNumber?: number): Promise<{ added: number }>;

  // Scheduled workout operations
  scheduleWorkout(userId: string, workoutId: number, workoutType: 'individual' | 'programme', workoutName: string, scheduledDate: Date): Promise<ScheduledWorkout>;
  getScheduledWorkouts(userId: string, fromDate?: Date, toDate?: Date): Promise<ScheduledWorkout[]>;
  getScheduledWorkoutsForDate(userId: string, date: Date): Promise<ScheduledWorkout[]>;
  getScheduledWorkoutsInRange(userId: string, startDate: Date, endDate: Date): Promise<ScheduledWorkout[]>;
  getProgrammeWorkoutsInRange(userId: string, startDate: Date, endDate: Date): Promise<any[]>;
  moveScheduledWorkout(userId: string, scheduledWorkoutId: number, newDate: Date): Promise<ScheduledWorkout | null>;
  moveEnrollmentWorkout(userId: string, enrollmentWorkoutId: number, newDate: Date): Promise<any | null>;
  revertEnrollmentWorkoutMove(userId: string, enrollmentWorkoutId: number): Promise<any | null>;
  regenerateEnrollmentSnapshots(): Promise<{ processed: number; errors: number }>;
  deleteScheduledWorkout(userId: string, scheduledWorkoutId: number): Promise<void>;

  // User enrollment customization operations
  createWorkoutCustomization(customization: InsertUserEnrollmentWorkoutCustomization): Promise<UserEnrollmentWorkoutCustomization>;
  getWorkoutCustomizations(enrollmentId: number): Promise<UserEnrollmentWorkoutCustomization[]>;
  updateWorkoutCustomization(id: number, customization: Partial<InsertUserEnrollmentWorkoutCustomization>): Promise<UserEnrollmentWorkoutCustomization>;
  deleteWorkoutCustomization(id: number): Promise<void>;
  
  createExerciseCustomization(customization: InsertUserEnrollmentExerciseCustomization): Promise<UserEnrollmentExerciseCustomization>;
  getExerciseCustomizations(enrollmentId: number): Promise<UserEnrollmentExerciseCustomization[]>;
  updateExerciseCustomization(id: number, customization: Partial<InsertUserEnrollmentExerciseCustomization>): Promise<UserEnrollmentExerciseCustomization>;
  deleteExerciseCustomization(id: number): Promise<void>;

  // Workout block operations (superset, triset, circuit support)
  createWorkoutBlock(block: InsertWorkoutBlock): Promise<WorkoutBlock>;
  getWorkoutBlocks(workoutId: number): Promise<WorkoutBlock[]>;
  updateWorkoutBlock(id: number, block: Partial<InsertWorkoutBlock>): Promise<WorkoutBlock>;
  deleteWorkoutBlock(id: number): Promise<void>;
  deleteWorkoutBlocksByWorkoutId(workoutId: number): Promise<void>;
  
  createBlockExercise(exercise: InsertBlockExercise): Promise<BlockExercise>;
  getBlockExercises(blockId: number): Promise<BlockExercise[]>;
  updateBlockExercise(id: number, exercise: Partial<InsertBlockExercise>): Promise<BlockExercise>;
  deleteBlockExercise(id: number): Promise<void>;

  // Programme workout block operations
  getProgrammeWorkoutBlocks(workoutId: number): Promise<any[]>;
  createProgrammeWorkoutBlock(block: any): Promise<any>;
  updateProgrammeWorkoutBlock(id: number, block: any): Promise<any>;
  deleteProgrammeWorkoutBlock(id: number): Promise<void>;
  swapProgrammeBlockPositions(blockId1: number, blockId2: number): Promise<void>;
  batchUpdateProgrammeWorkoutBlocks(workoutId: number, blocks: any[]): Promise<any[]>;
  createProgrammeBlockExercise(exercise: any): Promise<any>;
  updateProgrammeBlockExercise(id: number, exercise: any): Promise<any>;
  deleteProgrammeBlockExercise(id: number): Promise<void>;
  
  // Enrollment-aware workout blocks (applies user-specific substitutions)
  getProgrammeWorkoutBlocksForEnrollment(workoutId: number, enrollmentId: number): Promise<any[]>;
  getActiveSubstitutionMappings(enrollmentId: number): Promise<Map<number, {substitutedExerciseId: number, exerciseName: string, imageUrl: string | null, muxPlaybackId: string | null, trainInstead?: boolean}>>;
  
  getActiveVolumeReductions(enrollmentId: number): Promise<Map<number, { reducedSets: any; originalSets: any; tier: string | null; reason: string | null }>>;
  getActiveRestedSlots(enrollmentId: number): Promise<Set<number>>;

  // Step 5: Restorable substitutions for cleared body map issues
  getRestorableSubstitutions(userId: string, bodyAreaName: string): Promise<{
    modificationRecordId: number;
    matchedOutcomeId: number;
    substitutions: Array<{
      id: number;
      exerciseInstanceId: number;
      originalExerciseId: number;
      originalExerciseName: string;
      originalImageUrl: string | null;
      substitutedExerciseId: number | null; // null for a reduction - same exercise
      substitutedExerciseName: string;
      substitutedImageUrl: string | null;
      workoutName: string;
      action: 'swap' | 'reduce' | 'rest';
      changeSummary: string | null;
    }>;
  } | null>;
  restoreSubstitutionsByOutcome(userId: string, matchedOutcomeId: number, bodyMapLogId: number, mappingIdsToRestore?: number[], modificationRecordId?: number): Promise<{ restoredCount: number; keptCount: number }>;
  markModificationRecordCleared(userId: string, matchedOutcomeId: number, bodyMapLogId: number): Promise<void>;
  markModificationRecordClearedById(recordId: number, bodyMapLogId: number): Promise<void>;

  // Video operations
  getVideos(category?: string): Promise<Video[]>;
  getVideosByIds(ids: number[]): Promise<Video[]>;
  getVideoById(id: number): Promise<Video | undefined>;
  searchVideos(query: string): Promise<Video[]>;
  createVideo(video: InsertVideo): Promise<Video>;
  updateVideo(id: number, video: Partial<InsertVideo>): Promise<Video>;
  deleteVideo(id: number): Promise<void>;

  // Recipe operations (admin/master library only — userId IS NULL)
  getRecipes(category?: string): Promise<Recipe[]>;
  getRecipesByIds(ids: number[]): Promise<Recipe[]>;
  getRecipeById(id: number): Promise<Recipe | undefined>;
  searchRecipes(query: string): Promise<Recipe[]>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  updateRecipe(id: number, recipe: Partial<InsertRecipe>): Promise<Recipe>;
  deleteRecipe(id: number): Promise<void>;

  // Custom user-owned recipes (private to a single user)
  getUserCustomRecipes(userId: string): Promise<Recipe[]>;
  getCustomRecipeForUser(userId: string, id: number): Promise<Recipe | undefined>;
  createCustomRecipe(userId: string, recipe: Partial<InsertRecipe>): Promise<Recipe>;
  updateCustomRecipe(userId: string, id: number, recipe: Partial<InsertRecipe>): Promise<Recipe | undefined>;
  deleteCustomRecipe(userId: string, id: number): Promise<boolean>;
  countMealPlanReferencesToRecipe(recipeId: number): Promise<number>;

  // User progress operations
  getUserProgress(userId: string, limit?: number): Promise<UserProgress[]>;
  createUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getLatestUserProgress(userId: string): Promise<UserProgress | undefined>;

  // Check-in operations
  getUserCheckIns(userId: string): Promise<CheckIn[]>;
  createCheckIn(checkIn: InsertCheckIn): Promise<CheckIn>;
  getLatestCheckIn(userId: string): Promise<CheckIn | undefined>;

  // Weekly AI check-in operations
  getWeeklyCheckin(userId: string, weekStart: Date): Promise<WeeklyCheckin | undefined>;
  getWeeklyCheckinById(id: number): Promise<WeeklyCheckin | undefined>;
  getUserWeeklyCheckins(userId: string, limit?: number): Promise<WeeklyCheckin[]>;
  createWeeklyCheckin(checkIn: InsertWeeklyCheckin): Promise<WeeklyCheckin>;
  updateWeeklyCheckinSuggestions(id: number, accepted: string[], dismissed: string[]): Promise<WeeklyCheckin>;
  updateWeeklyCheckinPayload(id: number, payload: any): Promise<WeeklyCheckin>;
  updateProgressPictureUrl(id: number, imageUrl: string): Promise<void>;

  // Body map operations
  getBodyMapLogs(userId: string): Promise<BodyMapLog[]>;
  getBodyMapLogById(id: number): Promise<BodyMapLog | undefined>;
  createBodyMapLog(log: InsertBodyMapLog): Promise<BodyMapLog>;
  updateBodyMapLog(id: number, updates: Partial<InsertBodyMapLog>): Promise<BodyMapLog>;
  deleteBodyMapLog(userId: string, bodyPart: string, view: string): Promise<void>;
  deleteBodyMapLogById(userId: string, id: number): Promise<void>;

  // Reassessment reminder operations
  createReassessmentReminder(reminder: InsertReassessmentReminder): Promise<ReassessmentReminder>;
  completeReassessmentReminders(userId: string, bodyArea: string, completedByLogId: number): Promise<number>;
  getDueReassessmentReminders(userId: string): Promise<ReassessmentReminder[]>;
  getRemindersForDate(userId: string, date: Date): Promise<ReassessmentReminder[]>;
  getAllReassessmentReminders(userId: string): Promise<ReassessmentReminder[]>;
  getReassessmentRemindersByBodyArea(userId: string, bodyArea: string): Promise<ReassessmentReminder[]>;
  snoozeReassessmentReminder(reminderId: number, userId: string, days: number): Promise<ReassessmentReminder | null>;

  // Bookmark operations (favorites)
  getUserBookmarks(userId: string): Promise<Bookmark[]>;
  getUserBookmarksByType(userId: string, contentType: string): Promise<Bookmark[]>;
  isContentBookmarked(userId: string, contentType: string, contentId: number): Promise<boolean>;
  createBookmark(bookmark: InsertBookmark): Promise<Bookmark>;
  deleteBookmark(userId: string, contentType: string, contentId: number): Promise<void>;

  // User notes operations
  getUserNotes(userId: string, contentType?: string, contentId?: number): Promise<UserNote[]>;
  createUserNote(note: InsertUserNote): Promise<UserNote>;
  updateUserNote(id: number, note: string, userId: string): Promise<UserNote | undefined>;

  // Search operations
  searchContent(query: string): Promise<{
    programs: Program[];
    videos: Video[];
    recipes: Recipe[];
  }>;

  // Injury tracking operations
  getInjuryLogs(userId: string): Promise<InjuryLog[]>;
  getInjuryLogById(id: number, userId?: string): Promise<InjuryLog | undefined>;
  createInjuryLog(log: InsertInjuryLog): Promise<InjuryLog>;
  updateInjuryLog(id: number, updates: Partial<InsertInjuryLog>, userId: string): Promise<InjuryLog | undefined>;
  deleteInjuryLog(id: number, userId: string): Promise<boolean>;

  // Daily severity tracking
  getDailySeverityLogs(injuryLogId: number, days?: number): Promise<DailySeverityLog[]>;
  createDailySeverityLog(log: InsertDailySeverityLog): Promise<DailySeverityLog>;
  getLatestSeverityForInjury(injuryLogId: number): Promise<DailySeverityLog | undefined>;

  // Recovery actions
  getRecoveryActions(injuryLogId: number): Promise<RecoveryAction[]>;
  createRecoveryAction(action: InsertRecoveryAction): Promise<RecoveryAction>;
  getRecoveryActionById(id: number, userId?: string): Promise<RecoveryAction | undefined>;
  updateRecoveryAction(id: number, updates: Partial<InsertRecoveryAction>, userId: string): Promise<RecoveryAction | undefined>;
  deleteRecoveryAction(id: number, userId: string): Promise<boolean>;

  // Recovery compliance
  getRecoveryCompliance(recoveryActionId: number, days?: number): Promise<RecoveryCompliance[]>;
  createRecoveryCompliance(compliance: InsertRecoveryCompliance): Promise<RecoveryCompliance>;
  getComplianceStats(recoveryActionId: number, days: number): Promise<{ total: number; completed: number; percentage: number }>;

  // Recovery alerts
  getRecoveryAlerts(userId: string, unreadOnly?: boolean): Promise<RecoveryAlert[]>;
  createRecoveryAlert(alert: InsertRecoveryAlert): Promise<RecoveryAlert>;
  markAlertAsRead(id: number, userId: string): Promise<boolean>;
  dismissAlert(id: number, userId: string): Promise<boolean>;

  // Smart feedback logic
  analyzeInjuryProgress(injuryLogId: number): Promise<{
    trend: 'improving' | 'stable' | 'worsening';
    daysSinceLogged: number;
    averageSeverity: number;
    recommendAction: boolean;
  }>;

  // Meals operations
  getMeals(userId: string): Promise<Meal[]>;
  createMeal(meal: InsertMeal): Promise<Meal>;
  deleteMeal(id: number, userId: string): Promise<boolean>;

  // Progress photos operations
  getProgressPhotos(userId: string): Promise<ProgressPhoto[]>;
  createProgressPhoto(photo: InsertProgressPhoto): Promise<ProgressPhoto>;
  deleteProgressPhoto(id: number, userId: string): Promise<boolean>;

  // Body stats operations
  getBodyStats(userId: string): Promise<BodyStats[]>;
  createBodyStats(stats: InsertBodyStats): Promise<BodyStats>;
  deleteBodyStats(id: number, userId: string): Promise<boolean>;

  // Workout sessions operations
  getWorkoutSessions(userId: string): Promise<WorkoutSession[]>;
  createWorkoutSession(session: InsertWorkoutSession): Promise<WorkoutSession>;
  deleteWorkoutSession(id: number, userId: string): Promise<boolean>;

  // Calendar/Activity aggregation
  getActivitiesByDateRange(userId: string, startDate?: Date, endDate?: Date): Promise<any>;

  // Recovery plan suggestions operations
  createRecoveryPlanSuggestion(plan: InsertRecoveryPlanSuggestion): Promise<RecoveryPlanSuggestion>;
  getRecoveryPlansByUser(userId: string): Promise<RecoveryPlanSuggestion[]>;
  getRecoveryPlanById(id: number): Promise<RecoveryPlanSuggestion | undefined>;
  updateRecoveryPlanStatus(id: number, status: string): Promise<RecoveryPlanSuggestion>;

  // Program modification suggestions operations
  createProgramModificationSuggestion(modification: InsertProgramModificationSuggestion): Promise<ProgramModificationSuggestion>;
  getProgramModificationsByRecoveryPlan(recoveryPlanId: number): Promise<ProgramModificationSuggestion[]>;
  getProgramModificationById(id: number): Promise<ProgramModificationSuggestion | undefined>;
  updateProgramModificationStatus(id: number, status: string): Promise<ProgramModificationSuggestion>;
  updateAllModificationStatuses(recoveryPlanId: number, status: string): Promise<void>;

  // Body Map Configuration operations
  getBodyMapAreas(): Promise<BodyMapArea[]>;
  createBodyMapArea(area: InsertBodyMapArea): Promise<BodyMapArea>;
  updateBodyMapArea(id: number, area: Partial<InsertBodyMapArea>): Promise<BodyMapArea>;
  deleteBodyMapArea(id: number): Promise<void>;

  getBodyMapQuestionsByArea(areaId: number): Promise<BodyMapQuestion[]>;
  createBodyMapQuestion(question: InsertBodyMapQuestion): Promise<BodyMapQuestion>;
  updateBodyMapQuestion(id: number, question: Partial<InsertBodyMapQuestion>): Promise<BodyMapQuestion>;
  deleteBodyMapQuestion(id: number): Promise<void>;

  getBodyMapAnswersByQuestion(questionId: number): Promise<BodyMapAnswerOption[]>;
  createBodyMapAnswer(answer: InsertBodyMapAnswerOption): Promise<BodyMapAnswerOption>;
  updateBodyMapAnswer(id: number, answer: Partial<InsertBodyMapAnswerOption>): Promise<BodyMapAnswerOption>;
  deleteBodyMapAnswer(id: number): Promise<void>;
  getFollowUpTriggersByArea(areaId: number): Promise<{ trainingImpact: string | null }[]>;

  getBodyMapMovementOptionsByArea(areaId: number): Promise<BodyMapMovementOption[]>;
  getAllBodyMapMovementOptions(): Promise<BodyMapMovementOption[]>;
  createBodyMapMovementOption(option: InsertBodyMapMovementOption): Promise<BodyMapMovementOption>;
  updateBodyMapMovementOption(id: number, option: Partial<InsertBodyMapMovementOption>): Promise<BodyMapMovementOption>;
  deleteBodyMapMovementOption(id: number): Promise<void>;

  getBodyMapTemplatesByArea(areaId: number): Promise<BodyMapRecoveryTemplate[]>;
  createBodyMapTemplate(template: InsertBodyMapRecoveryTemplate): Promise<BodyMapRecoveryTemplate>;
  updateBodyMapTemplate(id: number, template: Partial<InsertBodyMapRecoveryTemplate>): Promise<BodyMapRecoveryTemplate>;
  deleteBodyMapTemplate(id: number): Promise<void>;

  getBodyMapRulesByTemplate(templateId: number): Promise<BodyMapTemplateRule[]>;
  createBodyMapRule(rule: InsertBodyMapTemplateRule): Promise<BodyMapTemplateRule>;
  updateBodyMapRule(id: number, rule: Partial<InsertBodyMapTemplateRule>): Promise<BodyMapTemplateRule>;
  deleteBodyMapRule(id: number): Promise<void>;

  // Universal guidance rules
  getBodyMapGuidanceRules(): Promise<BodyMapGuidanceRule[]>;
  createBodyMapGuidanceRule(rule: InsertBodyMapGuidanceRule): Promise<BodyMapGuidanceRule>;
  updateBodyMapGuidanceRule(id: number, rule: Partial<InsertBodyMapGuidanceRule>): Promise<BodyMapGuidanceRule>;
  deleteBodyMapGuidanceRule(id: number): Promise<void>;

  // Body Map Outcomes - outcome-based decision framework
  getBodyMapOutcomesByArea(areaId: number): Promise<BodyMapOutcome[]>;
  getBodyMapOutcomeById(id: number): Promise<BodyMapOutcome | undefined>;
  createBodyMapOutcome(outcome: InsertBodyMapOutcome): Promise<BodyMapOutcome>;
  updateBodyMapOutcome(id: number, outcome: Partial<InsertBodyMapOutcome>): Promise<BodyMapOutcome>;
  deleteBodyMapOutcome(id: number): Promise<void>;
  findMatchingOutcome(bodyAreaId: number, severity: number, trainingImpact: string | null, movementImpact: string | null, flaggedPatterns?: string[] | null): Promise<BodyMapOutcome | null>;

  // Recovery plan generation from configuration
  findMatchingRecoveryTemplate(bodyPart: string, severity: number, answers: Record<number, string>): Promise<BodyMapRecoveryTemplate | null>;

  // Goals operations
  getGoals(userId: string): Promise<Goal[]>;
  getGoalById(id: number, userId?: string): Promise<Goal | undefined>;
  getActiveBodyweightGoals(userId: string): Promise<Goal[]>;
  getActiveNutritionGoals(userId: string): Promise<Goal[]>;
  createGoal(goal: InsertGoal): Promise<Goal>;
  updateGoal(id: number, goal: Partial<InsertGoal>, userId: string): Promise<Goal | undefined>;
  deleteGoal(id: number, userId: string): Promise<boolean>;
  syncBodyweightGoals(userId: string, weight: number): Promise<void>;
  archiveGoal(id: number): Promise<Goal>;
  getGoalProgress(goalId: number, userId: string): Promise<{ current: number; target: number; label: string; percentage: number } | null>;

  // User Habit Library operations
  getUserHabitLibrary(userId: string): Promise<UserHabitLibraryEntry[]>;
  createUserHabitLibraryEntry(entry: InsertUserHabitLibraryEntry): Promise<UserHabitLibraryEntry>;
  updateUserHabitLibraryEntry(id: number, data: Partial<InsertUserHabitLibraryEntry>, userId: string): Promise<UserHabitLibraryEntry | undefined>;
  deleteUserHabitLibraryEntry(id: number, userId: string): Promise<boolean>;

  // Habit Templates operations
  getHabitTemplates(): Promise<HabitTemplate[]>;
  getHabitTemplateById(id: number): Promise<HabitTemplate | undefined>;

  // Habits operations
  getHabits(userId: string): Promise<Habit[]>;
  getHabitById(id: number, userId?: string): Promise<Habit | undefined>;
  createHabit(habit: InsertHabit): Promise<Habit>;
  updateHabit(id: number, habit: Partial<InsertHabit>, userId?: string): Promise<Habit | undefined>;
  deleteHabit(id: number, userId: string): Promise<boolean>;
  completeHabit(habitId: number, userId: string, date?: Date): Promise<HabitCompletion | undefined>;
  uncompleteHabit(habitId: number, userId: string, date: Date): Promise<boolean>;
  getHabitCompletions(habitId: number, userId?: string): Promise<HabitCompletion[]>;
  getHabitCompletionsForDate(userId: string, date: Date): Promise<{ habitId: number; completedDate: Date }[]>;
  updateHabitStreak(habitId: number): Promise<void>;

  // Learn Topics operations
  getLearnTopics(): Promise<LearnTopic[]>;
  getLearnTopicBySlug(slug: string): Promise<LearnTopic | undefined>;
  getLearnTopicById(id: number): Promise<LearnTopic | undefined>;
  getTopicCompletionStats(userId: string, topicId: number): Promise<{ pathsCompleted: number; totalPaths: number; videosWatched: number; totalVideos: number }>;

  // Learning Paths operations
  getLearningPaths(topicId?: number): Promise<LearningPath[]>;
  getLearningPathsByTopic(topicId: number): Promise<LearningPath[]>;
  getLearningPathById(id: number): Promise<LearningPath | undefined>;
  getPathContentItems(pathId: number): Promise<PathContentItem[]>;
  getPathContentItemsByTopic(topicId: number): Promise<PathContentItem[]>;
  
  // Unified Content Library operations
  getContentLibraryByTopic(topicId: number): Promise<LearnContentLibraryItem[]>;
  getPathContentFromLibrary(pathId: number): Promise<(LearnContentLibraryItem & { orderIndex: number; isRequired: boolean | null; pathContentId: number })[]>;
  addContentToPath(pathId: number, libraryItemId: number, orderIndex: number): Promise<LearningPathContentItem>;
  removeContentFromPath(pathId: number, libraryItemId: number): Promise<void>;
  reorderPathContent(pathId: number, orderedLibraryItemIds: number[]): Promise<void>;
  getUserPathAssignments(userId: string): Promise<UserPathAssignment[]>;
  createUserPathAssignment(userId: string, pathId: number): Promise<UserPathAssignment>;
  deleteUserPathAssignment(userId: string, pathId: number): Promise<void>;

  // Learning Path Content Progress operations
  getPathContentProgress(userId: string, pathId: number): Promise<UserPathContentProgress[]>;
  markContentComplete(userId: string, pathId: number, contentItemId: number): Promise<UserPathContentProgress>;
  markContentIncomplete(userId: string, pathId: number, contentItemId: number): Promise<void>;

  // Active Workout Log operations
  createWorkoutLog(log: any): Promise<any>;
  getWorkoutLogById(id: number, userId?: string): Promise<any>;
  getUserWorkoutLogs(userId: string, limit?: number): Promise<any[]>;
  getActiveWorkoutLog(userId: string): Promise<any>;
  getCompletedWorkoutLogByContext(userId: string, enrollmentId: number, week: number, day: number): Promise<any>;
  getCompletedWorkoutLogByWorkoutId(userId: string, workoutId: number): Promise<any>;
  updateWorkoutLog(id: number, updates: any, userId?: string): Promise<any>;
  completeWorkoutLog(id: number): Promise<any>;
  cancelWorkoutLog(id: number, userId?: string): Promise<boolean>;
  deleteWorkoutLog(id: number): Promise<void>;
  recomputeExerciseSnapshots(userId: string, exerciseLibraryIds: number[]): Promise<void>;
  
  // Workout Exercise Log operations
  createWorkoutExerciseLog(log: any): Promise<any>;
  getWorkoutExerciseLogs(workoutLogId: number, userId?: string): Promise<any[]>;
  ownsExerciseLog(exerciseLogId: number, userId: string): Promise<boolean>;
  updateWorkoutExerciseLog(id: number, updates: any, userId?: string): Promise<any>;
  deleteWorkoutExerciseLog(id: number, userId?: string): Promise<boolean>;
  
  // Workout Set Log operations
  createWorkoutSetLog(log: any): Promise<any>;
  getWorkoutSetLogs(exerciseLogId: number, userId?: string): Promise<any[]>;
  updateWorkoutSetLog(id: number, updates: any, userId?: string): Promise<any>;
  bulkUpdateWorkoutSetLogs(logs: { id: number; updates: any }[], userId?: string): Promise<any[]>;
  deleteWorkoutSetLog(id: number, userId?: string): Promise<boolean>;
  
  // Get previous workout performance for an exercise
  getPreviousExercisePerformance(userId: string, exerciseLibraryId: number): Promise<any>;

  // Video workout progress operations
  getVideoWorkoutProgress(userId: string, workoutId: number): Promise<VideoWorkoutProgress | undefined>;
  saveVideoWorkoutProgress(userId: string, workoutId: number, progressTime: number, duration: number, completed?: boolean): Promise<VideoWorkoutProgress>;
  
  // Exercise Snapshot operations (PR and performance tracking)
  getExerciseSnapshot(userId: string, exerciseLibraryId: number): Promise<any>;
  updateExerciseSnapshot(userId: string, exerciseLibraryId: number, setData: { reps?: number; weight?: number; timeSeconds?: number }): Promise<any>;
  getUserExerciseSnapshots(userId: string): Promise<any[]>;
  
  // Enhanced workout completion with auto-calculations
  completeWorkoutLogWithRating(id: number, workoutRating: number, durationOverrideSeconds?: number): Promise<any>;

  // Nutrition tracking operations
  getNutritionGoal(userId: string): Promise<NutritionGoal | undefined>;
  createOrUpdateNutritionGoal(userId: string, goal: { calorieTarget: number; proteinTarget: number; carbsTarget: number; fatTarget: number }): Promise<NutritionGoal>;
  getFoodLogsForDate(userId: string, date: Date): Promise<FoodLog[]>;
  getNutritionHistory(userId: string, days: number): Promise<{ date: string; calories: number; protein: number; carbs: number; fat: number }[]>;
  createFoodLog(log: InsertFoodLog): Promise<FoodLog>;
  updateFoodLog(id: number, updates: Partial<InsertFoodLog>, userId: string): Promise<FoodLog | undefined>;
  deleteFoodLog(id: number, userId: string): Promise<boolean>;

  // Supplement operations
  getUserSupplements(userId: string): Promise<Supplement[]>;
  getAllUserSupplements(userId: string): Promise<Supplement[]>;
  getSupplementById(id: number): Promise<Supplement | null>;
  createSupplement(supplement: InsertSupplement): Promise<Supplement>;
  updateSupplement(id: number, data: Partial<InsertSupplement>): Promise<Supplement>;
  deleteSupplement(id: number, userId: string): Promise<boolean>;
  permanentlyDeleteSupplement(id: number, userId: string): Promise<boolean>;
  hasSupplementLogs(supplementId: number, userId?: string): Promise<boolean>;
  getSupplementLogsForDate(userId: string, date: Date): Promise<SupplementLog[]>;
  getSupplementLogs(userId: string, supplementId: number): Promise<SupplementLog[]>;
  getSupplementStats(userId: string, supplementId: number): Promise<{ totalLogs: number; currentStreak: number; longestStreak: number; monthlyPercentage: number }>;
  toggleSupplementTaken(userId: string, supplementId: number, date: Date): Promise<{ taken: boolean }>;
  
  // Enhanced Meal/Food operations
  getMealLogsForDate(userId: string, date: Date): Promise<MealLog[]>;
  getMealLogWithFoods(mealLogId: number): Promise<{ mealLog: MealLog; foods: MealFoodEntry[] } | null>;
  createMealLog(log: InsertMealLog): Promise<MealLog>;
  getOrCreateMealLog(userId: string, date: Date, mealName: string): Promise<MealLog>;
  deleteMealLog(id: number, userId: string): Promise<boolean>;
  addFoodToMeal(entry: InsertMealFoodEntry): Promise<MealFoodEntry>;
  updateMealFoodEntry(id: number, updates: Partial<InsertMealFoodEntry>, userId: string): Promise<MealFoodEntry | undefined>;
  deleteMealFoodEntry(id: number, userId: string): Promise<boolean>;
  getMealDayTotals(userId: string, date: Date): Promise<{ calories: number; protein: number; carbs: number; fat: number }>;
  
  // Food History operations
  getUserFoodHistory(userId: string, limit?: number): Promise<UserFoodHistoryItem[]>;
  searchUserFoodHistory(userId: string, query: string): Promise<UserFoodHistoryItem[]>;
  addOrUpdateFoodHistory(userId: string, food: Omit<InsertUserFoodHistoryItem, 'userId'>): Promise<UserFoodHistoryItem>;
  deleteFoodHistoryItem(id: number, userId: string): Promise<boolean>;
  
  // Saved Meal Templates operations
  getUserSavedMeals(userId: string): Promise<SavedMealTemplate[]>;
  getSavedMealWithItems(savedMealId: number, userId?: string): Promise<{ template: SavedMealTemplate; items: SavedMealItem[] } | null>;
  createSavedMealTemplate(template: InsertSavedMealTemplate): Promise<SavedMealTemplate>;
  updateSavedMealTemplate(id: number, updates: Partial<InsertSavedMealTemplate>, userId: string): Promise<SavedMealTemplate | undefined>;
  deleteSavedMealTemplate(id: number, userId: string): Promise<boolean>;
  addItemToSavedMeal(item: InsertSavedMealItem, userId?: string): Promise<SavedMealItem | undefined>;
  deleteItemFromSavedMeal(id: number, userId: string): Promise<boolean>;
  addSavedMealToLog(userId: string, savedMealId: number, mealLogId: number, servings: number): Promise<MealFoodEntry[]>;
  
  // Recipe to Meal integration
  addRecipeToMeal(userId: string, recipeId: number, mealLogId: number, servings: number): Promise<MealFoodEntry>;
  
  // User Meal Categories operations
  getUserMealCategories(userId: string): Promise<UserMealCategory[]>;
  createUserMealCategory(category: InsertUserMealCategory): Promise<UserMealCategory>;
  updateUserMealCategory(id: number, updates: Partial<InsertUserMealCategory>, userId: string): Promise<UserMealCategory | undefined>;
  deleteUserMealCategory(id: number, userId: string): Promise<boolean>;
  initializeDefaultMealCategories(userId: string): Promise<UserMealCategory[]>;

  // Breath Work operations
  getBreathTechniques(): Promise<BreathTechnique[]>;
  getBreathTechniqueById(id: number): Promise<BreathTechnique | undefined>;
  getBreathTechniqueBySlug(slug: string): Promise<BreathTechnique | undefined>;
  createBreathTechnique(technique: InsertBreathTechnique): Promise<BreathTechnique>;
  updateBreathTechnique(id: number, technique: Partial<InsertBreathTechnique>): Promise<BreathTechnique>;
  deleteBreathTechnique(id: number): Promise<void>;
  
  getBreathWorkSessionLogs(userId: string, limit?: number): Promise<BreathWorkSessionLog[]>;
  getBreathWorkSessionLogById(id: number): Promise<BreathWorkSessionLog | null>;
  createBreathWorkSessionLog(session: InsertBreathWorkSessionLog): Promise<BreathWorkSessionLog>;
  deleteBreathWorkSessionLog(id: number): Promise<void>;
  getBreathWorkStats(userId: string): Promise<{ totalSessions: number; totalMinutes: number; currentStreak: number }>;
  
  getCustomBreathRoutines(userId: string): Promise<CustomBreathRoutine[]>;
  getCustomBreathRoutineById(id: number, userId?: string): Promise<CustomBreathRoutine | undefined>;
  createCustomBreathRoutine(routine: InsertCustomBreathRoutine): Promise<CustomBreathRoutine>;
  updateCustomBreathRoutine(id: number, routine: Partial<InsertCustomBreathRoutine>, userId: string): Promise<CustomBreathRoutine | undefined>;
  deleteCustomBreathRoutine(id: number, userId: string): Promise<boolean>;
  
  getBreathRoutinePhases(routineId: number): Promise<BreathRoutinePhase[]>;
  createBreathRoutinePhase(phase: InsertBreathRoutinePhase): Promise<BreathRoutinePhase>;
  updateBreathRoutinePhase(id: number, phase: Partial<InsertBreathRoutinePhase>): Promise<BreathRoutinePhase>;
  deleteBreathRoutinePhase(id: number): Promise<void>;
  deleteBreathRoutinePhasesByRoutineId(routineId: number): Promise<void>;
  
  getBreathFavourites(userId: string): Promise<BreathFavourite[]>;
  getBreathFavouritesWithTechniques(userId: string): Promise<(BreathFavourite & { technique: BreathTechnique })[]>;
  isBreathTechniqueFavourite(userId: string, techniqueId: number): Promise<boolean>;
  addBreathFavourite(favourite: InsertBreathFavourite): Promise<BreathFavourite>;
  removeBreathFavourite(userId: string, techniqueId: number): Promise<void>;

  // Meditation operations
  createMeditationSession(session: InsertMeditationSessionLog): Promise<MeditationSessionLog>;
  getMeditationSessions(userId: string, limit?: number): Promise<MeditationSessionLog[]>;
  getMeditationStats(userId: string): Promise<{ totalSessions: number; totalMinutes: number; currentStreak: number }>;

  // Gratitude Journal operations
  createGratitudeEntry(entry: InsertGratitudeEntry): Promise<GratitudeEntry>;
  getGratitudeEntries(userId: string, date?: string): Promise<GratitudeEntry[]>;
  getGratitudeEntryDates(userId: string): Promise<string[]>;

  // Meal Plan operations
  getUserMealPlan(userId: string): Promise<MealPlan | undefined>;
  getMealPlanWithDetails(mealPlanId: number): Promise<{ plan: MealPlan; days: (MealPlanDay & { meals: (MealPlanMeal & { recipe: Recipe })[] })[] } | undefined>;
  createMealPlan(plan: InsertMealPlan): Promise<MealPlan>;
  createMealPlanInactive(plan: InsertMealPlan): Promise<MealPlan>;
  activateMealPlan(planId: number, userId: string): Promise<void>;
  updateMealPlan(id: number, plan: Partial<InsertMealPlan>, userId: string): Promise<MealPlan | undefined>;
  deleteMealPlan(id: number, userId: string): Promise<boolean>;
  createMealPlanDay(day: InsertMealPlanDay): Promise<MealPlanDay>;
  updateMealPlanDay(id: number, day: Partial<InsertMealPlanDay>): Promise<MealPlanDay>;
  createMealPlanMeal(meal: InsertMealPlanMeal): Promise<MealPlanMeal>;
  updateMealPlanMeal(id: number, meal: Partial<InsertMealPlanMeal>): Promise<MealPlanMeal>;
  deleteMealPlanMeal(id: number): Promise<void>;
  getRecipesForMealPlan(options: {
    caloriesPerDay: number;
    macroSplit: string;
    mealsPerDay: number;
    dietaryPreference: string;
    excludedIngredients: string[];
    excludeRecipeIds?: number[];
    mealType?: string;
    targetCaloriesPerMeal?: number;
    maxCalories?: number;
    maxPrepTime?: number | null;
  }): Promise<Recipe[]>;
  getShoppingListByPlan(planId: number): Promise<ShoppingList | undefined>;
  upsertShoppingList(list: InsertShoppingList): Promise<ShoppingList>;
  updateShoppingListItems(id: number, items: ShoppingListItem[]): Promise<ShoppingList>;

  // Workday Engine - Positions operations
  getWorkdayPositions(): Promise<WorkdayPosition[]>;
  getAllWorkdayPositions(): Promise<WorkdayPosition[]>;
  getWorkdayPositionById(id: number): Promise<WorkdayPosition | undefined>;
  createWorkdayPosition(position: InsertWorkdayPosition): Promise<WorkdayPosition>;
  updateWorkdayPosition(id: number, position: Partial<InsertWorkdayPosition>): Promise<WorkdayPosition>;
  deleteWorkdayPosition(id: number): Promise<void>;
  reorderWorkdayPositions(orderedIds: number[]): Promise<void>;

  // Workday Engine - Micro-Resets operations
  getWorkdayMicroResets(targetArea?: string): Promise<WorkdayMicroReset[]>;
  getWorkdayMicroResetById(id: number): Promise<WorkdayMicroReset | undefined>;
  createWorkdayMicroReset(reset: InsertWorkdayMicroReset): Promise<WorkdayMicroReset>;
  updateWorkdayMicroReset(id: number, reset: Partial<InsertWorkdayMicroReset>): Promise<WorkdayMicroReset>;
  deleteWorkdayMicroReset(id: number): Promise<void>;

  // Workday Engine - Aches & Fixes operations
  getWorkdayAchesFixes(): Promise<WorkdayAchesFix[]>;
  getWorkdayAchesFixById(id: number): Promise<WorkdayAchesFix | undefined>;
  getWorkdayAchesFixByIssueType(issueType: string): Promise<WorkdayAchesFix | undefined>;
  createWorkdayAchesFix(fix: InsertWorkdayAchesFix): Promise<WorkdayAchesFix>;
  updateWorkdayAchesFix(id: number, fix: Partial<InsertWorkdayAchesFix>): Promise<WorkdayAchesFix>;
  deleteWorkdayAchesFix(id: number): Promise<void>;

  // Workday Engine - Desk Tips operations
  getWorkdayDeskTips(): Promise<WorkdayDeskTip[]>;
  getWorkdayDeskTipById(id: number): Promise<WorkdayDeskTip | undefined>;
  getWorkdayDeskTipByCode(issueCode: string): Promise<WorkdayDeskTip | undefined>;
  createWorkdayDeskTip(tip: InsertWorkdayDeskTip): Promise<WorkdayDeskTip>;
  updateWorkdayDeskTip(id: number, tip: Partial<InsertWorkdayDeskTip>): Promise<WorkdayDeskTip>;
  deleteWorkdayDeskTip(id: number): Promise<void>;

  // Workday Engine - User Profile operations
  getWorkdayUserProfile(userId: string): Promise<WorkdayUserProfile | undefined>;
  createWorkdayUserProfile(profile: InsertWorkdayUserProfile): Promise<WorkdayUserProfile>;
  updateWorkdayUserProfile(userId: string, profile: Partial<InsertWorkdayUserProfile>): Promise<WorkdayUserProfile>;
  upsertWorkdayUserProfile(userId: string, payload: Partial<InsertWorkdayUserProfile>): Promise<WorkdayUserProfile>;

  // Workday Engine - Desk Scans operations
  getWorkdayDeskScans(userId: string): Promise<WorkdayDeskScan[]>;
  getWorkdayDeskScanById(id: number): Promise<WorkdayDeskScan | null>;
  createWorkdayDeskScan(scan: InsertWorkdayDeskScan): Promise<WorkdayDeskScan>;
  deleteWorkdayDeskScan(id: number): Promise<void>;

  // Workday Engine - Per-user Desk Fix Tasks
  getUserDeskFixTasks(userId: string): Promise<UserDeskFixTask[]>;
  createUserDeskFixTask(task: InsertUserDeskFixTask): Promise<UserDeskFixTask>;
  updateUserDeskFixTaskStatus(id: number, status: 'todo' | 'done'): Promise<UserDeskFixTask>;
  deleteUserDeskFixTask(id: number): Promise<void>;
  getUserDeskFixTaskById(id: number): Promise<UserDeskFixTask | null>;

  // AI Coaching Settings operations
  getAiCoachingSetting(feature: string): Promise<AiCoachingSetting | undefined>;
  getAllAiCoachingSettings(): Promise<AiCoachingSetting[]>;
  upsertAiCoachingSetting(setting: InsertAiCoachingSetting): Promise<AiCoachingSetting>;

  // Badges and Milestones operations
  getAllBadges(): Promise<Badge[]>;
  getBadgeById(id: number): Promise<Badge | undefined>;
  getBadgesByCategory(category: string): Promise<Badge[]>;
  getUserBadges(userId: string, limit?: number): Promise<(UserBadge & { badge: Badge })[]>;
  getUserUnnotifiedBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]>;
  awardBadge(userId: string, badgeId: number): Promise<UserBadge | null>;
  markBadgeNotified(userBadgeId: number, userId: string): Promise<boolean>;
  resetBadgeNotified(userBadgeId: number): Promise<UserBadge | null>;
  markAllBadgesNotified(userId: string): Promise<void>;
  checkUserBadgeEligibility(userId: string): Promise<Badge[]>;

  // Coach Conversation operations
  getCoachConversations(userId: string): Promise<CoachConversation[]>;
  getCoachConversation(id: number, userId: string): Promise<CoachConversation | undefined>;
  createCoachConversation(userId: string, title: string, messages: any[]): Promise<CoachConversation>;
  linkCoachBriefingConversation(briefingId: number, userId: string, conversationId: number): Promise<void>;
  updateCoachConversation(id: number, userId: string, data: { messages?: any[]; title?: string }): Promise<CoachConversation | undefined>;
  deleteCoachConversation(id: number, userId: string): Promise<void>;

  // Proactive coach briefings
  getCoachBriefingForDay(userId: string, briefingDate: string, type: string): Promise<CoachBriefing | undefined>;
  getCoachBriefingById(id: number, userId: string): Promise<CoachBriefing | undefined>;
  createCoachBriefing(briefing: InsertCoachBriefing): Promise<CoachBriefing>;
  replaceCoachBriefing(
    userId: string,
    briefingDate: string,
    type: string,
    content: any,
    contextSnapshot: any,
  ): Promise<CoachBriefing | undefined>;
  listCoachBriefings(userId: string, limit?: number): Promise<CoachBriefing[]>;
  markCoachBriefingRead(id: number, userId: string): Promise<CoachBriefing | undefined>;
  markCoachBriefingDismissed(id: number, userId: string): Promise<CoachBriefing | undefined>;

  // Coach memory
  getCoachMemory(userId: string): Promise<CoachMemory[]>;
  getTopCoachMemory(userId: string, limit: number): Promise<CoachMemory[]>;
  upsertCoachMemory(userId: string, key: string, value: string, opts?: { category?: string; source?: string; importance?: number }): Promise<CoachMemory>;
  updateCoachMemory(id: number, userId: string, patch: Partial<Pick<CoachMemory, "value" | "category" | "importance">>): Promise<CoachMemory | undefined>;
  deleteCoachMemory(id: number, userId: string): Promise<void>;
  clearCoachMemory(userId: string): Promise<void>;

  // Recommendation feedback loop operations
  createRecommendationEvent(event: InsertRecommendationEvent): Promise<RecommendationEvent>;
  createRecommendationEvents(events: InsertRecommendationEvent[]): Promise<RecommendationEvent[]>;
  getRecommendationEventsForUser(userId: string): Promise<RecommendationEvent[]>;
  updateRecommendationEvent(id: number, data: Partial<InsertRecommendationEvent>): Promise<RecommendationEvent | undefined>;
  getRecommendationMetrics(programIds: number[]): Promise<{
    programId: number;
    totalRecommended: number;
    totalEnrolled: number;
    totalCompleted: number;
    totalAbandoned: number;
    avgCompletionPercent: number;
    enrollmentRate: number;
    completionRate: number;
  }[]>;
  getRecommendationMetricsByProfile(programIds: number[], intakeBucket: { environment?: string; experienceLevel?: string }): Promise<{
    programId: number;
    completionRate: number;
    avgCompletionPercent: number;
    sampleSize: number;
  }[]>;

  // Burnout Early Warning operations
  getBurnoutScore(userId: string): Promise<BurnoutScore | undefined>;
  getBurnoutScoreHistory(userId: string, startDate: Date, endDate: Date): Promise<BurnoutScore[]>;
  getWorkdayDeskSetups(): Promise<WorkdayDeskSetup[]>;
  getAllWorkdayDeskSetups(): Promise<WorkdayDeskSetup[]>;
  getWorkdayDeskSetupById(id: number): Promise<WorkdayDeskSetup | undefined>;
  createWorkdayDeskSetup(setup: InsertWorkdayDeskSetup): Promise<WorkdayDeskSetup>;
  updateWorkdayDeskSetup(id: number, setup: Partial<InsertWorkdayDeskSetup>): Promise<WorkdayDeskSetup>;
  deleteWorkdayDeskSetup(id: number): Promise<void>;
  reorderWorkdayDeskSetups(orderedIds: number[]): Promise<void>;
  getMonthlyBurnoutLog(userId: string): Promise<MonthlyBurnoutLogEntry[]>;
  createBurnoutScore(score: InsertBurnoutScore): Promise<BurnoutScore>;

  // Burnout settings (recovery mode)
  getBurnoutSettings(userId: string): Promise<BurnoutSettings | undefined>;
  upsertBurnoutSettings(userId: string, data: Partial<InsertBurnoutSettings>): Promise<BurnoutSettings>;

  // Health integrations
  getHealthIntegrations(userId: string): Promise<HealthIntegration[]>;
  upsertHealthIntegration(userId: string, provider: string, data: Partial<InsertHealthIntegration>): Promise<HealthIntegration>;

  // Check-in data for burnout computation
  getCheckInsInRange(userId: string, startDate: Date, endDate: Date): Promise<CheckIn[]>;

  // Company management
  getCompanies(search?: string): Promise<(Company & { userCount: number; activeUserCount: number })[]>;
  getCompanyById(id: number): Promise<(Company & { userCount: number; activeUserCount: number; benefits: CompanyBenefit[] }) | undefined>;
  createCompany(data: InsertCompany): Promise<Company>;
  updateCompany(id: number, data: Partial<InsertCompany>): Promise<Company>;
  deleteCompany(id: number): Promise<void>;

  // Company benefits
  getCompanyBenefits(companyId: number): Promise<CompanyBenefit[]>;
  createCompanyBenefit(data: InsertCompanyBenefit): Promise<CompanyBenefit>;
  updateCompanyBenefit(id: number, data: Partial<InsertCompanyBenefit>): Promise<CompanyBenefit>;
  deleteCompanyBenefit(id: number): Promise<void>;

  // Wellbeing contacts (Burnout Index -> Talk to Your Manager button)
  getCompanyForUser(userId: string): Promise<Company | undefined>;
  getWellbeingContacts(companyId: number, activeOnly?: boolean): Promise<CompanyWellbeingContact[]>;
  getWellbeingContactById(id: number): Promise<CompanyWellbeingContact | undefined>;
  createWellbeingContact(data: InsertCompanyWellbeingContact): Promise<CompanyWellbeingContact>;
  updateWellbeingContact(id: number, data: Partial<InsertCompanyWellbeingContact>): Promise<CompanyWellbeingContact>;
  deleteWellbeingContact(id: number): Promise<void>;
  getLastWellbeingRequest(userId: string, contactId?: number): Promise<WellbeingContactRequest | undefined>;
  logWellbeingRequest(data: InsertWellbeingContactRequest): Promise<WellbeingContactRequest>;

  // User-company linking
  assignUserToCompany(userId: string, companyId: number): Promise<void>;
  removeUserFromCompany(userId: string): Promise<void>;
  getUsersByCompany(companyId: number): Promise<User[]>;
  getUserCompanyBenefits(userId: string): Promise<CompanyBenefit[]>;

  // Departments
  getDepartments(companyId: number): Promise<Department[]>;
  createDepartment(data: InsertDepartment): Promise<Department>;
  updateDepartment(id: number, name: string): Promise<Department>;
  deleteDepartment(id: number): Promise<void>;

  // Company invites
  getCompanyInvites(companyId: number): Promise<CompanyInvite[]>;
  createCompanyInvites(invites: InsertCompanyInvite[]): Promise<CompanyInvite[]>;
  updateInviteStatus(id: number, status: string): Promise<void>;

  // Usage alerts
  getUsageAlerts(companyId: number): Promise<UsageAlert[]>;
  createUsageAlert(data: InsertUsageAlert): Promise<UsageAlert>;
  markAlertRead(id: number): Promise<void>;

  // Mindfulness Tools
  getMindfulnessTools(): Promise<MindfulnessTool[]>;
  getMindfulnessToolById(id: number): Promise<MindfulnessTool | undefined>;
  createMindfulnessTool(tool: InsertMindfulnessTool): Promise<MindfulnessTool>;
  updateMindfulnessTool(id: number, tool: Partial<InsertMindfulnessTool>): Promise<MindfulnessTool>;
  deleteMindfulnessTool(id: number): Promise<void>;

  // Meditations catalog
  getMeditations(category?: string): Promise<Meditation[]>;
  getMeditationsByIds(ids: number[]): Promise<Meditation[]>;
  getMeditationById(id: number): Promise<Meditation | undefined>;
  createMeditation(med: InsertMeditation): Promise<Meditation>;
  getAllMeditations(): Promise<Meditation[]>;
  updateMeditation(id: number, med: Partial<InsertMeditation>): Promise<Meditation>;
  deleteMeditation(id: number): Promise<void>;

  // Smart Recommendations
  getRecommendations(userId: string): Promise<Recommendation[]>;
  replaceRecommendations(userId: string, items: InsertRecommendation[]): Promise<Recommendation[]>;
  clearRecommendations(userId: string): Promise<void>;
  getActiveDismissals(userId: string): Promise<RecommendationDismissal[]>;
  createDismissal(dismissal: InsertRecommendationDismissal): Promise<RecommendationDismissal>;

  // AI Prompt Library
  listAiPrompts(kind?: string, includeInactive?: boolean): Promise<AiPrompt[]>;
  getAiPrompt(id: number): Promise<AiPrompt | undefined>;
  createAiPrompt(data: InsertAiPrompt): Promise<AiPrompt>;
  updateAiPrompt(id: number, data: Partial<InsertAiPrompt>): Promise<AiPrompt>;
  deleteAiPrompt(id: number): Promise<void>;
  reorderAiPrompts(orderedIds: number[]): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  /**
   * Resolve a user's IANA timezone from the DB. Returns null if not set.
   * Cheap single-column lookup; safe to call inside streak/lookup paths.
   */
  private async getUserTz(userId: string): Promise<string | null> {
    const [row] = await db
      .select({ timezone: users.timezone })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    return row?.timezone ?? null;
  }

  /**
   * Returns midnight of the user's *current local day* as a UTC Date.
   * Use this anywhere a streak/window calculation needs "today" for a user.
   */
  private todayInUserTz(userTz: string | null): Date {
    const now = new Date();
    if (userTz) {
      try {
        const fmt = new Intl.DateTimeFormat("en-CA", {
          timeZone: userTz,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });
        const [y, m, d] = fmt.format(now).split("-").map(s => parseInt(s, 10));
        return new Date(Date.UTC(y, m - 1, d));
      } catch {}
    }
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  /**
   * Bucket a completion timestamp to midnight of the day it falls on in
   * the user's local timezone. Used when comparing completion dates
   * against today/yesterday for streak counting.
   */
  private bucketToUserLocalDay(d: Date | string, userTz: string | null): number {
    const date = typeof d === "string" ? new Date(d) : d;
    if (userTz) {
      try {
        const fmt = new Intl.DateTimeFormat("en-CA", {
          timeZone: userTz,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });
        const [y, m, dd] = fmt.format(date).split("-").map(s => parseInt(s, 10));
        return Date.UTC(y, m - 1, dd);
      } catch {}
    }
    const local = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    return local.getTime();
  }

  // User operations - mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  // Ends every session (web cookie and mobile header) belonging to a user.
  // Used by "log out of all devices", password change and password reset.
  async destroyAllSessionsForUser(userId: string): Promise<number> {
    const result = await pool.query(
      `DELETE FROM sessions WHERE sess->'passport'->'user'->'claims'->>'sub' = $1`,
      [userId],
    );
    return result.rowCount ?? 0;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserByEmailWithPassword(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users)
      .where(and(eq(users.email, email), isNotNull(users.password)));
    return user;
  }

  async getUserByIdentifierWithPassword(identifier: string): Promise<User | undefined> {
    const normalized = identifier.trim().toLowerCase();
    const matcher = normalized.includes("@")
      ? sql`lower(${users.email}) = ${normalized}`
      : sql`lower(split_part(${users.email}, '@', 1)) = ${normalized}`;
    const [user] = await db.select().from(users)
      .where(and(matcher, isNotNull(users.password)));
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async createUser(userData: { email: string; password?: string; firstName?: string; lastName?: string; isAdmin?: boolean; role?: string; companyName?: string; companyId?: number; testerConsentAt?: Date; testerPhone?: string; signupSource?: string }): Promise<User> {
    const id = crypto.randomUUID();
    const [user] = await db
      .insert(users)
      .values({
        id,
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName || null,
        lastName: userData.lastName || null,
        isAdmin: userData.isAdmin || false,
        role: userData.role || 'user',
        ...(userData.companyId !== undefined ? { companyId: userData.companyId } : {}),
        ...(userData.companyName !== undefined ? { companyName: userData.companyName } : {}),
        ...(userData.testerConsentAt ? { testerConsentAt: userData.testerConsentAt } : {}),
        ...(userData.testerPhone ? { testerPhone: userData.testerPhone } : {}),
        ...(userData.signupSource ? { signupSource: userData.signupSource } : {}),
      })
      .returning();
    return user;
  }

  async updateUser(id: string, data: Partial<typeof users.$inferInsert>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async markFirstLogin(userId: string): Promise<boolean> {
    const result = await db
      .update(users)
      .set({ firstLoginAt: new Date(), updatedAt: new Date() })
      .where(and(eq(users.id, userId), isNull(users.firstLoginAt)))
      .returning({ id: users.id });
    return result.length > 0;
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  /**
   * Everything the database holds about one person, table by table, for the
   * "download my data" request. Every table with a user_id column is included
   * automatically, so new tables are never missed, plus the workout exercise
   * and set rows that hang off workout logs. Secrets never leave: any column
   * whose name mentions password, token, secret or hash is dropped, and the
   * sessions table is skipped.
   */
  async exportUserData(userId: string): Promise<Record<string, any[]>> {
    const SKIP_TABLES = new Set(["sessions", "ai_call_logs"]);
    const SECRET_COL = /password|token|secret|hash|refresh|access_key/i;
    const MAX_ROWS = 20000;
    const out: Record<string, any[]> = {};
    const tables = await pool.query(
      `SELECT table_name FROM information_schema.columns
        WHERE table_schema = 'public' AND column_name = 'user_id'
        ORDER BY table_name`);
    const strip = (row: any) => {
      const clean: any = {};
      for (const [k, v] of Object.entries(row)) if (!SECRET_COL.test(k)) clean[k] = v;
      return clean;
    };
    for (const { table_name } of tables.rows) {
      if (SKIP_TABLES.has(table_name)) continue;
      try {
        const r = await pool.query(`SELECT * FROM ${table_name} WHERE user_id = $1 LIMIT ${MAX_ROWS}`, [userId]);
        if (r.rows.length) out[table_name] = r.rows.map(strip);
      } catch (err: any) {
        console.error(`[export] skipped ${table_name}:`, err?.message || err);
      }
    }
    try {
      const ex = await pool.query(
        `SELECT * FROM workout_exercise_logs WHERE workout_log_id IN (SELECT id FROM workout_logs WHERE user_id = $1) LIMIT ${MAX_ROWS}`, [userId]);
      if (ex.rows.length) out.workout_exercise_logs = ex.rows.map(strip);
      const sets = await pool.query(
        `SELECT * FROM workout_set_logs WHERE exercise_log_id IN (
           SELECT id FROM workout_exercise_logs WHERE workout_log_id IN (SELECT id FROM workout_logs WHERE user_id = $1)) LIMIT ${MAX_ROWS}`, [userId]);
      if (sets.rows.length) out.workout_set_logs = sets.rows.map(strip);
    } catch (err: any) {
      console.error("[export] workout detail skipped:", err?.message || err);
    }
    return out;
  }

  /**
   * Erase one person: every row that belongs to them, then the user row, then
   * their sessions. Tables whose user_id is a real foreign key go with the
   * user row (ON DELETE CASCADE, set up by the schema self-heal). The ones
   * below store user_id as a plain column with no foreign key, so they are
   * cleared here by hand first. Missing tables are skipped, so this is safe on
   * a database that has not got every table yet.
   */
  async deleteUserCompletely(userId: string): Promise<{ deletedTables: string[] }> {
    // Plain user_id columns with no foreign key to users.
    const LOOSE_USER_TABLES = [
      "exercise_snapshots", "bodyweight_entries", "body_measurements", "progress_pictures",
      "sleep_entries", "step_entries", "stress_entries", "body_fat_entries", "resting_hr_entries",
      "blood_pressure_entries", "lean_body_mass_entries", "caloric_intake_entries",
      "caloric_burn_entries", "exercise_minutes_entries", "tester_prompt_events",
      "load_diagnostic_responses", "wellbeing_contact_requests", "program_generations",
      "appointments",
    ];
    const deletedTables: string[] = [];
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const exists = async (table: string) => {
        const r = await client.query("SELECT to_regclass($1) AS t", [`public.${table}`]);
        return !!r.rows[0]?.t;
      };
      // Workout logs and their exercise and set rows (no foreign keys between them).
      if (await exists("workout_logs")) {
        if (await exists("workout_set_logs") && await exists("workout_exercise_logs")) {
          await client.query(
            `DELETE FROM workout_set_logs WHERE exercise_log_id IN (
               SELECT id FROM workout_exercise_logs WHERE workout_log_id IN (
                 SELECT id FROM workout_logs WHERE user_id = $1))`, [userId]);
          deletedTables.push("workout_set_logs");
        }
        if (await exists("workout_exercise_logs")) {
          await client.query(
            `DELETE FROM workout_exercise_logs WHERE workout_log_id IN (
               SELECT id FROM workout_logs WHERE user_id = $1)`, [userId]);
          deletedTables.push("workout_exercise_logs");
        }
        await client.query(`DELETE FROM workout_logs WHERE user_id = $1`, [userId]);
        deletedTables.push("workout_logs");
      }
      for (const table of LOOSE_USER_TABLES) {
        if (!(await exists(table))) continue;
        await client.query(`DELETE FROM ${table} WHERE user_id = $1`, [userId]);
        deletedTables.push(table);
      }
      // Keep the AI cost ledger, but not the name on it.
      if (await exists("ai_call_logs")) {
        await client.query(`UPDATE ai_call_logs SET user_id = NULL WHERE user_id = $1`, [userId]);
      }
      if (await exists("workday_desk_references")) {
        await client.query(`UPDATE workday_desk_references SET updated_by = NULL WHERE updated_by = $1`, [userId]);
      }
      // Everything with a proper foreign key cascades from here.
      await client.query(`DELETE FROM users WHERE id = $1`, [userId]);
      deletedTables.push("users");
      // The person's own custom workouts and recipes (library items have no
      // user_id). Done after the user row so their own sessions and logs that
      // pointed at them are already gone. If anything else still points at one,
      // keep the row but take the name off it.
      for (const table of ["workouts", "recipes"]) {
        if (!(await exists(table))) continue;
        await client.query("SAVEPOINT own_content");
        try {
          await client.query(`DELETE FROM ${table} WHERE user_id = $1`, [userId]);
          deletedTables.push(table);
        } catch {
          await client.query("ROLLBACK TO SAVEPOINT own_content");
          await client.query(`UPDATE ${table} SET user_id = NULL WHERE user_id = $1`, [userId]);
        }
        await client.query("RELEASE SAVEPOINT own_content");
      }
      await client.query(
        `DELETE FROM sessions WHERE sess->'passport'->'user'->'claims'->>'sub' = $1`, [userId]);
      deletedTables.push("sessions");
      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK").catch(() => {});
      throw err;
    } finally {
      client.release();
    }
    return { deletedTables };
  }

  // Streak operations
  async updateUserStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; isNewDay: boolean }> {
    const user = await this.getUser(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    const lastActivityDate = user.lastStreakActivityDate;
    
    console.log(`[STREAK] Updating for user ${userId}: lastActivity=${lastActivityDate}, today=${today}`);
    
    // If already recorded activity today, no change needed
    if (lastActivityDate === today) {
      console.log(`[STREAK] Already recorded today, no update needed`);
      return {
        currentStreak: user.currentStreak || 0,
        longestStreak: user.longestStreak || 0,
        isNewDay: false
      };
    }

    let newStreak = 1;
    
    if (lastActivityDate) {
      const lastDate = new Date(lastActivityDate);
      const todayDate = new Date(today);
      const diffTime = todayDate.getTime() - lastDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      console.log(`[STREAK] Days since last activity: ${diffDays}`);
      
      if (diffDays === 1) {
        // Consecutive day - increment streak
        newStreak = (user.currentStreak || 0) + 1;
      } else if (diffDays > 1) {
        // Streak broken - reset to 1
        newStreak = 1;
      }
    }

    const newLongestStreak = Math.max(newStreak, user.longestStreak || 0);
    
    console.log(`[STREAK] Saving: newStreak=${newStreak}, longestStreak=${newLongestStreak}, date=${today}`);

    // Update with retry logic
    let retries = 3;
    let updateSuccess = false;
    
    while (retries > 0 && !updateSuccess) {
      try {
        await db
          .update(users)
          .set({
            currentStreak: newStreak,
            longestStreak: newLongestStreak,
            lastStreakActivityDate: today,
            updatedAt: new Date()
          })
          .where(eq(users.id, userId));
        
        // Verify the update was saved
        const verifyUser = await this.getUser(userId);
        if (verifyUser?.lastStreakActivityDate === today && verifyUser?.currentStreak === newStreak) {
          updateSuccess = true;
          console.log(`[STREAK] Successfully saved and verified for user ${userId}`);
        } else {
          console.error(`[STREAK] Verification failed - expected date=${today}, streak=${newStreak}, got date=${verifyUser?.lastStreakActivityDate}, streak=${verifyUser?.currentStreak}`);
          retries--;
        }
      } catch (dbError) {
        console.error(`[STREAK] Database error (${retries} retries left):`, dbError);
        retries--;
        if (retries > 0) {
          await new Promise(resolve => setTimeout(resolve, 100)); // Wait 100ms before retry
        }
      }
    }
    
    if (!updateSuccess) {
      console.error(`[STREAK] CRITICAL: Failed to save streak after all retries for user ${userId}`);
      throw new Error("Failed to save streak update after multiple attempts");
    }

    // Check and award streak badges
    try {
      const streakBadges = await db
        .select()
        .from(badges)
        .where(eq(badges.category, 'streak'));
      
      for (const badge of streakBadges) {
        const requirement = badge.requirement as { type?: string; target?: number } | null;
        if (requirement?.type === 'streak' && requirement?.target && newStreak >= requirement.target) {
          await this.awardBadge(userId, badge.id);
        }
      }
    } catch (badgeError) {
      console.error(`[STREAK BADGE] Error checking streak badges:`, badgeError);
    }

    return {
      currentStreak: newStreak,
      longestStreak: newLongestStreak,
      isNewDay: true
    };
  }

  async getUserStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; lastActivityDate: string | null }> {
    // Always recalculate from real data to ensure accuracy
    return this.recalculateUserStreak(userId);
  }

  async recalculateUserStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; lastActivityDate: string | null }> {
    console.log(`[STREAK RECALC] Starting recalculation for user ${userId}`);
    
    try {
      // Collect all activity dates from various sources
      const activityDates = new Set<string>();
      
      // Get check-in dates
      const userCheckIns = await db
        .select({ date: checkIns.checkInDate })
        .from(checkIns)
        .where(eq(checkIns.userId, userId));
      userCheckIns.forEach(c => {
        if (c.date) {
          const dateStr = new Date(c.date).toISOString().split('T')[0];
          activityDates.add(dateStr);
        }
      });
      
      // Get workout completion dates
      const userWorkouts = await db
        .select({ date: workoutLogs.completedAt })
        .from(workoutLogs)
        .where(and(eq(workoutLogs.userId, userId), eq(workoutLogs.status, "completed")));
      userWorkouts.forEach(w => {
        if (w.date) {
          const dateStr = new Date(w.date).toISOString().split('T')[0];
          activityDates.add(dateStr);
        }
      });
      
      // Get food log dates
      const userFoodLogs = await db
        .select({ date: foodLogs.date })
        .from(foodLogs)
        .where(eq(foodLogs.userId, userId));
      userFoodLogs.forEach(f => {
        if (f.date) {
          const dateStr = new Date(f.date).toISOString().split('T')[0];
          activityDates.add(dateStr);
        }
      });
      
      // Get breathwork session dates
      const userBreathwork = await db
        .select({ date: breathWorkSessionLogs.completedAt })
        .from(breathWorkSessionLogs)
        .where(eq(breathWorkSessionLogs.userId, userId));
      userBreathwork.forEach(b => {
        if (b.date) {
          const dateStr = new Date(b.date).toISOString().split('T')[0];
          activityDates.add(dateStr);
        }
      });
      
      // Get habit completion dates
      const userHabits = await db
        .select({ date: habitCompletions.completedDate })
        .from(habitCompletions)
        .where(eq(habitCompletions.userId, userId));
      userHabits.forEach(h => {
        if (h.date) {
          const dateStr = new Date(h.date).toISOString().split('T')[0];
          activityDates.add(dateStr);
        }
      });
      
      // Get learning content completion dates
      const userLearning = await db
        .select({ date: userContentProgress.completedDate })
        .from(userContentProgress)
        .where(and(eq(userContentProgress.userId, userId), eq(userContentProgress.completed, true)));
      userLearning.forEach(l => {
        if (l.date) {
          const dateStr = new Date(l.date).toISOString().split('T')[0];
          activityDates.add(dateStr);
        }
      });
      
      // Sort dates in descending order (most recent first)
      const sortedDates = Array.from(activityDates).sort((a, b) => b.localeCompare(a));
      
      if (sortedDates.length === 0) {
        console.log(`[STREAK RECALC] No activities found for user ${userId}`);
        return { currentStreak: 0, longestStreak: 0, lastActivityDate: null };
      }
      
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      const lastActivityDate = sortedDates[0];
      
      // Calculate current streak (must include today or yesterday)
      let currentStreak = 0;
      if (lastActivityDate === today || lastActivityDate === yesterday) {
        currentStreak = 1;
        let checkDate = new Date(lastActivityDate);
        
        for (let i = 1; i < sortedDates.length; i++) {
          checkDate = new Date(checkDate.getTime() - 24 * 60 * 60 * 1000);
          const expectedDate = checkDate.toISOString().split('T')[0];
          
          if (sortedDates.includes(expectedDate)) {
            currentStreak++;
          } else {
            break;
          }
        }
      }
      
      // Calculate longest streak ever
      let longestStreak = 0;
      let tempStreak = 1;
      const allDatesAsc = sortedDates.slice().sort((a, b) => a.localeCompare(b));
      
      for (let i = 1; i < allDatesAsc.length; i++) {
        const prevDate = new Date(allDatesAsc[i - 1]);
        const currDate = new Date(allDatesAsc[i]);
        const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          tempStreak++;
        } else if (diffDays > 1) {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
        // diffDays === 0 means same day, skip
      }
      longestStreak = Math.max(longestStreak, tempStreak, currentStreak);
      
      // Update user record with recalculated values
      await db
        .update(users)
        .set({
          currentStreak,
          longestStreak,
          lastStreakActivityDate: lastActivityDate,
          updatedAt: new Date()
        })
        .where(eq(users.id, userId));
      
      console.log(`[STREAK RECALC] User ${userId}: current=${currentStreak}, longest=${longestStreak}, lastActivity=${lastActivityDate}`);
      
      return { currentStreak, longestStreak, lastActivityDate };
    } catch (error) {
      console.error(`[STREAK RECALC] Error for user ${userId}:`, error);
      // Return safe defaults instead of throwing
      const user = await this.getUser(userId);
      return {
        currentStreak: user?.currentStreak || 0,
        longestStreak: user?.longestStreak || 0,
        lastActivityDate: user?.lastStreakActivityDate || null
      };
    }
  }

  // Password reset operations
  async createPasswordResetToken(data: { userId: string; token: string; expiresAt: Date }): Promise<void> {
    await db.insert(passwordResetTokens).values({
      userId: data.userId,
      token: data.token,
      expiresAt: data.expiresAt,
    });
  }

  async getPasswordResetToken(token: string): Promise<{ userId: string; token: string; expiresAt: Date; usedAt: Date | null } | undefined> {
    const [result] = await db
      .select()
      .from(passwordResetTokens)
      .where(eq(passwordResetTokens.token, token));
    return result;
  }

  async markPasswordResetTokenUsed(token: string): Promise<void> {
    await db
      .update(passwordResetTokens)
      .set({ usedAt: new Date() })
      .where(eq(passwordResetTokens.token, token));
  }

  // Notification preferences operations
  async getNotificationPreferences(userId: string): Promise<NotificationPreferences | undefined> {
    const [result] = await db
      .select()
      .from(notificationPreferences)
      .where(eq(notificationPreferences.userId, userId))
      .limit(1);
    return result;
  }

  async upsertNotificationPreferences(userId: string, data: Partial<InsertNotificationPreferences>): Promise<NotificationPreferences> {
    const existing = await this.getNotificationPreferences(userId);
    
    if (existing) {
      const [updated] = await db
        .update(notificationPreferences)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(notificationPreferences.userId, userId))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(notificationPreferences)
        .values({ userId, ...data })
        .returning();
      return created;
    }
  }

  // ----- In-app notifications feed -----
  async listUserNotifications(
    userId: string,
    opts?: { limit?: number; unreadOnly?: boolean },
  ): Promise<Notification[]> {
    const limit = Math.min(Math.max(opts?.limit ?? 30, 1), 100);
    // Hidden marker rows (data._hidden = true) are written by background
    // jobs purely for idempotency/dedupe and must never surface in the bell.
    const notHidden = sql`(${notifications.data} IS NULL OR (${notifications.data}->>'_hidden') IS DISTINCT FROM 'true')`;
    const where = opts?.unreadOnly
      ? and(eq(notifications.userId, userId), isNull(notifications.readAt), notHidden)
      : and(eq(notifications.userId, userId), notHidden);
    return await db
      .select()
      .from(notifications)
      .where(where)
      .orderBy(desc(notifications.createdAt))
      .limit(limit);
  }

  async countUnreadNotifications(userId: string): Promise<number> {
    const notHidden = sql`(${notifications.data} IS NULL OR (${notifications.data}->>'_hidden') IS DISTINCT FROM 'true')`;
    const [row] = await db
      .select({ c: sql<number>`count(*)` })
      .from(notifications)
      .where(and(eq(notifications.userId, userId), isNull(notifications.readAt), notHidden));
    return Number(row?.c || 0);
  }

  async markNotificationRead(id: number, userId: string): Promise<void> {
    await db
      .update(notifications)
      .set({ readAt: new Date() })
      .where(and(eq(notifications.id, id), eq(notifications.userId, userId)));
  }

  async markAllNotificationsRead(userId: string): Promise<void> {
    await db
      .update(notifications)
      .set({ readAt: new Date() })
      .where(and(eq(notifications.userId, userId), isNull(notifications.readAt)));
  }

  // ----- Web push subscriptions -----
  async upsertPushSubscription(data: InsertPushSubscription): Promise<PushSubscription> {
    const [existing] = await db
      .select()
      .from(pushSubscriptions)
      .where(eq(pushSubscriptions.endpoint, data.endpoint));
    if (existing) {
      const [updated] = await db
        .update(pushSubscriptions)
        .set({ userId: data.userId, p256dh: data.p256dh, auth: data.auth, userAgent: data.userAgent ?? existing.userAgent })
        .where(eq(pushSubscriptions.id, existing.id))
        .returning();
      return updated;
    }
    const [created] = await db.insert(pushSubscriptions).values(data).returning();
    return created;
  }

  async deletePushSubscriptionByEndpoint(userId: string, endpoint: string): Promise<void> {
    await db
      .delete(pushSubscriptions)
      .where(and(eq(pushSubscriptions.userId, userId), eq(pushSubscriptions.endpoint, endpoint)));
  }

  async listPushSubscriptions(userId: string): Promise<PushSubscription[]> {
    return await db.select().from(pushSubscriptions).where(eq(pushSubscriptions.userId, userId));
  }

  async upsertExpoPushToken(userId: string, token: string, platform: "ios" | "android"): Promise<UserPushToken> {
    // A physical device (identified by its Expo push token) belongs to exactly
    // one account at a time. Detach this token from any OTHER user first, so an
    // account that was previously signed in on this device stops receiving its
    // push notifications here after someone else logs in.
    await db
      .delete(userPushTokens)
      .where(and(eq(userPushTokens.token, token), ne(userPushTokens.userId, userId)));
    const existing = await db
      .select()
      .from(userPushTokens)
      .where(and(eq(userPushTokens.userId, userId), eq(userPushTokens.token, token)))
      .limit(1);
    if (existing.length > 0) {
      const [updated] = await db
        .update(userPushTokens)
        .set({ lastSeenAt: new Date() })
        .where(eq(userPushTokens.id, existing[0].id))
        .returning();
      return updated;
    }
    const [created] = await db
      .insert(userPushTokens)
      .values({ userId, token, platform })
      .returning();
    return created;
  }

  async deleteExpoPushToken(userId: string, token: string): Promise<void> {
    await db
      .delete(userPushTokens)
      .where(and(eq(userPushTokens.userId, userId), eq(userPushTokens.token, token)));
  }

  async listExpoPushTokens(userId: string): Promise<UserPushToken[]> {
    return await db.select().from(userPushTokens).where(eq(userPushTokens.userId, userId));
  }

  // Exercise Library operations
  async getExercises(filters?: {
    mainMuscle?: string[];
    equipment?: string[];
    movement?: string[];
    mechanics?: string[];
    level?: string[];
    limit?: number;
    offset?: number;
  }): Promise<ExerciseLibraryItem[]> {
    const conditions = [] as SQL[];

    if (filters) {
      if (filters.mainMuscle && filters.mainMuscle.length > 0) {
        conditions.push(
          sql`${exerciseLibrary.mainMuscle} && ARRAY[${sql.join(filters.mainMuscle.map(v => sql`${v}`), sql`, `)}]::text[]`
        );
      }
      if (filters.equipment && filters.equipment.length > 0) {
        conditions.push(
          sql`${exerciseLibrary.equipment} && ARRAY[${sql.join(filters.equipment.map(v => sql`${v}`), sql`, `)}]::text[]`
        );
      }
      if (filters.movement && filters.movement.length > 0) {
        conditions.push(
          sql`${exerciseLibrary.movement} && ARRAY[${sql.join(filters.movement.map(v => sql`${v}`), sql`, `)}]::text[]`
        );
      }
      if (filters.mechanics && filters.mechanics.length > 0) {
        conditions.push(
          sql`${exerciseLibrary.mechanics} && ARRAY[${sql.join(filters.mechanics.map(v => sql`${v}`), sql`, `)}]::text[]`
        );
      }
      if (filters.level && filters.level.length > 0) {
        conditions.push(inArray(exerciseLibrary.level, filters.level));
      }
    }

    const baseQuery = db
      .select()
      .from(exerciseLibrary)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(exerciseLibrary.name)
      .$dynamic();

    const withLimit = filters?.limit ? baseQuery.limit(filters.limit) : baseQuery;
    const withOffset = filters?.offset ? withLimit.offset(filters.offset) : withLimit;

    return await withOffset;
  }

  async getExerciseById(id: number): Promise<ExerciseLibraryItem | undefined> {
    const [exercise] = await db.select().from(exerciseLibrary).where(eq(exerciseLibrary.id, id));
    return exercise;
  }

  async searchExercises(query: string): Promise<ExerciseLibraryItem[]> {
    // Shortcut mappings for common exercise terms
    const shortcuts: Record<string, string> = {
      'kb': 'kettlebell',
      'bb': 'barbell',
      'db': 'dumbbell',
      'sa': 'single arm',
      'sl': 'single leg',
      'bw': 'bodyweight',
    };
    
    // Split query into words, expand shortcuts, and require ALL words to match (in any order)
    const words = query.trim().toLowerCase().split(/\s+/).filter(w => w.length > 0);
    const expandedWords = words.map(word => shortcuts[word] || word);
    
    if (expandedWords.length === 0) {
      return await db.select().from(exerciseLibrary).orderBy(exerciseLibrary.name);
    }
    
    // Flatten multi-word expansions (e.g., "single arm" becomes ["single", "arm"])
    const allSearchTerms = expandedWords.flatMap(term => term.split(/\s+/));

    // Each word must match the exercise NAME or its EQUIPMENT (AND across words,
    // in any order). Deliberately does NOT search `instructions` / coaching cues:
    // matching those returned hundreds of irrelevant results because common cue
    // words (e.g. "press" in "press through your heels") appear everywhere.
    const conditions = allSearchTerms.map(word => {
      const like = `%${word}%`;
      return or(
        ilike(exerciseLibrary.name, like),
        sql`array_to_string(${exerciseLibrary.equipment}, ' ') ILIKE ${like}`
      );
    });

    return await db
      .select()
      .from(exerciseLibrary)
      .where(and(...conditions))
      .orderBy(exerciseLibrary.name);
  }

  async createExercise(exercise: InsertExerciseLibraryItem): Promise<ExerciseLibraryItem> {
    const [newExercise] = await db.insert(exerciseLibrary).values(exercise).returning();
    return newExercise;
  }

  async updateExercise(id: number, exercise: Partial<InsertExerciseLibraryItem>): Promise<ExerciseLibraryItem> {
    const [updatedExercise] = await db
      .update(exerciseLibrary)
      .set(exercise)
      .where(eq(exerciseLibrary.id, id))
      .returning();
    return updatedExercise;
  }

  async deleteExercise(id: number): Promise<void> {
    await db.delete(exerciseLibrary).where(eq(exerciseLibrary.id, id));
  }

  // Program operations
  async getPrograms(filters?: {
    goal?: string;
    equipment?: string;
    duration?: string;
    programmeType?: string;
    includeUserCreated?: boolean;
    includePrivate?: boolean;
  }): Promise<Program[]> {
    const conditions = [];
    
    if (!filters?.includeUserCreated) {
      conditions.push(or(
        eq(programs.sourceType, 'manual'),
        eq(programs.sourceType, 'recovery'),
        isNull(programs.sourceType)
      )!);
    }

    // Private (coach-built, client-only) programmes are hidden from the library
    // unless the caller is explicitly allowed to see them (admin listing).
    if (!filters?.includePrivate) {
      conditions.push(or(
        eq(programs.visibility, 'public'),
        isNull(programs.visibility)
      )!);
    }

    // Archived (soft-deleted) programmes never appear in any listing.
    conditions.push(or(
      eq(programs.archived, false),
      isNull(programs.archived)
    )!);

    if (filters?.goal && filters.goal !== 'All Goals') {
      conditions.push(eq(programs.goal, filters.goal.toLowerCase().replace(' ', '_')));
    }
    
    if (filters?.programmeType) {
      conditions.push(eq(programs.programmeType, filters.programmeType));
    }
    
    if (conditions.length > 0) {
      return await db.select().from(programs)
        .where(and(...conditions))
        .orderBy(desc(programs.createdAt));
    }
    
    return await db.select().from(programs).orderBy(desc(programs.createdAt));
  }

  async isUserEnrolledInProgram(userId: string, programId: number): Promise<boolean> {
    const [row] = await db.select({ id: userProgramEnrollments.id })
      .from(userProgramEnrollments)
      .where(and(eq(userProgramEnrollments.userId, userId), eq(userProgramEnrollments.programId, programId)))
      .limit(1);
    return !!row;
  }

  async getUserCreatedPrograms(userId: string): Promise<Program[]> {
    return await db.select().from(programs)
      .where(and(
        eq(programs.createdByUserId, userId),
        eq(programs.sourceType, 'user_created')
      ))
      .orderBy(desc(programs.createdAt));
  }

  async getUserCreatedProgramById(userId: string, programId: number): Promise<Program | undefined> {
    const [program] = await db.select().from(programs)
      .where(and(
        eq(programs.id, programId),
        eq(programs.createdByUserId, userId),
        eq(programs.sourceType, 'user_created')
      ));
    return program;
  }

  async getProgramById(id: number): Promise<Program | undefined> {
    const [program] = await db.select().from(programs).where(eq(programs.id, id));
    return program;
  }

  async getProgramsByIds(ids: number[]): Promise<Program[]> {
    if (ids.length === 0) return [];
    return await db.select().from(programs).where(inArray(programs.id, ids));
  }

  async createProgram(program: InsertProgram): Promise<Program> {
    const [newProgram] = await db.insert(programs).values(program).returning();
    return newProgram;
  }

  async updateProgram(id: number, program: Partial<InsertProgram>): Promise<Program> {
    const [updatedProgram] = await db
      .update(programs)
      .set(program)
      .where(eq(programs.id, id))
      .returning();
    return updatedProgram;
  }

  async deleteProgram(id: number): Promise<void> {
    await db.delete(programs).where(eq(programs.id, id));
  }

  // Workout operations
  async getWorkouts(filters?: {
    category?: string;
    difficulty?: string;
    routineType?: string;
  }): Promise<Workout[]> {
    let conditions = [];
    
    conditions.push(or(isNull(workouts.sourceType), eq(workouts.sourceType, 'admin')));
    
    if (filters?.category && filters.category !== 'all') {
      conditions.push(eq(workouts.category, filters.category));
    }
    
    if (filters?.difficulty && filters.difficulty !== 'all') {
      conditions.push(eq(workouts.difficulty, filters.difficulty));
    }
    
    if (filters?.routineType) {
      conditions.push(eq(workouts.routineType, filters.routineType));
    }
    
    return await db.select().from(workouts)
      .where(and(...conditions))
      .orderBy(desc(workouts.createdAt));
  }

  async getWorkoutById(id: number): Promise<Workout | undefined> {
    const [workout] = await db.select().from(workouts).where(eq(workouts.id, id));
    return workout;
  }

  async getWorkoutFirstExerciseImage(workoutId: number): Promise<string | null> {
    const blocks = await db.select()
      .from(workoutBlocks)
      .where(eq(workoutBlocks.workoutId, workoutId))
      .orderBy(asc(workoutBlocks.position));

    for (const block of blocks) {
      const exercises = await db.select()
        .from(blockExercises)
        .where(eq(blockExercises.blockId, block.id))
        .orderBy(asc(blockExercises.position))
        .limit(1);

      if (exercises.length > 0 && exercises[0].exerciseLibraryId) {
        const libEntry = await this.getExerciseById(exercises[0].exerciseLibraryId);
        if (libEntry) {
          const img = libEntry.imageUrl || (libEntry.muxPlaybackId ? `https://image.mux.com/${libEntry.muxPlaybackId}/thumbnail.jpg?width=640&height=640&fit_mode=smartcrop` : null);
          if (img) return img;
        }
      }
    }
    return null;
  }

  // Batched version of getWorkoutFirstExerciseImage: resolves cover images for
  // many workouts in 2 bulk queries instead of (blocks + first-exercise +
  // library) per workout. Same semantics: walk each workout's blocks in
  // position order, look at the block's first exercise, take the first one
  // that resolves to a library image.
  async getWorkoutFirstExerciseImagesBatch(workoutIds: number[]): Promise<Map<number, string | null>> {
    const result = new Map<number, string | null>();
    for (const id of workoutIds) result.set(id, null);
    if (workoutIds.length === 0) return result;

    const blocks = await db
      .select({ id: workoutBlocks.id, workoutId: workoutBlocks.workoutId, position: workoutBlocks.position })
      .from(workoutBlocks)
      .where(inArray(workoutBlocks.workoutId, workoutIds))
      .orderBy(asc(workoutBlocks.position));
    if (blocks.length === 0) return result;

    const exRows = await db
      .select({
        blockId: blockExercises.blockId,
        position: blockExercises.position,
        exerciseLibraryId: blockExercises.exerciseLibraryId,
        imageUrl: exerciseLibrary.imageUrl,
        muxPlaybackId: exerciseLibrary.muxPlaybackId,
      })
      .from(blockExercises)
      .leftJoin(exerciseLibrary, eq(blockExercises.exerciseLibraryId, exerciseLibrary.id))
      .where(inArray(blockExercises.blockId, blocks.map(b => b.id)))
      .orderBy(asc(blockExercises.position));

    const firstExByBlock = new Map<number, typeof exRows[number]>();
    for (const ex of exRows) {
      if (!firstExByBlock.has(ex.blockId)) firstExByBlock.set(ex.blockId, ex);
    }

    const blocksByWorkout = new Map<number, typeof blocks>();
    for (const b of blocks) {
      const list = blocksByWorkout.get(b.workoutId);
      if (list) list.push(b);
      else blocksByWorkout.set(b.workoutId, [b]);
    }

    for (const [workoutId, list] of blocksByWorkout) {
      for (const b of list) {
        const ex = firstExByBlock.get(b.id);
        if (ex && ex.exerciseLibraryId) {
          const img = ex.imageUrl || (ex.muxPlaybackId ? `https://image.mux.com/${ex.muxPlaybackId}/thumbnail.jpg?width=640&height=640&fit_mode=smartcrop` : null);
          if (img) { result.set(workoutId, img); break; }
        }
      }
    }
    return result;
  }

  async getWorkoutsByIds(ids: number[]): Promise<Workout[]> {
    if (ids.length === 0) return [];
    return await db.select().from(workouts).where(inArray(workouts.id, ids));
  }

  async createWorkout(workout: any): Promise<Workout> {
    const [newWorkout] = await db.insert(workouts).values(workout).returning();
    return newWorkout;
  }

  async updateWorkout(id: number, workout: any): Promise<Workout> {
    const [updatedWorkout] = await db
      .update(workouts)
      .set(workout)
      .where(eq(workouts.id, id))
      .returning();
    return updatedWorkout;
  }

  async deleteWorkout(id: number): Promise<void> {
    await db.delete(workouts).where(eq(workouts.id, id));
  }

  // Get exercises for standalone workouts (workout library) - uses workout_blocks or exercises JSONB
  async getWorkoutExercises(workoutId: number): Promise<any[]> {
    // First try standalone workout blocks table
    const blocks = await this.getWorkoutBlocks(workoutId);
    if (blocks.length > 0) {
      const exercises: any[] = [];
      for (const block of blocks) {
        const blockExercises = await this.getBlockExercises(block.id);
        for (const ex of blockExercises) {
          exercises.push({
            id: ex.id,
            workoutId: workoutId,
            name: ex.exerciseName || ex.name,
            exerciseLibraryId: ex.exerciseLibraryId,
            sets: Array.isArray(ex.sets) ? ex.sets.length : 0,
            reps: Array.isArray(ex.sets) && ex.sets[0] ? ex.sets[0].reps : null,
            rest: block.rest,
            section: block.section,
            blockType: block.blockType,
            position: ex.position,
            exerciseName: ex.exerciseName || ex.name,
            muxPlaybackId: ex.muxPlaybackId,
          });
        }
      }
      return exercises;
    }
    
    // Fallback: read from workout.exercises JSONB field
    const workout = await this.getWorkoutById(workoutId);
    if (!workout?.exercises) return [];
    
    // exercises JSONB can be either flat array or blocks array
    const exData = workout.exercises as any[];
    if (!Array.isArray(exData) || exData.length === 0) return [];
    
    // Check if it's block format (has exercises property)
    if (exData[0]?.exercises) {
      // Block format - flatten it
      const exercises: any[] = [];
      for (const block of exData) {
        for (const ex of block.exercises || []) {
          exercises.push({
            ...ex,
            section: block.section,
            blockType: block.blockType,
            rest: block.rest,
          });
        }
      }
      return exercises;
    }
    
    // Already flat format
    return exData;
  }

  // Program exercise operations - uses programme_workout_blocks tables
  async getProgramExercises(workoutId: number): Promise<any[]> {
    const blocks = await this.getProgrammeWorkoutBlocks(workoutId);
    const exercises: any[] = [];
    
    for (const block of blocks) {
      for (const ex of block.exercises || []) {
        exercises.push({
          id: ex.id,
          workoutId: workoutId,
          name: ex.exerciseName,
          exerciseLibraryId: ex.exerciseLibraryId,
          sets: Array.isArray(ex.sets) ? ex.sets.length : 0,
          reps: Array.isArray(ex.sets) && ex.sets[0] ? ex.sets[0].reps : null,
          rest: Array.isArray(ex.sets) && ex.sets[0] ? ex.sets[0].rest : null,
          section: block.section,
          blockType: block.blockType,
          tempo: ex.tempo,
          notes: ex.notes,
          position: ex.position,
          exerciseName: ex.exerciseName,
          exerciseType: null,
          muxPlaybackId: ex.muxPlaybackId,
        });
      }
    }
    
    return exercises;
  }

  // Get all exercises for an entire programme (aggregates across all workouts)
  async getAllProgramExercises(programId: number): Promise<any[]> {
    // Get all workouts in the programme
    const workoutsList = await db
      .select({ 
        workoutId: programmeWorkouts.id,
        workoutName: programmeWorkouts.name,
        weekPosition: programWeeks.weekNumber,
        dayPosition: programDays.position,
      })
      .from(programmeWorkouts)
      .innerJoin(programDays, eq(programmeWorkouts.dayId, programDays.id))
      .innerJoin(programWeeks, eq(programDays.weekId, programWeeks.id))
      .where(eq(programWeeks.programId, programId))
      .orderBy(programWeeks.weekNumber, programDays.position);

    const allExercises: any[] = [];
    const seenWorkoutNames = new Set<string>();

    for (const workout of workoutsList) {
      // Only get exercises once per workout name (template sharing)
      if (seenWorkoutNames.has(workout.workoutName)) {
        continue;
      }
      seenWorkoutNames.add(workout.workoutName);

      const exercises = await this.getProgramExercises(workout.workoutId);
      for (const ex of exercises) {
        allExercises.push({
          ...ex,
          week: workout.weekPosition,
          day: workout.dayPosition,
          workoutName: workout.workoutName,
        });
      }
    }

    return allExercises;
  }

  // Get all workout IDs with the same name in a programme
  async getWorkoutIdsByName(workoutName: string, programId: number): Promise<number[]> {
    const workouts = await db
      .select({ workoutId: programmeWorkouts.id })
      .from(programmeWorkouts)
      .innerJoin(programDays, eq(programmeWorkouts.dayId, programDays.id))
      .innerJoin(programWeeks, eq(programDays.weekId, programWeeks.id))
      .where(and(
        eq(programWeeks.programId, programId),
        eq(programmeWorkouts.name, workoutName)
      ));
    return workouts.map(w => w.workoutId);
  }

  // Get programId from a workout ID (traverses workout → day → week → program)
  async getProgramIdFromWorkoutId(workoutId: number): Promise<number | null> {
    const result = await db
      .select({ programId: programWeeks.programId })
      .from(programmeWorkouts)
      .innerJoin(programDays, eq(programmeWorkouts.dayId, programDays.id))
      .innerJoin(programWeeks, eq(programDays.weekId, programWeeks.id))
      .where(eq(programmeWorkouts.id, workoutId))
      .limit(1);
    return result.length > 0 ? result[0].programId : null;
  }

  // Program enrollment operations
  async enrollUserInProgram(userId: string, programId: number, startDate?: Date, programType: 'main' | 'supplementary' = 'main', forceReplace: boolean = false, allowQueue: boolean = false): Promise<any> {
    // Get program details to calculate total workouts and end date
    const [program] = await db.select().from(programs).where(eq(programs.id, programId));
    if (!program) throw new Error('Program not found');

    // If main programme, check if user already has one active/scheduled
    if (programType === 'main') {
      const existingMain = await db
        .select()
        .from(userProgramEnrollments)
        .where(
          and(
            eq(userProgramEnrollments.userId, userId),
            eq(userProgramEnrollments.programType, 'main'),
            or(
              eq(userProgramEnrollments.status, 'active'),
              eq(userProgramEnrollments.status, 'scheduled')
            )
          )
        )
        .limit(1);

      if (existingMain.length > 0 && !forceReplace) {
        const existing = existingMain[0];
        const newStart = startDate ? new Date(startDate) : new Date();
        // Allow scheduling if the new programme starts after the existing one ends
        const noOverlap = existing.endDate && new Date(existing.endDate) < newStart;
        // allowQueue (admin "schedule next") lets a future-dated main be queued
        // behind the current one even if the dates overlap — it auto-switches
        // over on its start date (see getUserProgramTimeline promotion).
        const willBeScheduled = !!(startDate && startDate > new Date());
        if (!noOverlap && !(allowQueue && willBeScheduled)) {
          const existingProgram = await this.getProgramById(existing.programId);
          const error: any = new Error('User already has an active or scheduled main program');
          error.code = 'PROGRAMME_CONFLICT';
          error.existingEnrollment = {
            ...existing,
            programme: existingProgram,
          };
          throw error;
        }
      }

      if (existingMain.length > 0 && forceReplace) {
        // Switching immediately: close out the old one. Only count it as a
        // genuine 'completed' if they actually finished it; otherwise 'ended'
        // (ended early) so completion stats/badges stay honest.
        const old = existingMain[0];
        const finishedIt = old.totalWorkouts > 0 && old.workoutsCompleted >= old.totalWorkouts;
        const nowTs = new Date();
        const todayMidnight = new Date(nowTs.getFullYear(), nowTs.getMonth(), nowTs.getDate());
        await db
          .update(userProgramEnrollments)
          .set({ status: finishedIt ? 'completed' : 'ended', completedAt: nowTs, endDate: todayMidnight })
          .where(eq(userProgramEnrollments.id, old.id));
      }
    }

    // If supplementary, check if user already has 3 active/scheduled
    if (programType === 'supplementary') {
      const existingSupplementary = await db
        .select()
        .from(userProgramEnrollments)
        .where(
          and(
            eq(userProgramEnrollments.userId, userId),
            eq(userProgramEnrollments.programType, 'supplementary'),
            or(
              eq(userProgramEnrollments.status, 'active'),
              eq(userProgramEnrollments.status, 'scheduled')
            )
          )
        );

      if (existingSupplementary.length >= 3) {
        throw new Error('User already has 3 active or scheduled supplementary programs. Please remove one first.');
      }
    }

    // Calculate total workouts in the program
    const totalWorkouts = await this.calculateProgramTotalWorkouts(programId);

    // Calculate end date (last day of the programme, inclusive)
    // Normalize start to midnight to ensure consistent week/day calculations
    const rawStart = startDate || new Date();
    const start = new Date(rawStart.getFullYear(), rawStart.getMonth(), rawStart.getDate());
    const endDate = new Date(start);
    endDate.setDate(endDate.getDate() + (program.weeks * 7 - 1));

    // Get the highest order index for this user's enrollments
    const [latestEnrollment] = await db
      .select({ orderIndex: userProgramEnrollments.orderIndex })
      .from(userProgramEnrollments)
      .where(eq(userProgramEnrollments.userId, userId))
      .orderBy(desc(userProgramEnrollments.orderIndex))
      .limit(1);

    const nextOrderIndex = latestEnrollment ? latestEnrollment.orderIndex + 1 : 0;

    // Create new enrollment
    const [enrollment] = await db
      .insert(userProgramEnrollments)
      .values({
        userId,
        programId,
        startDate: start,
        endDate,
        status: startDate && startDate > new Date() ? 'scheduled' : 'active',
        programType,
        totalWorkouts,
        workoutsCompleted: 0,
        orderIndex: nextOrderIndex,
      })
      .returning();

    // Deep copy all workout data for this enrollment (snapshot at enrollment time)
    await this.copyProgramWorkoutsToEnrollment(enrollment.id, programId);

    return enrollment;
  }

  // Deep copy programme workouts, blocks, and exercises to enrollment-specific tables
  // Creates enrollment snapshot records for ALL weeks in the programme.
  // Each week resolves its own workouts via WEEK INHERITANCE (see buildAuthoredWorkoutMap /
  // resolveWorkoutsForWeekDay): a week with nothing authored inherits the nearest earlier
  // authored week, so a Week-1-only programme repeats Week 1 while a phased programme progresses.
  // Defensive: if a day position is empty in Week 1 but populated in another week,
  // fall back to the earliest week that has workouts at that position so admins
  // who built the programme by spreading workouts across multiple weeks don't end
  // up with silently empty days for their users.
  // --- Per-week progression support (builder-spec #1) ---------------------
  // Build a map of authored template workouts by (weekNumber -> dayPosition -> workouts[]).
  // Only weeks/positions that actually have authored workouts are recorded.
  private async buildAuthoredWorkoutMap(programId: number): Promise<{ maxWeek: number; authored: Map<number, Map<number, any[]>> }> {
    const allWeeks = await db.select().from(programWeeks)
      .where(eq(programWeeks.programId, programId))
      .orderBy(asc(programWeeks.weekNumber));
    const authored = new Map<number, Map<number, any[]>>();
    let maxWeek = 0;
    for (const w of allWeeks) {
      if (w.weekNumber > maxWeek) maxWeek = w.weekNumber;
      const days = await db.select().from(programDays).where(eq(programDays.weekId, w.id));
      for (const day of days) {
        const wos = await db.select().from(programmeWorkouts).where(eq(programmeWorkouts.dayId, day.id));
        if (wos.length > 0) {
          if (!authored.has(w.weekNumber)) authored.set(w.weekNumber, new Map());
          authored.get(w.weekNumber)!.set(day.position, wos);
        }
      }
    }
    return { maxWeek, authored };
  }

  // Resolve which template workouts apply to a given (week, dayPosition) using WEEK INHERITANCE:
  //   1. the workouts authored at that exact week/day, else
  //   2. inherit from the nearest EARLIER authored week at that position, else
  //   3. fall back to the nearest LATER authored week at that position, else
  //   4. none (rest day).
  // This makes a programme authored only in Week 1 behave identically to before (every week
  // inherits Week 1), while a programme that authors Weeks 1/3/5 progresses in phases.
  private resolveWorkoutsForWeekDay(authored: Map<number, Map<number, any[]>>, maxWeek: number, targetWeek: number, pos: number): any[] {
    const at = (wk: number) => authored.get(wk)?.get(pos);
    const exact = at(targetWeek);
    if (exact && exact.length) return exact;
    for (let wk = targetWeek - 1; wk >= 1; wk--) { const v = at(wk); if (v && v.length) return v; }
    for (let wk = targetWeek + 1; wk <= maxWeek; wk++) { const v = at(wk); if (v && v.length) return v; }
    return [];
  }

  async copyProgramWorkoutsToEnrollment(enrollmentId: number, programId: number): Promise<void> {
    // Get programme to know total weeks
    const [program] = await db.select().from(programs).where(eq(programs.id, programId));
    if (!program) return;
    const totalWeeks = program.weeks || 1;
    await this.snapshotEnrollmentWeeks(enrollmentId, programId, 1, totalWeeks);
  }

  // Insert enrollment snapshot rows for weeks [fromWeek..toWeek], resolving each
  // week via the authored template + inheritance (weeks past the last authored
  // week repeat it). Used for the initial snapshot (1..weeks) and for topping up
  // when a coach EXTENDS an enrollment beyond its authored length.
  async snapshotEnrollmentWeeks(enrollmentId: number, programId: number, fromWeek: number, toWeek: number): Promise<void> {
    // Resolve the authored per-week template (with inheritance) once.
    const { maxWeek, authored } = await this.buildAuthoredWorkoutMap(programId);
    if (authored.size === 0) {
      console.log(`No authored workouts found for program ${programId}, skipping enrollment snapshot`);
      return;
    }

    // Every day position used anywhere in the programme.
    const positions = new Set<number>();
    for (const posMap of authored.values()) for (const pos of posMap.keys()) positions.add(pos);
    const sortedPositions = Array.from(positions).sort((a, b) => a - b);

    // Snapshot EACH week independently, resolving that week's workouts via inheritance.
    for (let weekNum = fromWeek; weekNum <= toWeek; weekNum++) {
      for (const pos of sortedPositions) {
        const templateWorkouts = this.resolveWorkoutsForWeekDay(authored, maxWeek, weekNum, pos);

        for (const templateWorkout of templateWorkouts) {
          // Create enrollment workout copy for this specific week
          const [enrollmentWorkout] = await db
            .insert(enrollmentWorkouts)
            .values({
              enrollmentId,
              templateWorkoutId: templateWorkout.id,
              weekNumber: weekNum, // this specific week
              dayNumber: pos + 1, // Convert 0-indexed position to 1-indexed day number
              name: templateWorkout.name,
              description: templateWorkout.description,
              workoutType: templateWorkout.workoutType,
              category: templateWorkout.category,
              difficulty: templateWorkout.difficulty,
              duration: templateWorkout.duration,
              intervalRounds: templateWorkout.intervalRounds,
              intervalRestAfterRound: templateWorkout.intervalRestAfterRound,
              position: templateWorkout.position,
            })
            .returning();

          // Get blocks for this workout (using template sharing logic)
          const templateBlocks = await this.getProgrammeWorkoutBlocks(templateWorkout.id);

          for (const templateBlock of templateBlocks) {
            const [enrollmentBlock] = await db
              .insert(enrollmentWorkoutBlocks)
              .values({
                enrollmentWorkoutId: enrollmentWorkout.id,
                templateBlockId: templateBlock.id,
                section: templateBlock.section,
                blockType: templateBlock.blockType,
                position: templateBlock.position,
                rest: templateBlock.rest,
                rounds: templateBlock.rounds,
                restAfterRound: templateBlock.restAfterRound,
              })
              .returning();

            for (const templateExercise of (templateBlock.exercises || [])) {
              await db
                .insert(enrollmentBlockExercises)
                .values({
                  enrollmentBlockId: enrollmentBlock.id,
                  templateExerciseId: templateExercise.id,
                  exerciseLibraryId: templateExercise.exerciseLibraryId,
                  position: templateExercise.position,
                  sets: templateExercise.sets,
                  durationType: templateExercise.durationType,
                  tempo: templateExercise.tempo,
                  load: templateExercise.load,
                  notes: templateExercise.notes,
                });
            }
          }
        }
      }
    }

    console.log(`Snapshotted weeks ${fromWeek}-${toWeek} for program ${programId} (enrollment ${enrollmentId})`);
  }

  // Extend or shorten an enrollment by writing a new end date. Tops up the
  // workout snapshot if the new length runs past the authored weeks (extra weeks
  // repeat the last authored week), refreshes the cached total, and re-activates
  // a programme that had already completed/ended.
  async updateEnrollmentEndDate(enrollmentId: number, newEndDate: Date): Promise<any> {
    const [enr] = await db.select().from(userProgramEnrollments).where(eq(userProgramEnrollments.id, enrollmentId));
    if (!enr) throw new Error('Enrollment not found');

    const start = new Date(enr.startDate as any);
    const startMid = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const end = new Date(newEndDate.getFullYear(), newEndDate.getMonth(), newEndDate.getDate());
    if (end < startMid) throw new Error('End date cannot be before the start date');

    const daysSpan = Math.floor((end.getTime() - startMid.getTime()) / 86400000) + 1; // inclusive
    const neededWeeks = Math.max(1, Math.ceil(daysSpan / 7));

    // Top up the snapshot if the new length runs past what's already snapshotted.
    const [snap] = await db
      .select({ maxWeek: sql<number>`COALESCE(MAX(${enrollmentWorkouts.weekNumber}), 0)` })
      .from(enrollmentWorkouts)
      .where(eq(enrollmentWorkouts.enrollmentId, enrollmentId));
    const snapMax = Number(snap?.maxWeek || 0);
    if (neededWeeks > snapMax) {
      await this.snapshotEnrollmentWeeks(enrollmentId, enr.programId, snapMax + 1, neededWeeks);
    }

    // Refresh cached total workouts from the snapshot.
    const [tot] = await db
      .select({ count: sql<number>`count(*)` })
      .from(enrollmentWorkouts)
      .where(eq(enrollmentWorkouts.enrollmentId, enrollmentId));
    const newTotal = Number(tot?.count || 0);

    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const reactivate = (enr.status === 'completed' || enr.status === 'ended') && end >= todayMid;

    const [updated] = await db
      .update(userProgramEnrollments)
      .set({
        endDate: end,
        totalWorkouts: newTotal > 0 ? newTotal : enr.totalWorkouts,
        ...(reactivate ? { status: 'active', completedAt: null } : {}),
      })
      .where(eq(userProgramEnrollments.id, enrollmentId))
      .returning();
    return updated;
  }

  async programHasEnrollments(programId: number): Promise<boolean> {
    const [row] = await db.select({ id: userProgramEnrollments.id })
      .from(userProgramEnrollments)
      .where(eq(userProgramEnrollments.programId, programId))
      .limit(1);
    return !!row;
  }

  async archiveProgram(id: number): Promise<void> {
    await db.update(programs).set({ archived: true }).where(eq(programs.id, id));
  }

  // Backfill existing enrollments that don't have snapshot data
  async backfillEnrollmentSnapshots(): Promise<{ processed: number; skipped: number }> {
    // Get all active or scheduled enrollments
    const enrollments = await db
      .select()
      .from(userProgramEnrollments)
      .where(
        or(
          eq(userProgramEnrollments.status, 'active'),
          eq(userProgramEnrollments.status, 'scheduled')
        )
      );

    let processed = 0;
    let skipped = 0;

    for (const enrollment of enrollments) {
      // Check if this enrollment already has snapshot data
      const hasSnapshot = await db
        .select({ id: enrollmentWorkouts.id })
        .from(enrollmentWorkouts)
        .where(eq(enrollmentWorkouts.enrollmentId, enrollment.id))
        .limit(1);

      if (hasSnapshot.length > 0) {
        skipped++;
        continue;
      }

      // Create snapshot data for this enrollment
      try {
        await this.copyProgramWorkoutsToEnrollment(enrollment.id, enrollment.programId);
        processed++;
        console.log(`Backfilled enrollment ${enrollment.id} for program ${enrollment.programId}`);
      } catch (error) {
        console.error(`Failed to backfill enrollment ${enrollment.id}:`, error);
      }
    }

    return { processed, skipped };
  }
  
  // Regenerate enrollment snapshots with full multi-week data
  // This is needed to upgrade existing enrollments from Week 1 only to full multi-week
  async regenerateEnrollmentSnapshots(): Promise<{ processed: number; errors: number }> {
    const enrollments = await db
      .select()
      .from(userProgramEnrollments)
      .where(
        or(
          eq(userProgramEnrollments.status, 'active'),
          eq(userProgramEnrollments.status, 'scheduled')
        )
      );

    let processed = 0;
    let errors = 0;

    for (const enrollment of enrollments) {
      try {
        // Delete existing snapshot data for this enrollment
        const existingWorkouts = await db
          .select({ id: enrollmentWorkouts.id })
          .from(enrollmentWorkouts)
          .where(eq(enrollmentWorkouts.enrollmentId, enrollment.id));
        
        for (const workout of existingWorkouts) {
          // Delete blocks and exercises first (cascade)
          const blocks = await db
            .select({ id: enrollmentWorkoutBlocks.id })
            .from(enrollmentWorkoutBlocks)
            .where(eq(enrollmentWorkoutBlocks.enrollmentWorkoutId, workout.id));
          
          for (const block of blocks) {
            await db.delete(enrollmentBlockExercises)
              .where(eq(enrollmentBlockExercises.enrollmentBlockId, block.id));
          }
          
          await db.delete(enrollmentWorkoutBlocks)
            .where(eq(enrollmentWorkoutBlocks.enrollmentWorkoutId, workout.id));
        }
        
        await db.delete(enrollmentWorkouts)
          .where(eq(enrollmentWorkouts.enrollmentId, enrollment.id));
        
        // Recreate with full multi-week data
        await this.copyProgramWorkoutsToEnrollment(enrollment.id, enrollment.programId);
        processed++;
        console.log(`Regenerated enrollment ${enrollment.id} with full multi-week data`);
      } catch (error) {
        console.error(`Failed to regenerate enrollment ${enrollment.id}:`, error);
        errors++;
      }
    }

    return { processed, errors };
  }

  async scheduleProgram(userId: string, programId: number, startDate: Date, programType: 'main' | 'supplementary' = 'main', forceReplace: boolean = false): Promise<any> {
    return this.enrollUserInProgram(userId, programId, startDate, programType, forceReplace);
  }

  async calculateProgramTotalWorkouts(programId: number): Promise<number> {
    // Get the programme to know total weeks
    const [program] = await db.select().from(programs).where(eq(programs.id, programId));
    if (!program) return 0;

    const totalWeeks = program.weeks || 1;

    // Sum the resolved (inheritance-aware) workout count for each week, so the
    // user-visible totalWorkouts matches the actual per-week snapshot exactly.
    const { maxWeek, authored } = await this.buildAuthoredWorkoutMap(programId);
    if (authored.size === 0) return 0;

    const positions = new Set<number>();
    for (const posMap of authored.values()) for (const pos of posMap.keys()) positions.add(pos);

    let total = 0;
    for (let weekNum = 1; weekNum <= totalWeeks; weekNum++) {
      for (const pos of positions) {
        total += this.resolveWorkoutsForWeekDay(authored, maxWeek, weekNum, pos).length;
      }
    }
    return total;
  }

  async updateEnrollmentProgress(enrollmentId: number, workoutsCompleted: number): Promise<any> {
    const [enrollment] = await db
      .select()
      .from(userProgramEnrollments)
      .where(eq(userProgramEnrollments.id, enrollmentId));

    if (!enrollment) {
      throw new Error('Enrollment not found');
    }

    const safeWorkoutsCompleted = Math.min(
      Math.max(workoutsCompleted, 0),
      enrollment.totalWorkouts
    );

    const updateData: any = { workoutsCompleted: safeWorkoutsCompleted };
    const justCompleted = safeWorkoutsCompleted >= enrollment.totalWorkouts && enrollment.totalWorkouts > 0 && enrollment.status !== 'completed';
    if (justCompleted) {
      updateData.status = 'completed';
    }

    const [updated] = await db
      .update(userProgramEnrollments)
      .set(updateData)
      .where(eq(userProgramEnrollments.id, enrollmentId))
      .returning();

    // Log completed event for recommendation feedback loop
    if (justCompleted) {
      try {
        await this.createRecommendationEvent({
          userId: enrollment.userId,
          programId: enrollment.programId,
          eventType: 'completed',
          source: 'automatic',
          enrollmentId,
          completionPercent: 100,
          weeksCompleted: enrollment.totalWorkouts > 0 ? Math.ceil(enrollment.totalWorkouts / 5) : 0,
        });
      } catch (recErr) {
        console.error("Error logging completion event:", recErr);
      }
    }

    return updated;
  }

  async getUserEnrolledPrograms(userId: string): Promise<any[]> {
    const enrollments = await db
      .select({
        id: userProgramEnrollments.id,
        startDate: userProgramEnrollments.startDate,
        endDate: userProgramEnrollments.endDate,
        status: userProgramEnrollments.status,
        programType: userProgramEnrollments.programType,
        workoutsCompleted: userProgramEnrollments.workoutsCompleted,
        totalWorkouts: userProgramEnrollments.totalWorkouts,
        orderIndex: userProgramEnrollments.orderIndex,
        programId: userProgramEnrollments.programId,
        program: programs,
      })
      .from(userProgramEnrollments)
      .innerJoin(programs, eq(userProgramEnrollments.programId, programs.id))
      .where(eq(userProgramEnrollments.userId, userId))
      .orderBy(desc(userProgramEnrollments.startDate));

    return await Promise.all(
      enrollments.map(async (enrollment) => {
        const reconciled = await this.reconcileEnrollmentTotalWorkouts(enrollment.id, enrollment.totalWorkouts, enrollment.status);
        return { ...enrollment, totalWorkouts: reconciled };
      })
    );
  }

  /**
   * Reconciles the cached total_workouts on an enrollment against the live
   * count of enrollment_workouts rows. If they disagree, the cached value is
   * updated to the actual count and the actual count is returned. This keeps
   * the progress card in sync whenever the underlying programme template
   * changes after enrolment.
   */
  async reconcileEnrollmentTotalWorkouts(enrollmentId: number, cachedTotal: number, status?: string): Promise<number> {
    // Skip reconcile for terminal-state enrolments to avoid unnecessary writes.
    if (status && status !== 'active' && status !== 'scheduled') {
      return cachedTotal;
    }
    try {
      const [{ actual }] = await db
        .select({ actual: sql<number>`COUNT(*)::int` })
        .from(enrollmentWorkouts)
        .where(eq(enrollmentWorkouts.enrollmentId, enrollmentId));
      const actualNum = Number(actual) || 0;
      if (actualNum > 0 && actualNum !== (cachedTotal || 0)) {
        await db
          .update(userProgramEnrollments)
          .set({ totalWorkouts: actualNum })
          .where(eq(userProgramEnrollments.id, enrollmentId));
        return actualNum;
      }
      return cachedTotal || actualNum;
    } catch (err) {
      console.error(`[reconcileEnrollmentTotalWorkouts] failed for enrollment ${enrollmentId}:`, err);
      return cachedTotal;
    }
  }

  async getEnrollmentById(enrollmentId: number): Promise<any | null> {
    const [enrollment] = await db
      .select({
        id: userProgramEnrollments.id,
        userId: userProgramEnrollments.userId,
        programId: userProgramEnrollments.programId,
        startDate: userProgramEnrollments.startDate,
        endDate: userProgramEnrollments.endDate,
        status: userProgramEnrollments.status,
        programType: userProgramEnrollments.programType,
        workoutsCompleted: userProgramEnrollments.workoutsCompleted,
        totalWorkouts: userProgramEnrollments.totalWorkouts,
      })
      .from(userProgramEnrollments)
      .where(eq(userProgramEnrollments.id, enrollmentId));
    
    return enrollment || null;
  }

  async getUserProgramTimeline(userId: string): Promise<any> {
    // Fetch ALL enrollments for the user
    const enrollments = await db
      .select({
        id: userProgramEnrollments.id,
        startDate: userProgramEnrollments.startDate,
        endDate: userProgramEnrollments.endDate,
        status: userProgramEnrollments.status,
        programType: userProgramEnrollments.programType,
        workoutsCompleted: userProgramEnrollments.workoutsCompleted,
        totalWorkouts: userProgramEnrollments.totalWorkouts,
        orderIndex: userProgramEnrollments.orderIndex,
        programId: userProgramEnrollments.programId,
        programTitle: programs.title,
        programDescription: programs.description,
        programGoal: programs.goal,
        programEquipment: programs.equipment,
        programDifficulty: programs.difficulty,
        programWeeks: programs.weeks,
        programImageUrl: programs.imageUrl,
        sourceType: programs.sourceType,
        completedAt: userProgramEnrollments.completedAt,
      })
      .from(userProgramEnrollments)
      .innerJoin(programs, eq(userProgramEnrollments.programId, programs.id))
      .where(eq(userProgramEnrollments.userId, userId))
      .orderBy(userProgramEnrollments.orderIndex);

    // Reconcile cached totalWorkouts against the actual snapshot rows so the
    // progress card always reflects reality even if the programme template
    // changed after enrolment.
    const enrichedEnrollments = await Promise.all(
      enrollments.map(async (enrollment) => {
        const reconciled = await this.reconcileEnrollmentTotalWorkouts(enrollment.id, enrollment.totalWorkouts, enrollment.status);
        if (reconciled > 0) {
          return { ...enrollment, totalWorkouts: reconciled };
        }
        // Fallback: if there are no snapshot rows yet, derive from the template
        if (enrollment.totalWorkouts === 0) {
          const calculatedTotal = await this.calculateProgramTotalWorkouts(enrollment.programId);
          return { ...enrollment, totalWorkouts: calculatedTotal };
        }
        return enrollment;
      })
    );
    
    // Separate main and supplementary programs
    const mainEnrollments = enrichedEnrollments.filter(e => e.programType === 'main');
    const supplementaryEnrollments = enrichedEnrollments.filter(e => e.programType === 'supplementary');
    
    // Auto-expire enrollments whose end date has passed (in the user's local day)
    const userTzForExpire = await this.getUserTz(userId);
    const today = this.todayInUserTz(userTzForExpire);
    for (const enrollment of enrichedEnrollments) {
      if (enrollment.status === 'active' && enrollment.endDate) {
        const endDate = new Date(this.bucketToUserLocalDay(enrollment.endDate as any, userTzForExpire));
        if (today > endDate) {
          const completedTs = new Date();
          await db.update(userProgramEnrollments)
            .set({ status: 'completed', completedAt: completedTs })
            .where(eq(userProgramEnrollments.id, enrollment.id));
          enrollment.status = 'completed';
          (enrollment as any).completedAt = completedTs;
        }
      }
    }

    // Auto switch-over: promote a scheduled main whose start date has arrived to
    // 'active', ending any still-running main early. This is the only thing that
    // turns a queued/scheduled programme into the live one (no cron needed).
    const dueScheduled = mainEnrollments
      .filter(e => e.status === 'scheduled' && e.startDate && new Date(this.bucketToUserLocalDay(e.startDate as any, userTzForExpire)) <= today)
      .sort((a, b) => new Date(a.startDate as any).getTime() - new Date(b.startDate as any).getTime());
    if (dueScheduled.length > 0) {
      const promote = dueScheduled[dueScheduled.length - 1]; // most recently-started due one wins
      const nowTs = new Date();
      const stillActive = mainEnrollments.find(e => e.status === 'active');
      if (stillActive && stillActive.id !== promote.id) {
        await db.update(userProgramEnrollments)
          .set({ status: 'ended', completedAt: nowTs, endDate: today })
          .where(eq(userProgramEnrollments.id, stillActive.id));
        stillActive.status = 'ended';
        (stillActive as any).completedAt = nowTs;
      }
      // Any earlier due scheduled mains we skipped over never ran → mark ended.
      for (const skipped of dueScheduled) {
        if (skipped.id !== promote.id) {
          await db.update(userProgramEnrollments)
            .set({ status: 'ended', completedAt: nowTs })
            .where(eq(userProgramEnrollments.id, skipped.id));
          skipped.status = 'ended';
        }
      }
      await db.update(userProgramEnrollments)
        .set({ status: 'active' })
        .where(eq(userProgramEnrollments.id, promote.id));
      promote.status = 'active';
    }

    // Find the currently ACTIVE main programme - must be status='active'
    const current = mainEnrollments.find(e => e.status === 'active') || null;
    
    const activeSupplementary = supplementaryEnrollments.filter(e => e.status === 'active');
    
    // Separate active recovery plans from regular supplementary for dashboard tile
    const activeRecoveryPlans = activeSupplementary.filter(e => e.sourceType === 'recovery');

    // Enrich the active main programme with the next session to do and a
    // per-week completion breakdown, so the mobile "Up Next" hero and progress
    // map can be exact instead of estimated. Wrapped so any failure here never
    // breaks the whole timeline response.
    if (current) {
      try {
        const extras = await this.getActiveProgrammeExtras(current);
        (current as any).nextWorkout = extras.nextWorkout;
        (current as any).weekProgress = extras.weekProgress;
      } catch (e) {
        console.error('getUserProgramTimeline: extras failed for enrollment', (current as any).id, e);
      }
    }

    return {
      current,
      scheduled: mainEnrollments.filter(e => e.status === 'scheduled'),
      completed: mainEnrollments.filter(e => e.status === 'completed' || e.status === 'ended'),
      currentSupplementary: activeSupplementary,
      scheduledSupplementary: supplementaryEnrollments.filter(e => e.status === 'scheduled'),
      completedSupplementary: supplementaryEnrollments.filter(e => e.status === 'completed' || e.status === 'ended'),
      activeRecoveryPlans,
    };
  }

  // Compute the next session to do and a per-week completion breakdown for an
  // active enrollment. Reads existing tables only (no schema change): the
  // enrolment's session snapshot (enrollmentWorkouts) and completed logs
  // (workoutLogs). Returns weekProgress as one {total, done} per programme week.
  private async getActiveProgrammeExtras(current: any): Promise<{ nextWorkout: any; weekProgress: { total: number; done: number }[] }> {
    const enrollmentId = current.id;
    const totalWeeks = Math.max(1, Math.min(current.programWeeks || 1, 52));

    const slots = await db
      .select({
        week: enrollmentWorkouts.weekNumber,
        day: enrollmentWorkouts.dayNumber,
        name: enrollmentWorkouts.name,
        duration: enrollmentWorkouts.duration,
      })
      .from(enrollmentWorkouts)
      .where(eq(enrollmentWorkouts.enrollmentId, enrollmentId));

    const logs = await db
      .select({ week: workoutLogs.week, day: workoutLogs.day })
      .from(workoutLogs)
      .where(and(eq(workoutLogs.enrollmentId, enrollmentId), eq(workoutLogs.status, 'completed')));

    const key = (w: any, d: any) => `${w}:${d}`;
    const doneSet = new Set(
      logs.filter(l => l.week != null && l.day != null).map(l => key(l.week, l.day))
    );

    // Distinct training days per week (a day can hold more than one workout;
    // count the day once) plus the first workout's name/duration for that slot.
    const daysByWeek = new Map<number, Set<number>>();
    const slotInfo = new Map<string, { name: string; duration: number }>();
    for (const s of slots) {
      if (s.week == null || s.day == null) continue;
      if (!daysByWeek.has(s.week)) daysByWeek.set(s.week, new Set());
      daysByWeek.get(s.week)!.add(s.day);
      const k = key(s.week, s.day);
      if (!slotInfo.has(k)) slotInfo.set(k, { name: s.name, duration: (s.duration as number) ?? 30 });
    }
    // Legacy enrollments only carry week-1 slots; use that as the per-week default.
    const week1Days = daysByWeek.get(1)?.size ?? 0;

    const weekProgress: { total: number; done: number }[] = [];
    for (let w = 1; w <= totalWeeks; w++) {
      const daysThisWeek = daysByWeek.get(w);
      const total = daysThisWeek ? daysThisWeek.size : week1Days;
      let done = 0;
      for (let d = 1; d <= 7; d++) if (doneSet.has(key(w, d))) done++;
      weekProgress.push({ total, done: Math.min(done, total) });
    }

    // Where the user is today, from elapsed days since start.
    const start = new Date(current.startDate);
    const now = new Date();
    const d0 = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysElapsed = Math.max(0, Math.floor((t0.getTime() - d0.getTime()) / 86400000));
    const curPos = (Math.floor(daysElapsed / 7) + 1) * 10 + ((daysElapsed % 7) + 1);
    const pos = (w: number, d: number) => w * 10 + d;

    const ordered = Array.from(new Set(slots.filter(s => s.week != null && s.day != null).map(s => key(s.week, s.day))))
      .map(k => { const [w, d] = k.split(':').map(Number); return { w, d }; })
      .sort((a, b) => pos(a.w, a.d) - pos(b.w, b.d));

    // Next = earliest scheduled slot at/after today that isn't done; else the
    // earliest not-done slot (behind schedule); else null (all done).
    const pick =
      ordered.find(sl => pos(sl.w, sl.d) >= curPos && !doneSet.has(key(sl.w, sl.d))) ||
      ordered.find(sl => !doneSet.has(key(sl.w, sl.d))) ||
      null;

    let nextWorkout: any = null;
    if (pick) {
      const info = slotInfo.get(key(pick.w, pick.d));
      nextWorkout = {
        enrollmentId,
        week: pick.w,
        day: pick.d,
        name: info?.name || 'Next session',
        minutes: info?.duration ?? 30,
      };
    }

    return { nextWorkout, weekProgress };
  }

  async getEnrolledProgramDetails(userId: string, enrollmentId: number): Promise<any> {
    try {
      // Get enrollment with program details
      const [enrollment] = await db
        .select({
          id: userProgramEnrollments.id,
          startDate: userProgramEnrollments.startDate,
          status: userProgramEnrollments.status,
          program: programs,
        })
        .from(userProgramEnrollments)
        .innerJoin(programs, eq(userProgramEnrollments.programId, programs.id))
        .where(
          and(
            eq(userProgramEnrollments.id, enrollmentId),
            eq(userProgramEnrollments.userId, userId)
          )
        );

      if (!enrollment) {
        throw new Error('Enrollment not found');
      }

      // Check if this enrollment has data in enrollment-specific tables
      const enrolledWorkoutsExist = await db
        .select({ id: enrollmentWorkouts.id })
        .from(enrollmentWorkouts)
        .where(eq(enrollmentWorkouts.enrollmentId, enrollmentId))
        .limit(1);

      // If enrollment-specific data exists, use it (new behavior)
      if (enrolledWorkoutsExist.length > 0) {
        return this.getEnrolledProgramDetailsFromSnapshot(enrollment, enrollmentId);
      }

      // Fallback to template data for legacy enrollments (before snapshot feature)
      return this.getEnrolledProgramDetailsFromTemplate(enrollment);
    } catch (error) {
      console.error('Error getting enrolled program details:', error);
      throw error;
    }
  }

  // Read enrolled program details from enrollment-specific snapshot tables
  private async getEnrolledProgramDetailsFromSnapshot(enrollment: any, enrollmentId: number): Promise<any> {
    // Get active substitutions and reductions for this enrollment
    const substitutions = await this.getActiveSubstitutionMappings(enrollmentId);
    const reductions = await this.getActiveVolumeReductions(enrollmentId);
    const rested = await this.getActiveRestedSlots(enrollmentId);
    // Workouts that cannot be edited while Body Map changes are in them (see painChangeLock.ts).
    const painChangeWorkouts = await workoutsWithPainChanges(enrollmentId);
    
    // Get all enrollment workouts for this enrollment, joined with template for imageUrl
    const enrolledWorkoutsList = await db
      .select({
        id: enrollmentWorkouts.id,
        enrollmentId: enrollmentWorkouts.enrollmentId,
        templateWorkoutId: enrollmentWorkouts.templateWorkoutId,
        weekNumber: enrollmentWorkouts.weekNumber,
        dayNumber: enrollmentWorkouts.dayNumber,
        scheduledDateOverride: enrollmentWorkouts.scheduledDateOverride,
        name: enrollmentWorkouts.name,
        description: enrollmentWorkouts.description,
        workoutType: enrollmentWorkouts.workoutType,
        category: enrollmentWorkouts.category,
        difficulty: enrollmentWorkouts.difficulty,
        duration: enrollmentWorkouts.duration,
        intervalRounds: enrollmentWorkouts.intervalRounds,
        intervalRestAfterRound: enrollmentWorkouts.intervalRestAfterRound,
        position: enrollmentWorkouts.position,
        imageUrl: programmeWorkouts.imageUrl,
      })
      .from(enrollmentWorkouts)
      .leftJoin(programmeWorkouts, eq(enrollmentWorkouts.templateWorkoutId, programmeWorkouts.id))
      .where(eq(enrollmentWorkouts.enrollmentId, enrollmentId))
      .orderBy(enrollmentWorkouts.weekNumber, enrollmentWorkouts.dayNumber, enrollmentWorkouts.position);

    const workouts: any[] = [];

    // One query for every block, one for every exercise, instead of two per workout.
    const blocksByWorkout = await this.getEnrollmentWorkoutBlocksBatch(
      enrolledWorkoutsList.map(ew => ew.id),
    );

    for (const ew of enrolledWorkoutsList) {
      // Get blocks for this enrollment workout
      let blocks = blocksByWorkout.get(ew.id) || [];
      
      // Apply substitutions to blocks
      if (substitutions.size > 0) {
        blocks = blocks.map(block => withSwapRest({
          ...block,
          exercises: (block.exercises || []).map((exercise: any) => {
            // Check by the template slot (the original programme_block_exercise id)
            const exerciseKey = templateSlotKey(exercise);
            const sub = exerciseKey == null ? undefined : substitutions.get(exerciseKey);
            if (sub) {
              const swapped = {
                ...exercise,
                exerciseLibraryId: sub.substitutedExerciseId,
                exerciseName: sub.exerciseName,
                name: sub.exerciseName,
                imageUrl: sub.imageUrl,
                muxPlaybackId: sub.muxPlaybackId,
                isSubstituted: true,
                originalExerciseId: exercise.exerciseLibraryId,
              };
              // A "train this instead" swap brings its own sets and reps.
              return sub.trainInstead
                ? withSwapPrescription(swapped, sub.substitutedExerciseId, block.blockType, ew.workoutType)
                : swapped;
            }
            return exercise;
          }),
        }, ew.workoutType));
      }
      
      // Rested slots: the movement was stopped after an assessment and nothing
      // replaces it, so it is simply not in the workout until restored. Read-time
      // only — the template is untouched.
      if (rested.size > 0) {
        blocks = blocks.map(block => ({
          ...block,
          exercises: (block.exercises || []).filter((exercise: any) => {
            const key = templateSlotKey(exercise);
            return key == null || !rested.has(key);
          }),
        }));
      }

      // Apply any accepted volume reductions. The exercise itself is untouched —
      // only the prescription changes — so this runs after substitutions and can
      // sit on top of one: a swapped exercise can also be reduced.
      if (reductions.size > 0) {
        blocks = blocks.map(block => ({
          ...block,
          exercises: (block.exercises || []).map((exercise: any) => {
            const redKey = templateSlotKey(exercise);
            const red = redKey == null ? undefined : reductions.get(redKey);
            if (!red) return exercise;
            return {
              ...exercise,
              sets: red.reducedSets,
              isReduced: true,
              reductionTier: red.tier,
              reductionReason: red.reason,
              originalSets: red.originalSets ?? exercise.sets,
            };
          }),
        }));
      }

      // Flatten exercises from blocks for backward compatibility
      let exercises: any[] = [];
      for (const block of blocks) {
        for (const ex of block.exercises || []) {
          exercises.push({
            ...ex,
            name: ex.exerciseName || ex.name,
            blockId: block.id,
            section: block.section,
            blockType: block.blockType,
            blockPosition: block.position,
            blockRest: block.rest,
            blockRounds: block.rounds,
            blockRestAfterRound: block.restAfterRound,
          });
        }
      }
      
      const mainExerciseCount = exercises.filter((e: any) => e.section === 'main').length;
      const mainExercises = exercises.filter((e: any) => e.section === 'main');
      let derivedImageUrl = ew.imageUrl;
      if (!derivedImageUrl && mainExercises.length > 0) {
        const firstMain = mainExercises[0];
        derivedImageUrl = firstMain.imageUrl || (firstMain.muxPlaybackId ? `https://image.mux.com/${firstMain.muxPlaybackId}/thumbnail.jpg?width=640&height=640&fit_mode=smartcrop` : null);
      }
      const workoutObj: any = {
        week: ew.weekNumber,
        day: ew.dayNumber,
        name: ew.name,
        description: ew.description,
        workoutType: ew.workoutType,
        category: ew.category,
        difficulty: ew.difficulty,
        duration: ew.duration,
        intervalRounds: ew.intervalRounds,
        intervalRestAfterRound: ew.intervalRestAfterRound,
        imageUrl: derivedImageUrl,
        enrollmentWorkoutId: ew.id,
        templateWorkoutId: ew.templateWorkoutId,
        // True while Body Map changes are in this workout: the app does not let it be edited.
        painChanges: painChangeWorkouts.has(ew.id),
        exercises,
        blocks: blocks.length > 0 ? blocks : undefined,
        exerciseCount: mainExerciseCount || exercises.length,
        // From sets, reps and rest, after any swaps and reductions.
        estimatedDuration: exercises.length > 0
          ? calculateServerWorkoutDuration({
              workoutType: ew.workoutType, duration: ew.duration,
              intervalRounds: ew.intervalRounds, intervalRestAfterRound: ew.intervalRestAfterRound,
              exercises: blocks,
            })
          : 0,
      };
      workouts.push(workoutObj);
    }

    return {
      ...enrollment,
      workouts,
    };
  }

  // Read enrolled program details from template tables (legacy fallback)
  private async getEnrolledProgramDetailsFromTemplate(enrollment: any): Promise<any> {
    const programId = enrollment.program.id;

    // Batch pattern (same approach as getEnrollmentWorkoutBlocksBatch): fetch
    // each level of the template hierarchy in one query and group in memory,
    // replacing the previous weeks -> days -> workouts -> blocks nested loops
    // that issued queries at every level.
    const weeks = await db.select().from(programWeeks).where(eq(programWeeks.programId, programId));
    if (weeks.length === 0) return { ...enrollment, workouts: [] };

    const days = await db
      .select()
      .from(programDays)
      .where(inArray(programDays.weekId, weeks.map(w => w.id)));

    const allWorkouts = days.length === 0
      ? []
      : await db
          .select()
          .from(programmeWorkouts)
          .where(inArray(programmeWorkouts.dayId, days.map(d => d.id)));

    const blocksByWorkout = await this.getProgrammeWorkoutBlocksBatch(allWorkouts.map(w => w.id));

    // Same-name sibling fallback (template mirroring for admin programmes),
    // resolved in memory: every workout in the programme is already loaded
    // here, so the sibling search space getProgrammeWorkoutBlocks queries for
    // is exactly `allWorkouts`. Skipped for user-created programmes, mirroring
    // getProgrammeWorkoutBlocks (name collisions there would bleed one day's
    // blocks onto a sibling's deliberately empty day).
    const hasExercises = (blocks: any[]) => blocks.some(b => (b.exercises || []).length > 0);
    let isUserCreated = false;
    const anyWorkoutEmpty = allWorkouts.some(w => !hasExercises(blocksByWorkout.get(w.id) || []));
    if (anyWorkoutEmpty && allWorkouts.length > 0) {
      const parentProgram = await db
        .select({ sourceType: programs.sourceType })
        .from(programs)
        .where(eq(programs.id, programId))
        .limit(1);
      isUserCreated = parentProgram.length > 0 && parentProgram[0].sourceType === 'user_created';
    }

    const resolveBlocks = (workout: any): any[] => {
      const own = blocksByWorkout.get(workout.id) || [];
      if (hasExercises(own)) return own;
      if (isUserCreated) return [];
      for (const sibling of allWorkouts) {
        if (sibling.id === workout.id || sibling.name !== workout.name) continue;
        const siblingBlocks = blocksByWorkout.get(sibling.id) || [];
        if (hasExercises(siblingBlocks)) return siblingBlocks;
      }
      return [];
    };

    const daysByWeek = new Map<number, any[]>();
    for (const day of days) {
      const list = daysByWeek.get(day.weekId);
      if (list) list.push(day);
      else daysByWeek.set(day.weekId, [day]);
    }
    const workoutsByDay = new Map<number, any[]>();
    for (const w of allWorkouts) {
      const list = workoutsByDay.get(w.dayId);
      if (list) list.push(w);
      else workoutsByDay.set(w.dayId, [w]);
    }

    const workouts: any[] = [];

    for (const week of weeks) {
      for (const day of daysByWeek.get(week.id) || []) {
        for (const workout of workoutsByDay.get(day.id) || []) {
          const blocks = resolveBlocks(workout);

          // Flatten exercises from blocks for backward compatibility
          let exercises: any[] = [];
          for (const block of blocks) {
            for (const ex of block.exercises || []) {
              exercises.push({
                ...ex,
                name: ex.exerciseName || ex.name,
                blockId: block.id,
                section: block.section,
                blockType: block.blockType,
                blockPosition: block.position,
                blockRest: block.rest,
                blockRounds: block.rounds,
                blockRestAfterRound: block.restAfterRound,
              });
            }
          }

          workouts.push({
            week: week.weekNumber,
            day: day.position,
            name: workout.name,
            description: workout.description,
            workoutType: workout.workoutType,
            category: workout.category,
            difficulty: workout.difficulty,
            duration: workout.duration,
            imageUrl: workout.imageUrl, // Cover image
            exercises,
            blocks: blocks.length > 0 ? blocks : undefined,
          });
        }
      }
    }

    return {
      ...enrollment,
      workouts,
    };
  }

  // Get blocks and exercises for an enrollment workout (from snapshot tables)
  /**
   * Batch version of getEnrollmentWorkoutBlocks. Fetches the blocks and exercises
   * for MANY enrollment workouts in two queries rather than two per workout.
   * Returns a map of enrollmentWorkoutId -> blocks[], each block carrying its
   * exercises, ordered exactly as the per-workout function orders them.
   */
  async getEnrollmentWorkoutBlocksBatch(enrollmentWorkoutIds: number[]): Promise<Map<number, any[]>> {
    const result = new Map<number, any[]>();
    if (enrollmentWorkoutIds.length === 0) return result;

    const blocks = await db
      .select()
      .from(enrollmentWorkoutBlocks)
      .where(inArray(enrollmentWorkoutBlocks.enrollmentWorkoutId, enrollmentWorkoutIds))
      .orderBy(enrollmentWorkoutBlocks.position);

    if (blocks.length === 0) {
      for (const id of enrollmentWorkoutIds) result.set(id, []);
      return result;
    }

    const exercises = await db
      .select({
        id: enrollmentBlockExercises.id,
        enrollmentBlockId: enrollmentBlockExercises.enrollmentBlockId,
        templateExerciseId: enrollmentBlockExercises.templateExerciseId,
        exerciseLibraryId: enrollmentBlockExercises.exerciseLibraryId,
        position: enrollmentBlockExercises.position,
        sets: enrollmentBlockExercises.sets,
        durationType: enrollmentBlockExercises.durationType,
        tempo: enrollmentBlockExercises.tempo,
        load: enrollmentBlockExercises.load,
        notes: enrollmentBlockExercises.notes,
        exerciseName: exerciseLibrary.name,
        exerciseLevel: exerciseLibrary.level,
        exerciseMuscle: exerciseLibrary.mainMuscle,
        exerciseEquipment: exerciseLibrary.equipment,
        muxPlaybackId: exerciseLibrary.muxPlaybackId,
        imageUrl: exerciseLibrary.imageUrl,
      })
      .from(enrollmentBlockExercises)
      .leftJoin(exerciseLibrary, eq(enrollmentBlockExercises.exerciseLibraryId, exerciseLibrary.id))
      .where(inArray(enrollmentBlockExercises.enrollmentBlockId, blocks.map(b => b.id)))
      .orderBy(enrollmentBlockExercises.position);

    const exercisesByBlock = new Map<number, any[]>();
    for (const ex of exercises) {
      const list = exercisesByBlock.get(ex.enrollmentBlockId);
      if (list) list.push(ex);
      else exercisesByBlock.set(ex.enrollmentBlockId, [ex]);
    }

    for (const id of enrollmentWorkoutIds) result.set(id, []);
    for (const block of blocks) {
      const list = result.get(block.enrollmentWorkoutId);
      if (list) list.push({ ...block, exercises: exercisesByBlock.get(block.id) || [] });
    }

    return result;
  }

  async getEnrollmentWorkoutBlocks(enrollmentWorkoutId: number): Promise<any[]> {
    const blocks = await db
      .select()
      .from(enrollmentWorkoutBlocks)
      .where(eq(enrollmentWorkoutBlocks.enrollmentWorkoutId, enrollmentWorkoutId))
      .orderBy(enrollmentWorkoutBlocks.position);

    const blocksWithExercises = await Promise.all(
      blocks.map(async (block) => {
        const exercises = await db
          .select({
            id: enrollmentBlockExercises.id,
            enrollmentBlockId: enrollmentBlockExercises.enrollmentBlockId,
            templateExerciseId: enrollmentBlockExercises.templateExerciseId,
            exerciseLibraryId: enrollmentBlockExercises.exerciseLibraryId,
            position: enrollmentBlockExercises.position,
            sets: enrollmentBlockExercises.sets,
            durationType: enrollmentBlockExercises.durationType,
            tempo: enrollmentBlockExercises.tempo,
            load: enrollmentBlockExercises.load,
            notes: enrollmentBlockExercises.notes,
            exerciseName: exerciseLibrary.name,
            exerciseLevel: exerciseLibrary.level,
            exerciseMuscle: exerciseLibrary.mainMuscle,
            exerciseEquipment: exerciseLibrary.equipment,
            muxPlaybackId: exerciseLibrary.muxPlaybackId,
            imageUrl: exerciseLibrary.imageUrl,
          })
          .from(enrollmentBlockExercises)
          .leftJoin(exerciseLibrary, eq(enrollmentBlockExercises.exerciseLibraryId, exerciseLibrary.id))
          .where(eq(enrollmentBlockExercises.enrollmentBlockId, block.id))
          .orderBy(enrollmentBlockExercises.position);

        return {
          ...block,
          exercises,
        };
      })
    );

    return blocksWithExercises;
  }

  async getEnrollmentWorkoutsForUser(enrollmentId: number): Promise<any[]> {
    // Get unique workouts from Week 1 of the enrollment (use as template for schedule)
    const workouts = await db
      .select({
        id: enrollmentWorkouts.id,
        enrollmentId: enrollmentWorkouts.enrollmentId,
        templateWorkoutId: enrollmentWorkouts.templateWorkoutId,
        weekNumber: enrollmentWorkouts.weekNumber,
        dayNumber: enrollmentWorkouts.dayNumber,
        name: enrollmentWorkouts.name,
        description: enrollmentWorkouts.description,
        workoutType: enrollmentWorkouts.workoutType,
        category: enrollmentWorkouts.category,
        difficulty: enrollmentWorkouts.difficulty,
        duration: enrollmentWorkouts.duration,
      })
      .from(enrollmentWorkouts)
      .where(and(eq(enrollmentWorkouts.enrollmentId, enrollmentId), eq(enrollmentWorkouts.weekNumber, 1)))
      .orderBy(enrollmentWorkouts.dayNumber, enrollmentWorkouts.position);
    
    return workouts;
  }

  async addExerciseToEnrollmentWorkouts(
    enrollmentId: number,
    templateWorkoutId: number,
    exerciseLibraryId: number,
    config: { sets: any; durationType?: string; tempo?: string; load?: string; notes?: string; section?: string },
    applyScope: 'next' | 'all_future',
    currentWeekNumber: number,
    currentDayNumber?: number
  ): Promise<{ added: number }> {
    let targetWorkouts;

    const enrollment = await db
      .select({ startDate: userProgramEnrollments.startDate })
      .from(userProgramEnrollments)
      .where(eq(userProgramEnrollments.id, enrollmentId))
      .limit(1);

    let computedWeek = currentWeekNumber;
    let computedDay = currentDayNumber || 1;

    if (enrollment.length > 0 && enrollment[0].startDate) {
      // Derive the enrollment owner's timezone so week/day boundaries align
      // with the user's local day, not server local.
      let userTzForWeek: string | null = null;
      const ownerUserId = (enrollment[0] as any).userId;
      if (ownerUserId) {
        userTzForWeek = await this.getUserTz(ownerUserId);
      } else {
        const [ownerRow] = await db
          .select({ userId: userProgramEnrollments.userId })
          .from(userProgramEnrollments)
          .where(eq(userProgramEnrollments.id, enrollmentId))
          .limit(1);
        userTzForWeek = ownerRow?.userId ? await this.getUserTz(ownerRow.userId) : null;
      }
      const start = new Date(this.bucketToUserLocalDay(enrollment[0].startDate as any, userTzForWeek));
      const now = this.todayInUserTz(userTzForWeek);
      const diffMs = now.getTime() - start.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      computedWeek = Math.max(1, Math.floor(diffDays / 7) + 1);
      computedDay = (diffDays % 7) + 1;
    }

    const allCandidates = await db
      .select()
      .from(enrollmentWorkouts)
      .where(
        and(
          eq(enrollmentWorkouts.enrollmentId, enrollmentId),
          eq(enrollmentWorkouts.templateWorkoutId, templateWorkoutId),
          gte(enrollmentWorkouts.weekNumber, computedWeek)
        )
      )
      .orderBy(enrollmentWorkouts.weekNumber, enrollmentWorkouts.dayNumber);

    const futureWorkouts = allCandidates.filter(w =>
      w.weekNumber > computedWeek ||
      (w.weekNumber === computedWeek && w.dayNumber > computedDay)
    );

    if (applyScope === 'next') {
      targetWorkouts = futureWorkouts.length > 0 ? [futureWorkouts[0]] : [];
    } else {
      targetWorkouts = futureWorkouts;
    }

    if (targetWorkouts.length === 0) {
      return { added: 0 };
    }

    let addedCount = 0;
    const section = config.section || 'main';

    for (const workout of targetWorkouts) {
      const existingBlocks = await db
        .select({ position: enrollmentWorkoutBlocks.position })
        .from(enrollmentWorkoutBlocks)
        .where(
          and(
            eq(enrollmentWorkoutBlocks.enrollmentWorkoutId, workout.id),
            eq(enrollmentWorkoutBlocks.section, section)
          )
        )
        .orderBy(desc(enrollmentWorkoutBlocks.position))
        .limit(1);

      const nextPosition = existingBlocks.length > 0 ? existingBlocks[0].position + 1 : 0;

      const [newBlock] = await db.insert(enrollmentWorkoutBlocks).values({
        enrollmentWorkoutId: workout.id,
        templateBlockId: null,
        section,
        blockType: 'single',
        position: nextPosition,
        rest: null,
        rounds: null,
        restAfterRound: null,
      }).returning();

      await db.insert(enrollmentBlockExercises).values({
        enrollmentBlockId: newBlock.id,
        templateExerciseId: null,
        exerciseLibraryId,
        position: 0,
        sets: config.sets,
        durationType: config.durationType || null,
        tempo: config.tempo || null,
        load: config.load || null,
        notes: config.notes || null,
      });

      addedCount++;
    }

    return { added: addedCount };
  }

  async removeSupplementaryProgram(userId: string, enrollmentId?: number): Promise<void> {
    if (enrollmentId) {
      // Delete specific supplementary program enrollment
      await db
        .delete(userProgramEnrollments)
        .where(
          and(
            eq(userProgramEnrollments.id, enrollmentId),
            eq(userProgramEnrollments.userId, userId),
            eq(userProgramEnrollments.programType, 'supplementary')
          )
        );
    } else {
      // Delete all active or scheduled supplementary programs (legacy behavior)
      await db
        .delete(userProgramEnrollments)
        .where(
          and(
            eq(userProgramEnrollments.userId, userId),
            eq(userProgramEnrollments.programType, 'supplementary'),
            or(
              eq(userProgramEnrollments.status, 'active'),
              eq(userProgramEnrollments.status, 'scheduled')
            )
          )
        );
    }
  }

  async unenrollFromProgram(userId: string, enrollmentId: number): Promise<void> {
    await db
      .delete(userProgramEnrollments)
      .where(
        and(
          eq(userProgramEnrollments.id, enrollmentId),
          eq(userProgramEnrollments.userId, userId)
        )
      );
  }

  async rescheduleEnrollment(userId: string, enrollmentId: number, newStartDate: Date): Promise<any> {
    const [enrollment] = await db
      .select()
      .from(userProgramEnrollments)
      .where(and(eq(userProgramEnrollments.id, enrollmentId), eq(userProgramEnrollments.userId, userId)));

    if (!enrollment) throw new Error("Enrollment not found");

    const oldStart = new Date(enrollment.startDate);
    const deltaDays = Math.round((newStartDate.getTime() - oldStart.getTime()) / (1000 * 60 * 60 * 24));

    const [program] = await db.select().from(programs).where(eq(programs.id, enrollment.programId));
    const weeks = program?.weeks || 8;
    const newEndDate = new Date(newStartDate);
    newEndDate.setDate(newEndDate.getDate() + (weeks * 7 - 1));

    const now = new Date();
    const newStatus = newStartDate > now ? 'scheduled' : 'active';

    await db
      .update(userProgramEnrollments)
      .set({ startDate: newStartDate, endDate: newEndDate, status: newStatus })
      .where(eq(userProgramEnrollments.id, enrollmentId));

    if (deltaDays !== 0) {
      const overrideWorkouts = await db
        .select()
        .from(enrollmentWorkouts)
        .where(
          and(
            eq(enrollmentWorkouts.enrollmentId, enrollmentId),
            isNotNull(enrollmentWorkouts.scheduledDateOverride)
          )
        );

      for (const w of overrideWorkouts) {
        if (w.scheduledDateOverride) {
          const shifted = new Date(w.scheduledDateOverride);
          shifted.setDate(shifted.getDate() + deltaDays);
          await db
            .update(enrollmentWorkouts)
            .set({ scheduledDateOverride: shifted })
            .where(eq(enrollmentWorkouts.id, w.id));
        }
      }
    }

    return { id: enrollmentId, startDate: newStartDate, endDate: newEndDate, status: newStatus };
  }

  async getTodayWorkout(userId: string, date?: Date): Promise<any> {
    // Get user's active main program enrollment
    const [activeEnrollment] = await db
      .select()
      .from(userProgramEnrollments)
      .where(
        and(
          eq(userProgramEnrollments.userId, userId),
          eq(userProgramEnrollments.status, 'active'),
          eq(userProgramEnrollments.programType, 'main')
        )
      );

    if (!activeEnrollment) {
      console.log(`getTodayWorkout: No active enrollment for user ${userId}`);
      return null;
    }

    // Use provided date or default to today
    const targetDate = date || new Date();
    const startDate = new Date(activeEnrollment.startDate);
    
    // If the programme has ended, don't show any workout
    if (activeEnrollment.endDate) {
      const endDateOnly = new Date(new Date(activeEnrollment.endDate).getFullYear(), new Date(activeEnrollment.endDate).getMonth(), new Date(activeEnrollment.endDate).getDate());
      const targetDateOnly0 = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
      if (targetDateOnly0 > endDateOnly) {
        console.log(`getTodayWorkout: Programme ${activeEnrollment.programId} ended on ${activeEnrollment.endDate}, no workout for ${targetDate.toDateString()}`);
        return null;
      }
    }

    // Calculate days elapsed using date values to avoid timezone issues
    const targetDateOnly = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
    const startDateOnly = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    const daysElapsed = Math.floor((targetDateOnly.getTime() - startDateOnly.getTime()) / (1000 * 60 * 60 * 24));
    const currentWeek = Math.max(1, Math.floor(daysElapsed / 7) + 1);
    
    // Calculate day within the 7-day programme cycle (Day 1-7), not calendar day of week
    // This ensures workouts are sequential regardless of which day of the week the programme started
    const dayOfCycle = (daysElapsed % 7) + 1;

    console.log(`getTodayWorkout: userId=${userId}, programId=${activeEnrollment.programId}, week=${currentWeek}, day=${dayOfCycle} (daysElapsed=${daysElapsed})`);

    // Check if this enrollment has snapshot data (new behavior)
    // First check if ANY enrollment workout data exists for this enrollment
    const hasSnapshotData = await db
      .select({ id: enrollmentWorkouts.id })
      .from(enrollmentWorkouts)
      .where(eq(enrollmentWorkouts.enrollmentId, activeEnrollment.id))
      .limit(1);

    if (hasSnapshotData.length > 0) {
      // Enrollment has snapshot data - look for today's workout
      // Format target date for comparison with scheduledDateOverride
      const targetDateStr = `${targetDateOnly.getFullYear()}-${String(targetDateOnly.getMonth() + 1).padStart(2, '0')}-${String(targetDateOnly.getDate()).padStart(2, '0')}`;
      
      // First, check if any workout has been moved TO this date via scheduledDateOverride
      const movedWorkoutsToThisDate = await db
        .select()
        .from(enrollmentWorkouts)
        .where(
          and(
            eq(enrollmentWorkouts.enrollmentId, activeEnrollment.id),
            isNotNull(enrollmentWorkouts.scheduledDateOverride),
            sql`DATE(${enrollmentWorkouts.scheduledDateOverride}) = ${targetDateStr}`
          )
        );
      
      if (movedWorkoutsToThisDate.length > 0) {
        // A workout was moved to this date - return that workout
        console.log(`getTodayWorkout (snapshot): Found workout moved to ${targetDateStr}: "${movedWorkoutsToThisDate[0].name}"`);
        return this.getTodayWorkoutFromSnapshot(activeEnrollment, movedWorkoutsToThisDate[0], currentWeek, dayOfCycle, daysElapsed);
      }
      
      // Check if a workout EXISTS for this week/day (including moved workouts)
      const anyWorkoutForThisWeekDay = await db
        .select()
        .from(enrollmentWorkouts)
        .where(
          and(
            eq(enrollmentWorkouts.enrollmentId, activeEnrollment.id),
            eq(enrollmentWorkouts.weekNumber, currentWeek),
            eq(enrollmentWorkouts.dayNumber, dayOfCycle)
          )
        )
        .limit(1);
      
      // If a workout exists for this week/day but has been moved away, treat as rest day for original date
      if (anyWorkoutForThisWeekDay.length > 0) {
        const workout = anyWorkoutForThisWeekDay[0];
        if (workout.scheduledDateOverride) {
          // This workout has been moved to a different date - original slot is now "empty"
          console.log(`getTodayWorkout (snapshot): Workout "${workout.name}" was moved away from week ${currentWeek}, day ${dayOfCycle}`);
          return {
            enrollmentId: activeEnrollment.id,
            programId: activeEnrollment.programId,
            week: currentWeek,
            day: dayOfCycle,
            isRestDay: true,
            workoutName: 'Rest Day',
            exercises: [],
          };
        }
        // Workout exists and hasn't been moved - return it
        return this.getTodayWorkoutFromSnapshot(activeEnrollment, workout, currentWeek, dayOfCycle, daysElapsed);
      }
      
      // No workout found for this specific week/day - check if this is a legacy enrollment with only week 1 data
      if (currentWeek > 1) {
        // Only fall back to week 1 if no workout exists AT ALL for this week (legacy enrollment scenario)
        const anyWorkoutForCurrentWeek = await db
          .select({ id: enrollmentWorkouts.id })
          .from(enrollmentWorkouts)
          .where(
            and(
              eq(enrollmentWorkouts.enrollmentId, activeEnrollment.id),
              eq(enrollmentWorkouts.weekNumber, currentWeek)
            )
          )
          .limit(1);
        
        // If no data for this week at all, it's a legacy enrollment - use week 1 pattern
        if (anyWorkoutForCurrentWeek.length === 0) {
          const week1Workout = await db
            .select()
            .from(enrollmentWorkouts)
            .where(
              and(
                eq(enrollmentWorkouts.enrollmentId, activeEnrollment.id),
                eq(enrollmentWorkouts.weekNumber, 1),
                eq(enrollmentWorkouts.dayNumber, dayOfCycle),
                isNull(enrollmentWorkouts.scheduledDateOverride)
              )
            )
            .limit(1);
          
          if (week1Workout.length > 0) {
            console.log(`getTodayWorkout (snapshot): Using week 1 template for week ${currentWeek}, day ${dayOfCycle}`);
            return this.getTodayWorkoutFromSnapshot(activeEnrollment, week1Workout[0], currentWeek, dayOfCycle, daysElapsed);
          }
        }
      }

      // No workout for this day = rest day
      console.log(`getTodayWorkout (snapshot): No workout scheduled for week ${currentWeek}, day ${dayOfCycle} (rest day)`);
      return {
        enrollmentId: activeEnrollment.id,
        programId: activeEnrollment.programId,
        week: currentWeek,
        day: dayOfCycle,
        isRestDay: true,
        workoutName: 'Rest Day',
        exercises: [],
      };
    }

    // Fallback to template data for legacy enrollments
    return this.getTodayWorkoutFromTemplate(activeEnrollment, currentWeek, dayOfCycle, daysElapsed);
  }

  // Get ALL workouts for a specific date (handles multiple workouts on same date)
  async getAllWorkoutsForDate(userId: string, date: Date): Promise<any[]> {
    const results: any[] = [];

    const targetDate = new Date(date);
    const targetDateOnly = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
    const targetDateStr = `${targetDateOnly.getFullYear()}-${String(targetDateOnly.getMonth() + 1).padStart(2, '0')}-${String(targetDateOnly.getDate()).padStart(2, '0')}`;

    // Get all active AND scheduled enrollments (both main and supplementary).
    // Supplementary programmes (e.g. mobility, conditioning) must also surface on the
    // home dashboard on their scheduled days, matching the calendar's behaviour.
    const allEnrollments = await db
      .select()
      .from(userProgramEnrollments)
      .where(
        and(
          eq(userProgramEnrollments.userId, userId),
          inArray(userProgramEnrollments.status, ['active', 'scheduled'])
        )
      );

    console.log(`getAllWorkoutsForDate: userId=${userId}, date=${date}, enrollments=${allEnrollments.map(e => e.id).join(',')}`);
    if (allEnrollments.length === 0) return results;

    for (const enrollment of allEnrollments) {
      if (!enrollment.startDate) continue;

      const startDate = new Date(enrollment.startDate);
      const startDateOnly = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());

      // Skip if target date is before the enrollment starts
      if (targetDateOnly < startDateOnly) continue;

      // Skip if the programme has ended
      if (enrollment.endDate) {
        const endDate = new Date(enrollment.endDate);
        const endDateOnly = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
        if (targetDateOnly > endDateOnly) {
          console.log(`getAllWorkoutsForDate: Enrollment ${enrollment.id} ended on ${enrollment.endDate}, skipping`);
          continue;
        }
      }

      const daysElapsed = Math.floor((targetDateOnly.getTime() - startDateOnly.getTime()) / (1000 * 60 * 60 * 24));
      const currentWeek = Math.max(1, Math.floor(daysElapsed / 7) + 1);
      const dayOfCycle = (daysElapsed % 7) + 1;

      console.log(`getAllWorkoutsForDate: enrollment=${enrollment.id}, week=${currentWeek}, day=${dayOfCycle}, targetDateStr=${targetDateStr}`);

      // Get program info
      const program = await this.getProgramById(enrollment.programId);

      // 1. Workouts moved TO this date via scheduledDateOverride
      const movedWorkouts = await db
        .select()
        .from(enrollmentWorkouts)
        .where(
          and(
            eq(enrollmentWorkouts.enrollmentId, enrollment.id),
            isNotNull(enrollmentWorkouts.scheduledDateOverride),
            sql`DATE(${enrollmentWorkouts.scheduledDateOverride}) = ${targetDateStr}`
          )
        );

      // 2. Original workout for this week/day (if not moved away)
      const originalWorkout = await db
        .select()
        .from(enrollmentWorkouts)
        .where(
          and(
            eq(enrollmentWorkouts.enrollmentId, enrollment.id),
            eq(enrollmentWorkouts.weekNumber, currentWeek),
            eq(enrollmentWorkouts.dayNumber, dayOfCycle),
            isNull(enrollmentWorkouts.scheduledDateOverride)
          )
        )
        .limit(1);

      const allWorkouts = [...movedWorkouts];
      if (originalWorkout.length > 0) allWorkouts.push(originalWorkout[0]);

      console.log(`getAllWorkoutsForDate: enrollment=${enrollment.id} workouts found=${allWorkouts.length}, name=${allWorkouts[0]?.name}`);

      // Build result for each workout
      for (const workout of allWorkouts) {
        const blocks = await this.getEnrollmentWorkoutBlocks(workout.id);
        const exercises: any[] = [];
        for (const block of blocks) {
          for (const ex of block.exercises || []) {
            exercises.push({
              ...ex,
              name: ex.exerciseName || ex.name,
              blockId: block.id,
              section: block.section,
              blockType: block.blockType,
            });
          }
        }

        results.push({
          enrollmentId: enrollment.id,
          programId: enrollment.programId,
          programName: program?.title,
          programImageUrl: program?.imageUrl ?? null,
          workoutName: workout.name,
          workoutType: workout.workoutType || 'regular',
          category: workout.category || 'strength',
          week: workout.weekNumber,
          day: workout.dayNumber,
          isRestDay: false,
          isProgramme: true,
          exercises,
          enrollmentWorkoutId: workout.id,
        });
      }

      // Legacy fallback: only for active enrollments where week data is missing (single-week imports)
      if (results.length === 0 && enrollment.status === 'active') {
        const anyWorkoutForCurrentWeek = await db
          .select({ id: enrollmentWorkouts.id })
          .from(enrollmentWorkouts)
          .where(
            and(
              eq(enrollmentWorkouts.enrollmentId, enrollment.id),
              eq(enrollmentWorkouts.weekNumber, currentWeek)
            )
          )
          .limit(1);

        if (anyWorkoutForCurrentWeek.length === 0 && currentWeek > 1) {
          const week1Workout = await db
            .select()
            .from(enrollmentWorkouts)
            .where(
              and(
                eq(enrollmentWorkouts.enrollmentId, enrollment.id),
                eq(enrollmentWorkouts.weekNumber, 1),
                eq(enrollmentWorkouts.dayNumber, dayOfCycle),
                isNull(enrollmentWorkouts.scheduledDateOverride)
              )
            )
            .limit(1);

          if (week1Workout.length > 0) {
            const blocks = await this.getEnrollmentWorkoutBlocks(week1Workout[0].id);
            const exercises: any[] = [];
            for (const block of blocks) {
              for (const ex of block.exercises || []) {
                exercises.push({ ...ex, name: ex.exerciseName || ex.name, blockId: block.id });
              }
            }
            results.push({
              enrollmentId: enrollment.id,
              programId: enrollment.programId,
              programName: program?.title,
              programImageUrl: program?.imageUrl ?? null,
              workoutName: week1Workout[0].name,
              workoutType: week1Workout[0].workoutType || 'regular',
              category: week1Workout[0].category || 'strength',
              week: currentWeek,
              day: dayOfCycle,
              isRestDay: false,
              isProgramme: true,
              exercises,
              enrollmentWorkoutId: week1Workout[0].id,
            });
          }
        }
      }
    }

    console.log(`getAllWorkoutsForDate: total workouts=${results.length}`);
    return results;
  }

  // Get today's workout from enrollment snapshot tables
  private async getTodayWorkoutFromSnapshot(activeEnrollment: any, enrolledWorkout: any, currentWeek: number, dayOfCycle: number, daysElapsed: number): Promise<any> {
    const program = await this.getProgramById(activeEnrollment.programId);
    
    // Get blocks and exercises for this enrollment workout
    const blocks = await this.getEnrollmentWorkoutBlocks(enrolledWorkout.id);
    
    // Flatten exercises from blocks
    const exercises: any[] = [];
    for (const block of blocks) {
      for (const ex of block.exercises || []) {
        exercises.push({
          ...ex,
          name: ex.exerciseName || ex.name,
          blockId: block.id,
          section: block.section,
          blockType: block.blockType,
          blockPosition: block.position,
          blockRest: block.rest,
          blockRounds: block.rounds,
          blockRestAfterRound: block.restAfterRound,
        });
      }
    }

    console.log(`getTodayWorkout (snapshot): Found ${exercises.length} exercises for workout "${enrolledWorkout.name}"`);

    const result = {
      enrollmentId: activeEnrollment.id,
      programId: activeEnrollment.programId,
      programName: program?.title,
      workoutName: enrolledWorkout.name,
      week: currentWeek,
      day: dayOfCycle,
      isRestDay: false,
      exercises,
      daysElapsed,
      enrollmentWorkoutId: enrolledWorkout.id,
    };
    
    console.log(`getTodayWorkout (snapshot): Returning workout "${enrolledWorkout.name}" with ${exercises.length} exercises for ${program?.title}`);
    return result;
  }

  // Get today's workout from template tables (legacy fallback)
  private async getTodayWorkoutFromTemplate(activeEnrollment: any, currentWeek: number, dayOfCycle: number, daysElapsed: number): Promise<any> {
    // Resolve this (week, day) from the authored template using week inheritance,
    // so a week with no authored session inherits the nearest earlier authored week.
    const { maxWeek, authored } = await this.buildAuthoredWorkoutMap(activeEnrollment.programId);
    const workouts = this.resolveWorkoutsForWeekDay(authored, maxWeek, currentWeek, dayOfCycle);

    if (workouts.length === 0) {
      console.log(`getTodayWorkout: No workout resolved for week ${currentWeek}, day ${dayOfCycle} (rest day)`);
      return {
        enrollmentId: activeEnrollment.id,
        programId: activeEnrollment.programId,
        week: currentWeek,
        day: dayOfCycle,
        isRestDay: true,
        workoutName: 'Rest Day',
        exercises: [],
      };
    }

    // Get exercises for this workout (block-based structure)
    const workout = workouts[0];
    const exercises = await this.getWorkoutExercises(workout.id);

    console.log(`getTodayWorkout: Found ${exercises.length} exercises for workout "${workout.name}"`);

    const program = await this.getProgramById(activeEnrollment.programId);

    const result = {
      enrollmentId: activeEnrollment.id,
      programId: activeEnrollment.programId,
      programName: program?.title,
      workoutName: workout.name,
      week: currentWeek,
      day: dayOfCycle,
      isRestDay: false,
      exercises: exercises.map(ex => ({
        ...ex,
        name: ex.exerciseName || ex.name,
      })),
      daysElapsed,
    };

    console.log(`getTodayWorkout: Returning workout "${workout.name}" with ${exercises.length} exercises for ${program?.title}`);
    return result;
  }

  // Video operations
  async getVideos(category?: string): Promise<Video[]> {
    if (category && category !== 'All') {
      return await db.select().from(videos)
        .where(eq(videos.category, category.toLowerCase()))
        .orderBy(desc(videos.createdAt));
    }
    
    return await db.select().from(videos).orderBy(desc(videos.createdAt));
  }

  async getVideoById(id: number): Promise<Video | undefined> {
    const [video] = await db.select().from(videos).where(eq(videos.id, id));
    return video;
  }

  async getVideosByIds(ids: number[]): Promise<Video[]> {
    if (!ids.length) return [];
    return await db.select().from(videos).where(inArray(videos.id, ids));
  }

  async searchVideos(query: string): Promise<Video[]> {
    return await db
      .select()
      .from(videos)
      .where(
        or(
          ilike(videos.title, `%${query}%`),
          ilike(videos.description, `%${query}%`)
        )
      );
  }

  async createVideo(video: InsertVideo): Promise<Video> {
    const [newVideo] = await db.insert(videos).values(video).returning();
    return newVideo;
  }

  async updateVideo(id: number, video: Partial<InsertVideo>): Promise<Video> {
    const [updatedVideo] = await db
      .update(videos)
      .set(video)
      .where(eq(videos.id, id))
      .returning();
    return updatedVideo;
  }

  async deleteVideo(id: number): Promise<void> {
    await db.delete(videos).where(eq(videos.id, id));
  }

  // Recipe operations — admin/master library only (userId IS NULL).
  // Personal user-owned recipes never leak into these methods.
  async getRecipes(category?: string): Promise<Recipe[]> {
    if (category) {
      return await db.select().from(recipes)
        .where(and(eq(recipes.category, category), isNull(recipes.userId)))
        .orderBy(desc(recipes.createdAt));
    }

    return await db.select().from(recipes)
      .where(isNull(recipes.userId))
      .orderBy(desc(recipes.createdAt));
  }

  async getRecipeById(id: number): Promise<Recipe | undefined> {
    const [recipe] = await db.select().from(recipes).where(eq(recipes.id, id));
    return recipe;
  }

  async getRecipesByIds(ids: number[]): Promise<Recipe[]> {
    if (!ids.length) return [];
    return await db.select().from(recipes)
      .where(and(inArray(recipes.id, ids), isNull(recipes.userId)));
  }

  async searchRecipes(query: string): Promise<Recipe[]> {
    return await db
      .select()
      .from(recipes)
      .where(
        and(
          isNull(recipes.userId),
          or(
            ilike(recipes.title, `%${query}%`),
            ilike(recipes.description, `%${query}%`)
          )
        )
      );
  }

  async createRecipe(recipe: InsertRecipe): Promise<Recipe> {
    const [newRecipe] = await db.insert(recipes).values(recipe).returning();
    return newRecipe;
  }

  async updateRecipe(id: number, recipe: Partial<InsertRecipe>): Promise<Recipe> {
    const [updatedRecipe] = await db
      .update(recipes)
      .set(recipe)
      .where(eq(recipes.id, id))
      .returning();
    return updatedRecipe;
  }

  async deleteRecipe(id: number): Promise<void> {
    await db.delete(recipes).where(eq(recipes.id, id));
  }

  // Custom user-owned recipes — private to one user.
  async getUserCustomRecipes(userId: string): Promise<Recipe[]> {
    return await db.select().from(recipes)
      .where(eq(recipes.userId, userId))
      .orderBy(desc(recipes.createdAt));
  }

  async getCustomRecipeForUser(userId: string, id: number): Promise<Recipe | undefined> {
    const [recipe] = await db.select().from(recipes)
      .where(and(eq(recipes.id, id), eq(recipes.userId, userId)));
    return recipe;
  }

  async createCustomRecipe(userId: string, recipe: Partial<InsertRecipe>): Promise<Recipe> {
    const { id: _omitId, userId: _omitUser, createdAt: _omitCreated, ...rest } = (recipe as any) || {};
    const [newRecipe] = await db.insert(recipes).values({
      ...rest,
      userId,
    } as InsertRecipe).returning();
    return newRecipe;
  }

  async updateCustomRecipe(userId: string, id: number, recipe: Partial<InsertRecipe>): Promise<Recipe | undefined> {
    const { id: _omitId, userId: _omitUser, createdAt: _omitCreated, ...rest } = (recipe as any) || {};
    const [updated] = await db
      .update(recipes)
      .set(rest)
      .where(and(eq(recipes.id, id), eq(recipes.userId, userId)))
      .returning();
    return updated;
  }

  async deleteCustomRecipe(userId: string, id: number): Promise<boolean> {
    const deleted = await db
      .delete(recipes)
      .where(and(eq(recipes.id, id), eq(recipes.userId, userId)))
      .returning({ id: recipes.id });
    return deleted.length > 0;
  }

  async countMealPlanReferencesToRecipe(recipeId: number): Promise<number> {
    const rows = await db
      .select({ id: mealPlanMeals.id })
      .from(mealPlanMeals)
      .where(eq(mealPlanMeals.recipeId, recipeId))
      .limit(1);
    return rows.length;
  }

  // User progress operations
  async getUserProgress(userId: string, limit = 30): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId))
      .orderBy(desc(userProgress.date))
      .limit(limit);
  }

  async createUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const [newProgress] = await db.insert(userProgress).values(progress).returning();
    return newProgress;
  }

  async getLatestUserProgress(userId: string): Promise<UserProgress | undefined> {
    const [progress] = await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId))
      .orderBy(desc(userProgress.date))
      .limit(1);
    return progress;
  }

  // Check-in operations
  async getUserCheckIns(userId: string, limit = 30): Promise<CheckIn[]> {
    return await db
      .select()
      .from(checkIns)
      .where(eq(checkIns.userId, userId))
      .orderBy(desc(checkIns.checkInDate))
      .limit(limit);
  }

  // Custom check-in questions — user-defined Y/N questions shown on the daily
  // check-in. Backed by the custom_check_in_questions table (created in
  // startupMigrations). No Drizzle schema table exists for it, so these use
  // raw parameterised SQL via pool.query. Columns are aliased to camelCase to
  // match the JSON shape the rest of the API returns.
  async getCustomCheckInQuestions(userId: string): Promise<any[]> {
    const result = await pool.query(
      `SELECT id, label, sort_order AS "sortOrder", is_active AS "isActive", created_at AS "createdAt"
       FROM custom_check_in_questions
       WHERE user_id = $1 AND is_active = true
       ORDER BY sort_order ASC, id ASC`,
      [userId]
    );
    return result.rows;
  }

  async getCustomCheckInQuestionById(userId: string, id: number): Promise<any | undefined> {
    const result = await pool.query(
      `SELECT id, label, sort_order AS "sortOrder", is_active AS "isActive", created_at AS "createdAt"
       FROM custom_check_in_questions WHERE user_id = $1 AND id = $2`,
      [userId, id]
    );
    return result.rows[0];
  }

  async createCustomCheckInQuestion(userId: string, label: string, sortOrder = 0): Promise<any> {
    const result = await pool.query(
      `INSERT INTO custom_check_in_questions (user_id, label, sort_order)
       VALUES ($1, $2, $3)
       RETURNING id, label, sort_order AS "sortOrder", is_active AS "isActive", created_at AS "createdAt"`,
      [userId, label, sortOrder]
    );
    return result.rows[0];
  }

  async updateCustomCheckInQuestion(
    userId: string,
    id: number,
    updates: { label?: string; sortOrder?: number; isActive?: boolean }
  ): Promise<any | undefined> {
    const sets: string[] = [];
    const params: any[] = [];
    let i = 1;
    if (updates.label !== undefined) { sets.push(`label = $${i++}`); params.push(updates.label); }
    if (updates.sortOrder !== undefined) { sets.push(`sort_order = $${i++}`); params.push(updates.sortOrder); }
    if (updates.isActive !== undefined) { sets.push(`is_active = $${i++}`); params.push(updates.isActive); }
    if (sets.length === 0) return this.getCustomCheckInQuestionById(userId, id);
    const userParam = i++; params.push(userId);
    const idParam = i++; params.push(id);
    const result = await pool.query(
      `UPDATE custom_check_in_questions SET ${sets.join(', ')}
       WHERE user_id = $${userParam} AND id = $${idParam}
       RETURNING id, label, sort_order AS "sortOrder", is_active AS "isActive", created_at AS "createdAt"`,
      params
    );
    return result.rows[0];
  }

  async deleteCustomCheckInQuestion(userId: string, id: number): Promise<void> {
    // Soft-delete: mark inactive so any historical answers stay intact.
    await pool.query(
      `UPDATE custom_check_in_questions SET is_active = false WHERE user_id = $1 AND id = $2`,
      [userId, id]
    );
  }

  async createCheckIn(checkIn: InsertCheckIn): Promise<CheckIn> {
    const [newCheckIn] = await db.insert(checkIns).values(checkIn).returning();
    return newCheckIn;
  }

  // Update an existing check-in by id. Used by the POST /api/check-ins handler
  // when a user submits a second check-in for the same day, so we update the
  // existing row instead of creating a duplicate. The DB unique index on
  // (user_id, DATE(check_in_date)) provides a second line of defence against
  // duplicate inserts.
  async updateCheckIn(id: number, updates: Partial<InsertCheckIn>): Promise<CheckIn | undefined> {
    const [updated] = await db
      .update(checkIns)
      .set(updates)
      .where(eq(checkIns.id, id))
      .returning();
    return updated;
  }

  async getLatestCheckIn(userId: string): Promise<CheckIn | undefined> {
    const [checkIn] = await db
      .select()
      .from(checkIns)
      .where(eq(checkIns.userId, userId))
      .orderBy(desc(checkIns.checkInDate))
      .limit(1);
    return checkIn;
  }

  async getTodayCheckIn(userId: string, userTz?: string | null): Promise<CheckIn | undefined> {
    // Compute "today" in the user's local timezone if provided, otherwise
    // server local time (legacy fallback).
    const now = new Date();
    let today: Date;
    if (userTz) {
      try {
        const fmt = new Intl.DateTimeFormat("en-CA", {
          timeZone: userTz,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });
        const [y, m, d] = fmt.format(now).split("-").map(s => parseInt(s, 10));
        today = new Date(Date.UTC(y, m - 1, d));
      } catch {
        today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      }
    } else {
      today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

    // Order by created_at DESC and limit 1 as defence-in-depth. The DB now
    // enforces one check-in per user per day via a unique index, but if any
    // legacy duplicate ever sneaks through we prefer the most recent.
    const [checkIn] = await db
      .select()
      .from(checkIns)
      .where(
        and(
          eq(checkIns.userId, userId),
          gte(checkIns.checkInDate, today),
          lt(checkIns.checkInDate, tomorrow)
        )
      )
      .orderBy(desc(checkIns.createdAt))
      .limit(1);
    return checkIn;
  }

  // Body map operations
  async getBodyMapLogs(userId: string): Promise<BodyMapLog[]> {
    return await db
      .select()
      .from(bodyMapLogs)
      .where(eq(bodyMapLogs.userId, userId))
      .orderBy(desc(bodyMapLogs.createdAt));
  }

  async getBodyMapLogById(id: number): Promise<BodyMapLog | undefined> {
    const [log] = await db
      .select()
      .from(bodyMapLogs)
      .where(eq(bodyMapLogs.id, id));
    return log;
  }

  async createBodyMapLog(log: InsertBodyMapLog): Promise<BodyMapLog> {
    // Create new entry - keep all assessments as history
    const [newLog] = await db.insert(bodyMapLogs).values(log).returning();
    return newLog;
  }

  async updateBodyMapLog(id: number, updates: Partial<InsertBodyMapLog>): Promise<BodyMapLog> {
    const [updatedLog] = await db.update(bodyMapLogs)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(bodyMapLogs.id, id))
      .returning();
    return updatedLog;
  }

  async deleteBodyMapLog(userId: string, bodyPart: string, view: string): Promise<void> {
    await db.delete(bodyMapLogs)
      .where(
        and(
          eq(bodyMapLogs.userId, userId),
          eq(bodyMapLogs.bodyPart, bodyPart),
          eq(bodyMapLogs.view, view)
        )
      );
  }

  async deleteBodyMapLogById(userId: string, id: number): Promise<void> {
    await db.delete(bodyMapLogs)
      .where(
        and(
          eq(bodyMapLogs.userId, userId),
          eq(bodyMapLogs.id, id)
        )
      );
  }

  // Reassessment reminder operations
  async createReassessmentReminder(reminder: InsertReassessmentReminder): Promise<ReassessmentReminder> {
    const [newReminder] = await db.insert(reassessmentReminders).values(reminder).returning();
    return newReminder;
  }

  async completeReassessmentReminders(userId: string, bodyArea: string, completedByLogId: number): Promise<number> {
    const now = new Date();
    const open = and(
      eq(reassessmentReminders.userId, userId),
      eq(reassessmentReminders.bodyArea, bodyArea),
      or(
        eq(reassessmentReminders.status, 'scheduled'),
        eq(reassessmentReminders.status, 'due')
      )
    );
    // A reminder that was actually due is COMPLETED by the new assessment: that
    // is the reassessment happening, and the dashboard shows it done.
    const completed = await db.update(reassessmentReminders)
      .set({ status: 'completed', completedAt: now, completedByLogId })
      .where(and(open, lte(reassessmentReminders.dueAt, now)))
      .returning();
    // One that was not yet due is simply SUPERSEDED: the athlete re-assessed
    // early (or ran it again the same day) and a new reminder replaces it.
    // Nothing was "completed", so it never shows as an achievement.
    await db.update(reassessmentReminders)
      .set({ status: 'superseded', completedAt: now, completedByLogId })
      .where(and(open, gt(reassessmentReminders.dueAt, now)));
    return completed.length;
  }

  async getDueReassessmentReminders(userId: string): Promise<ReassessmentReminder[]> {
    const now = new Date();
    return await db
      .select()
      .from(reassessmentReminders)
      .where(
        and(
          eq(reassessmentReminders.userId, userId),
          isNull(reassessmentReminders.dismissedAt),
          or(
            eq(reassessmentReminders.status, 'due'),
            and(
              eq(reassessmentReminders.status, 'scheduled'),
              lte(reassessmentReminders.dueAt, now)
            )
          )
        )
      )
      .orderBy(asc(reassessmentReminders.dueAt));
  }

  async getRemindersForDate(userId: string, date: Date): Promise<ReassessmentReminder[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    const now = new Date();

    const rows = await db
      .select()
      .from(reassessmentReminders)
      .where(
        and(
          eq(reassessmentReminders.userId, userId),
          isNull(reassessmentReminders.dismissedAt),
          or(
            // Due on this specific date
            and(
              or(
                eq(reassessmentReminders.status, 'scheduled'),
                eq(reassessmentReminders.status, 'due')
              ),
              gte(reassessmentReminders.dueAt, startOfDay),
              lte(reassessmentReminders.dueAt, endOfDay)
            ),
            // Viewing today or a past day: also include anything overdue,
            // for as long as it stays open. (A one-week drop-off used to hide
            // older ones here while the push notification kept firing for
            // them, so people got nagged about a card that was not there.
            // Decided 30 Oct 2026: the card stays until it is reassessed,
            // snoozed or dismissed, same as the notification.)
            and(
              sql`${startOfDay} <= ${now}`,
              or(
                eq(reassessmentReminders.status, 'due'),
                eq(reassessmentReminders.status, 'scheduled')
              ),
              lte(reassessmentReminders.dueAt, now)
            ),
            // COMPLETED ON THIS DAY. A reassessment that has been done used to
            // vanish from the dashboard the moment it was finished, so the day's
            // record showed no trace of it — unlike a workout, which stays put
            // and turns green. Doing the thing should look like an achievement,
            // not like the card was never there.
            and(
              eq(reassessmentReminders.status, 'completed'),
              gte(reassessmentReminders.completedAt, startOfDay),
              lte(reassessmentReminders.completedAt, endOfDay),
              // Only ones that were genuinely due when done. Re-running an
              // assessment the same day used to leave a "completed" card per run.
              lte(reassessmentReminders.dueAt, reassessmentReminders.completedAt)
            )
          )
        )
      )
      .orderBy(asc(reassessmentReminders.dueAt));

    // One card per body area. An open reminder wins over a completed one;
    // otherwise the most recent.
    const byArea = new Map<string, ReassessmentReminder>();
    for (const r of rows) {
      const cur = byArea.get(r.bodyArea);
      if (!cur) { byArea.set(r.bodyArea, r); continue; }
      const curOpen = cur.status !== 'completed';
      const rOpen = r.status !== 'completed';
      if (rOpen && !curOpen) byArea.set(r.bodyArea, r);
      else if (rOpen === curOpen && (r.completedAt ?? r.dueAt) > (cur.completedAt ?? cur.dueAt)) byArea.set(r.bodyArea, r);
    }
    return Array.from(byArea.values());
  }

  async getReassessmentRemindersByBodyArea(userId: string, bodyArea: string): Promise<ReassessmentReminder[]> {
    return await db
      .select()
      .from(reassessmentReminders)
      .where(
        and(
          eq(reassessmentReminders.userId, userId),
          eq(reassessmentReminders.bodyArea, bodyArea)
        )
      )
      .orderBy(desc(reassessmentReminders.createdAt));
  }

  async getAllReassessmentReminders(userId: string): Promise<ReassessmentReminder[]> {
    return await db
      .select()
      .from(reassessmentReminders)
      .where(
        and(
          eq(reassessmentReminders.userId, userId),
          isNull(reassessmentReminders.dismissedAt),
          or(
            eq(reassessmentReminders.status, 'scheduled'),
            eq(reassessmentReminders.status, 'due')
          )
        )
      )
      .orderBy(asc(reassessmentReminders.dueAt));
  }

  async dismissReassessmentReminder(reminderId: number, userId: string, reason?: string): Promise<ReassessmentReminder | null> {
    const [updated] = await db
      .update(reassessmentReminders)
      .set({
        dismissedAt: new Date(),
        dismissedReason: reason ?? null,
      })
      .where(
        and(
          eq(reassessmentReminders.id, reminderId),
          eq(reassessmentReminders.userId, userId)
        )
      )
      .returning();
    return updated ?? null;
  }

  // Push a reminder's due date out by N days and re-arm it as 'scheduled'.
  // Clears any prior dismissal so a snoozed reminder reappears on its new date.
  async snoozeReassessmentReminder(reminderId: number, userId: string, days: number): Promise<ReassessmentReminder | null> {
    const dueAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const [updated] = await db
      .update(reassessmentReminders)
      .set({
        dueAt,
        status: 'scheduled',
        dismissedAt: null,
        dismissedReason: null,
      })
      .where(
        and(
          eq(reassessmentReminders.id, reminderId),
          eq(reassessmentReminders.userId, userId)
        )
      )
      .returning();
    return updated ?? null;
  }

  // Bookmark operations (favorites)
  async getUserBookmarks(userId: string): Promise<Bookmark[]> {
    return await db
      .select()
      .from(bookmarks)
      .where(eq(bookmarks.userId, userId))
      .orderBy(desc(bookmarks.createdAt));
  }

  async getUserBookmarksByType(userId: string, contentType: string): Promise<Bookmark[]> {
    return await db
      .select()
      .from(bookmarks)
      .where(
        and(
          eq(bookmarks.userId, userId),
          eq(bookmarks.contentType, contentType)
        )
      )
      .orderBy(desc(bookmarks.createdAt));
  }

  async isContentBookmarked(userId: string, contentType: string, contentId: number): Promise<boolean> {
    const result = await db
      .select()
      .from(bookmarks)
      .where(
        and(
          eq(bookmarks.userId, userId),
          eq(bookmarks.contentType, contentType),
          eq(bookmarks.contentId, contentId)
        )
      )
      .limit(1);
    
    return result.length > 0;
  }

  async createBookmark(bookmark: InsertBookmark): Promise<Bookmark> {
    const [newBookmark] = await db.insert(bookmarks).values(bookmark).returning();
    return newBookmark;
  }

  async deleteBookmark(userId: string, contentType: string, contentId: number): Promise<void> {
    await db
      .delete(bookmarks)
      .where(
        and(
          eq(bookmarks.userId, userId),
          eq(bookmarks.contentType, contentType),
          eq(bookmarks.contentId, contentId)
        )
      );
  }

  // User notes operations
  async getUserNotes(userId: string, contentType?: string, contentId?: number): Promise<UserNote[]> {
    let conditions = [eq(userNotes.userId, userId)];
    
    if (contentType && contentId) {
      conditions.push(eq(userNotes.contentType, contentType));
      conditions.push(eq(userNotes.contentId, contentId));
    }
    
    return await db.select().from(userNotes)
      .where(and(...conditions))
      .orderBy(desc(userNotes.updatedAt));
  }

  async createUserNote(note: InsertUserNote): Promise<UserNote> {
    const [newNote] = await db.insert(userNotes).values(note).returning();
    return newNote;
  }

  async updateUserNote(id: number, note: string, userId: string): Promise<UserNote | undefined> {
    const [updatedNote] = await db
      .update(userNotes)
      .set({ note, updatedAt: new Date() })
      .where(and(eq(userNotes.id, id), eq(userNotes.userId, userId)))
      .returning();
    return updatedNote;
  }

  // Search operations
  async searchContent(query: string): Promise<{
    programs: Program[];
    videos: Video[];
    recipes: Recipe[];
  }> {
    const [programResults, videoResults, recipeResults] = await Promise.all([
      db
        .select()
        .from(programs)
        .where(
          or(
            ilike(programs.title, `%${query}%`),
            ilike(programs.description, `%${query}%`)
          )
        ),
      this.searchVideos(query),
      this.searchRecipes(query),
    ]);

    return {
      programs: programResults,
      videos: videoResults,
      recipes: recipeResults,
    };
  }

  // Injury tracking operations
  async getInjuryLogs(userId: string): Promise<InjuryLog[]> {
    return await db.select().from(injuryLogs)
      .where(eq(injuryLogs.userId, userId))
      .orderBy(desc(injuryLogs.lastUpdatedAt));
  }

  async getInjuryLogById(id: number, userId?: string): Promise<InjuryLog | undefined> {
    const [log] = await db.select().from(injuryLogs)
      .where(userId ? and(eq(injuryLogs.id, id), eq(injuryLogs.userId, userId)) : eq(injuryLogs.id, id));
    return log || undefined;
  }

  async createInjuryLog(log: InsertInjuryLog): Promise<InjuryLog> {
    const [created] = await db.insert(injuryLogs).values(log).returning();
    return created;
  }

  async updateInjuryLog(id: number, updates: Partial<InsertInjuryLog>, userId: string): Promise<InjuryLog | undefined> {
    const [updated] = await db.update(injuryLogs)
      .set({ ...updates, lastUpdatedAt: new Date() })
      .where(and(eq(injuryLogs.id, id), eq(injuryLogs.userId, userId)))
      .returning();
    return updated;
  }

  async deleteInjuryLog(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(injuryLogs)
      .where(and(eq(injuryLogs.id, id), eq(injuryLogs.userId, userId)))
      .returning({ id: injuryLogs.id });
    return deleted.length > 0;
  }

  // Daily severity tracking
  async getDailySeverityLogs(injuryLogId: number, days: number = 30): Promise<DailySeverityLog[]> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return await db.select().from(dailySeverityLogs)
      .where(
        and(
          eq(dailySeverityLogs.injuryLogId, injuryLogId),
          gte(dailySeverityLogs.logDate, cutoffDate)
        )
      )
      .orderBy(desc(dailySeverityLogs.logDate));
  }

  async createDailySeverityLog(log: InsertDailySeverityLog): Promise<DailySeverityLog> {
    const [created] = await db.insert(dailySeverityLogs).values(log).returning();
    return created;
  }

  async getLatestSeverityForInjury(injuryLogId: number): Promise<DailySeverityLog | undefined> {
    const [latest] = await db.select().from(dailySeverityLogs)
      .where(eq(dailySeverityLogs.injuryLogId, injuryLogId))
      .orderBy(desc(dailySeverityLogs.logDate))
      .limit(1);
    return latest || undefined;
  }

  // Recovery actions
  async getRecoveryActions(injuryLogId: number): Promise<RecoveryAction[]> {
    return await db.select().from(recoveryActions)
      .where(eq(recoveryActions.injuryLogId, injuryLogId))
      .orderBy(desc(recoveryActions.createdAt));
  }

  async createRecoveryAction(action: InsertRecoveryAction): Promise<RecoveryAction> {
    const [created] = await db.insert(recoveryActions).values(action).returning();
    return created;
  }

  async getRecoveryActionById(id: number, userId?: string): Promise<RecoveryAction | undefined> {
    const [action] = await db.select().from(recoveryActions)
      .where(userId ? and(eq(recoveryActions.id, id), eq(recoveryActions.userId, userId)) : eq(recoveryActions.id, id));
    return action || undefined;
  }

  async updateRecoveryAction(id: number, updates: Partial<InsertRecoveryAction>, userId: string): Promise<RecoveryAction | undefined> {
    const [updated] = await db.update(recoveryActions)
      .set(updates)
      .where(and(eq(recoveryActions.id, id), eq(recoveryActions.userId, userId)))
      .returning();
    return updated;
  }

  async deleteRecoveryAction(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(recoveryActions)
      .where(and(eq(recoveryActions.id, id), eq(recoveryActions.userId, userId)))
      .returning({ id: recoveryActions.id });
    return deleted.length > 0;
  }

  // Recovery compliance
  async getRecoveryCompliance(recoveryActionId: number, days: number = 30): Promise<RecoveryCompliance[]> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return await db.select().from(recoveryCompliance)
      .where(
        and(
          eq(recoveryCompliance.recoveryActionId, recoveryActionId),
          gte(recoveryCompliance.completedDate, cutoffDate)
        )
      )
      .orderBy(desc(recoveryCompliance.completedDate));
  }

  async createRecoveryCompliance(compliance: InsertRecoveryCompliance): Promise<RecoveryCompliance> {
    const [created] = await db.insert(recoveryCompliance).values(compliance).returning();
    return created;
  }

  async getComplianceStats(recoveryActionId: number, days: number): Promise<{ total: number; completed: number; percentage: number }> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    const [action] = await db.select().from(recoveryActions)
      .where(eq(recoveryActions.id, recoveryActionId));
    
    if (!action) {
      return { total: 0, completed: 0, percentage: 0 };
    }
    
    const completed = await db.select().from(recoveryCompliance)
      .where(
        and(
          eq(recoveryCompliance.recoveryActionId, recoveryActionId),
          gte(recoveryCompliance.completedDate, cutoffDate)
        )
      );
    
    // Calculate expected sessions based on frequency
    let expectedSessions = 0;
    if (action.frequency === 'daily') {
      expectedSessions = days;
    } else if (action.frequency === '3x_week') {
      expectedSessions = Math.floor((days / 7) * 3);
    } else if (action.frequency === 'every_other_day') {
      expectedSessions = Math.floor(days / 2);
    }
    
    const completedCount = completed.length;
    const percentage = expectedSessions > 0 ? (completedCount / expectedSessions) * 100 : 0;
    
    return {
      total: expectedSessions,
      completed: completedCount,
      percentage: Math.round(percentage)
    };
  }

  // Recovery alerts
  async getRecoveryAlerts(userId: string, unreadOnly: boolean = false): Promise<RecoveryAlert[]> {
    let whereConditions = [eq(recoveryAlerts.userId, userId)];
    
    if (unreadOnly) {
      whereConditions.push(eq(recoveryAlerts.isRead, false));
    }
    
    return await db.select().from(recoveryAlerts)
      .where(and(...whereConditions))
      .orderBy(desc(recoveryAlerts.triggeredAt));
  }

  async createRecoveryAlert(alert: InsertRecoveryAlert): Promise<RecoveryAlert> {
    const [created] = await db.insert(recoveryAlerts).values(alert).returning();
    return created;
  }

  async markAlertAsRead(id: number, userId: string): Promise<boolean> {
    const updated = await db.update(recoveryAlerts)
      .set({ isRead: true })
      .where(and(eq(recoveryAlerts.id, id), eq(recoveryAlerts.userId, userId)))
      .returning({ id: recoveryAlerts.id });
    return updated.length > 0;
  }

  async dismissAlert(id: number, userId: string): Promise<boolean> {
    const updated = await db.update(recoveryAlerts)
      .set({ isDismissed: true })
      .where(and(eq(recoveryAlerts.id, id), eq(recoveryAlerts.userId, userId)))
      .returning({ id: recoveryAlerts.id });
    return updated.length > 0;
  }

  // Smart feedback logic
  async analyzeInjuryProgress(injuryLogId: number): Promise<{
    trend: 'improving' | 'stable' | 'worsening';
    daysSinceLogged: number;
    averageSeverity: number;
    recommendAction: boolean;
  }> {
    const [injuryLog] = await db.select().from(injuryLogs)
      .where(eq(injuryLogs.id, injuryLogId));
    
    if (!injuryLog) {
      throw new Error('Injury log not found');
    }
    
    const severityLogs = await this.getDailySeverityLogs(injuryLogId, 14);
    
    const daysSinceLogged = Math.floor(
      (Date.now() - new Date(injuryLog.firstLoggedAt!).getTime()) / (1000 * 60 * 60 * 24)
    );
    
    if (severityLogs.length === 0) {
      return {
        trend: 'stable',
        daysSinceLogged,
        averageSeverity: injuryLog.currentSeverity,
        recommendAction: daysSinceLogged > 10 && injuryLog.currentSeverity >= 7
      };
    }
    
    const averageSeverity = severityLogs.reduce((sum, log) => sum + log.severity, 0) / severityLogs.length;
    
    // Analyze trend over last 7 days vs previous 7 days
    const recent = severityLogs.slice(0, 7);
    const previous = severityLogs.slice(7, 14);
    
    const recentAvg = recent.length > 0 ? recent.reduce((sum, log) => sum + log.severity, 0) / recent.length : injuryLog.currentSeverity;
    const previousAvg = previous.length > 0 ? previous.reduce((sum, log) => sum + log.severity, 0) / previous.length : injuryLog.initialSeverity;
    
    let trend: 'improving' | 'stable' | 'worsening' = 'stable';
    const difference = recentAvg - previousAvg;
    
    if (difference < -1) {
      trend = 'improving';
    } else if (difference > 1) {
      trend = 'worsening';
    }
    
    const recommendAction = (
      (trend === 'worsening') ||
      (daysSinceLogged > 10 && recentAvg >= 7) ||
      (daysSinceLogged > 21 && recentAvg >= 5)
    );
    
    return {
      trend,
      daysSinceLogged,
      averageSeverity: Math.round(averageSeverity * 10) / 10,
      recommendAction
    };
  }

  // Meals operations
  async getMeals(userId: string): Promise<Meal[]> {
    return await db.select().from(meals)
      .where(eq(meals.userId, userId))
      .orderBy(desc(meals.date));
  }

  async createMeal(meal: InsertMeal): Promise<Meal> {
    const [created] = await db.insert(meals).values(meal).returning();
    return created;
  }

  async deleteMeal(id: number, userId: string): Promise<boolean> {
    const rows = await db.delete(meals)
      .where(and(eq(meals.id, id), eq(meals.userId, userId)))
      .returning({ id: meals.id });
    return rows.length > 0;
  }

  // Progress photos operations
  async getProgressPhotos(userId: string): Promise<ProgressPhoto[]> {
    return await db.select().from(progressPhotos)
      .where(eq(progressPhotos.userId, userId))
      .orderBy(desc(progressPhotos.date));
  }

  async createProgressPhoto(photo: InsertProgressPhoto): Promise<ProgressPhoto> {
    const [created] = await db.insert(progressPhotos).values(photo).returning();
    return created;
  }

  async deleteProgressPhoto(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(progressPhotos)
      .where(and(eq(progressPhotos.id, id), eq(progressPhotos.userId, userId)))
      .returning({ id: progressPhotos.id });
    return deleted.length > 0;
  }

  // Body stats operations
  async getBodyStats(userId: string): Promise<BodyStats[]> {
    return await db.select().from(bodyStats)
      .where(eq(bodyStats.userId, userId))
      .orderBy(desc(bodyStats.date));
  }

  async createBodyStats(stats: InsertBodyStats): Promise<BodyStats> {
    const [created] = await db.insert(bodyStats).values(stats).returning();
    return created;
  }

  async deleteBodyStats(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(bodyStats)
      .where(and(eq(bodyStats.id, id), eq(bodyStats.userId, userId)))
      .returning({ id: bodyStats.id });
    return deleted.length > 0;
  }

  // Workout sessions operations
  async getWorkoutSessions(userId: string): Promise<WorkoutSession[]> {
    return await db.select().from(workoutSessions)
      .where(eq(workoutSessions.userId, userId))
      .orderBy(desc(workoutSessions.date));
  }

  async createWorkoutSession(session: InsertWorkoutSession): Promise<WorkoutSession> {
    const [created] = await db.insert(workoutSessions).values(session).returning();
    return created;
  }

  async deleteWorkoutSession(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(workoutSessions)
      .where(and(eq(workoutSessions.id, id), eq(workoutSessions.userId, userId)))
      .returning({ id: workoutSessions.id });
    return deleted.length > 0;
  }

  // Calendar/Activity aggregation
  async getActivitiesByDateRange(userId: string, startDate?: Date, endDate?: Date): Promise<any> {
    const start = startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Default: last 30 days
    const end = endDate || new Date();

    // Fetch all activity types for the user within date range
    // Note: Meals/nutrition are intentionally excluded - tracked separately in nutrition section
    const [photosData, statsData, sessionsData, habitsData, habitCompletionsData, enrollmentsData, scheduledWorkoutsData, completedWorkoutLogsData] = await Promise.all([
      db.select().from(progressPhotos).where(and(eq(progressPhotos.userId, userId), gte(progressPhotos.date, start))),
      db.select().from(bodyStats).where(and(eq(bodyStats.userId, userId), gte(bodyStats.date, start))),
      db.select().from(workoutSessions).where(and(eq(workoutSessions.userId, userId), gte(workoutSessions.date, start))),
      db.select().from(habits).where(and(eq(habits.userId, userId), eq(habits.isActive, true))),
      db.select().from(habitCompletions).where(and(eq(habitCompletions.userId, userId), gte(habitCompletions.completedDate, start))),
      db.select({
        enrollment: userProgramEnrollments,
        program: programs
      })
        .from(userProgramEnrollments)
        .innerJoin(programs, eq(userProgramEnrollments.programId, programs.id))
        .where(and(
          eq(userProgramEnrollments.userId, userId),
          inArray(userProgramEnrollments.status, ['active', 'scheduled'])
        )),
      db.select().from(scheduledWorkouts).where(and(eq(scheduledWorkouts.userId, userId), gte(scheduledWorkouts.scheduledDate, start))),
      db.select().from(workoutLogs).where(and(eq(workoutLogs.userId, userId), eq(workoutLogs.status, 'completed'), gte(workoutLogs.completedAt, start)))
    ]);

    // Transform into unified activity format grouped by date
    const activities: { [key: string]: any[] } = {};

    // Meals/nutrition are intentionally excluded from calendar view
    // They are tracked separately in the nutrition section

    photosData.forEach(photo => {
      const dateKey = new Date(photo.date).toISOString().split('T')[0];
      if (!activities[dateKey]) activities[dateKey] = [];
      activities[dateKey].push({
        type: 'photo',
        id: photo.id,
        photoType: photo.photoType,
        imageUrl: photo.imageUrl,
        notes: photo.notes,
        date: photo.date
      });
    });

    statsData.forEach(stat => {
      const dateKey = new Date(stat.date).toISOString().split('T')[0];
      if (!activities[dateKey]) activities[dateKey] = [];
      activities[dateKey].push({
        type: 'bodyStats',
        id: stat.id,
        weight: stat.weight,
        bodyFat: stat.bodyFat,
        notes: stat.notes,
        date: stat.date
      });
    });

    sessionsData.forEach(session => {
      const dateKey = new Date(session.date).toISOString().split('T')[0];
      if (!activities[dateKey]) activities[dateKey] = [];
      activities[dateKey].push({
        type: 'workout',
        id: session.id,
        title: session.title,
        duration: session.duration,
        exercisesCompleted: session.exercisesCompleted,
        notes: session.notes,
        date: session.date
      });
    });

    // Process completed workout logs (programme workouts and logged workouts)
    completedWorkoutLogsData.forEach(log => {
      if (!log.completedAt) return;
      // Use UTC date to ensure consistency with how dates are stored and queried
      const completedDate = log.completedAt instanceof Date ? log.completedAt : new Date(log.completedAt);
      const dateKey = completedDate.toISOString().split('T')[0];
      if (!activities[dateKey]) activities[dateKey] = [];
      activities[dateKey].push({
        type: 'completedWorkout',
        id: log.id,
        title: log.workoutName || 'Workout',
        duration: log.duration,
        workoutType: log.workoutType,
        enrollmentId: log.enrollmentId,
        week: log.week,
        day: log.day,
        workoutId: log.workoutId,
        workoutRating: log.workoutRating,
        date: log.completedAt,
        status: 'completed'
      });
    });

    // Process habits - check if they're scheduled for dates in range
    habitsData.forEach(habit => {
      const habitStart = new Date(habit.startDate);
      const habitEnd = new Date(habitStart);
      habitEnd.setDate(habitEnd.getDate() + ((habit.duration || 4) * 7)); // duration is in weeks, default 4

      // Check each day in the date range
      const currentDate = new Date(Math.max(start.getTime(), habitStart.getTime()));
      const endDate = new Date(Math.min(end.getTime(), habitEnd.getTime()));

      while (currentDate <= endDate) {
        const dayName = currentDate.toLocaleDateString('en-US', { weekday: 'long' });
        const daysOfWeek = habit.daysOfWeek?.toLowerCase() || 'everyday';
        
        let shouldShow = false;
        if (daysOfWeek === 'everyday') {
          shouldShow = true;
        } else if (daysOfWeek === 'weekdays' && !['Saturday', 'Sunday'].includes(dayName)) {
          shouldShow = true;
        } else if (daysOfWeek === 'weekends' && ['Saturday', 'Sunday'].includes(dayName)) {
          shouldShow = true;
        } else if (daysOfWeek.includes(dayName.toLowerCase())) {
          shouldShow = true;
        }

        if (shouldShow) {
          const dateKey = currentDate.toISOString().split('T')[0];
          if (!activities[dateKey]) activities[dateKey] = [];
          
          // Check if this habit was completed on this date
          const isCompleted = habitCompletionsData.some(completion => 
            completion.habitId === habit.id &&
            new Date(completion.completedDate).toISOString().split('T')[0] === dateKey
          );
          
          // Determine if this is missed (date is in the past and not completed)
          const now = new Date();
          const habitDate = new Date(dateKey);
          const isMissed = habitDate < new Date(now.toISOString().split('T')[0]) && !isCompleted;
          
          activities[dateKey].push({
            type: 'habit',
            id: habit.id,
            title: habit.title,
            category: habit.category,
            icon: habit.icon,
            date: dateKey,
            completed: isCompleted,
            missed: isMissed
          });
        }

        currentDate.setDate(currentDate.getDate() + 1);
      }
    });

    // Track which workout_logs have already been "consumed" by a scheduled-workout dedup
    // so that if the same workout was scheduled twice on the same day but only completed
    // once, only one of the scheduled rows gets hidden (the one paired with the log).
    const consumedLogIds = new Set<number>();

    // Process scheduled workouts (from schedule workout dialog)
    for (const scheduledWorkout of scheduledWorkoutsData) {
      const dateKey = new Date(scheduledWorkout.scheduledDate).toISOString().split('T')[0];

      // Dedup: only consider scheduled rows that claim to be completed (isCompleted=true).
      // For each such row, find one (unconsumed) workout_log on the same date matching by
      // workoutId or workoutName, mark it consumed, and skip rendering the scheduled card.
      // This prevents the duplicate "Completed" + green-tick "Workout" pair on the calendar.
      if (scheduledWorkout.isCompleted) {
        const matchingLog = completedWorkoutLogsData.find(log => {
          if (consumedLogIds.has(log.id)) return false;
          if (!log.completedAt) return false;
          const logDateKey = (log.completedAt instanceof Date ? log.completedAt : new Date(log.completedAt)).toISOString().split('T')[0];
          if (logDateKey !== dateKey) return false;
          const idMatch = !!scheduledWorkout.workoutId && !!log.workoutId && scheduledWorkout.workoutId === log.workoutId;
          const nameMatch = !!scheduledWorkout.workoutName && !!log.workoutName && scheduledWorkout.workoutName === log.workoutName;
          return idMatch || nameMatch;
        });
        if (matchingLog) {
          consumedLogIds.add(matchingLog.id);
          continue;
        }
      }

      if (!activities[dateKey]) activities[dateKey] = [];
      
      // Determine if this is missed (date is in the past and not completed)
      const now = new Date();
      const scheduledDate = new Date(dateKey);
      const isMissed = scheduledDate < new Date(now.toISOString().split('T')[0]) && !scheduledWorkout.isCompleted;
      
      // For scheduled workouts with workoutId=0 (programme extras), look up enrollment info
      let enrollmentInfo: { workoutType?: string; enrollmentId?: number; week?: number; day?: number } = {};
      if (!scheduledWorkout.workoutId || scheduledWorkout.workoutId === 0) {
        // Find matching active enrollment
        const [activeEnrollment] = await db
          .select({
            id: userProgramEnrollments.id,
            startDate: userProgramEnrollments.startDate,
          })
          .from(userProgramEnrollments)
          .where(
            and(
              eq(userProgramEnrollments.userId, userId),
              eq(userProgramEnrollments.status, 'active'),
              eq(userProgramEnrollments.programType, 'main')
            )
          )
          .limit(1);
        
        if (activeEnrollment) {
          // Find matching enrollment workout by name
          const [matchingWorkout] = await db
            .select({
              dayNumber: enrollmentWorkouts.dayNumber,
            })
            .from(enrollmentWorkouts)
            .where(
              and(
                eq(enrollmentWorkouts.enrollmentId, activeEnrollment.id),
                eq(enrollmentWorkouts.name, scheduledWorkout.workoutName),
                eq(enrollmentWorkouts.weekNumber, 1)
              )
            )
            .limit(1);
          
          if (matchingWorkout) {
            // Calculate week based on date difference
            const startDate = new Date(activeEnrollment.startDate);
            const workoutDate = new Date(scheduledWorkout.scheduledDate);
            const daysDiff = Math.floor((workoutDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
            const week = Math.floor(daysDiff / 7) + 1;
            
            enrollmentInfo = {
              workoutType: 'programme',
              enrollmentId: activeEnrollment.id,
              week: week,
              day: matchingWorkout.dayNumber,
            };
          }
        }
      }
      
      activities[dateKey].push({
        type: 'scheduledWorkout',
        id: scheduledWorkout.id,
        title: scheduledWorkout.workoutName,
        workoutId: scheduledWorkout.workoutId,
        date: dateKey,
        completed: scheduledWorkout.isCompleted || false,
        missed: isMissed,
        ...enrollmentInfo,
      });
    }

    // Process program enrollments - add scheduled workouts from enrollmentWorkouts table
    // Uses scheduledDateOverride when workouts have been moved
    for (const { enrollment, program } of enrollmentsData) {
      const enrollmentStart = new Date(enrollment.startDate);
      
      // Fetch ALL enrollment workouts for this enrollment (all weeks)
      const enrollmentWorkoutsData = await db.select()
        .from(enrollmentWorkouts)
        .where(eq(enrollmentWorkouts.enrollmentId, enrollment.id));

      // Process each workout and calculate its actual date
      for (const workout of enrollmentWorkoutsData) {
        if (!workout.dayNumber || !workout.weekNumber) continue;
        
        // Use scheduledDateOverride if present, otherwise calculate from week/day
        let workoutDate: Date;
        if (workout.scheduledDateOverride) {
          workoutDate = new Date(workout.scheduledDateOverride);
        } else {
          const dayOffset = (workout.weekNumber - 1) * 7 + (workout.dayNumber - 1);
          workoutDate = new Date(enrollmentStart);
          workoutDate.setDate(workoutDate.getDate() + dayOffset);
        }
        
        workoutDate.setHours(0, 0, 0, 0);

        // Only include if within the query range
        if (workoutDate >= start && workoutDate <= end) {
          const dateKey = workoutDate.toISOString().split('T')[0];
          if (!activities[dateKey]) activities[dateKey] = [];
          
          // Check if this workout was already completed (in either workoutSessions or workoutLogs)
          const alreadyCompletedInSessions = sessionsData.some(s => 
            new Date(s.date).toISOString().split('T')[0] === dateKey &&
            s.title?.includes(program.title)
          );
          
          // Also check completed workout logs for programme workouts
          const alreadyCompletedInLogs = completedWorkoutLogsData.some(log => {
            if (!log.completedAt) return false;
            const logDateKey = (log.completedAt instanceof Date ? log.completedAt : new Date(log.completedAt)).toISOString().split('T')[0];
            // Match by enrollmentId, week, and day OR by workout name
            return logDateKey === dateKey && (
              (log.enrollmentId === enrollment.id && log.week === workout.weekNumber && log.day === workout.dayNumber) ||
              (log.workoutName === workout.name)
            );
          });

          if (!alreadyCompletedInSessions && !alreadyCompletedInLogs) {
            // Determine if this is missed (date is in the past and not completed)
            const now = new Date();
            const scheduledDate = new Date(dateKey);
            const isMissed = scheduledDate < new Date(now.toISOString().split('T')[0]);
            
            activities[dateKey].push({
              type: 'scheduledWorkout',
              id: `programme-${enrollment.id}-${workout.id}`,
              title: workout.name || `${program.title} - Week ${workout.weekNumber} Day ${workout.dayNumber}`,
              programId: program.id,
              programTitle: program.title,
              enrollmentId: enrollment.id,
              enrollmentWorkoutId: workout.id,
              workoutType: 'programme',
              week: workout.weekNumber,
              day: workout.dayNumber,
              date: dateKey,
              completed: false,
              missed: isMissed
            });
          }
        }
      }
    }

    return activities;
  }

  // Recovery plan suggestions operations
  async createRecoveryPlanSuggestion(plan: InsertRecoveryPlanSuggestion): Promise<RecoveryPlanSuggestion> {
    const [created] = await db.insert(recoveryPlanSuggestions).values(plan).returning();
    return created;
  }

  async getRecoveryPlansByUser(userId: string): Promise<RecoveryPlanSuggestion[]> {
    return await db.select().from(recoveryPlanSuggestions)
      .where(eq(recoveryPlanSuggestions.userId, userId))
      .orderBy(desc(recoveryPlanSuggestions.createdAt));
  }

  async getRecoveryPlanById(id: number): Promise<RecoveryPlanSuggestion | undefined> {
    const [plan] = await db.select().from(recoveryPlanSuggestions)
      .where(eq(recoveryPlanSuggestions.id, id));
    return plan || undefined;
  }

  async updateRecoveryPlanStatus(id: number, status: string): Promise<RecoveryPlanSuggestion> {
    const [updated] = await db.update(recoveryPlanSuggestions)
      .set({ status, updatedAt: new Date() })
      .where(eq(recoveryPlanSuggestions.id, id))
      .returning();
    return updated;
  }

  // Program modification suggestions operations
  async createProgramModificationSuggestion(modification: InsertProgramModificationSuggestion): Promise<ProgramModificationSuggestion> {
    const [created] = await db.insert(programModificationSuggestions).values(modification).returning();
    return created;
  }

  async getProgramModificationsByRecoveryPlan(recoveryPlanId: number): Promise<ProgramModificationSuggestion[]> {
    return await db.select().from(programModificationSuggestions)
      .where(eq(programModificationSuggestions.recoveryPlanId, recoveryPlanId))
      .orderBy(programModificationSuggestions.week, programModificationSuggestions.day);
  }

  async getProgramModificationById(id: number): Promise<ProgramModificationSuggestion | undefined> {
    const [modification] = await db.select().from(programModificationSuggestions)
      .where(eq(programModificationSuggestions.id, id));
    return modification || undefined;
  }

  async updateProgramModificationStatus(id: number, status: string): Promise<ProgramModificationSuggestion> {
    const [updated] = await db.update(programModificationSuggestions)
      .set({ status, updatedAt: new Date() })
      .where(eq(programModificationSuggestions.id, id))
      .returning();
    return updated;
  }

  async updateAllModificationStatuses(recoveryPlanId: number, status: string): Promise<void> {
    await db.update(programModificationSuggestions)
      .set({ status, updatedAt: new Date() })
      .where(eq(programModificationSuggestions.recoveryPlanId, recoveryPlanId));
  }

  // applyAcceptedModifications was removed here. It wrote modified `sets` onto
  // programme_block_exercises — the SHARED programme template — so one user's
  // reported pain would have rewritten the programme for every other user on it,
  // permanently, with no original kept. The original programme is never edited.
  // Volume changes are per-slot overlays applied at read time; see
  // getActiveVolumeReductions.

  // Body Map Configuration operations
  async getBodyMapAreas(): Promise<BodyMapArea[]> {
    return await db.select().from(bodyMapAreas)
      .where(eq(bodyMapAreas.isActive, true))
      .orderBy(bodyMapAreas.orderIndex, bodyMapAreas.name);
  }

  async getBodyMapAreaByName(name: string): Promise<BodyMapArea | null> {
    const [area] = await db.select().from(bodyMapAreas)
      .where(eq(bodyMapAreas.name, name.toLowerCase()));
    return area || null;
  }

  async createBodyMapArea(area: InsertBodyMapArea): Promise<BodyMapArea> {
    const [created] = await db.insert(bodyMapAreas).values(area).returning();
    return created;
  }

  async updateBodyMapArea(id: number, area: Partial<InsertBodyMapArea>): Promise<BodyMapArea> {
    const [updated] = await db.update(bodyMapAreas)
      .set({ ...area, updatedAt: new Date() })
      .where(eq(bodyMapAreas.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapArea(id: number): Promise<void> {
    await db.delete(bodyMapAreas).where(eq(bodyMapAreas.id, id));
  }

  async getBodyMapQuestionsByArea(areaId: number): Promise<BodyMapQuestion[]> {
    return await db.select().from(bodyMapQuestions)
      .where(and(
        eq(bodyMapQuestions.bodyAreaId, areaId),
        eq(bodyMapQuestions.isActive, true)
      ))
      .orderBy(bodyMapQuestions.orderIndex);
  }

  async createBodyMapQuestion(question: InsertBodyMapQuestion): Promise<BodyMapQuestion> {
    const [created] = await db.insert(bodyMapQuestions).values(question).returning();
    return created;
  }

  async updateBodyMapQuestion(id: number, question: Partial<InsertBodyMapQuestion>): Promise<BodyMapQuestion> {
    const [updated] = await db.update(bodyMapQuestions)
      .set({ ...question, updatedAt: new Date() })
      .where(eq(bodyMapQuestions.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapQuestion(id: number): Promise<void> {
    await db.delete(bodyMapQuestions).where(eq(bodyMapQuestions.id, id));
  }

  async getBodyMapAnswersByQuestion(questionId: number): Promise<BodyMapAnswerOption[]> {
    return await db.select().from(bodyMapAnswerOptions)
      .where(and(
        eq(bodyMapAnswerOptions.questionId, questionId),
        eq(bodyMapAnswerOptions.isActive, true)
      ))
      .orderBy(bodyMapAnswerOptions.orderIndex);
  }

  async createBodyMapAnswer(answer: InsertBodyMapAnswerOption): Promise<BodyMapAnswerOption> {
    const [created] = await db.insert(bodyMapAnswerOptions).values(answer).returning();
    return created;
  }

  async updateBodyMapAnswer(id: number, answer: Partial<InsertBodyMapAnswerOption>): Promise<BodyMapAnswerOption> {
    const [updated] = await db.update(bodyMapAnswerOptions)
      .set(answer)
      .where(eq(bodyMapAnswerOptions.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapAnswer(id: number): Promise<void> {
    await db.delete(bodyMapAnswerOptions).where(eq(bodyMapAnswerOptions.id, id));
  }

  async getFollowUpTriggersByArea(areaId: number): Promise<{ trainingImpact: string | null }[]> {
    // Get outcomes that trigger follow-up for this area
    const result = await db
      .select({ trainingImpact: bodyMapOutcomes.trainingImpact })
      .from(bodyMapOutcomes)
      .where(and(
        eq(bodyMapOutcomes.bodyAreaId, areaId),
        eq(bodyMapOutcomes.isActive, true),
        eq(bodyMapOutcomes.triggersFollowUp, true)
      ));
    
    return result;
  }

  async getBodyMapMovementOptionsByArea(areaId: number): Promise<BodyMapMovementOption[]> {
    return await db.select().from(bodyMapMovementOptions)
      .where(and(
        eq(bodyMapMovementOptions.bodyAreaId, areaId),
        eq(bodyMapMovementOptions.isActive, true)
      ))
      .orderBy(bodyMapMovementOptions.orderIndex);
  }

  async getAllBodyMapMovementOptions(): Promise<BodyMapMovementOption[]> {
    return await db.select().from(bodyMapMovementOptions)
      .where(eq(bodyMapMovementOptions.isActive, true))
      .orderBy(bodyMapMovementOptions.bodyAreaId, bodyMapMovementOptions.orderIndex);
  }

  async createBodyMapMovementOption(option: InsertBodyMapMovementOption): Promise<BodyMapMovementOption> {
    const [created] = await db.insert(bodyMapMovementOptions).values(option).returning();
    return created;
  }

  async updateBodyMapMovementOption(id: number, option: Partial<InsertBodyMapMovementOption>): Promise<BodyMapMovementOption> {
    const [updated] = await db.update(bodyMapMovementOptions)
      .set(option)
      .where(eq(bodyMapMovementOptions.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapMovementOption(id: number): Promise<void> {
    await db.delete(bodyMapMovementOptions).where(eq(bodyMapMovementOptions.id, id));
  }

  async getBodyMapTemplatesByArea(areaId: number): Promise<BodyMapRecoveryTemplate[]> {
    return await db.select().from(bodyMapRecoveryTemplates)
      .where(and(
        eq(bodyMapRecoveryTemplates.bodyAreaId, areaId),
        eq(bodyMapRecoveryTemplates.isActive, true)
      ))
      .orderBy(bodyMapRecoveryTemplates.name);
  }

  async createBodyMapTemplate(template: InsertBodyMapRecoveryTemplate): Promise<BodyMapRecoveryTemplate> {
    const [created] = await db.insert(bodyMapRecoveryTemplates).values(template).returning();
    return created;
  }

  async updateBodyMapTemplate(id: number, template: Partial<InsertBodyMapRecoveryTemplate>): Promise<BodyMapRecoveryTemplate> {
    const [updated] = await db.update(bodyMapRecoveryTemplates)
      .set({ ...template, updatedAt: new Date() })
      .where(eq(bodyMapRecoveryTemplates.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapTemplate(id: number): Promise<void> {
    await db.delete(bodyMapRecoveryTemplates).where(eq(bodyMapRecoveryTemplates.id, id));
  }

  async getBodyMapRulesByTemplate(templateId: number): Promise<BodyMapTemplateRule[]> {
    return await db.select().from(bodyMapTemplateRules)
      .where(and(
        eq(bodyMapTemplateRules.templateId, templateId),
        eq(bodyMapTemplateRules.isActive, true)
      ))
      .orderBy(desc(bodyMapTemplateRules.priority));
  }

  async createBodyMapRule(rule: InsertBodyMapTemplateRule): Promise<BodyMapTemplateRule> {
    const [created] = await db.insert(bodyMapTemplateRules).values(rule).returning();
    return created;
  }

  async updateBodyMapRule(id: number, rule: Partial<InsertBodyMapTemplateRule>): Promise<BodyMapTemplateRule> {
    const [updated] = await db.update(bodyMapTemplateRules)
      .set({ ...rule, updatedAt: new Date() })
      .where(eq(bodyMapTemplateRules.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapRule(id: number): Promise<void> {
    await db.delete(bodyMapTemplateRules).where(eq(bodyMapTemplateRules.id, id));
  }

  // Universal guidance rules
  async getBodyMapGuidanceRules(): Promise<BodyMapGuidanceRule[]> {
    return await db.select().from(bodyMapGuidanceRules)
      .where(eq(bodyMapGuidanceRules.isActive, true))
      .orderBy(bodyMapGuidanceRules.ruleType, desc(bodyMapGuidanceRules.priority));
  }

  async createBodyMapGuidanceRule(rule: InsertBodyMapGuidanceRule): Promise<BodyMapGuidanceRule> {
    const [created] = await db.insert(bodyMapGuidanceRules).values(rule).returning();
    return created;
  }

  async updateBodyMapGuidanceRule(id: number, rule: Partial<InsertBodyMapGuidanceRule>): Promise<BodyMapGuidanceRule> {
    const [updated] = await db.update(bodyMapGuidanceRules)
      .set(rule)
      .where(eq(bodyMapGuidanceRules.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapGuidanceRule(id: number): Promise<void> {
    await db.delete(bodyMapGuidanceRules).where(eq(bodyMapGuidanceRules.id, id));
  }

  // Body Map Outcomes - outcome-based decision framework
  async getBodyMapOutcomesByArea(areaId: number): Promise<BodyMapOutcome[]> {
    return await db.select().from(bodyMapOutcomes)
      .where(eq(bodyMapOutcomes.bodyAreaId, areaId))
      .orderBy(desc(bodyMapOutcomes.priority), bodyMapOutcomes.name);
  }

  async getBodyMapOutcomeById(id: number): Promise<BodyMapOutcome | undefined> {
    const [outcome] = await db.select().from(bodyMapOutcomes)
      .where(eq(bodyMapOutcomes.id, id));
    return outcome;
  }

  async createBodyMapOutcome(outcome: InsertBodyMapOutcome): Promise<BodyMapOutcome> {
    const [created] = await db.insert(bodyMapOutcomes).values(outcome).returning();
    return created;
  }

  async updateBodyMapOutcome(id: number, outcome: Partial<InsertBodyMapOutcome>): Promise<BodyMapOutcome> {
    const [updated] = await db.update(bodyMapOutcomes)
      .set({ ...outcome, updatedAt: new Date() })
      .where(eq(bodyMapOutcomes.id, id))
      .returning();
    return updated;
  }

  async deleteBodyMapOutcome(id: number): Promise<void> {
    await db.delete(bodyMapOutcomes).where(eq(bodyMapOutcomes.id, id));
  }

  /**
   * Which outcome (guidance text + fallback rules) fits this assessment.
   *
   * Severity is a hard filter. After that, when the athlete has answered the
   * per-movement questions, the outcome whose pattern lists best match what
   * they said hurts wins: three shoulder outcomes at 4-6 — overhead-only,
   * push-sensitive, broad — used to be told apart by nothing at all (same
   * conditions, highest priority always won), so push-sensitive never fired.
   * Now "overhead hurts, pushing hurts, pulling is fine" lands on the one
   * written for exactly that. Training/movement impact answers break ties.
   * With no answers, the old conditions apply unchanged.
   */
  async findMatchingOutcome(
    bodyAreaId: number,
    severity: number,
    trainingImpact: string | null,
    movementImpact: string | null,
    flaggedPatterns?: string[] | null,
  ): Promise<BodyMapOutcome | null> {
    const outcomes = await db.select().from(bodyMapOutcomes)
      .where(and(
        eq(bodyMapOutcomes.bodyAreaId, bodyAreaId),
        eq(bodyMapOutcomes.isActive, true)
      ))
      .orderBy(desc(bodyMapOutcomes.priority));

    const inSeverity = outcomes.filter((o) =>
      !(o.severityMin !== null && severity < o.severityMin) &&
      !(o.severityMax !== null && severity > o.severityMax));

    const impactsMatch = (o: BodyMapOutcome) =>
      !(o.trainingImpact !== null && trainingImpact !== null && o.trainingImpact !== trainingImpact) &&
      !(o.movementImpact !== null && movementImpact !== null && o.movementImpact !== movementImpact);

    const flagged = new Set((flaggedPatterns || []).filter(Boolean));
    const describable = inSeverity.filter((o) =>
      ((o.flaggingMovementPatterns as string[] | null)?.length || (o as any).cautionMovementPatterns?.length));

    if (flagged.size > 0 && describable.length > 1) {
      let best: { o: BodyMapOutcome; score: number; impacts: boolean } | null = null;
      for (const o of describable) {
        const own = new Set<string>([
          ...((o.flaggingMovementPatterns as string[] | null) || []),
          ...(((o as any).cautionMovementPatterns as string[] | null) || []),
        ]);
        let inter = 0;
        for (const p of flagged) if (own.has(p)) inter++;
        const union = new Set([...own, ...flagged]).size;
        const score = union ? inter / union : 0;
        const impacts = impactsMatch(o);
        if (!best
          || score > best.score
          || (score === best.score && impacts && !best.impacts)
          || (score === best.score && impacts === best.impacts && (o.priority ?? 0) > (best.o.priority ?? 0))) {
          best = { o, score, impacts };
        }
      }
      if (best && best.score > 0) return best.o;
    }

    // No answers to go on (older app, or an area without questions): the
    // original AND-conditions, highest priority first.
    for (const outcome of inSeverity) {
      if (impactsMatch(outcome)) return outcome;
    }
    // Answers given but nothing matched the impact conditions: severity alone.
    return inSeverity[0] ?? null;
  }

  async findMatchingRecoveryTemplate(
    bodyPart: string, 
    severity: number, 
    answers: Record<number, any>
  ): Promise<BodyMapRecoveryTemplate | null> {
    const [area] = await db.select().from(bodyMapAreas).where(and(
      eq(bodyMapAreas.name, bodyPart),
      eq(bodyMapAreas.isActive, true)
    ));
    if (!area) return null;

    const templates = await db.select().from(bodyMapRecoveryTemplates).where(and(
      eq(bodyMapRecoveryTemplates.bodyAreaId, area.id),
      eq(bodyMapRecoveryTemplates.isActive, true)
    ));
    if (templates.length === 0) return null;

    const candidates: {
      template: typeof templates[0];
      score: number;
      priority: number;
    }[] = [];

    for (const template of templates) {
      const rules = await db.select().from(bodyMapTemplateRules).where(and(
        eq(bodyMapTemplateRules.templateId, template.id),
        eq(bodyMapTemplateRules.isActive, true)
      )).orderBy(desc(bodyMapTemplateRules.priority));

      for (const rule of rules) {
        const matchesSeverity =
          (rule.severityMin === null || severity >= rule.severityMin) &&
          (rule.severityMax === null || severity <= rule.severityMax);

        if (!matchesSeverity) continue;

        let score = 0;
        if (rule.requiredAnswers &&
            Object.keys(rule.requiredAnswers).length > 0) {
          for (const [questionId, expectedValue] of
               Object.entries(rule.requiredAnswers)) {
            const userAnswer = answers[parseInt(questionId)];
            if (userAnswer === expectedValue) {
              score += 1;
            }
          }
        }

        candidates.push({
          template,
          score,
          priority: rule.priority ?? 0
        });

        break;
      }
    }

    if (candidates.length === 0) return null;

    candidates.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.priority - a.priority;
    });

    return candidates[0].template;
  }

  // Goals operations
  async getGoals(userId: string): Promise<Goal[]> {
    return await db
      .select()
      .from(goals)
      .where(eq(goals.userId, userId))
      .orderBy(desc(goals.createdAt));
  }

  async getGoalById(id: number, userId?: string): Promise<Goal | undefined> {
    const [goal] = await db.select().from(goals)
      .where(userId ? and(eq(goals.id, id), eq(goals.userId, userId)) : eq(goals.id, id));
    return goal;
  }

  async createGoal(goal: InsertGoal): Promise<Goal> {
    const [newGoal] = await db.insert(goals).values(goal).returning();
    return newGoal;
  }

  async updateGoal(id: number, goal: Partial<InsertGoal>, userId: string): Promise<Goal | undefined> {
    const [updated] = await db
      .update(goals)
      .set({ ...goal, updatedAt: new Date() })
      .where(and(eq(goals.id, id), eq(goals.userId, userId)))
      .returning();
    return updated;
  }

  async deleteGoal(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(goals)
      .where(and(eq(goals.id, id), eq(goals.userId, userId)))
      .returning({ id: goals.id });
    return deleted.length > 0;
  }

  async getActiveBodyweightGoals(userId: string): Promise<Goal[]> {
    return await db
      .select()
      .from(goals)
      .where(
        and(
          eq(goals.userId, userId),
          eq(goals.type, "bodyweight"),
          eq(goals.isCompleted, false)
        )
      );
  }

  async getActiveNutritionGoals(userId: string): Promise<Goal[]> {
    return await db
      .select()
      .from(goals)
      .where(
        and(
          eq(goals.userId, userId),
          eq(goals.type, "nutrition"),
          eq(goals.isCompleted, false)
        )
      );
  }

  async archiveGoal(id: number): Promise<Goal> {
    const [archived] = await db
      .update(goals)
      .set({ isCompleted: true, updatedAt: new Date() })
      .where(eq(goals.id, id))
      .returning();
    return archived;
  }

  private countCurrentStreak(sortedAscDates: string[], userTz: string | null = null): number {
    if (sortedAscDates.length === 0) return 0;
    const unique = [...new Set(sortedAscDates)].sort().reverse();
    const todayMidnight = this.todayInUserTz(userTz);
    // todayInUserTz returns UTC-midnight of the user's local day, so
    // toISOString().split('T')[0] safely yields the user's local YYYY-MM-DD.
    const todayStr = todayMidnight.toISOString().split('T')[0];
    const yestStr = new Date(todayMidnight.getTime() - 86400000).toISOString().split('T')[0];
    if (unique[0] !== todayStr && unique[0] !== yestStr) return 0;
    let streak = 1;
    for (let i = 1; i < unique.length; i++) {
      const diff = Math.round((new Date(unique[i-1]+'T12:00:00').getTime() - new Date(unique[i]+'T12:00:00').getTime()) / 86400000);
      if (diff === 1) streak++; else break;
    }
    return streak;
  }

  async getGoalProgress(goalId: number, userId: string): Promise<{ current: number; target: number; label: string; percentage: number } | null> {
    const goal = await this.getGoalById(goalId);
    if (!goal?.templateId) return null;
    const userTz = await this.getUserTz(userId);
    const templateId = goal.templateId;
    const startDate = new Date(goal.startDate);
    const endDate = goal.deadline ? new Date(goal.deadline) : new Date();

    if (templateId === "36-workouts-90-days") {
      const [r] = await db.select({ count: sql<number>`count(*)` }).from(workoutLogs)
        .where(and(eq(workoutLogs.userId, userId), eq(workoutLogs.status, 'completed'),
          gte(workoutLogs.completedAt, startDate), lte(workoutLogs.completedAt, endDate)));
      const current = Number(r?.count || 0);
      return { current, target: 36, label: "workouts", percentage: Math.min((current / 36) * 100, 100) };
    }

    const toDateStr = (d: Date | string): string => {
      const date = typeof d === 'string' ? new Date(d) : d;
      return date.toISOString().split('T')[0];
    };

    if (templateId === "30-day-checkin-streak") {
      const rows = await db.select({ date: checkIns.checkInDate }).from(checkIns)
        .where(and(eq(checkIns.userId, userId), gte(checkIns.checkInDate, startDate)))
        .orderBy(asc(checkIns.checkInDate));
      const current = this.countCurrentStreak(rows.map(r => toDateStr(r.date)), userTz);
      return { current, target: 30, label: "day streak", percentage: Math.min((current / 30) * 100, 100) };
    }

    if (templateId === "track-meals-4-weeks") {
      const rows = await db.selectDistinct({ date: mealLogs.date }).from(mealLogs)
        .where(and(eq(mealLogs.userId, userId),
          gte(mealLogs.date, startDate),
          lte(mealLogs.date, endDate)));
      const current = rows.length;
      return { current, target: 28, label: "days logged", percentage: Math.min((current / 28) * 100, 100) };
    }

    if (templateId === "protein-30-days") {
      const [nutritionGoal] = await db.select().from(goals)
        .where(and(eq(goals.userId, userId), eq(goals.type, 'nutrition'), eq(goals.isCompleted, false))).limit(1);
      const proteinTarget = nutritionGoal?.proteinGrams || 0;
      if (!proteinTarget) return { current: 0, target: 30, label: "day streak", percentage: 0 };
      const dailyProtein = await db.select({ date: mealLogs.date, total: sql<number>`sum(${mealFoodEntries.protein})` })
        .from(mealLogs).innerJoin(mealFoodEntries, eq(mealFoodEntries.mealLogId, mealLogs.id))
        .where(and(eq(mealLogs.userId, userId), gte(mealLogs.date, startDate)))
        .groupBy(mealLogs.date).orderBy(asc(mealLogs.date));
      const metDays = dailyProtein.filter(d => Number(d.total) >= proteinTarget).map(d => toDateStr(d.date));
      const current = this.countCurrentStreak(metDays, userTz);
      return { current, target: 30, label: "day streak", percentage: Math.min((current / 30) * 100, 100) };
    }

    if (templateId === "all-habits-14-days") {
      const userHabits = await db.select({ id: habits.id }).from(habits).where(eq(habits.userId, userId));
      if (userHabits.length === 0) return { current: 0, target: 14, label: "day streak", percentage: 0 };
      const habitCount = userHabits.length;
      const habitIds = userHabits.map(h => h.id);
      const byDay = await db.select({ date: habitCompletions.completedDate, cnt: sql<number>`count(*)` })
        .from(habitCompletions)
        .where(and(eq(habitCompletions.userId, userId), gte(habitCompletions.completedDate, startDate), inArray(habitCompletions.habitId, habitIds)))
        .groupBy(habitCompletions.completedDate).orderBy(asc(habitCompletions.completedDate));
      const fullDays = byDay.filter(d => Number(d.cnt) >= habitCount).map(d => toDateStr(d.date));
      const current = this.countCurrentStreak(fullDays, userTz);
      return { current, target: 14, label: "day streak", percentage: Math.min((current / 14) * 100, 100) };
    }

    if (templateId === "walk-450k-steps" && goal.trackingMode === "cumulative") {
      const now = new Date();
      const queryEnd = endDate > now ? now : endDate;
      const [result] = await db.select({ total: sql<number>`coalesce(sum(${stepEntries.steps}), 0)` })
        .from(stepEntries)
        .where(and(
          eq(stepEntries.userId, userId),
          gte(stepEntries.date, startDate),
          lte(stepEntries.date, queryEnd)
        ));
      const current = Number(result?.total || 0);
      const target = 450000;
      return { current, target, label: "steps", percentage: Math.min((current / target) * 100, 100) };
    }

    if (templateId === "walk-450k-steps" && goal.trackingMode !== "cumulative") {
      const habitName = "Hit Your Step Count";
      const [habit] = await db.select().from(habits).where(and(eq(habits.userId, userId), eq(habits.title, habitName))).orderBy(desc(habits.id)).limit(1);
      if (!habit) return { current: 0, target: 45, label: "days", percentage: 0 };
      const startStr = startDate.toISOString().split('T')[0];
      const endStr = endDate.toISOString().split('T')[0];
      const [result] = await db.select({ count: sql<number>`count(distinct ${habitCompletions.completedDate}::date)` })
        .from(habitCompletions)
        .where(and(
          eq(habitCompletions.habitId, habit.id),
          eq(habitCompletions.userId, userId),
          sql`${habitCompletions.completedDate}::date >= ${startStr}`,
          sql`${habitCompletions.completedDate}::date <= ${endStr}`
        ));
      const current = Number(result?.count || 0);
      return { current, target: 45, label: "days", percentage: Math.min((current / 45) * 100, 100) };
    }

    const companionMap: Record<string, { name: string; target: number }> = {
      "30-day-alcohol-free": { name: "Avoided Alcohol", target: 30 },
      "30-day-stretch": { name: "Evening Stretch", target: 30 },
      "consistent-wake-time-30-days": { name: "Set a Consistent Wake Time", target: 30 },
    };
    if (companionMap[templateId]) {
      const { name, target } = companionMap[templateId];
      const [habit] = await db.select().from(habits).where(and(eq(habits.userId, userId), eq(habits.title, name))).orderBy(desc(habits.id)).limit(1);
      const current = habit?.currentStreak || 0;
      return { current, target, label: "day streak", percentage: Math.min((current / target) * 100, 100) };
    }

    return null;
  }

  async syncBodyweightGoals(userId: string, _weight: number): Promise<void> {
    console.log(`syncBodyweightGoals called: userId=${userId}`);
    
    // ALWAYS get the most recent weight entry by date (closest to today)
    const entries = await this.getBodyweightEntries(userId);
    if (entries.length === 0) {
      console.log('No bodyweight entries found, skipping sync');
      return;
    }
    
    // Sort by date descending and get the most recent entry
    const sortedEntries = entries.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB.getTime() - dateA.getTime();
    });
    
    // Bodyweight entries are always stored in kg
    const latestWeightKg = sortedEntries[0].weight;
    console.log(`Using latest weight by date: ${latestWeightKg}kg from ${sortedEntries[0].date}`);
    
    const activeGoals = await this.getActiveBodyweightGoals(userId);
    console.log(`Found ${activeGoals.length} active bodyweight goals for user`);
    
    for (const goal of activeGoals) {
      console.log(`Processing goal ${goal.id}: target=${goal.targetValue}, current=${goal.currentValue}, starting=${goal.startingValue}, unit=${goal.unit}`);
      if (goal.targetValue) {
        // Convert the kg entry into whatever unit the goal was created in.
        // goal.unit is 'lbs', 'kg', or null (treat null as 'kg').
        const goalUnit = (goal.unit || 'kg').toLowerCase();
        const latestWeight = goalUnit === 'lbs'
          ? Math.round(latestWeightKg * 2.20462 * 10) / 10
          : latestWeightKg;

        // All comparisons and writes use latestWeight (in goal's unit)
        const startWeight = goal.startingValue || goal.currentValue || latestWeight;
        const targetWeight = goal.targetValue;
        const totalDifference = Math.abs(startWeight - targetWeight);
        const currentDifference = Math.abs(latestWeight - targetWeight);
        
        let progress = 0;
        if (totalDifference > 0) {
          progress = Math.round(((totalDifference - currentDifference) / totalDifference) * 100);
          progress = Math.max(0, Math.min(100, progress)); // Clamp between 0-100
        }
        
        // Check if goal is completed based on goal direction
        const isWeightLoss = startWeight > targetWeight;
        let isCompleted = false;
        if (isWeightLoss) {
          // Weight loss goal: completed when at or below target
          isCompleted = latestWeight <= targetWeight;
        } else {
          // Weight gain goal: completed when at or above target
          isCompleted = latestWeight >= targetWeight;
        }
        
        // Only set completedAt when transitioning to completed state
        // Use the date of the bodyweight entry that triggered completion
        const latestEntryDate = new Date(sortedEntries[0].date);
        const updateData: any = { 
          currentValue: latestWeight,   // stored in goal's own unit
          progress,
          isCompleted,
          updatedAt: new Date() 
        };
        
        if (isCompleted && !goal.isCompleted) {
          updateData.completedAt = latestEntryDate;
        } else if (!isCompleted && goal.isCompleted) {
          updateData.completedAt = null;
        }
        
        await db
          .update(goals)
          .set(updateData)
          .where(eq(goals.id, goal.id));

        // Check and auto-complete milestones (milestone.targetValue is in goal's unit)
        const milestones = await this.getMilestones(goal.id);
        const isWeightLossGoal = startWeight > targetWeight;
        
        for (const milestone of milestones) {
          if (milestone.completed) continue; // Skip already completed
          
          const milestoneTarget = milestone.targetValue;
          let milestoneAchieved = false;
          
          if (isWeightLossGoal) {
            // Weight loss: milestone achieved when weight is at or below target
            milestoneAchieved = latestWeight <= milestoneTarget;
          } else {
            // Weight gain: milestone achieved when weight is at or above target
            milestoneAchieved = latestWeight >= milestoneTarget;
          }
          
          if (milestoneAchieved) {
            await this.completeMilestone(milestone.id, goal.userId);
          }
        }
      }
    }
  }

  // Goal Milestones operations
  async getMilestones(goalId: number): Promise<GoalMilestone[]> {
    return await db
      .select()
      .from(goalMilestones)
      .where(eq(goalMilestones.goalId, goalId))
      .orderBy(asc(goalMilestones.orderIndex));
  }

  async createMilestone(milestone: InsertGoalMilestone): Promise<GoalMilestone> {
    const [newMilestone] = await db.insert(goalMilestones).values(milestone).returning();
    return newMilestone;
  }

  // Milestones carry no userId: ownership is derived from the parent goal.
  private milestoneOwnedBy(id: number, userId: string): SQL {
    return and(
      eq(goalMilestones.id, id),
      inArray(goalMilestones.goalId, db.select({ id: goals.id }).from(goals).where(eq(goals.userId, userId)))
    )!;
  }

  async updateMilestone(id: number, milestone: Partial<InsertGoalMilestone>, userId: string): Promise<GoalMilestone | undefined> {
    const [updated] = await db
      .update(goalMilestones)
      .set({ ...milestone, updatedAt: new Date() })
      .where(this.milestoneOwnedBy(id, userId))
      .returning();
    return updated;
  }

  async deleteMilestone(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(goalMilestones)
      .where(this.milestoneOwnedBy(id, userId))
      .returning({ id: goalMilestones.id });
    return deleted.length > 0;
  }

  async deleteMilestonesByGoalId(goalId: number): Promise<void> {
    await db.delete(goalMilestones).where(eq(goalMilestones.goalId, goalId));
  }

  async completeMilestone(id: number, userId: string): Promise<GoalMilestone | undefined> {
    const [updated] = await db
      .update(goalMilestones)
      .set({ completed: true, completedDate: new Date(), updatedAt: new Date() })
      .where(this.milestoneOwnedBy(id, userId))
      .returning();
    return updated;
  }

  async uncompleteMilestone(id: number, userId: string): Promise<GoalMilestone | undefined> {
    const [updated] = await db
      .update(goalMilestones)
      .set({ completed: false, completedDate: null, updatedAt: new Date() })
      .where(this.milestoneOwnedBy(id, userId))
      .returning();
    return updated;
  }

  // Habit Templates operations
  async getUserHabitLibrary(userId: string): Promise<UserHabitLibraryEntry[]> {
    return await db
      .select()
      .from(userHabitLibrary)
      .where(eq(userHabitLibrary.userId, userId))
      .orderBy(userHabitLibrary.createdAt);
  }

  async createUserHabitLibraryEntry(entry: InsertUserHabitLibraryEntry): Promise<UserHabitLibraryEntry> {
    const [created] = await db.insert(userHabitLibrary).values(entry).returning();
    return created;
  }

  async updateUserHabitLibraryEntry(id: number, data: Partial<InsertUserHabitLibraryEntry>, userId: string): Promise<UserHabitLibraryEntry | undefined> {
    const [updated] = await db.update(userHabitLibrary).set(data)
      .where(and(eq(userHabitLibrary.id, id), eq(userHabitLibrary.userId, userId)))
      .returning();
    return updated;
  }

  async deleteUserHabitLibraryEntry(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(userHabitLibrary)
      .where(and(eq(userHabitLibrary.id, id), eq(userHabitLibrary.userId, userId)))
      .returning({ id: userHabitLibrary.id });
    return deleted.length > 0;
  }

  async getHabitTemplates(): Promise<HabitTemplate[]> {
    return await db
      .select()
      .from(habitTemplates)
      .where(eq(habitTemplates.isActive, true))
      .orderBy(habitTemplates.category, habitTemplates.orderIndex);
  }

  async getHabitTemplateById(id: number): Promise<HabitTemplate | undefined> {
    const [template] = await db
      .select()
      .from(habitTemplates)
      .where(eq(habitTemplates.id, id));
    return template;
  }

  // Habits operations
  async getHabits(userId: string): Promise<Habit[]> {
    const userHabits = await db
      .select()
      .from(habits)
      .where(and(eq(habits.userId, userId), eq(habits.isActive, true)))
      .orderBy(desc(habits.createdAt));
    
    // Validate and update streaks for each habit (streaks become stale when days pass)
    const validatedHabits: Habit[] = [];
    for (const habit of userHabits) {
      const validatedStreak = await this.getValidatedHabitStreak(habit.id);
      if (validatedStreak !== habit.currentStreak) {
        // Update the stale streak in database
        await db.update(habits).set({ currentStreak: validatedStreak }).where(eq(habits.id, habit.id));
      }
      validatedHabits.push({ ...habit, currentStreak: validatedStreak });
    }
    
    return validatedHabits;
  }
  
  async getValidatedHabitStreak(habitId: number): Promise<number> {
    const completions = await this.getHabitCompletions(habitId);
    if (completions.length === 0) return 0;

    // Look up the habit's owning user to get their timezone — streaks must
    // bucket completions against the user's local day, not server local.
    const [habitRow] = await db.select({ userId: habits.userId }).from(habits).where(eq(habits.id, habitId)).limit(1);
    const userTz = habitRow?.userId ? await this.getUserTz(habitRow.userId) : null;

    const uniqueDates = [...new Set(
      completions.map(c => this.bucketToUserLocalDay(c.completedDate as any, userTz))
    )].sort((a, b) => b - a);

    const todayTime = this.todayInUserTz(userTz).getTime();
    const yesterdayTime = todayTime - 24 * 60 * 60 * 1000;
    
    let currentStreak = 0;
    if (uniqueDates.includes(todayTime)) {
      currentStreak = 1;
      let checkDate = yesterdayTime;
      for (let i = 1; i < uniqueDates.length; i++) {
        if (uniqueDates[i] === checkDate) {
          currentStreak++;
          checkDate -= 86400000;
        } else if (uniqueDates[i] < checkDate) {
          break;
        }
      }
    } else if (uniqueDates.includes(yesterdayTime)) {
      currentStreak = 1;
      let checkDate = yesterdayTime - 86400000;
      for (let i = 0; i < uniqueDates.length; i++) {
        if (uniqueDates[i] === yesterdayTime) continue;
        if (uniqueDates[i] === checkDate) {
          currentStreak++;
          checkDate -= 86400000;
        } else if (uniqueDates[i] < checkDate) {
          break;
        }
      }
    }
    
    return currentStreak;
  }

  async getHabitById(id: number, userId?: string): Promise<Habit | undefined> {
    const [habit] = await db.select().from(habits)
      .where(userId ? and(eq(habits.id, id), eq(habits.userId, userId)) : eq(habits.id, id));
    return habit;
  }

  async createHabit(habit: InsertHabit): Promise<Habit> {
    const [newHabit] = await db.insert(habits).values(habit).returning();
    return newHabit;
  }

  async updateHabit(id: number, habit: Partial<InsertHabit>, userId?: string): Promise<Habit | undefined> {
    const [updated] = await db
      .update(habits)
      .set(habit)
      .where(userId ? and(eq(habits.id, id), eq(habits.userId, userId)) : eq(habits.id, id))
      .returning();
    return updated;
  }

  async deleteHabit(id: number, userId: string): Promise<boolean> {
    const updated = await db.update(habits).set({ isActive: false })
      .where(and(eq(habits.id, id), eq(habits.userId, userId)))
      .returning({ id: habits.id });
    return updated.length > 0;
  }

  async completeHabit(habitId: number, userId: string, date?: Date): Promise<HabitCompletion | undefined> {
    // Only the habit's owner may log a completion against it.
    const owned = await this.getHabitById(habitId, userId);
    if (!owned) return undefined;
    const completedDate = date || new Date();
    const [completion] = await db
      .insert(habitCompletions)
      .values({ habitId, userId, completedDate })
      .returning();
    
    // Update habit streak
    await this.updateHabitStreak(habitId);
    
    return completion;
  }

  async uncompleteHabit(habitId: number, userId: string, date: Date): Promise<boolean> {
    const owned = await this.getHabitById(habitId, userId);
    if (!owned) return false;
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    await db
      .delete(habitCompletions)
      .where(
        and(
          eq(habitCompletions.habitId, habitId),
          eq(habitCompletions.userId, userId),
          gte(habitCompletions.completedDate, startOfDay),
          lte(habitCompletions.completedDate, endOfDay)
        )
      );
    
    // Update habit streak
    await this.updateHabitStreak(habitId);
    return true;
  }

  async getHabitCompletions(habitId: number, userId?: string): Promise<HabitCompletion[]> {
    return await db
      .select()
      .from(habitCompletions)
      .where(userId
        ? and(eq(habitCompletions.habitId, habitId), eq(habitCompletions.userId, userId))
        : eq(habitCompletions.habitId, habitId))
      .orderBy(desc(habitCompletions.completedDate));
  }

  async getHabitCompletionsForDate(userId: string, date: Date): Promise<{ habitId: number; completedDate: Date }[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const completions = await db
      .select({
        habitId: habitCompletions.habitId,
        completedDate: habitCompletions.completedDate,
      })
      .from(habitCompletions)
      .where(
        and(
          eq(habitCompletions.userId, userId),
          gte(habitCompletions.completedDate, startOfDay),
          lte(habitCompletions.completedDate, endOfDay)
        )
      );
    
    return completions;
  }

  async updateHabitStreak(habitId: number): Promise<void> {
    const habit = await this.getHabitById(habitId);
    if (!habit) return;

    const completions = await this.getHabitCompletions(habitId);
    
    // No completions = no streaks
    if (completions.length === 0) {
      await db
        .update(habits)
        .set({ currentStreak: 0, longestStreak: 0 })
        .where(eq(habits.id, habitId));
      return;
    }

    // Resolve the user's timezone — streaks bucket against the user's local day.
    const userTz = habit.userId ? await this.getUserTz(habit.userId) : null;

    // Get unique completion dates, sorted from newest to oldest
    const uniqueDates = [...new Set(
      completions.map(c => this.bucketToUserLocalDay(c.completedDate as any, userTz))
    )].sort((a, b) => b - a);

    const todayTime = this.todayInUserTz(userTz).getTime();
    const yesterdayTime = todayTime - 24 * 60 * 60 * 1000;

    // Calculate CURRENT streak - must include today or yesterday
    let currentStreak = 0;
    if (uniqueDates.includes(todayTime)) {
      currentStreak = 1;
      let checkDate = yesterdayTime;
      for (let i = 1; i < uniqueDates.length; i++) {
        if (uniqueDates[i] === checkDate) {
          currentStreak++;
          checkDate -= 86400000; // subtract one day in ms
        } else if (uniqueDates[i] < checkDate) {
          break;
        }
      }
    } else if (uniqueDates.includes(yesterdayTime)) {
      // If not completed today but completed yesterday, streak continues from yesterday
      currentStreak = 1;
      let checkDate = yesterdayTime - 86400000;
      for (let i = 0; i < uniqueDates.length; i++) {
        if (uniqueDates[i] === yesterdayTime) continue;
        if (uniqueDates[i] === checkDate) {
          currentStreak++;
          checkDate -= 86400000;
        } else if (uniqueDates[i] < checkDate) {
          break;
        }
      }
    }
    // If neither today nor yesterday is completed, currentStreak = 0

    // Calculate LONGEST streak ever by checking all consecutive sequences
    let longestStreak = 0;
    let tempStreak = 1;
    const sortedDatesAsc = [...uniqueDates].sort((a, b) => a - b);
    
    for (let i = 1; i < sortedDatesAsc.length; i++) {
      const diff = sortedDatesAsc[i] - sortedDatesAsc[i - 1];
      if (diff === 86400000) { // exactly one day apart
        tempStreak++;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 1;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);
    
    await db
      .update(habits)
      .set({
        currentStreak,
        longestStreak,
        lastCompletedDate: completions[0]?.completedDate || null,
      })
      .where(eq(habits.id, habitId));
  }

  // Learn Topics operations
  async getLearnTopics(): Promise<LearnTopic[]> {
    return await db
      .select()
      .from(learnTopics)
      .where(eq(learnTopics.isActive, true))
      .orderBy(learnTopics.orderIndex);
  }

  async getLearnTopicBySlug(slug: string): Promise<LearnTopic | undefined> {
    const [topic] = await db
      .select()
      .from(learnTopics)
      .where(and(eq(learnTopics.slug, slug), eq(learnTopics.isActive, true)));
    return topic;
  }

  async getLearnTopicById(id: number): Promise<LearnTopic | undefined> {
    const [topic] = await db
      .select()
      .from(learnTopics)
      .where(eq(learnTopics.id, id));
    return topic;
  }

  async getTopicCompletionStats(userId: string, topicId: number): Promise<{ pathsCompleted: number; totalPaths: number; videosWatched: number; totalVideos: number }> {
    // Get all learning paths for this topic
    const allPaths = await db
      .select()
      .from(learningPaths)
      .where(eq(learningPaths.topicId, topicId));

    // Get all videos in the unified content library for this topic
    const allLibraryVideos = await db
      .select({ id: learnContentLibrary.id })
      .from(learnContentLibrary)
      .where(eq(learnContentLibrary.topicId, topicId));

    const allLibraryIds = allLibraryVideos.map(v => v.id);

    // Get user's completed content from unified progress table
    const completedContent = allLibraryIds.length > 0 ? await db
      .select({ libraryItemId: userContentProgress.libraryItemId })
      .from(userContentProgress)
      .where(
        and(
          eq(userContentProgress.userId, userId),
          inArray(userContentProgress.libraryItemId, allLibraryIds)
        )
      ) : [];

    const completedIds = new Set(completedContent.map(c => c.libraryItemId));

    // Count completed paths (all videos in path are completed)
    let pathsCompleted = 0;
    for (const path of allPaths) {
      const pathItems = await db
        .select({ libraryItemId: learningPathContent.libraryItemId })
        .from(learningPathContent)
        .where(eq(learningPathContent.pathId, path.id));

      if (pathItems.length === 0) continue;

      const allItemsCompleted = pathItems.every(item => completedIds.has(item.libraryItemId));
      if (allItemsCompleted) {
        pathsCompleted++;
      }
    }

    return {
      pathsCompleted,
      totalPaths: allPaths.length,
      videosWatched: completedContent.length,
      totalVideos: allLibraryVideos.length,
    };
  }

  // Learning Paths operations
  async getLearningPaths(topicId?: number): Promise<LearningPath[]> {
    if (topicId) {
      return await db
        .select()
        .from(learningPaths)
        .where(eq(learningPaths.topicId, topicId))
        .orderBy(learningPaths.orderIndex, learningPaths.id);
    }
    return await db.select().from(learningPaths).orderBy(learningPaths.orderIndex, learningPaths.id);
  }

  async getLearningPathsByTopic(topicId: number): Promise<LearningPath[]> {
    return await db
      .select()
      .from(learningPaths)
      .where(eq(learningPaths.topicId, topicId))
      .orderBy(learningPaths.orderIndex, learningPaths.id);
  }

  async getLearningPathById(id: number): Promise<LearningPath | undefined> {
    const [path] = await db.select().from(learningPaths).where(eq(learningPaths.id, id));
    return path;
  }

  async getPathContentItems(pathId: number): Promise<PathContentItem[]> {
    return await db
      .select({
        id: pathContentItems.id,
        pathId: pathContentItems.pathId,
        title: pathContentItems.title,
        description: pathContentItems.description,
        contentType: pathContentItems.contentType,
        contentUrl: pathContentItems.contentUrl,
        thumbnailUrl: pathContentItems.thumbnailUrl,
        muxPlaybackId: pathContentItems.muxPlaybackId,
        duration: pathContentItems.duration,
        orderIndex: pathContentItems.orderIndex,
        isRequired: pathContentItems.isRequired,
        tags: pathContentItems.tags,
        libraryItemId: pathContentItems.libraryItemId,
        createdAt: pathContentItems.createdAt,
      })
      .from(pathContentItems)
      .where(eq(pathContentItems.pathId, pathId))
      .orderBy(pathContentItems.orderIndex);
  }

  async getPathContentItemsByTopic(topicId: number): Promise<PathContentItem[]> {
    const rows = await db
      .select({
        id: pathContentItems.id,
        pathId: pathContentItems.pathId,
        title: pathContentItems.title,
        description: pathContentItems.description,
        contentType: pathContentItems.contentType,
        contentUrl: pathContentItems.contentUrl,
        thumbnailUrl: pathContentItems.thumbnailUrl,
        muxPlaybackId: pathContentItems.muxPlaybackId,
        duration: pathContentItems.duration,
        orderIndex: pathContentItems.orderIndex,
        isRequired: pathContentItems.isRequired,
        tags: pathContentItems.tags,
        libraryItemId: pathContentItems.libraryItemId,
        createdAt: pathContentItems.createdAt,
      })
      .from(pathContentItems)
      .innerJoin(learningPaths, eq(pathContentItems.pathId, learningPaths.id))
      .where(eq(learningPaths.topicId, topicId))
      .orderBy(pathContentItems.orderIndex);
    return rows;
  }

  async getUserPathAssignments(userId: string): Promise<UserPathAssignment[]> {
    return await db
      .select()
      .from(userPathAssignments)
      .where(eq(userPathAssignments.userId, userId))
      .orderBy(desc(userPathAssignments.assignedDate));
  }

  async createUserPathAssignment(userId: string, pathId: number): Promise<UserPathAssignment> {
    const [assignment] = await db
      .insert(userPathAssignments)
      .values({ userId, pathId })
      .returning();
    return assignment;
  }

  async deleteUserPathAssignment(userId: string, pathId: number): Promise<void> {
    await db
      .delete(userPathAssignments)
      .where(
        and(
          eq(userPathAssignments.userId, userId),
          eq(userPathAssignments.pathId, pathId)
        )
      );
  }

  // Learning Path Content Progress operations
  async getPathContentProgress(userId: string, pathId: number): Promise<UserPathContentProgress[]> {
    return await db
      .select()
      .from(userPathContentProgress)
      .where(
        and(
          eq(userPathContentProgress.userId, userId),
          eq(userPathContentProgress.pathId, pathId)
        )
      );
  }

  async markContentComplete(userId: string, pathId: number, contentItemId: number): Promise<UserPathContentProgress> {
    const existing = await db
      .select()
      .from(userPathContentProgress)
      .where(
        and(
          eq(userPathContentProgress.userId, userId),
          eq(userPathContentProgress.pathId, pathId),
          eq(userPathContentProgress.contentItemId, contentItemId)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      const [updated] = await db
        .update(userPathContentProgress)
        .set({ completed: true, completedDate: new Date() })
        .where(eq(userPathContentProgress.id, existing[0].id))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(userPathContentProgress)
      .values({
        userId,
        pathId,
        contentItemId,
        completed: true,
        completedDate: new Date(),
      })
      .returning();
    return created;
  }

  async markContentIncomplete(userId: string, pathId: number, contentItemId: number): Promise<void> {
    await db
      .delete(userPathContentProgress)
      .where(
        and(
          eq(userPathContentProgress.userId, userId),
          eq(userPathContentProgress.pathId, pathId),
          eq(userPathContentProgress.contentItemId, contentItemId)
        )
      );
  }

  // ========== UNIFIED CONTENT LIBRARY OPERATIONS ==========
  
  // Get all content from library by topic (for "Browse All" sections)
  // Order by id DESC so newest content appears first
  async getContentLibraryByTopic(topicId: number): Promise<LearnContentLibraryItem[]> {
    return await db
      .select()
      .from(learnContentLibrary)
      .where(eq(learnContentLibrary.topicId, topicId))
      .orderBy(desc(learnContentLibrary.id));
  }

  // Get a single library item by ID
  async getContentLibraryItem(id: number): Promise<(LearnContentLibraryItem & { topicSlug?: string | null }) | undefined> {
    const [row] = await db
      .select({
        item: learnContentLibrary,
        topicSlug: learnTopics.slug,
      })
      .from(learnContentLibrary)
      .leftJoin(learnTopics, eq(learnContentLibrary.topicId, learnTopics.id))
      .where(eq(learnContentLibrary.id, id));
    if (!row) return undefined;
    return { ...row.item, topicSlug: row.topicSlug ?? null };
  }

  // Get content items for a learning path (from join table)
  async getPathContentFromLibrary(pathId: number): Promise<(LearnContentLibraryItem & { orderIndex: number; isRequired: boolean | null; pathContentId: number })[]> {
    const items = await db
      .select({
        id: learnContentLibrary.id,
        title: learnContentLibrary.title,
        description: learnContentLibrary.description,
        contentType: learnContentLibrary.contentType,
        contentUrl: learnContentLibrary.contentUrl,
        thumbnailUrl: learnContentLibrary.thumbnailUrl,
        muxPlaybackId: learnContentLibrary.muxPlaybackId,
        duration: learnContentLibrary.duration,
        topicId: learnContentLibrary.topicId,
        tags: learnContentLibrary.tags,
        summary: learnContentLibrary.summary,
        keyTakeaways: learnContentLibrary.keyTakeaways,
        transcript: learnContentLibrary.transcript,
        createdAt: learnContentLibrary.createdAt,
        orderIndex: learningPathContent.orderIndex,
        isRequired: learningPathContent.isRequired,
        pathContentId: learningPathContent.id,
      })
      .from(learningPathContent)
      .innerJoin(learnContentLibrary, eq(learningPathContent.libraryItemId, learnContentLibrary.id))
      .where(eq(learningPathContent.pathId, pathId))
      .orderBy(learningPathContent.orderIndex);
    return items;
  }

  // Get unified user content progress for a user (all completed content)
  async getUserContentProgress(userId: string): Promise<UserContentProgress[]> {
    return await db
      .select()
      .from(userContentProgress)
      .where(eq(userContentProgress.userId, userId));
  }

  // Check if a specific library item is completed by user
  async isLibraryItemCompleted(userId: string, libraryItemId: number): Promise<boolean> {
    const [result] = await db
      .select()
      .from(userContentProgress)
      .where(
        and(
          eq(userContentProgress.userId, userId),
          eq(userContentProgress.libraryItemId, libraryItemId),
          eq(userContentProgress.completed, true)
        )
      );
    return !!result;
  }

  // Mark library item as complete (unified progress)
  async markLibraryContentComplete(userId: string, libraryItemId: number): Promise<UserContentProgress> {
    const existing = await db
      .select()
      .from(userContentProgress)
      .where(
        and(
          eq(userContentProgress.userId, userId),
          eq(userContentProgress.libraryItemId, libraryItemId)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      const [updated] = await db
        .update(userContentProgress)
        .set({ completed: true, completedDate: new Date(), updatedAt: new Date() })
        .where(eq(userContentProgress.id, existing[0].id))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(userContentProgress)
      .values({
        userId,
        libraryItemId,
        completed: true,
        completedDate: new Date(),
      })
      .returning();
    return created;
  }

  async updateWatchProgress(userId: string, libraryItemId: number, progress: number): Promise<void> {
    const clampedProgress = Math.min(100, Math.max(0, Math.round(progress)));
    const existing = await db
      .select()
      .from(userContentProgress)
      .where(
        and(
          eq(userContentProgress.userId, userId),
          eq(userContentProgress.libraryItemId, libraryItemId)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      const updateData: any = { watchProgress: clampedProgress, updatedAt: new Date() };
      if (clampedProgress >= 95 && !existing[0].completed) {
        updateData.completed = true;
        updateData.completedDate = new Date();
      }
      await db
        .update(userContentProgress)
        .set(updateData)
        .where(eq(userContentProgress.id, existing[0].id));
    } else {
      const isComplete = clampedProgress >= 95;
      await db
        .insert(userContentProgress)
        .values({
          userId,
          libraryItemId,
          watchProgress: clampedProgress,
          completed: isComplete,
          completedDate: isComplete ? new Date() : null,
        });
    }
  }

  async getWatchProgressMap(userId: string): Promise<Record<number, number>> {
    const results = await db
      .select({
        libraryItemId: userContentProgress.libraryItemId,
        watchProgress: userContentProgress.watchProgress,
      })
      .from(userContentProgress)
      .where(eq(userContentProgress.userId, userId));
    
    const map: Record<number, number> = {};
    for (const r of results) {
      map[r.libraryItemId] = r.watchProgress ?? 0;
    }
    return map;
  }

  // Mark library item as incomplete (unified progress)
  async markLibraryContentIncomplete(userId: string, libraryItemId: number): Promise<void> {
    await db
      .delete(userContentProgress)
      .where(
        and(
          eq(userContentProgress.userId, userId),
          eq(userContentProgress.libraryItemId, libraryItemId)
        )
      );
  }

  // Get completed library item IDs for a user
  async getCompletedLibraryItemIds(userId: string): Promise<number[]> {
    const results = await db
      .select({ libraryItemId: userContentProgress.libraryItemId })
      .from(userContentProgress)
      .where(
        and(
          eq(userContentProgress.userId, userId),
          eq(userContentProgress.completed, true)
        )
      );
    return results.map(r => r.libraryItemId);
  }

  async getCompletedLibraryItemsWithDates(userId: string): Promise<{ libraryItemId: number; completedDate: Date | null }[]> {
    const results = await db
      .select({ 
        libraryItemId: userContentProgress.libraryItemId,
        completedDate: userContentProgress.completedDate
      })
      .from(userContentProgress)
      .where(
        and(
          eq(userContentProgress.userId, userId),
          eq(userContentProgress.completed, true)
        )
      );
    return results;
  }

  // Create new content library item
  async createContentLibraryItem(item: InsertLearnContentLibraryItem): Promise<LearnContentLibraryItem> {
    const [created] = await db
      .insert(learnContentLibrary)
      .values(item)
      .returning();
    return created;
  }

  // Update content library item
  async updateContentLibraryItem(id: number, updates: Partial<InsertLearnContentLibraryItem>): Promise<LearnContentLibraryItem | undefined> {
    const [updated] = await db
      .update(learnContentLibrary)
      .set(updates)
      .where(eq(learnContentLibrary.id, id))
      .returning();
    return updated;
  }

  // Delete content library item
  async deleteContentLibraryItem(id: number): Promise<void> {
    await db.delete(learnContentLibrary).where(eq(learnContentLibrary.id, id));
  }

  // Add content item to learning path
  async addContentToPath(pathId: number, libraryItemId: number, orderIndex: number): Promise<LearningPathContentItem> {
    const [created] = await db
      .insert(learningPathContent)
      .values({ pathId, libraryItemId, orderIndex })
      .returning();
    return created;
  }

  // Remove content item from learning path
  async removeContentFromPath(pathId: number, libraryItemId: number): Promise<void> {
    await db
      .delete(learningPathContent)
      .where(
        and(
          eq(learningPathContent.pathId, pathId),
          eq(learningPathContent.libraryItemId, libraryItemId)
        )
      );
  }

  // Reorder content items in learning path
  async reorderPathContent(pathId: number, orderedLibraryItemIds: number[]): Promise<void> {
    for (let i = 0; i < orderedLibraryItemIds.length; i++) {
      await db
        .update(learningPathContent)
        .set({ orderIndex: i })
        .where(
          and(
            eq(learningPathContent.pathId, pathId),
            eq(learningPathContent.libraryItemId, orderedLibraryItemIds[i])
          )
        );
    }
  }

  // Favourites operations
  async addFavourite(userId: string, contentType: 'learning_path' | 'content_item', contentId: number): Promise<UserFavourite> {
    const favoriteData = {
      userId,
      contentType,
      learningPathId: contentType === 'learning_path' ? contentId : null,
      contentItemId: contentType === 'content_item' ? contentId : null,
    };

    const [favorite] = await db.insert(userFavourites).values(favoriteData).returning();
    return favorite;
  }

  async removeFavourite(userId: string, contentType: 'learning_path' | 'content_item', contentId: number): Promise<void> {
    if (contentType === 'learning_path') {
      await db
        .delete(userFavourites)
        .where(
          and(
            eq(userFavourites.userId, userId),
            eq(userFavourites.contentType, 'learning_path'),
            eq(userFavourites.learningPathId, contentId)
          )
        );
    } else {
      await db
        .delete(userFavourites)
        .where(
          and(
            eq(userFavourites.userId, userId),
            eq(userFavourites.contentType, 'content_item'),
            eq(userFavourites.contentItemId, contentId)
          )
        );
    }
  }

  async getUserFavourites(userId: string): Promise<UserFavourite[]> {
    return await db
      .select()
      .from(userFavourites)
      .where(eq(userFavourites.userId, userId))
      .orderBy(desc(userFavourites.createdAt));
  }

  async isFavourited(userId: string, contentType: 'learning_path' | 'content_item', contentId: number): Promise<boolean> {
    let query;
    if (contentType === 'learning_path') {
      query = db
        .select()
        .from(userFavourites)
        .where(
          and(
            eq(userFavourites.userId, userId),
            eq(userFavourites.contentType, 'learning_path'),
            eq(userFavourites.learningPathId, contentId)
          )
        );
    } else {
      query = db
        .select()
        .from(userFavourites)
        .where(
          and(
            eq(userFavourites.userId, userId),
            eq(userFavourites.contentType, 'content_item'),
            eq(userFavourites.contentItemId, contentId)
          )
        );
    }
    
    const results = await query;
    return results.length > 0;
  }

  // Hydration operations
  async getHydrationLogsInRange(userId: string, startDate: Date, endDate: Date): Promise<HydrationLog[]> {
    return await db
      .select()
      .from(hydrationLogs)
      .where(
        and(
          eq(hydrationLogs.userId, userId),
          gte(hydrationLogs.date, startDate),
          lte(hydrationLogs.date, endDate)
        )
      )
      .orderBy(hydrationLogs.createdAt);
  }

  async getHydrationLogs(userId: string, date: Date): Promise<HydrationLog[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return await db
      .select()
      .from(hydrationLogs)
      .where(
        and(
          eq(hydrationLogs.userId, userId),
          gte(hydrationLogs.date, startOfDay),
          lte(hydrationLogs.date, endOfDay)
        )
      )
      .orderBy(hydrationLogs.createdAt);
  }

  async createHydrationLog(log: InsertHydrationLog): Promise<HydrationLog> {
    const [result] = await db
      .insert(hydrationLogs)
      .values(log)
      .returning();
    return result;
  }

  async deleteHydrationLog(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(hydrationLogs)
      .where(and(eq(hydrationLogs.id, id), eq(hydrationLogs.userId, userId)))
      .returning({ id: hydrationLogs.id });
    return deleted.length > 0;
  }

  async getHydrationGoal(userId: string, date: Date): Promise<HydrationGoal | undefined> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const [goal] = await db
      .select()
      .from(hydrationGoals)
      .where(
        and(
          eq(hydrationGoals.userId, userId),
          gte(hydrationGoals.date, startOfDay),
          lte(hydrationGoals.date, endOfDay)
        )
      );
    return goal;
  }

  async createOrUpdateHydrationGoal(goal: InsertHydrationGoal): Promise<HydrationGoal> {
    const startOfDay = new Date(goal.date as Date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(goal.date as Date);
    endOfDay.setHours(23, 59, 59, 999);

    const existing = await db
      .select()
      .from(hydrationGoals)
      .where(
        and(
          eq(hydrationGoals.userId, goal.userId),
          gte(hydrationGoals.date, startOfDay),
          lte(hydrationGoals.date, endOfDay)
        )
      );

    if (existing.length > 0) {
      const [updated] = await db
        .update(hydrationGoals)
        .set(goal)
        .where(eq(hydrationGoals.id, existing[0].id))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(hydrationGoals)
      .values(goal)
      .returning();
    return created;
  }

  async getTodayHydrationStats(userId: string): Promise<{
    totalMl: number;
    goalMl: number;
    percentage: number;
    logs: HydrationLog[];
    goal: HydrationGoal | undefined;
  }> {
    return this.getHydrationStatsForDate(userId, new Date());
  }

  async getHydrationStatsForDate(userId: string, date: Date): Promise<{
    totalMl: number;
    goalMl: number;
    percentage: number;
    logs: HydrationLog[];
    goal: HydrationGoal | undefined;
  }> {
    const logs = await this.getHydrationLogs(userId, date);
    const goal = await this.getHydrationGoal(userId, date);

    const totalMl = logs.reduce((sum, log) => sum + log.amountMl, 0);
    const goalMl = goal?.goalMl ?? 3000;
    const percentage = Math.round((totalMl / goalMl) * 100);

    return { totalMl, goalMl, percentage, logs, goal };
  }

  // User enrollment customization operations
  async createWorkoutCustomization(customization: InsertUserEnrollmentWorkoutCustomization): Promise<UserEnrollmentWorkoutCustomization> {
    const [created] = await db
      .insert(userEnrollmentWorkoutCustomizations)
      .values(customization)
      .returning();
    return created;
  }

  async getWorkoutCustomizations(enrollmentId: number): Promise<UserEnrollmentWorkoutCustomization[]> {
    return db
      .select()
      .from(userEnrollmentWorkoutCustomizations)
      .where(eq(userEnrollmentWorkoutCustomizations.enrollmentId, enrollmentId));
  }

  async updateWorkoutCustomization(id: number, customization: Partial<InsertUserEnrollmentWorkoutCustomization>): Promise<UserEnrollmentWorkoutCustomization> {
    const [updated] = await db
      .update(userEnrollmentWorkoutCustomizations)
      .set(customization)
      .where(eq(userEnrollmentWorkoutCustomizations.id, id))
      .returning();
    return updated;
  }

  async deleteWorkoutCustomization(id: number): Promise<void> {
    await db
      .delete(userEnrollmentWorkoutCustomizations)
      .where(eq(userEnrollmentWorkoutCustomizations.id, id));
  }

  async createExerciseCustomization(customization: InsertUserEnrollmentExerciseCustomization): Promise<UserEnrollmentExerciseCustomization> {
    const [created] = await db
      .insert(userEnrollmentExerciseCustomizations)
      .values(customization)
      .returning();
    return created;
  }

  async getExerciseCustomizations(enrollmentId: number): Promise<UserEnrollmentExerciseCustomization[]> {
    return db
      .select()
      .from(userEnrollmentExerciseCustomizations)
      .where(eq(userEnrollmentExerciseCustomizations.enrollmentId, enrollmentId));
  }

  async updateExerciseCustomization(id: number, customization: Partial<InsertUserEnrollmentExerciseCustomization>): Promise<UserEnrollmentExerciseCustomization> {
    const [updated] = await db
      .update(userEnrollmentExerciseCustomizations)
      .set(customization)
      .where(eq(userEnrollmentExerciseCustomizations.id, id))
      .returning();
    return updated;
  }

  async deleteExerciseCustomization(id: number): Promise<void> {
    await db
      .delete(userEnrollmentExerciseCustomizations)
      .where(eq(userEnrollmentExerciseCustomizations.id, id));
  }

  // Get a program week by ID
  async getProgramWeekById(id: number): Promise<ProgramWeek | undefined> {
    const [week] = await db
      .select()
      .from(programWeeks)
      .where(eq(programWeeks.id, id));
    return week;
  }

  // Get a program day by ID
  async getProgramDayById(id: number): Promise<ProgramDay | undefined> {
    const [day] = await db
      .select()
      .from(programDays)
      .where(eq(programDays.id, id));
    return day;
  }

  // Get all programme workouts for a programme (across all weeks and days)
  // Uses ONLY block-based tables (legacy removed)
  async getProgrammeWorkouts(programId: number): Promise<any[]> {
    const results = await db
      .select({
        workout: programmeWorkouts,
        weekNumber: programWeeks.weekNumber,
        dayPosition: programDays.position,
      })
      .from(programmeWorkouts)
      .innerJoin(programDays, eq(programmeWorkouts.dayId, programDays.id))
      .innerJoin(programWeeks, eq(programDays.weekId, programWeeks.id))
      .where(eq(programWeeks.programId, programId))
      .orderBy(asc(programWeeks.weekNumber), asc(programDays.position));

    // Bulk-load every block and exercise for all workouts in 2 queries.
    // The previous version issued one query per workout, then one per block,
    // then a library lookup for the first main exercise -- hundreds of
    // sequential DB round-trips on a multi-week programme, which is what made
    // the programme preview screen spin for seconds on first load.
    const blocksByWorkout = await this.getProgrammeWorkoutBlocksBatch(
      results.map(({ workout }) => workout.id)
    );

    const templateExerciseCounts = new Map<string, number>();
    const templateTotalExerciseCounts = new Map<string, number>();
    const templateFirstMainImage = new Map<string, string>();
    // Minutes for each workout, from its sets, reps and rest.
    const durationByWorkoutId = new Map<number, number>();

    for (const { workout } of results) {
      const allBlocks = blocksByWorkout.get(workout.id) || [];
      if (allBlocks.some((b: any) => (b.exercises || []).length > 0)) {
        durationByWorkoutId.set(workout.id, calculateServerWorkoutDuration({ ...workout, exercises: allBlocks }));
      }
      let mainCount = 0;
      let totalCount = 0;
      for (const block of allBlocks) {
        const exercises = block.exercises || [];
        totalCount += exercises.length;
        if (block.section === 'main') {
          mainCount += exercises.length;
          if (!templateFirstMainImage.has(workout.name) && exercises.length > 0) {
            const firstEx = exercises[0];
            const img = firstEx.imageUrl
              || (firstEx.muxPlaybackId ? `https://image.mux.com/${firstEx.muxPlaybackId}/thumbnail.png?width=200` : null);
            if (img) {
              templateFirstMainImage.set(workout.name, img);
            }
          }
        }
      }

      const currentMainMax = templateExerciseCounts.get(workout.name) || 0;
      templateExerciseCounts.set(workout.name, Math.max(currentMainMax, mainCount));
      const currentTotalMax = templateTotalExerciseCounts.get(workout.name) || 0;
      templateTotalExerciseCounts.set(workout.name, Math.max(currentTotalMax, totalCount));
    }

    const workoutsWithDetails = results.map(({ workout, weekNumber, dayPosition }) => {
      const exerciseCount = templateExerciseCounts.get(workout.name) || 0;
      const totalExercises = templateTotalExerciseCounts.get(workout.name) || 0;
      const estimatedDuration = durationByWorkoutId.get(workout.id) ?? Math.round(totalExercises * 1.75);
      const firstMainExerciseImage = templateFirstMainImage.get(workout.name) || null;

      return {
        ...workout,
        weekNumber,
        dayNumber: dayPosition + 1,
        exerciseCount,
        estimatedDuration,
        imageUrl: firstMainExerciseImage || workout.imageUrl,
      };
    });

    return workoutsWithDetails;
  }

  // Helper to update programme's trainingDaysPerWeek based on unique workout names.
  // Public so the "move a workout to another day" route can recount too.
  async updateProgrammeTrainingDays(programId: number): Promise<void> {
    // Count unique occupied day positions in week 1 (days that have at least one workout)
    const week1 = await db
      .select({ id: programWeeks.id })
      .from(programWeeks)
      .where(and(eq(programWeeks.programId, programId), eq(programWeeks.weekNumber, 1)))
      .limit(1);
    
    let trainingDaysPerWeek = 0;
    if (week1.length > 0) {
      const days = await db
        .select({ id: programDays.id, position: programDays.position })
        .from(programDays)
        .where(eq(programDays.weekId, week1[0].id));
      
      const occupiedPositions = new Set<number>();
      for (const d of days) {
        const wos = await db.select({ id: programmeWorkouts.id })
          .from(programmeWorkouts)
          .where(eq(programmeWorkouts.dayId, d.id))
          .limit(1);
        if (wos.length > 0) occupiedPositions.add(d.position);
      }
      trainingDaysPerWeek = occupiedPositions.size;
    }
    
    await db
      .update(programs)
      .set({ trainingDaysPerWeek })
      .where(eq(programs.id, programId));
  }

  // Create a new programme workout. Week 1 is the canonical schedule that
  // drives every enrolled user's plan, so this function only ever inserts
  // a single row on the Week 1 day at the target position. Replication
  // across weeks happens at enrollment snapshot time.
  async createProgrammeWorkout(programId: number, workout: {
    name: string;
    description?: string;
    workoutType?: string;
    category?: string;
    difficulty?: string;
    duration?: number;
    intervalRounds?: number;
    intervalRestAfterRound?: string;
    targetDayPosition?: number; // day position to place the workout
    weekNumber?: number; // per-week progression (builder-spec #1): author on any week
  }): Promise<any> {
    const targetWeekNumber = workout.weekNumber && workout.weekNumber > 0 ? workout.weekNumber : 1;

    // Ensure the target week exists
    let [week] = await db
      .select()
      .from(programWeeks)
      .where(and(eq(programWeeks.programId, programId), eq(programWeeks.weekNumber, targetWeekNumber)))
      .limit(1);

    if (!week) {
      [week] = await db
        .insert(programWeeks)
        .values({ programId, weekNumber: targetWeekNumber })
        .returning();
    }

    // Use the provided targetDayPosition, or fall back to the first occupied day in this week
    let targetDayPos = workout.targetDayPosition ?? null;
    if (targetDayPos === null) {
      const weekDaysExisting = await db
        .select({ id: programDays.id, position: programDays.position })
        .from(programDays)
        .where(eq(programDays.weekId, week.id))
        .orderBy(asc(programDays.position));
      for (const d of weekDaysExisting) {
        const wos = await db.select({ id: programmeWorkouts.id })
          .from(programmeWorkouts).where(eq(programmeWorkouts.dayId, d.id));
        if (wos.length > 0) { targetDayPos = d.position; break; }
      }
      targetDayPos = targetDayPos ?? 1;
    }

    let firstCreated: any = null;

    {
      // Find the day at targetDayPos in this week
      const weekDays = await db
        .select({ id: programDays.id, position: programDays.position })
        .from(programDays)
        .where(eq(programDays.weekId, week.id))
        .orderBy(asc(programDays.position));

      let targetDay = weekDays.find(d => d.position === targetDayPos);
      if (!targetDay) {
        const [newDay] = await db.insert(programDays)
          .values({ weekId: week.id, position: targetDayPos! })
          .returning();
        targetDay = newDay;
      }

      const existingOnDay = await db.select({ position: programmeWorkouts.position })
        .from(programmeWorkouts).where(eq(programmeWorkouts.dayId, targetDay.id));
      const nextPos = existingOnDay.length > 0
        ? Math.max(...existingOnDay.map(w => w.position ?? 0)) + 1
        : 0;

      const [created] = await db
        .insert(programmeWorkouts)
        .values({
          dayId: targetDay.id,
          name: workout.name,
          description: workout.description || null,
          workoutType: workout.workoutType || 'regular',
          category: workout.category || 'strength',
          difficulty: workout.difficulty || 'beginner',
          duration: workout.duration || 30,
          intervalRounds: workout.intervalRounds || 4,
          intervalRestAfterRound: workout.intervalRestAfterRound || '60 sec',
          position: nextPos,
        })
        .returning();

      firstCreated = { ...created, dayId: targetDay.id, dayPosition: targetDay.position };
    }

    // Update the programme's trainingDaysPerWeek
    await this.updateProgrammeTrainingDays(programId);

    return firstCreated;
  }

  // Get a single programme workout by ID
  async getProgrammeWorkoutById(id: number): Promise<ProgrammeWorkout | undefined> {
    const [workout] = await db
      .select()
      .from(programmeWorkouts)
      .where(eq(programmeWorkouts.id, id));
    return workout;
  }

  // Update a programme workout's details
  async updateProgrammeWorkout(id: number, updates: { 
    name?: string; 
    description?: string | null;
    workoutType?: string;
    category?: string;
    difficulty?: string;
    duration?: number;
    intervalRounds?: number;
    intervalRestAfterRound?: string;
  }): Promise<ProgrammeWorkout> {
    const updateData: any = {};
    if (updates.name !== undefined) updateData.name = updates.name;
    if (updates.description !== undefined) updateData.description = updates.description;
    if (updates.workoutType !== undefined) updateData.workoutType = updates.workoutType;
    if (updates.category !== undefined) updateData.category = updates.category;
    if (updates.difficulty !== undefined) updateData.difficulty = updates.difficulty;
    if (updates.duration !== undefined) updateData.duration = updates.duration;
    if (updates.intervalRounds !== undefined) updateData.intervalRounds = updates.intervalRounds;
    if (updates.intervalRestAfterRound !== undefined) updateData.intervalRestAfterRound = updates.intervalRestAfterRound;
    updateData.updatedAt = new Date();

    const [updated] = await db
      .update(programmeWorkouts)
      .set(updateData)
      .where(eq(programmeWorkouts.id, id))
      .returning();
    return updated;
  }

  // Delete a programme workout and all its blocks/exercises
  async deleteProgrammeWorkout(workoutId: number): Promise<void> {
    // First, get the programId from the workout
    const [workout] = await db
      .select()
      .from(programmeWorkouts)
      .where(eq(programmeWorkouts.id, workoutId));
    
    if (!workout) return;
    
    // Get the day to find the week
    const [day] = await db
      .select()
      .from(programDays)
      .where(eq(programDays.id, workout.dayId));
    
    if (!day) return;
    
    // Get the week to find the programId
    const [week] = await db
      .select()
      .from(programWeeks)
      .where(eq(programWeeks.id, day.weekId));
    
    if (!week) return;
    
    const programId = week.programId;
    
    // The cascade will handle blocks and exercises due to schema constraints
    await db
      .delete(programmeWorkouts)
      .where(eq(programmeWorkouts.id, workoutId));
    
    // Update the programme's trainingDaysPerWeek
    await this.updateProgrammeTrainingDays(programId);
  }

  // Get workout templates grouped by name for a programme
  // Per-week progression (builder-spec #1): "Customise Week N".
  // Materialise the content this week would INHERIT (via the same nearest-earlier
  // inheritance used at enrolment) into real rows on this week, so the admin can
  // then edit it independently. No-op if the week already has authored workouts.
  async forkWeekFromInherited(programId: number, weekNumber: number): Promise<{ forked: boolean; copied?: number; reason?: string }> {
    if (!weekNumber || weekNumber < 1) return { forked: false, reason: 'invalid-week' };
    const { maxWeek, authored } = await this.buildAuthoredWorkoutMap(programId);
    if (authored.has(weekNumber)) {
      return { forked: false, reason: 'already-authored' };
    }

    // Every day position used anywhere in the programme.
    const positions = new Set<number>();
    for (const posMap of authored.values()) for (const pos of posMap.keys()) positions.add(pos);
    if (positions.size === 0) return { forked: false, reason: 'nothing-to-inherit' };

    // Ensure the week row exists.
    let [wk] = await db
      .select()
      .from(programWeeks)
      .where(and(eq(programWeeks.programId, programId), eq(programWeeks.weekNumber, weekNumber)))
      .limit(1);
    if (!wk) {
      [wk] = await db.insert(programWeeks).values({ programId, weekNumber }).returning();
    }

    let copied = 0;
    for (const pos of Array.from(positions).sort((a, b) => a - b)) {
      const src = this.resolveWorkoutsForWeekDay(authored, maxWeek, weekNumber, pos);
      if (!src.length) continue;

      // Ensure the day exists at this position for the target week.
      let [day] = await db
        .select({ id: programDays.id, position: programDays.position })
        .from(programDays)
        .where(and(eq(programDays.weekId, wk.id), eq(programDays.position, pos)))
        .limit(1);
      if (!day) {
        [day] = await db.insert(programDays).values({ weekId: wk.id, position: pos }).returning();
      }

      for (let i = 0; i < src.length; i++) {
        const t: any = src[i];
        const [w] = await db.insert(programmeWorkouts).values({
          dayId: day.id,
          name: t.name,
          description: t.description ?? null,
          workoutType: t.workoutType || 'regular',
          category: t.category || 'strength',
          difficulty: t.difficulty || 'beginner',
          duration: t.duration || 30,
          intervalRounds: t.intervalRounds ?? null,
          intervalRestAfterRound: t.intervalRestAfterRound ?? '60 sec',
          imageUrl: t.imageUrl ?? null,
          position: t.position ?? i,
        }).returning();

        const blocks = await db
          .select()
          .from(programmeWorkoutBlocks)
          .where(eq(programmeWorkoutBlocks.workoutId, t.id))
          .orderBy(asc(programmeWorkoutBlocks.position));
        for (const b of blocks) {
          const [nb] = await db.insert(programmeWorkoutBlocks).values({
            workoutId: w.id,
            section: b.section,
            blockType: b.blockType,
            position: b.position,
            rest: b.rest ?? null,
            rounds: b.rounds ?? null,
            restAfterRound: b.restAfterRound ?? null,
          }).returning();

          const exs = await db
            .select()
            .from(programmeBlockExercises)
            .where(eq(programmeBlockExercises.blockId, b.id))
            .orderBy(asc(programmeBlockExercises.position));
          for (const ex of exs) {
            await db.insert(programmeBlockExercises).values({
              blockId: nb.id,
              exerciseLibraryId: ex.exerciseLibraryId ?? null,
              position: ex.position,
              sets: ex.sets,
              durationType: ex.durationType ?? null,
              tempo: ex.tempo ?? null,
              load: ex.load ?? null,
              notes: ex.notes ?? null,
            });
          }
        }
        copied++;
      }
    }

    await this.updateProgrammeTrainingDays(programId);
    return { forked: true, copied };
  }

  // Per-week progression preview (builder-spec #1): return the whole programme's
  // per-week prescription matrix in one call, so the library preview + hub can show
  // how sets/reps change over the block without drilling into each week.
  async getProgramProgression(programId: number): Promise<any> {
    const [program] = await db.select().from(programs).where(eq(programs.id, programId));
    if (!program) return null;
    const totalWeeks = program.weeks || 1;
    const { maxWeek, authored } = await this.buildAuthoredWorkoutMap(programId);
    if (authored.size === 0) return { weeks: totalWeeks, sessions: [], phased: false, phases: [] };

    const positions = new Set<number>();
    for (const pm of authored.values()) for (const pos of pm.keys()) positions.add(pos);
    const sortedPos = Array.from(positions).sort((a, b) => a - b);

    const summarise = (sets: any[]): string => {
      const reps = (sets || [])
        .map((s: any) => (s && s.reps != null && String(s.reps) !== '') ? String(s.reps) : (s && s.duration ? String(s.duration) : ''))
        .filter((x: string) => x !== '');
      if (reps.length === 0) return '';
      const n = reps.length;
      const allSame = reps.every((r: string) => r === reps[0]);
      if (allSame) return `${n}×${reps[0]}`;
      // Sets that differ only in the number and share their wording, e.g.
      // "6 each side (hold 8 secs)" / "4 each side (hold 8 secs)": say the
      // wording once, "6/4/2 each side (hold 8 secs)".
      const parts = reps.map((r: string) => r.trim().match(/^(\d+(?:-\d+)?)(\s+\D.*)$/));
      if (parts.every((m) => m && m[2] === parts[0]![2])) {
        return `${parts.map((m) => m![1]).join('/')}${parts[0]![2]}`;
      }
      return reps.join('/');
    };

    // Resolve each position's per-week workout + exercise list once (reused for both views).
    const blockCache = new Map<number, any[]>();
    const exListFor = async (wo: any): Promise<any[]> => {
      let list = blockCache.get(wo.id);
      if (!list) {
        const blocks = await this.getProgrammeWorkoutBlocks(wo.id);
        list = [];
        for (const b of blocks) {
          if (b.section !== 'main') continue;
          for (const e of (b.exercises || [])) list.push({ name: e.exerciseName || e.name, reps: summarise(e.sets) });
        }
        blockCache.set(wo.id, list);
      }
      return list;
    };

    const posData: { pos: number; perWeekWo: any[]; perWeekEx: any[] }[] = [];
    for (const pos of sortedPos) {
      const perWeekWo: any[] = [];
      for (let w = 1; w <= totalWeeks; w++) {
        perWeekWo.push(this.resolveWorkoutsForWeekDay(authored, maxWeek, w, pos)[0] || null);
      }
      const perWeekEx: any[] = [];
      for (const wo of perWeekWo) perWeekEx.push(wo ? await exListFor(wo) : null);
      posData.push({ pos, perWeekWo, perWeekEx });
    }

    const sig = (list: any[] | null): string => list ? list.map((e: any) => e.name).join('|') : '';

    // Phased = the exercise SET (not just the reps) changes across weeks for any day slot.
    let phased = false;
    for (const pd of posData) {
      const sigs = pd.perWeekEx.filter(Boolean).map((l: any) => sig(l));
      if (new Set(sigs).size > 1) { phased = true; break; }
    }

    // Grid sessions (unchanged shape; used for non-phased programmes).
    const sessions: any[] = [];
    for (const pd of posData) {
      const firstWo = pd.perWeekWo.find(Boolean);
      if (!firstWo) continue;
      const canonical = pd.perWeekEx.find(Boolean) || [];
      const exercises = canonical.map((ex: any, i: number) => ({
        name: ex.name,
        repsByWeek: pd.perWeekEx.map((list: any) => (list && list[i]) ? list[i].reps : null),
      }));
      sessions.push({ day: pd.pos + 1, name: firstWo.name, exercises });
    }

    // Phase blocks: group consecutive weeks whose exercise set is identical.
    //
    // Built PER DAY SLOT. This used to pick ONE representative position - the
    // first with any workouts - and derive the whole programme's phases from it,
    // on the assumption that "all training days match within a week". Two things
    // broke when that assumption did not hold:
    //
    //   * A programme whose training days are DIFFERENT sessions showed only the
    //     first of them. Five scheduled days, one workout listed.
    //   * `phased` is detected by scanning EVERY position, while the
    //     representative was always the first. So a programme where day 1 never
    //     changes but day 4 progresses came back phased: true with exactly one
    //     phase block - detection and presentation disagreeing about which slot
    //     they were describing.
    const phasesForPosition = (pd: { pos: number; perWeekWo: any[]; perWeekEx: any[] }): any[] => {
      const out: any[] = [];
      let start = 1;
      for (let w = 2; w <= totalWeeks + 1; w++) {
        if (w > totalWeeks || sig(pd.perWeekEx[w - 1]) !== sig(pd.perWeekEx[start - 1])) {
          const end = w - 1;
          const wo = pd.perWeekWo[start - 1];
          const list = pd.perWeekEx[start - 1] || [];
          if (wo && list.length) {
            const weeks: number[] = [];
            for (let k = start; k <= end; k++) weeks.push(k);
            out.push({
              label: start === end ? `Week ${start}` : `Weeks ${start}\u2013${end}`,
              weeks,
              name: wo.name,
              workoutId: wo.id,
              // The cover. Absent before, which is why phased programmes fell
              // back to a placeholder icon while every other list showed art.
              imageUrl: wo.imageUrl ?? null,
              exercises: list.map((ex: any) => ({ name: ex.name, reps: ex.reps })),
            });
          }
          start = w;
        }
      }
      return out;
    };

    // One entry per training day that actually has workouts, each with its own
    // phases. `days` is the honest shape; `phases` below is kept so an older app
    // build still renders something rather than an empty Workouts section.
    const days: any[] = [];
    if (phased) {
      for (const pd of posData) {
        const ph = phasesForPosition(pd);
        if (ph.length) days.push({ day: pd.pos + 1, name: ph[0].name, phases: ph });
      }
    }
    const phases: any[] = days.length ? days[0].phases : [];

    return { weeks: totalWeeks, sessions, phased, phases, days };
  }

  async getProgrammeWorkoutTemplates(programId: number, weekNumber?: number): Promise<any[]> {
    const allWorkouts = await this.getProgrammeWorkouts(programId);
    // Per-week progression (builder-spec #1): when a week is given, scope templates to
    // that week's authored workouts so each week can be edited independently.
    const scopedWorkouts = (weekNumber && weekNumber > 0)
      ? allWorkouts.filter((w: any) => w.weekNumber === weekNumber)
      : allWorkouts;
    
    // Group by name
    const templateMap = new Map<string, any>();
    
    for (const workout of scopedWorkouts) {
      if (!templateMap.has(workout.name)) {
        templateMap.set(workout.name, {
          name: workout.name,
          canonicalWorkoutId: workout.id,
          allWorkoutIds: [workout.id],
          exerciseCount: workout.exerciseCount,
          instances: [{
            workoutId: workout.id,
            weekNumber: workout.weekNumber,
            dayNumber: workout.dayNumber,
          }],
        });
      } else {
        const template = templateMap.get(workout.name)!;
        template.allWorkoutIds.push(workout.id);
        template.instances.push({
          workoutId: workout.id,
          weekNumber: workout.weekNumber,
          dayNumber: workout.dayNumber,
        });
        // Use the max exercise count from any instance
        if (workout.exerciseCount > template.exerciseCount) {
          template.exerciseCount = workout.exerciseCount;
          template.canonicalWorkoutId = workout.id;
        }
      }
    }
    
    return Array.from(templateMap.values());
  }

  // Save blocks to ALL workouts with the same name in one transaction
  async batchUpdateAllSameNamedWorkouts(workoutId: number, programId: number, blocks: any[]): Promise<any[]> {
    // Get the source workout name
    const [sourceWorkout] = await db
      .select()
      .from(programmeWorkouts)
      .where(eq(programmeWorkouts.id, workoutId));
    
    if (!sourceWorkout) {
      throw new Error('Workout not found');
    }
    
    // Get all workouts in this programme with the same name
    const allWorkouts = await db
      .select({ workout: programmeWorkouts })
      .from(programmeWorkouts)
      .innerJoin(programDays, eq(programmeWorkouts.dayId, programDays.id))
      .innerJoin(programWeeks, eq(programDays.weekId, programWeeks.id))
      .where(eq(programWeeks.programId, programId));
    
    const sameNamedWorkouts = allWorkouts
      .filter(w => w.workout.name === sourceWorkout.name)
      .map(w => w.workout);
    
    let savedBlocks: any[] = [];
    
    // Process each workout and collect all operations
    for (const targetWorkout of sameNamedWorkouts) {
      // Delete existing blocks for this workout
      const existingBlocks = await db
        .select({ id: programmeWorkoutBlocks.id })
        .from(programmeWorkoutBlocks)
        .where(eq(programmeWorkoutBlocks.workoutId, targetWorkout.id));
      
      for (const existingBlock of existingBlocks) {
        await db.delete(programmeBlockExercises).where(eq(programmeBlockExercises.blockId, existingBlock.id));
      }
      await db.delete(programmeWorkoutBlocks).where(eq(programmeWorkoutBlocks.workoutId, targetWorkout.id));
      
      // Create new blocks
      const createdBlocks: any[] = [];
      for (const block of blocks) {
        const [createdBlock] = await db.insert(programmeWorkoutBlocks).values({
          workoutId: targetWorkout.id,
          blockType: block.blockType,
          section: block.section,
          position: block.position,
          rest: block.rest || 'No Rest',
          rounds: block.rounds,
          restAfterRound: block.restAfterRound,
        }).returning();
        
        const createdExercises: any[] = [];
        for (const exercise of block.exercises || []) {
          const [createdExercise] = await db.insert(programmeBlockExercises).values({
            blockId: createdBlock.id,
            exerciseLibraryId: exercise.exerciseLibraryId,
            position: exercise.position,
            sets: exercise.sets || [],
            durationType: exercise.durationType || 'text',
            tempo: exercise.tempo,
            load: exercise.load,
            notes: exercise.notes,
          }).returning();
          
          createdExercises.push({
            ...createdExercise,
            exerciseName: exercise.exerciseName,
            imageUrl: exercise.imageUrl,
          });
        }
        
        createdBlocks.push({
          ...createdBlock,
          exercises: createdExercises,
        });
      }
      
      // Return the blocks from the original workout
      if (targetWorkout.id === workoutId) {
        savedBlocks = createdBlocks;
      }
    }
    
    console.log(`Synced ${blocks.length} blocks to ${sameNamedWorkouts.length} workouts named "${sourceWorkout.name}"`);
    return savedBlocks;
  }

  // Schedule a workout for a future date
  async scheduleWorkout(userId: string, workoutId: number, workoutType: 'individual' | 'programme', workoutName: string, scheduledDate: Date): Promise<ScheduledWorkout> {
    const [scheduled] = await db
      .insert(scheduledWorkouts)
      .values({
        userId,
        workoutId,
        workoutType,
        workoutName,
        scheduledDate,
      })
      .returning();
    return scheduled;
  }

  // Get scheduled workouts for a user within a date range
  async getScheduledWorkouts(userId: string, fromDate?: Date, toDate?: Date): Promise<ScheduledWorkout[]> {
    const conditions = [eq(scheduledWorkouts.userId, userId)];
    if (fromDate && toDate) {
      conditions.push(gte(scheduledWorkouts.scheduledDate, fromDate));
      conditions.push(lte(scheduledWorkouts.scheduledDate, toDate));
    }
    return await db.select().from(scheduledWorkouts)
      .where(and(...conditions))
      .orderBy(asc(scheduledWorkouts.scheduledDate));
  }

  // Get scheduled workouts for a specific date
  async getScheduledWorkoutsForDate(userId: string, date: Date): Promise<ScheduledWorkout[]> {
    // Normalize to UTC midnight to handle timezones properly
    const targetDate = new Date(date);
    targetDate.setUTCHours(0, 0, 0, 0);
    
    const dayStart = targetDate;
    const dayEnd = new Date(targetDate);
    dayEnd.setUTCDate(dayEnd.getUTCDate() + 1);
    
    return await db
      .select()
      .from(scheduledWorkouts)
      .where(
        and(
          eq(scheduledWorkouts.userId, userId),
          gte(scheduledWorkouts.scheduledDate, dayStart),
          lt(scheduledWorkouts.scheduledDate, dayEnd)
        )
      );
  }

  // Get scheduled workouts within a date range
  async getScheduledWorkoutsInRange(userId: string, startDate: Date, endDate: Date): Promise<ScheduledWorkout[]> {
    const start = new Date(startDate);
    start.setUTCHours(0, 0, 0, 0);
    
    const end = new Date(endDate);
    end.setUTCHours(23, 59, 59, 999);
    
    return await db
      .select()
      .from(scheduledWorkouts)
      .where(
        and(
          eq(scheduledWorkouts.userId, userId),
          gte(scheduledWorkouts.scheduledDate, start),
          lte(scheduledWorkouts.scheduledDate, end)
        )
      );
  }

  // Get programme workouts within a date range - unified method for all calendar views
  // This queries actual multi-week enrollment data and handles date overrides
  async getProgrammeWorkoutsInRange(userId: string, startDate: Date, endDate: Date): Promise<any[]> {
    // Get user's active and scheduled enrollments
    const enrollments = await db
      .select()
      .from(userProgramEnrollments)
      .where(
        and(
          eq(userProgramEnrollments.userId, userId),
          inArray(userProgramEnrollments.status, ['active', 'scheduled'])
        )
      );
    
    if (enrollments.length === 0) return [];
    
    const results: any[] = [];
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    
    for (const enrollment of enrollments) {
      if (!enrollment.startDate) continue;
      
      const enrollmentStart = new Date(enrollment.startDate);
      
      // Get program details
      const [program] = await db
        .select({ weeks: programs.weeks, name: programs.title })
        .from(programs)
        .where(eq(programs.id, enrollment.programId));
      
      if (!program) continue;
      
      // Get ALL enrollment workouts for this enrollment (all weeks)
      const workouts = await db
        .select()
        .from(enrollmentWorkouts)
        .where(eq(enrollmentWorkouts.enrollmentId, enrollment.id));
      
      // Process each workout and calculate its date
      for (const workout of workouts) {
        if (!workout.dayNumber || !workout.weekNumber) continue;
        
        // Use scheduledDateOverride if present, otherwise calculate from week/day
        let workoutDate: Date;
        if (workout.scheduledDateOverride) {
          workoutDate = new Date(workout.scheduledDateOverride);
        } else {
          const dayOffset = (workout.weekNumber - 1) * 7 + (workout.dayNumber - 1);
          workoutDate = new Date(enrollmentStart);
          workoutDate.setDate(workoutDate.getDate() + dayOffset);
        }
        
        workoutDate.setHours(0, 0, 0, 0);
        
        if (workoutDate >= start && workoutDate <= end) {
          results.push({
            id: workout.id,
            enrollmentId: enrollment.id,
            enrollmentWorkoutId: workout.id,
            scheduledDate: workoutDate.toISOString(),
            workoutName: workout.name,
            workoutType: 'programme',
            isProgrammeWorkout: true,
            programName: program.name,
            week: workout.weekNumber,
            day: workout.dayNumber,
            category: workout.category,
            difficulty: workout.difficulty,
            duration: workout.duration,
          });
        }
      }
      
      // Also include extra sessions
      const extraSessions = await db
        .select()
        .from(userExtraWorkoutSessions)
        .where(
          and(
            eq(userExtraWorkoutSessions.enrollmentId, enrollment.id),
            gte(userExtraWorkoutSessions.scheduledDate, start),
            lte(userExtraWorkoutSessions.scheduledDate, end)
          )
        );
      
      for (const extra of extraSessions) {
        // Find the corresponding workout to get its name
        const [templateWorkout] = await db
          .select()
          .from(enrollmentWorkouts)
          .where(
            and(
              eq(enrollmentWorkouts.enrollmentId, enrollment.id),
              eq(enrollmentWorkouts.dayNumber, extra.dayPosition),
              eq(enrollmentWorkouts.weekNumber, 1)
            )
          )
          .limit(1);
        
        results.push({
          id: `extra-${extra.id}`,
          enrollmentId: enrollment.id,
          extraSessionId: extra.id,
          scheduledDate: extra.scheduledDate.toISOString(),
          workoutName: templateWorkout?.name || 'Extra Session',
          workoutType: 'programme',
          isProgrammeWorkout: true,
          isExtraSession: true,
          programName: program.name,
          week: null,
          day: extra.dayPosition,
        });
      }
    }
    
    return results;
  }

  // Move a scheduled workout to a different date (calendar override only - does not affect programme template)
  async moveScheduledWorkout(userId: string, scheduledWorkoutId: number, newDate: Date): Promise<ScheduledWorkout | null> {
    // First verify the workout belongs to this user
    const [existing] = await db
      .select()
      .from(scheduledWorkouts)
      .where(
        and(
          eq(scheduledWorkouts.id, scheduledWorkoutId),
          eq(scheduledWorkouts.userId, userId)
        )
      );
    
    if (!existing) return null;
    
    // Update the scheduled date
    const [updated] = await db
      .update(scheduledWorkouts)
      .set({ scheduledDate: newDate })
      .where(eq(scheduledWorkouts.id, scheduledWorkoutId))
      .returning();
    
    return updated;
  }
  
  // Move an enrollment workout to a different date (individual workout move - only affects this specific week)
  async moveEnrollmentWorkout(userId: string, enrollmentWorkoutId: number, newDate: Date): Promise<any | null> {
    // First verify the enrollment workout belongs to this user
    const [enrollmentWorkout] = await db
      .select({
        id: enrollmentWorkouts.id,
        enrollmentId: enrollmentWorkouts.enrollmentId,
        name: enrollmentWorkouts.name,
        weekNumber: enrollmentWorkouts.weekNumber,
        dayNumber: enrollmentWorkouts.dayNumber,
      })
      .from(enrollmentWorkouts)
      .where(eq(enrollmentWorkouts.id, enrollmentWorkoutId));
    
    if (!enrollmentWorkout) return null;
    
    // Verify the enrollment belongs to this user
    const [enrollment] = await db
      .select()
      .from(userProgramEnrollments)
      .where(
        and(
          eq(userProgramEnrollments.id, enrollmentWorkout.enrollmentId),
          eq(userProgramEnrollments.userId, userId)
        )
      );
    
    if (!enrollment) return null;
    
    // Update only the scheduledDateOverride - this moves just this specific workout instance
    const [updated] = await db
      .update(enrollmentWorkouts)
      .set({ scheduledDateOverride: newDate })
      .where(eq(enrollmentWorkouts.id, enrollmentWorkoutId))
      .returning();
    
    return updated;
  }
  
  // Clear the date override for an enrollment workout (revert to original schedule)
  async revertEnrollmentWorkoutMove(userId: string, enrollmentWorkoutId: number): Promise<any | null> {
    const [enrollmentWorkout] = await db
      .select({
        id: enrollmentWorkouts.id,
        enrollmentId: enrollmentWorkouts.enrollmentId,
      })
      .from(enrollmentWorkouts)
      .where(eq(enrollmentWorkouts.id, enrollmentWorkoutId));
    
    if (!enrollmentWorkout) return null;
    
    const [enrollment] = await db
      .select()
      .from(userProgramEnrollments)
      .where(
        and(
          eq(userProgramEnrollments.id, enrollmentWorkout.enrollmentId),
          eq(userProgramEnrollments.userId, userId)
        )
      );
    
    if (!enrollment) return null;
    
    const [updated] = await db
      .update(enrollmentWorkouts)
      .set({ scheduledDateOverride: null })
      .where(eq(enrollmentWorkouts.id, enrollmentWorkoutId))
      .returning();
    
    return updated;
  }

  // Delete a scheduled workout
  async deleteScheduledWorkout(userId: string, scheduledWorkoutId: number): Promise<void> {
    await db
      .delete(scheduledWorkouts)
      .where(
        and(
          eq(scheduledWorkouts.id, scheduledWorkoutId),
          eq(scheduledWorkouts.userId, userId)
        )
      );
  }

  // ============================================
  // Workout Block Operations (superset, triset, circuit)
  // ============================================

  async createWorkoutBlock(block: InsertWorkoutBlock): Promise<WorkoutBlock> {
    const [created] = await db.insert(workoutBlocks).values(block).returning();
    return created;
  }

  async getWorkoutBlocks(workoutId: number): Promise<WorkoutBlock[]> {
    return await db
      .select()
      .from(workoutBlocks)
      .where(eq(workoutBlocks.workoutId, workoutId))
      .orderBy(asc(workoutBlocks.position));
  }

  async updateWorkoutBlock(id: number, block: Partial<InsertWorkoutBlock>): Promise<WorkoutBlock> {
    const [updated] = await db
      .update(workoutBlocks)
      .set(block)
      .where(eq(workoutBlocks.id, id))
      .returning();
    return updated;
  }

  async deleteWorkoutBlock(id: number): Promise<void> {
    await db.delete(workoutBlocks).where(eq(workoutBlocks.id, id));
  }

  async deleteWorkoutBlocksByWorkoutId(workoutId: number): Promise<void> {
    await db.delete(workoutBlocks).where(eq(workoutBlocks.workoutId, workoutId));
  }

  // Programme workout block methods - uses ONLY block-based tables (legacy removed)
  /**
   * Batch version of the primary path of getProgrammeWorkoutBlocks: blocks and
   * exercises for MANY programme workouts in two queries rather than one per
   * workout plus one per block. Returns a map of workoutId -> blocks[], each
   * block carrying its exercises in the same shape and order as the
   * per-workout function. No same-name sibling fallback here — callers that
   * need it (getEnrolledProgramDetailsFromTemplate) resolve it in memory from
   * this map, since they already hold every workout in the programme.
   */
  async getProgrammeWorkoutBlocksBatch(workoutIds: number[]): Promise<Map<number, any[]>> {
    const result = new Map<number, any[]>();
    if (workoutIds.length === 0) return result;

    const blocks = await db
      .select()
      .from(programmeWorkoutBlocks)
      .where(inArray(programmeWorkoutBlocks.workoutId, workoutIds))
      .orderBy(asc(programmeWorkoutBlocks.position));

    for (const id of workoutIds) result.set(id, []);
    if (blocks.length === 0) return result;

    const exercises = await db
      .select({
        id: programmeBlockExercises.id,
        blockId: programmeBlockExercises.blockId,
        exerciseLibraryId: programmeBlockExercises.exerciseLibraryId,
        position: programmeBlockExercises.position,
        sets: programmeBlockExercises.sets,
        durationType: programmeBlockExercises.durationType,
        tempo: programmeBlockExercises.tempo,
        load: programmeBlockExercises.load,
        notes: programmeBlockExercises.notes,
        exerciseName: exerciseLibrary.name,
        imageUrl: exerciseLibrary.imageUrl,
        muxPlaybackId: exerciseLibrary.muxPlaybackId,
        equipment: exerciseLibrary.equipment,
      })
      .from(programmeBlockExercises)
      .leftJoin(exerciseLibrary, eq(programmeBlockExercises.exerciseLibraryId, exerciseLibrary.id))
      .where(inArray(programmeBlockExercises.blockId, blocks.map(b => b.id)))
      .orderBy(asc(programmeBlockExercises.position));

    const exercisesByBlock = new Map<number, any[]>();
    for (const ex of exercises) {
      const list = exercisesByBlock.get(ex.blockId);
      if (list) list.push(ex);
      else exercisesByBlock.set(ex.blockId, [ex]);
    }

    for (const block of blocks) {
      const list = result.get(block.workoutId);
      if (list) list.push({ ...block, exercises: exercisesByBlock.get(block.id) || [] });
    }

    return result;
  }

  // Onboarding recommender enrichment. For a set of programme ids, derive each
  // programme's equipment / movement-pattern / difficulty-level fingerprint from
  // the exercise-library entries used across its workouts. Done as a fixed
  // handful of inArray queries (weeks -> days -> workouts -> blocks -> block
  // exercises joined to the library), regardless of library size. This replaces
  // a per-exercise getExerciseById fan-out that issued thousands of DB
  // round-trips and made the first (cold) onboarding request slow enough to
  // hang the app. Returns a map with an empty fingerprint for every requested
  // id, so callers can look up any programme without null checks.
  async getProgramEnrichmentByProgramIds(
    programIds: number[]
  ): Promise<Map<number, { requiredEquipment: string[]; exerciseMovementPatterns: string[]; exerciseLevels: string[] }>> {
    const result = new Map<number, { requiredEquipment: string[]; exerciseMovementPatterns: string[]; exerciseLevels: string[] }>();
    for (const id of programIds) result.set(id, { requiredEquipment: [], exerciseMovementPatterns: [], exerciseLevels: [] });
    if (programIds.length === 0) return result;

    // 1. weeks -> programme
    const weeks = await db
      .select({ id: programWeeks.id, programId: programWeeks.programId })
      .from(programWeeks)
      .where(inArray(programWeeks.programId, programIds));
    if (weeks.length === 0) return result;
    const weekToProgram = new Map<number, number>();
    for (const w of weeks) weekToProgram.set(w.id, w.programId);

    // 2. days -> programme
    const days = await db
      .select({ id: programDays.id, weekId: programDays.weekId })
      .from(programDays)
      .where(inArray(programDays.weekId, weeks.map(w => w.id)));
    if (days.length === 0) return result;
    const dayToProgram = new Map<number, number>();
    for (const d of days) {
      const p = weekToProgram.get(d.weekId);
      if (p !== undefined) dayToProgram.set(d.id, p);
    }

    // 3. workouts -> programme
    const workoutRows = await db
      .select({ id: programmeWorkouts.id, dayId: programmeWorkouts.dayId })
      .from(programmeWorkouts)
      .where(inArray(programmeWorkouts.dayId, days.map(d => d.id)));
    if (workoutRows.length === 0) return result;
    const workoutToProgram = new Map<number, number>();
    for (const wk of workoutRows) {
      const p = dayToProgram.get(wk.dayId);
      if (p !== undefined) workoutToProgram.set(wk.id, p);
    }

    // 4. blocks -> programme
    const blockRows = await db
      .select({ id: programmeWorkoutBlocks.id, workoutId: programmeWorkoutBlocks.workoutId })
      .from(programmeWorkoutBlocks)
      .where(inArray(programmeWorkoutBlocks.workoutId, workoutRows.map(w => w.id)));
    if (blockRows.length === 0) return result;
    const blockToProgram = new Map<number, number>();
    for (const b of blockRows) {
      const p = workoutToProgram.get(b.workoutId);
      if (p !== undefined) blockToProgram.set(b.id, p);
    }

    // 5. block exercises joined to the library -> equipment / movement / level
    const exRows = await db
      .select({
        blockId: programmeBlockExercises.blockId,
        equipment: exerciseLibrary.equipment,
        movement: exerciseLibrary.movement,
        level: exerciseLibrary.level,
      })
      .from(programmeBlockExercises)
      .leftJoin(exerciseLibrary, eq(programmeBlockExercises.exerciseLibraryId, exerciseLibrary.id))
      .where(inArray(programmeBlockExercises.blockId, blockRows.map(b => b.id)));

    const sets = new Map<number, { equipment: Set<string>; movement: Set<string>; level: Set<string> }>();
    for (const id of programIds) sets.set(id, { equipment: new Set<string>(), movement: new Set<string>(), level: new Set<string>() });
    for (const row of exRows) {
      const programId = blockToProgram.get(row.blockId);
      if (programId === undefined) continue;
      const bucket = sets.get(programId);
      if (!bucket) continue;
      if (Array.isArray(row.equipment)) for (const e of row.equipment) if (e) bucket.equipment.add(e);
      if (Array.isArray(row.movement)) for (const m of row.movement) if (m) bucket.movement.add(m);
      if (row.level) bucket.level.add(row.level);
    }
    for (const [programId, bucket] of sets) {
      result.set(programId, {
        requiredEquipment: Array.from(bucket.equipment),
        exerciseMovementPatterns: Array.from(bucket.movement),
        exerciseLevels: Array.from(bucket.level),
      });
    }
    return result;
  }

  async getProgrammeWorkoutBlocks(workoutId: number): Promise<any[]> {
    // Helper function to get blocks with exercises for a workout
    const getBlocksWithExercises = async (wId: number) => {
      const blocks = await db
        .select()
        .from(programmeWorkoutBlocks)
        .where(eq(programmeWorkoutBlocks.workoutId, wId))
        .orderBy(asc(programmeWorkoutBlocks.position));
      
      if (blocks.length === 0) return [];
      
      const blocksWithExercises = await Promise.all(
        blocks.map(async (block) => {
          const exercises = await db
            .select({
              id: programmeBlockExercises.id,
              blockId: programmeBlockExercises.blockId,
              exerciseLibraryId: programmeBlockExercises.exerciseLibraryId,
              position: programmeBlockExercises.position,
              sets: programmeBlockExercises.sets,
              durationType: programmeBlockExercises.durationType,
              tempo: programmeBlockExercises.tempo,
              load: programmeBlockExercises.load,
              notes: programmeBlockExercises.notes,
              exerciseName: exerciseLibrary.name,
              imageUrl: exerciseLibrary.imageUrl,
              muxPlaybackId: exerciseLibrary.muxPlaybackId,
              equipment: exerciseLibrary.equipment,
            })
            .from(programmeBlockExercises)
            .leftJoin(exerciseLibrary, eq(programmeBlockExercises.exerciseLibraryId, exerciseLibrary.id))
            .where(eq(programmeBlockExercises.blockId, block.id))
            .orderBy(asc(programmeBlockExercises.position));
          
          return { ...block, exercises };
        })
      );
      
      return blocksWithExercises;
    };
    
    // First try this specific workout instance
    let blocksWithExercises = await getBlocksWithExercises(workoutId);
    const hasExercises = blocksWithExercises.some(b => b.exercises.length > 0);
    
    if (hasExercises) {
      return blocksWithExercises;
    }
    
    // If this instance has no exercises, look for blocks in other workouts with the same template name
    const workout = await db.select().from(programmeWorkouts).where(eq(programmeWorkouts.id, workoutId)).limit(1);
    if (workout.length === 0) return [];
    
    const workoutName = workout[0].name;
    const day = await db.select().from(programDays).where(eq(programDays.id, workout[0].dayId)).limit(1);
    if (day.length === 0) return [];
    
    const week = await db.select().from(programWeeks).where(eq(programWeeks.id, day[0].weekId)).limit(1);
    if (week.length === 0) return [];
    
    // Skip the sibling-name fallback for user-created programmes. The fallback is a
    // template-mirroring feature for admin programmes where the same workout name is
    // intentionally reused across all weeks. User-created programmes explicitly populate
    // every week via mobile/web's per-week save loop, so name collisions across weeks
    // would cause cross-day data bleed (one day's blocks rendering on a sibling's empty day).
    const parentProgram = await db.select({ sourceType: programs.sourceType })
      .from(programs)
      .where(eq(programs.id, week[0].programId))
      .limit(1);
    if (parentProgram.length > 0 && parentProgram[0].sourceType === 'user_created') {
      return [];
    }
    
    // Find all workouts with the same name in this program
    const allWorkoutsWithName = await db
      .select({ id: programmeWorkouts.id })
      .from(programmeWorkouts)
      .innerJoin(programDays, eq(programmeWorkouts.dayId, programDays.id))
      .innerJoin(programWeeks, eq(programDays.weekId, programWeeks.id))
      .where(and(
        eq(programWeeks.programId, week[0].programId),
        eq(programmeWorkouts.name, workoutName)
      ));
    
    // Look for block exercises in any sibling workout
    for (const w of allWorkoutsWithName) {
      if (w.id === workoutId) continue; // Skip current workout, already checked
      
      const siblingBlocks = await getBlocksWithExercises(w.id);
      const siblingHasExercises = siblingBlocks.some(b => b.exercises.length > 0);
      
      if (siblingHasExercises) {
        return siblingBlocks;
      }
    }
    
    return [];
  }

  // Get active substitution mappings for an enrollment (for applying at read-time)
  // Aggregates all accepted modifications, using the most recent substitution per exercise instance
  async getActiveSubstitutionMappings(enrollmentId: number): Promise<Map<number, {substitutedExerciseId: number, exerciseName: string, imageUrl: string | null, muxPlaybackId: string | null, trainInstead?: boolean}>> {
    // Get all active (non-archived) accepted modification records for this enrollment
    // Records with clearedAt set are considered archived/historical
    const acceptedRecords = await db
      .select({ id: programmeModificationRecords.id })
      .from(programmeModificationRecords)
      .where(and(
        eq(programmeModificationRecords.mainProgrammeEnrollmentId, enrollmentId),
        eq(programmeModificationRecords.status, 'accepted'),
        isNull(programmeModificationRecords.clearedAt) // Only active records
      ));
    
    if (acceptedRecords.length === 0) {
      return new Map();
    }
    
    const recordIds = acceptedRecords.map(r => r.id);
    
    // Get all substitution mappings for all accepted records (exclude restored ones)
    // Order by createdAt desc so we can use the most recent per exercise instance
    const mappings = await db
      .select({
        exerciseInstanceId: exerciseSubstitutionMappings.exerciseInstanceId,
        substitutedExerciseId: exerciseSubstitutionMappings.substitutedExerciseId,
        // 'train_instead' on a swap made from the "train this instead" lists (trainInstead.ts).
        mark: exerciseSubstitutionMappings.reductionTier,
        createdAt: exerciseSubstitutionMappings.createdAt,
        exerciseName: exerciseLibrary.name,
        imageUrl: exerciseLibrary.imageUrl,
        muxPlaybackId: exerciseLibrary.muxPlaybackId,
      })
      .from(exerciseSubstitutionMappings)
      .leftJoin(exerciseLibrary, eq(exerciseSubstitutionMappings.substitutedExerciseId, exerciseLibrary.id))
      .where(and(
        inArray(exerciseSubstitutionMappings.modificationRecordId, recordIds),
        eq(exerciseSubstitutionMappings.isRestored, false), // Exclude restored substitutions
        // Swaps only. A reduction shares this table but leaves the exercise
        // alone, and every caller here is asking "which exercise is in this
        // slot?" — including a reduce row would answer that with null and the
        // slot would silently vanish from the preview. Reductions come from
        // getActiveVolumeReductions instead.
        eq(exerciseSubstitutionMappings.action, 'swap')
      ))
      .orderBy(desc(exerciseSubstitutionMappings.createdAt));
    
    // Use Map to keep only the most recent substitution per exercise instance
    const result = new Map<number, {substitutedExerciseId: number, exerciseName: string, imageUrl: string | null, muxPlaybackId: string | null, trainInstead?: boolean}>();
    for (const m of mappings) {
      // substituted_exercise_id is nullable now that reductions share this table.
      // The query above is already filtered to swaps, so this is belt and braces.
      if (m.substitutedExerciseId == null) continue;
      // Only set if not already in map (first occurrence is most recent due to desc ordering)
      if (!result.has(m.exerciseInstanceId)) {
        result.set(m.exerciseInstanceId, {
          substitutedExerciseId: m.substitutedExerciseId,
          exerciseName: m.exerciseName || '',
          imageUrl: m.imageUrl,
          muxPlaybackId: m.muxPlaybackId,
          trainInstead: isTrainInsteadMark(m.mark),
        });
      }
    }
    return result;
  }

  /**
   * Active volume reductions for an enrollment, keyed by slot.
   *
   * Deliberately a read-time overlay, exactly like a substitution. The older
   * `applyAcceptedModifications` wrote reduced sets straight onto
   * `programme_block_exercises` — the SHARED programme template — so one user's
   * sore shoulder would have rewritten the programme for everyone on it, with no
   * original kept to undo it. Nothing calls that code, which is the only reason
   * it never did any damage.
   */
  async getActiveVolumeReductions(enrollmentId: number): Promise<Map<number, {
    reducedSets: any; originalSets: any; tier: string | null; reason: string | null;
  }>> {
    const acceptedRecords = await db
      .select({ id: programmeModificationRecords.id })
      .from(programmeModificationRecords)
      .where(and(
        eq(programmeModificationRecords.mainProgrammeEnrollmentId, enrollmentId),
        eq(programmeModificationRecords.status, 'accepted'),
        isNull(programmeModificationRecords.clearedAt)
      ));

    if (acceptedRecords.length === 0) return new Map();

    const mappings = await db
      .select({
        exerciseInstanceId: exerciseSubstitutionMappings.exerciseInstanceId,
        reducedSets: exerciseSubstitutionMappings.reducedSets,
        originalSets: exerciseSubstitutionMappings.originalSets,
        tier: exerciseSubstitutionMappings.reductionTier,
        reason: exerciseSubstitutionMappings.flaggingReason,
      })
      .from(exerciseSubstitutionMappings)
      .where(and(
        inArray(exerciseSubstitutionMappings.modificationRecordId, acceptedRecords.map(r => r.id)),
        eq(exerciseSubstitutionMappings.isRestored, false),
        eq(exerciseSubstitutionMappings.action, 'reduce')
      ))
      .orderBy(desc(exerciseSubstitutionMappings.createdAt));

    const result = new Map<number, { reducedSets: any; originalSets: any; tier: string | null; reason: string | null }>();
    for (const m of mappings) {
      // Most recent wins, same as substitutions.
      if (!result.has(m.exerciseInstanceId) && Array.isArray(m.reducedSets)) {
        result.set(m.exerciseInstanceId, {
          reducedSets: m.reducedSets,
          originalSets: m.originalSets,
          tier: m.tier,
          reason: m.reason,
        });
      }
    }
    return result;
  }

  /**
   * Slots the athlete chose to rest after an assessment: the movement is
   * stopped and nothing replaces it. Hidden from workouts until restored.
   */
  async getActiveRestedSlots(enrollmentId: number): Promise<Set<number>> {
    const acceptedRecords = await db
      .select({ id: programmeModificationRecords.id })
      .from(programmeModificationRecords)
      .where(and(
        eq(programmeModificationRecords.mainProgrammeEnrollmentId, enrollmentId),
        eq(programmeModificationRecords.status, 'accepted'),
        isNull(programmeModificationRecords.clearedAt)
      ));
    if (acceptedRecords.length === 0) return new Set();

    const rows = await db
      .select({ exerciseInstanceId: exerciseSubstitutionMappings.exerciseInstanceId })
      .from(exerciseSubstitutionMappings)
      .where(and(
        inArray(exerciseSubstitutionMappings.modificationRecordId, acceptedRecords.map(r => r.id)),
        eq(exerciseSubstitutionMappings.isRestored, false),
        eq(exerciseSubstitutionMappings.action, 'rest')
      ));
    return new Set(rows.map(r => r.exerciseInstanceId));
  }

  // Step 5: Get restorable substitutions for a user based on body area
  // Returns substitutions that were applied due to a body map outcome for this body area
  // and are not yet restored
  async getRestorableSubstitutions(userId: string, bodyAreaName: string): Promise<{
    modificationRecordId: number;
    matchedOutcomeId: number;
    substitutions: Array<{
      id: number;
      exerciseInstanceId: number;
      originalExerciseId: number;
      originalExerciseName: string;
      originalImageUrl: string | null;
      substitutedExerciseId: number | null; // null for a reduction - same exercise
      substitutedExerciseName: string;
      substitutedImageUrl: string | null;
      workoutName: string;
      action: 'swap' | 'reduce' | 'rest';
      /** For a reduction: "3×7 → 4×10", i.e. what restoring puts back. */
      changeSummary: string | null;
    }>;
  } | null> {
    // Find body area by name
    const [area] = await db.select().from(bodyMapAreas).where(eq(bodyMapAreas.name, bodyAreaName)).limit(1);
    if (!area) return null;

    // Find outcomes for this body area that have programme impact
    const areaOutcomes = await db.select({ id: bodyMapOutcomes.id })
      .from(bodyMapOutcomes)
      .where(eq(bodyMapOutcomes.bodyAreaId, area.id));
    
    if (areaOutcomes.length === 0) return null;
    const outcomeIds = areaOutcomes.map(o => o.id);

    // Find the user's active programme enrollment
    const enrollments = await this.getUserEnrolledPrograms(userId);
    const mainEnrollment = enrollments.find(e => e.programType === 'main' && e.status === 'active');
    if (!mainEnrollment) return null;

    // Find accepted modification records for this user/enrollment that match these outcomes
    // and are not yet cleared
    const records = await db.select()
      .from(programmeModificationRecords)
      .where(and(
        eq(programmeModificationRecords.userId, userId),
        eq(programmeModificationRecords.mainProgrammeEnrollmentId, mainEnrollment.id),
        eq(programmeModificationRecords.status, 'accepted'),
        inArray(programmeModificationRecords.matchedOutcomeId, outcomeIds),
        isNull(programmeModificationRecords.clearedAt) // Not yet cleared
      ))
      .orderBy(desc(programmeModificationRecords.createdAt))
      .limit(1);

    if (records.length === 0) return null;
    const record = records[0];

    // Get non-restored substitution mappings for this modification record, in
    // EVERY week. This used to keep week 1 only. A programme with its own
    // workouts in each week has its own changes in each week, so the member
    // was shown (and could restore) week 1 alone: the later weeks stayed
    // paused, the record never closed, and the recovery exercises stayed in.
    // The app groups the rows by exercise and restores every row in a group.
    const originalExerciseAlias = aliasedTable(exerciseLibrary, 'original_exercise');
    const substitutedExerciseAlias = aliasedTable(exerciseLibrary, 'substituted_exercise');
    
    const mappingRows = await db
      .select({
        id: exerciseSubstitutionMappings.id,
        exerciseInstanceId: exerciseSubstitutionMappings.exerciseInstanceId,
        originalExerciseId: exerciseSubstitutionMappings.originalExerciseId,
        originalExerciseName: originalExerciseAlias.name,
        originalImageUrl: originalExerciseAlias.imageUrl,
        originalMuxPlaybackId: originalExerciseAlias.muxPlaybackId,
        substitutedExerciseId: exerciseSubstitutionMappings.substitutedExerciseId,
        substitutedExerciseName: substitutedExerciseAlias.name,
        substitutedImageUrl: substitutedExerciseAlias.imageUrl,
        substitutedMuxPlaybackId: substitutedExerciseAlias.muxPlaybackId,
        workoutId: exerciseSubstitutionMappings.workoutId,
        workoutName: enrollmentWorkouts.name,
        action: exerciseSubstitutionMappings.action,
        reducedSets: exerciseSubstitutionMappings.reducedSets,
        originalSets: exerciseSubstitutionMappings.originalSets,
      })
      .from(exerciseSubstitutionMappings)
      .innerJoin(enrollmentWorkouts, and(
        eq(exerciseSubstitutionMappings.workoutId, enrollmentWorkouts.templateWorkoutId),
        eq(enrollmentWorkouts.enrollmentId, mainEnrollment.id),
      ))
      .leftJoin(originalExerciseAlias, eq(exerciseSubstitutionMappings.originalExerciseId, originalExerciseAlias.id))
      .leftJoin(substitutedExerciseAlias, eq(exerciseSubstitutionMappings.substitutedExerciseId, substitutedExerciseAlias.id))
      .where(and(
        eq(exerciseSubstitutionMappings.modificationRecordId, record.id),
        eq(exerciseSubstitutionMappings.isRestored, false)
      ))
      .orderBy(enrollmentWorkouts.weekNumber, enrollmentWorkouts.dayNumber, exerciseSubstitutionMappings.id);

    // One row per change. A workout that several weeks share would otherwise
    // repeat the same change once per week.
    const seenMappingIds = new Set<number>();
    const mappings = mappingRows.filter((m) => {
      if (seenMappingIds.has(m.id)) return false;
      seenMappingIds.add(m.id);
      return true;
    });

    if (mappings.length === 0) return null;

    // Helper to get thumbnail URL - prefer imageUrl, fallback to Mux thumbnail
    const getThumbnailUrl = (imageUrl: string | null, muxPlaybackId: string | null): string | null => {
      if (imageUrl) return imageUrl;
      if (muxPlaybackId) return `https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?width=200&height=200&fit_mode=smartcrop`;
      return null;
    };

    return {
      modificationRecordId: record.id,
      matchedOutcomeId: record.matchedOutcomeId,
      substitutions: mappings.map(m => ({
        id: m.id,
        exerciseInstanceId: m.exerciseInstanceId,
        originalExerciseId: m.originalExerciseId,
        originalExerciseName: m.originalExerciseName || 'Unknown',
        originalImageUrl: getThumbnailUrl(m.originalImageUrl, m.originalMuxPlaybackId),
        substitutedExerciseId: m.substitutedExerciseId,
        // A reduction keeps the exercise, so the "after" side is the same
        // movement — showing "Unknown" there would be nonsense.
        substitutedExerciseName: m.action === 'reduce' ? (m.originalExerciseName || 'Unknown')
          : m.action === 'rest' ? 'Rested'
          : (m.substitutedExerciseName || 'Unknown'),
        substitutedImageUrl: (m.action === 'reduce' || m.action === 'rest')
          ? getThumbnailUrl(m.originalImageUrl, m.originalMuxPlaybackId)
          : getThumbnailUrl(m.substitutedImageUrl, m.substitutedMuxPlaybackId),
        workoutName: m.workoutName || 'Unknown Workout',
        action: (m.action === 'reduce' ? 'reduce' : m.action === 'rest' ? 'rest' : 'swap') as 'swap' | 'reduce' | 'rest',
        changeSummary: m.action === 'reduce'
          ? `${describeSets(m.reducedSets)} → ${describeSets(m.originalSets)}`
          : m.action === 'rest' ? 'Back in the programme' : null,
      })),
    };
  }

  // Step 5: Restore substitutions by marking them as restored (supports selective restore)
  async restoreSubstitutionsByOutcome(
    userId: string, 
    matchedOutcomeId: number, 
    bodyMapLogId: number,
    mappingIdsToRestore?: number[],
    modificationRecordId?: number
  ): Promise<{ restoredCount: number; keptCount: number }> {
    console.log('restoreSubstitutionsByOutcome called:', { userId, matchedOutcomeId, bodyMapLogId, mappingIdsToRestore, modificationRecordId });
    
    // Find the user's active programme enrollment
    const enrollments = await this.getUserEnrolledPrograms(userId);
    const mainEnrollment = enrollments.find(e => e.programType === 'main' && e.status === 'active');
    if (!mainEnrollment) {
      console.log('No active main enrollment found');
      return { restoredCount: 0, keptCount: 0 };
    }

    let record;
    
    // If modificationRecordId is provided, use it directly (more reliable)
    if (modificationRecordId) {
      const [directRecord] = await db.select()
        .from(programmeModificationRecords)
        .where(and(
          eq(programmeModificationRecords.id, modificationRecordId),
          eq(programmeModificationRecords.userId, userId),
          eq(programmeModificationRecords.status, 'accepted')
        ))
        .limit(1);
      record = directRecord;
      console.log('Using direct record ID:', modificationRecordId, 'found:', !!record);
    }
    
    // Fallback to finding by outcome ID
    if (!record) {
      const records = await db.select()
        .from(programmeModificationRecords)
        .where(and(
          eq(programmeModificationRecords.userId, userId),
          eq(programmeModificationRecords.mainProgrammeEnrollmentId, mainEnrollment.id),
          eq(programmeModificationRecords.matchedOutcomeId, matchedOutcomeId),
          eq(programmeModificationRecords.status, 'accepted')
        ))
        .orderBy(desc(programmeModificationRecords.createdAt))
        .limit(1);

      if (records.length === 0) {
        console.log('No modification records found');
        return { restoredCount: 0, keptCount: 0 };
      }
      record = records[0];
    }
    
    console.log('Using record:', record.id, 'cleared:', record.clearedAt);

    // Get all non-restored mappings for this record
    const allMappings = await db.select({ id: exerciseSubstitutionMappings.id })
      .from(exerciseSubstitutionMappings)
      .where(and(
        eq(exerciseSubstitutionMappings.modificationRecordId, record.id),
        eq(exerciseSubstitutionMappings.isRestored, false)
      ));
    console.log('All non-restored mappings for record:', allMappings.map(m => m.id));

    let restoredCount = 0;
    let keptCount = 0;

    if (mappingIdsToRestore && mappingIdsToRestore.length > 0) {
      console.log('Selective restore - requested mapping IDs:', mappingIdsToRestore);
      
      // Get ALL modification record IDs for this enrollment (ownership scoping —
      // ensures we only ever restore mappings belonging to this user's enrollment,
      // even if the client sends an arbitrary list of mapping IDs).
      const allRecordsForEnrollment = await db.select({ id: programmeModificationRecords.id })
        .from(programmeModificationRecords)
        .where(and(
          eq(programmeModificationRecords.mainProgrammeEnrollmentId, mainEnrollment.id),
          eq(programmeModificationRecords.status, 'accepted')
        ));
      const allRecordIds = allRecordsForEnrollment.map(r => r.id);
      console.log('All modification record IDs for enrollment:', allRecordIds);
      
      // Restore EXACTLY the mapping IDs the client asked for, scoped to this enrollment.
      // Previously this expanded via originalExerciseId, which wiped mappings the user
      // explicitly chose to keep whenever multiple subs shared one original exercise
      // (e.g. Plate Push Up substituted three times for three shoulder-friendly options).
      const result = await db.update(exerciseSubstitutionMappings)
        .set({ 
          isRestored: true, 
          restoredAt: new Date() 
        })
        .where(and(
          inArray(exerciseSubstitutionMappings.id, mappingIdsToRestore),
          inArray(exerciseSubstitutionMappings.modificationRecordId, allRecordIds),
          eq(exerciseSubstitutionMappings.isRestored, false)
        ))
        .returning();
      
      console.log('Updated mappings result:', result.length, 'rows (literal mapping IDs only)');
      restoredCount = result.length;
      
      // Re-check how many active mappings remain for this record after restoration
      const remainingMappings = await db.select({ id: exerciseSubstitutionMappings.id })
        .from(exerciseSubstitutionMappings)
        .where(and(
          eq(exerciseSubstitutionMappings.modificationRecordId, record.id),
          eq(exerciseSubstitutionMappings.isRestored, false)
        ));
      keptCount = remainingMappings.length;
      
      // Only mark record as cleared if ALL mappings on THIS record are restored.
      // Use record-id-scoped clear to avoid sweeping up sibling uncleared records
      // that happen to share the same outcome (e.g. a second assessment created
      // before the user acted on the first).
      if (remainingMappings.length === 0) {
        console.log('All mappings restored - marking record as cleared');
        await this.markModificationRecordClearedById(record.id, bodyMapLogId);
      } else {
        console.log(`${remainingMappings.length} mappings still active - record stays open`);
        // Some exercises are back, some are not. A workout with nothing of
        // this record left in it gets its recovery exercises taken out now;
        // the others keep theirs until their own exercises are back.
        await removeAddedBlocksFromRestoredWorkouts(record.id);
      }
    } else if (mappingIdsToRestore && mappingIdsToRestore.length === 0) {
      // Empty array means keep all substitutes (don't restore any)
      keptCount = allMappings.length;
      // Don't mark as cleared - substitutions are still active
      console.log('User chose to keep all substitutes - record stays open');
      return { restoredCount: 0, keptCount };
    } else {
      // No mappingIdsToRestore provided - restore all (legacy behavior)
      const result = await db.update(exerciseSubstitutionMappings)
        .set({ 
          isRestored: true, 
          restoredAt: new Date() 
        })
        .where(and(
          eq(exerciseSubstitutionMappings.modificationRecordId, record.id),
          eq(exerciseSubstitutionMappings.isRestored, false)
        ))
        .returning();
      
      restoredCount = result.length;
      // All restored - mark this specific record as cleared (record-id-scoped to
      // avoid sweeping sibling uncleared records that share the same outcome).
      await this.markModificationRecordClearedById(record.id, bodyMapLogId);
    }

    return { restoredCount, keptCount };
  }

  // Step 5: Mark a single modification record as cleared by ID. Use this whenever
  // the caller already knows the exact record to clear (restore flows). Avoids the
  // outcome-scoped sweep in markModificationRecordCleared which clears every
  // uncleared accepted record matching userId+enrollment+matchedOutcome.
  async markModificationRecordClearedById(recordId: number, bodyMapLogId: number): Promise<void> {
    await db.update(programmeModificationRecords)
      .set({
        clearedAt: new Date(),
        clearedByBodyMapLogId: bodyMapLogId,
        updatedAt: new Date()
      })
      .where(and(
        eq(programmeModificationRecords.id, recordId),
        isNull(programmeModificationRecords.clearedAt)
      ));
    // The record is closed: take its recovery block back out of the workouts.
    await removeAddedBlocks([recordId]);
  }

  // Step 5: Mark a modification record as cleared by reassessment
  async markModificationRecordCleared(userId: string, matchedOutcomeId: number, bodyMapLogId: number): Promise<void> {
    // Find the user's active programme enrollment
    const enrollments = await this.getUserEnrolledPrograms(userId);
    const mainEnrollment = enrollments.find(e => e.programType === 'main' && e.status === 'active');
    if (!mainEnrollment) return;

    const cleared = await db.update(programmeModificationRecords)
      .set({ 
        clearedAt: new Date(),
        clearedByBodyMapLogId: bodyMapLogId,
        updatedAt: new Date()
      })
      .where(and(
        eq(programmeModificationRecords.userId, userId),
        eq(programmeModificationRecords.mainProgrammeEnrollmentId, mainEnrollment.id),
        eq(programmeModificationRecords.matchedOutcomeId, matchedOutcomeId),
        eq(programmeModificationRecords.status, 'accepted'),
        isNull(programmeModificationRecords.clearedAt)
      ))
      .returning({ id: programmeModificationRecords.id });
    // The records are closed: take their recovery blocks back out of the workouts.
    await removeAddedBlocks(cleared.map((r) => r.id));
  }

  // Get programme workout blocks with user-specific substitutions applied
  async getProgrammeWorkoutBlocksForEnrollment(workoutId: number, enrollmentId: number): Promise<any[]> {
    // Check if this enrollment has snapshot data
    const enrolledWorkout = await db
      .select()
      .from(enrollmentWorkouts)
      .where(
        and(
          eq(enrollmentWorkouts.enrollmentId, enrollmentId),
          eq(enrollmentWorkouts.templateWorkoutId, workoutId)
        )
      )
      .limit(1);

    let blocks: any[];
    
    if (enrolledWorkout.length > 0) {
      // Use enrollment-specific snapshot data
      blocks = await this.getEnrollmentWorkoutBlocks(enrolledWorkout[0].id);
    } else {
      // Fallback to template for legacy enrollments
      blocks = await this.getProgrammeWorkoutBlocks(workoutId);
    }
    
    // Get active substitutions for this enrollment
    const substitutions = await this.getActiveSubstitutionMappings(enrollmentId);
    const rested = await this.getActiveRestedSlots(enrollmentId);
    if (rested.size > 0) {
      blocks = blocks.map(block => ({
        ...block,
        exercises: (block.exercises || []).filter((exercise: any) => {
          const key = templateSlotKey(exercise);
          return key == null || !rested.has(key);
        }),
      }));
    }
    
    if (substitutions.size === 0) {
      return blocks;
    }
    
    // Apply substitutions to exercises
    return blocks.map(block => withSwapRest({
      ...block,
      exercises: block.exercises.map((exercise: any) => {
        // For snapshot data, check by templateExerciseId; for template data, check by id
        const exerciseKey = templateSlotKey(exercise);
        const sub = exerciseKey == null ? undefined : substitutions.get(exerciseKey);
        if (sub) {
          const swapped = {
            ...exercise,
            exerciseLibraryId: sub.substitutedExerciseId,
            exerciseName: sub.exerciseName,
            imageUrl: sub.imageUrl,
            muxPlaybackId: sub.muxPlaybackId,
            isSubstituted: true,
            originalExerciseId: exercise.exerciseLibraryId,
          };
          // A "train this instead" swap brings its own sets and reps.
          return sub.trainInstead
            ? withSwapPrescription(swapped, sub.substitutedExerciseId, block.blockType, enrolledWorkout[0]?.workoutType)
            : swapped;
        }
        return exercise;
      }),
    }, enrolledWorkout[0]?.workoutType));
  }

  async createProgrammeWorkoutBlock(block: any): Promise<any> {
    const existingBlocks = await db
      .select({ position: programmeWorkoutBlocks.position })
      .from(programmeWorkoutBlocks)
      .where(and(
        eq(programmeWorkoutBlocks.workoutId, block.workoutId),
        eq(programmeWorkoutBlocks.section, block.section)
      ))
      .orderBy(desc(programmeWorkoutBlocks.position))
      .limit(1);
    
    const nextPosition = existingBlocks.length > 0 ? existingBlocks[0].position + 1 : 0;
    const [created] = await db.insert(programmeWorkoutBlocks).values({
      ...block,
      position: nextPosition,
    }).returning();
    return created;
  }

  async updateProgrammeWorkoutBlock(id: number, block: any): Promise<any> {
    const [updated] = await db
      .update(programmeWorkoutBlocks)
      .set(block)
      .where(eq(programmeWorkoutBlocks.id, id))
      .returning();
    return updated;
  }

  async deleteProgrammeWorkoutBlock(id: number): Promise<void> {
    await db.delete(programmeWorkoutBlocks).where(eq(programmeWorkoutBlocks.id, id));
  }

  async swapProgrammeBlockPositions(blockId1: number, blockId2: number): Promise<void> {
    const blocks = await db
      .select({ id: programmeWorkoutBlocks.id, position: programmeWorkoutBlocks.position })
      .from(programmeWorkoutBlocks)
      .where(or(
        eq(programmeWorkoutBlocks.id, blockId1),
        eq(programmeWorkoutBlocks.id, blockId2)
      ));
    
    if (blocks.length !== 2) {
      throw new Error('Could not find both blocks to swap');
    }
    
    const block1 = blocks.find(b => b.id === blockId1);
    const block2 = blocks.find(b => b.id === blockId2);
    
    if (!block1 || !block2) {
      throw new Error('Could not find both blocks to swap');
    }
    
    await db.update(programmeWorkoutBlocks)
      .set({ position: block2.position })
      .where(eq(programmeWorkoutBlocks.id, blockId1));
    await db.update(programmeWorkoutBlocks)
      .set({ position: block1.position })
      .where(eq(programmeWorkoutBlocks.id, blockId2));
  }

  async batchUpdateProgrammeWorkoutBlocks(workoutId: number, blocks: any[]): Promise<any[]> {
    const existingBlocks = await db
      .select({ id: programmeWorkoutBlocks.id })
      .from(programmeWorkoutBlocks)
      .where(eq(programmeWorkoutBlocks.workoutId, workoutId));
    
    for (const existingBlock of existingBlocks) {
      await db.delete(programmeBlockExercises).where(eq(programmeBlockExercises.blockId, existingBlock.id));
    }
    await db.delete(programmeWorkoutBlocks).where(eq(programmeWorkoutBlocks.workoutId, workoutId));
    
    const createdBlocks: any[] = [];
    
    for (const block of blocks) {
      const [createdBlock] = await db.insert(programmeWorkoutBlocks).values({
        workoutId,
        blockType: block.blockType,
        section: block.section,
        position: block.position,
        rest: block.rest || 'No Rest',
      }).returning();
      
      const createdExercises: any[] = [];
      for (const exercise of block.exercises || []) {
        const [createdExercise] = await db.insert(programmeBlockExercises).values({
          blockId: createdBlock.id,
          exerciseLibraryId: exercise.exerciseLibraryId,
          position: exercise.position,
          sets: exercise.sets || [],
          durationType: exercise.durationType || 'text',
          tempo: exercise.tempo,
          load: exercise.load,
          notes: exercise.notes,
        }).returning();
        
        createdExercises.push({
          ...createdExercise,
          exerciseName: exercise.exerciseName,
          imageUrl: exercise.imageUrl,
        });
      }
      
      createdBlocks.push({
        ...createdBlock,
        exercises: createdExercises,
      });
    }
    
    return createdBlocks;
  }

  async syncBlocksToSameNamedWorkouts(sourceWorkoutId: number, programId: number): Promise<void> {
    // Get the source workout to find its name
    const [sourceWorkout] = await db
      .select()
      .from(programmeWorkouts)
      .where(eq(programmeWorkouts.id, sourceWorkoutId));
    
    if (!sourceWorkout) return;
    
    // Get all workouts in this programme with the same name
    const allWorkouts = await db
      .select({ workout: programmeWorkouts })
      .from(programmeWorkouts)
      .innerJoin(programDays, eq(programmeWorkouts.dayId, programDays.id))
      .innerJoin(programWeeks, eq(programDays.weekId, programWeeks.id))
      .where(eq(programWeeks.programId, programId));
    
    const sameNamedWorkouts = allWorkouts
      .filter(w => w.workout.name === sourceWorkout.name && w.workout.id !== sourceWorkoutId)
      .map(w => w.workout);
    
    if (sameNamedWorkouts.length === 0) return;
    
    // Get the source blocks with exercises
    const sourceBlocks = await db
      .select()
      .from(programmeWorkoutBlocks)
      .where(eq(programmeWorkoutBlocks.workoutId, sourceWorkoutId))
      .orderBy(asc(programmeWorkoutBlocks.position));
    
    const sourceBlocksWithExercises = await Promise.all(
      sourceBlocks.map(async (block) => {
        const exercises = await db
          .select()
          .from(programmeBlockExercises)
          .where(eq(programmeBlockExercises.blockId, block.id))
          .orderBy(asc(programmeBlockExercises.position));
        return { ...block, exercises };
      })
    );
    
    // Copy blocks to each same-named workout
    for (const targetWorkout of sameNamedWorkouts) {
      // Delete existing blocks for this workout
      const existingBlocks = await db
        .select({ id: programmeWorkoutBlocks.id })
        .from(programmeWorkoutBlocks)
        .where(eq(programmeWorkoutBlocks.workoutId, targetWorkout.id));
      
      for (const existingBlock of existingBlocks) {
        await db.delete(programmeBlockExercises).where(eq(programmeBlockExercises.blockId, existingBlock.id));
      }
      await db.delete(programmeWorkoutBlocks).where(eq(programmeWorkoutBlocks.workoutId, targetWorkout.id));
      
      // Copy source blocks to target
      for (const sourceBlock of sourceBlocksWithExercises) {
        const [newBlock] = await db.insert(programmeWorkoutBlocks).values({
          workoutId: targetWorkout.id,
          blockType: sourceBlock.blockType,
          section: sourceBlock.section,
          position: sourceBlock.position,
          rest: sourceBlock.rest,
          rounds: sourceBlock.rounds,
          restAfterRound: sourceBlock.restAfterRound,
        }).returning();
        
        for (const exercise of sourceBlock.exercises) {
          await db.insert(programmeBlockExercises).values({
            blockId: newBlock.id,
            exerciseLibraryId: exercise.exerciseLibraryId,
            position: exercise.position,
            sets: exercise.sets,
            durationType: exercise.durationType,
            tempo: exercise.tempo,
            load: exercise.load,
            notes: exercise.notes,
          });
        }
      }
    }
  }

  async createProgrammeBlockExercise(exercise: any): Promise<any> {
    const existingExercises = await db
      .select({ position: programmeBlockExercises.position })
      .from(programmeBlockExercises)
      .where(eq(programmeBlockExercises.blockId, exercise.blockId))
      .orderBy(desc(programmeBlockExercises.position))
      .limit(1);
    
    const nextPosition = existingExercises.length > 0 ? existingExercises[0].position + 1 : 0;
    const [created] = await db.insert(programmeBlockExercises).values({
      ...exercise,
      position: nextPosition,
    }).returning();
    return created;
  }

  async updateProgrammeBlockExercise(id: number, exercise: any): Promise<any> {
    const [updated] = await db
      .update(programmeBlockExercises)
      .set(exercise)
      .where(eq(programmeBlockExercises.id, id))
      .returning();
    return updated;
  }

  async deleteProgrammeBlockExercise(id: number): Promise<void> {
    await db.delete(programmeBlockExercises).where(eq(programmeBlockExercises.id, id));
  }

  async createBlockExercise(exercise: InsertBlockExercise): Promise<BlockExercise> {
    const [created] = await db.insert(blockExercises).values(exercise).returning();
    return created;
  }

  async getBlockExercises(blockId: number): Promise<any[]> {
    return await db
      .select({
        id: blockExercises.id,
        blockId: blockExercises.blockId,
        exerciseLibraryId: blockExercises.exerciseLibraryId,
        position: blockExercises.position,
        sets: blockExercises.sets,
        durationType: blockExercises.durationType,
        tempo: blockExercises.tempo,
        load: blockExercises.load,
        notes: blockExercises.notes,
        exerciseName: exerciseLibrary.name,
        exerciseType: exerciseLibrary.exerciseType,
        imageUrl: exerciseLibrary.imageUrl,
        muxPlaybackId: exerciseLibrary.muxPlaybackId,
        equipment: exerciseLibrary.equipment,
      })
      .from(blockExercises)
      .leftJoin(exerciseLibrary, eq(blockExercises.exerciseLibraryId, exerciseLibrary.id))
      .where(eq(blockExercises.blockId, blockId))
      .orderBy(asc(blockExercises.position));
  }

  async updateBlockExercise(id: number, exercise: Partial<InsertBlockExercise>): Promise<BlockExercise> {
    const [updated] = await db
      .update(blockExercises)
      .set(exercise)
      .where(eq(blockExercises.id, id))
      .returning();
    return updated;
  }

  async deleteBlockExercise(id: number): Promise<void> {
    await db.delete(blockExercises).where(eq(blockExercises.id, id));
  }

  // Get workout with all blocks and exercises (full nested structure)
  async getWorkoutWithBlocks(workoutId: number): Promise<{
    workout: Workout | undefined;
    blocks: Array<WorkoutBlock & { exercises: BlockExercise[] }>;
  }> {
    const workout = await this.getWorkoutById(workoutId);
    if (!workout) {
      return { workout: undefined, blocks: [] };
    }
    
    const blocks = await this.getWorkoutBlocks(workoutId);
    const blocksWithExercises = await Promise.all(
      blocks.map(async (block) => ({
        ...block,
        exercises: await this.getBlockExercises(block.id),
      }))
    );
    
    return { workout, blocks: blocksWithExercises };
  }

  // ============================================
  // Active Workout Log Operations
  // ============================================

  async createWorkoutLog(log: InsertWorkoutLog): Promise<WorkoutLog> {
    const [created] = await db
      .insert(workoutLogs)
      .values(log)
      .returning();
    return created;
  }

  async getWorkoutLogById(id: number, userId?: string): Promise<WorkoutLog | undefined> {
    const [log] = await db
      .select()
      .from(workoutLogs)
      .where(userId ? and(eq(workoutLogs.id, id), eq(workoutLogs.userId, userId)) : eq(workoutLogs.id, id));
    return log;
  }

  // Fetch a user's physiological baselines (HRV/RHR/sleep medians + stddev).
  // Returns undefined if the user has no baseline row yet. The burnout endpoint
  // calls this with a .catch() fallback to null, so a missing baseline never
  // breaks score computation — it just means the physiological readiness source
  // does not contribute.
  async getUserPhysiologicalBaselines(userId: string): Promise<UserPhysiologicalBaselines | undefined> {
    const [baseline] = await db
      .select()
      .from(userPhysiologicalBaselines)
      .where(eq(userPhysiologicalBaselines.userId, userId))
      .limit(1);
    return baseline;
  }

  async getUserWorkoutLogs(userId: string, limit: number = 50): Promise<WorkoutLog[]> {
    return await db
      .select()
      .from(workoutLogs)
      .where(eq(workoutLogs.userId, userId))
      .orderBy(desc(workoutLogs.startedAt))
      .limit(limit);
  }

  async getActiveWorkoutLog(userId: string): Promise<WorkoutLog | undefined> {
    const [log] = await db
      .select()
      .from(workoutLogs)
      .where(and(
        eq(workoutLogs.userId, userId),
        eq(workoutLogs.status, 'in_progress')
      ))
      .orderBy(desc(workoutLogs.startedAt))
      .limit(1);
    return log;
  }

  async updateWorkoutLog(id: number, updates: Partial<InsertWorkoutLog>, userId?: string): Promise<WorkoutLog | undefined> {
    const [updated] = await db
      .update(workoutLogs)
      .set(updates)
      .where(userId ? and(eq(workoutLogs.id, id), eq(workoutLogs.userId, userId)) : eq(workoutLogs.id, id))
      .returning();
    return updated;
  }

  async completeWorkoutLog(id: number): Promise<WorkoutLog> {
    const log = await this.getWorkoutLogById(id);
    if (!log) throw new Error('Workout log not found');
    
    const now = new Date();
    const startedAt = new Date(log.startedAt);
    const durationSeconds = Math.floor((now.getTime() - startedAt.getTime()) / 1000);
    
    const [updated] = await db
      .update(workoutLogs)
      .set({
        status: 'completed',
        completedAt: now,
        duration: durationSeconds,
      })
      .where(eq(workoutLogs.id, id))
      .returning();
    return updated;
  }

  async cancelWorkoutLog(id: number, userId?: string): Promise<boolean> {
    if (userId) {
      const owned = await this.getWorkoutLogById(id, userId);
      if (!owned) return false;
    }
    // Get all exercise logs for this workout
    const exerciseLogs = await db
      .select()
      .from(workoutExerciseLogs)
      .where(eq(workoutExerciseLogs.workoutLogId, id));
    
    // Delete all set logs for each exercise log
    for (const exerciseLog of exerciseLogs) {
      await db
        .delete(workoutSetLogs)
        .where(eq(workoutSetLogs.exerciseLogId, exerciseLog.id));
    }
    
    // Delete all exercise logs
    await db
      .delete(workoutExerciseLogs)
      .where(eq(workoutExerciseLogs.workoutLogId, id));
    
    // Delete the workout log itself
    await db
      .delete(workoutLogs)
      .where(eq(workoutLogs.id, id));
    return true;
  }

  async deleteWorkoutLog(id: number): Promise<void> {
    // Capture userId + the set of exerciseLibraryIds touched by this workout
    // BEFORE the cascade delete, so we can recompute exercise_snapshots after.
    // Without this, snapshots retain best/last values from the deleted workout
    // and the user can never PR against the orphaned data.
    //
    // The whole sequence (capture -> cascade delete -> snapshot recompute) runs
    // inside one transaction so a partial failure cannot leave snapshots in a
    // half-recomputed state, and a concurrent completeWorkoutLogWithRating
    // cannot race with our aggregate read.
    await db.transaction(async (tx) => {
      const log = await tx
        .select({ userId: workoutLogs.userId })
        .from(workoutLogs)
        .where(eq(workoutLogs.id, id))
        .limit(1);

      const userId: string | null = log[0]?.userId ?? null;
      let exerciseLibraryIds: number[] = [];

      if (userId) {
        const rows = await tx
          .select({ exerciseLibraryId: workoutExerciseLogs.exerciseLibraryId })
          .from(workoutExerciseLogs)
          .where(eq(workoutExerciseLogs.workoutLogId, id));
        const ids = new Set<number>();
        for (const r of rows) {
          if (r.exerciseLibraryId != null) ids.add(r.exerciseLibraryId);
        }
        exerciseLibraryIds = Array.from(ids);
      }

      // Cascade delete (set logs -> exercise logs -> workout log).
      // Inlined here (instead of calling cancelWorkoutLog) so it runs on the tx.
      const exerciseLogs = await tx
        .select()
        .from(workoutExerciseLogs)
        .where(eq(workoutExerciseLogs.workoutLogId, id));
      for (const exerciseLog of exerciseLogs) {
        await tx
          .delete(workoutSetLogs)
          .where(eq(workoutSetLogs.exerciseLogId, exerciseLog.id));
      }
      await tx
        .delete(workoutExerciseLogs)
        .where(eq(workoutExerciseLogs.workoutLogId, id));
      await tx
        .delete(workoutLogs)
        .where(eq(workoutLogs.id, id));

      if (userId && exerciseLibraryIds.length > 0) {
        for (const exerciseLibraryId of exerciseLibraryIds) {
          await this.recomputeOneExerciseSnapshot(tx, userId, exerciseLibraryId);
        }
      }
    });
  }

  async recomputeExerciseSnapshots(userId: string, exerciseLibraryIds: number[]): Promise<void> {
    if (!userId || exerciseLibraryIds.length === 0) return;
    await db.transaction(async (tx) => {
      for (const exerciseLibraryId of exerciseLibraryIds) {
        await this.recomputeOneExerciseSnapshot(tx, userId, exerciseLibraryId);
      }
    });
  }

  // Internal: recompute a single (userId, exerciseLibraryId) snapshot from
  // the user's remaining completed sets. Mirrors the write-path semantics of
  // completeWorkoutLogWithRating + updateExerciseSnapshot:
  //   - "Meaningful set" = a set with reps>0 OR weight>0 OR duration>0.
  //     Pre-created set rows with all-null/zero actuals are ignored, matching
  //     the `if (actualReps || actualWeight || timeSeconds > 0)` gate in
  //     completeWorkoutLogWithRating.
  //   - last_reps / last_weight / last_time_seconds are picked independently
  //     from the most recent set whose THAT field is truthy. This mirrors the
  //     write path which only assigns each last_* field when its setData value
  //     is truthy. So a bodyweight set (weight=0) at the end of a session does
  //     not blank out lastWeight from the previous loaded set.
  //   - bests use NULLIF(x,0) so a logged zero never beats a real value.
  //   - frequency_count_7/30_days = distinct completed workouts containing a
  //     meaningful set in that window. (The write path's incremental
  //     frequency tracking is already broken; recompute restores correctness.)
  // If zero meaningful sets remain, the snapshot row is deleted entirely.
  private async recomputeOneExerciseSnapshot(
    tx: any,
    userId: string,
    exerciseLibraryId: number,
  ): Promise<void> {
    const meaningfulPredicate = sql`
      (
        (sl.actual_reps IS NOT NULL AND sl.actual_reps <> 0)
        OR (sl.actual_weight IS NOT NULL AND sl.actual_weight <> 0)
        OR (COALESCE(sl.actual_duration_minutes, 0) * 60
            + COALESCE(sl.actual_duration_seconds, 0)) > 0
      )
    `;

    const result = await tx.execute(sql`
      WITH meaningful AS (
        SELECT
          sl.id AS sl_id,
          sl.actual_reps,
          sl.actual_weight,
          (COALESCE(sl.actual_duration_minutes, 0) * 60
            + COALESCE(sl.actual_duration_seconds, 0)) AS time_seconds,
          wl.id AS wl_id,
          wl.completed_at
        FROM workout_set_logs sl
        JOIN workout_exercise_logs el ON el.id = sl.exercise_log_id
        JOIN workout_logs wl ON wl.id = el.workout_log_id
        WHERE wl.user_id = ${userId}
          AND el.exercise_library_id = ${exerciseLibraryId}
          AND wl.status = 'completed'
          AND ${meaningfulPredicate}
      )
      SELECT
        (SELECT COUNT(*)::int FROM meaningful) AS total_sets,
        (SELECT COALESCE(SUM(actual_reps), 0)::int FROM meaningful) AS total_reps,
        (SELECT COALESCE(SUM((actual_weight)::real * (actual_reps)::real), 0)::real
          FROM meaningful) AS total_volume,
        (SELECT MAX(NULLIF(actual_weight, 0))::real FROM meaningful) AS best_weight,
        (SELECT MAX(NULLIF(actual_reps, 0))::int FROM meaningful) AS best_reps,
        (SELECT MAX(NULLIF(actual_weight, 0) * NULLIF(actual_reps, 0))::real
          FROM meaningful) AS best_volume,
        (SELECT MAX(NULLIF(time_seconds, 0))::int FROM meaningful) AS best_time_seconds,
        (SELECT COUNT(DISTINCT wl_id)::int FROM meaningful
          WHERE completed_at >= NOW() - INTERVAL '7 days') AS freq_7,
        (SELECT COUNT(DISTINCT wl_id)::int FROM meaningful
          WHERE completed_at >= NOW() - INTERVAL '30 days') AS freq_30,
        (SELECT MAX(completed_at) FROM meaningful) AS last_performed_at,
        (SELECT actual_reps FROM meaningful
          WHERE actual_reps IS NOT NULL AND actual_reps <> 0
          ORDER BY completed_at DESC NULLS LAST, sl_id DESC LIMIT 1) AS last_reps,
        (SELECT actual_weight FROM meaningful
          WHERE actual_weight IS NOT NULL AND actual_weight <> 0
          ORDER BY completed_at DESC NULLS LAST, sl_id DESC LIMIT 1) AS last_weight,
        (SELECT time_seconds FROM meaningful
          WHERE time_seconds > 0
          ORDER BY completed_at DESC NULLS LAST, sl_id DESC LIMIT 1) AS last_time_seconds
    `);

    const row: any = (result as any).rows?.[0] ?? (result as any)[0];
    const totalSets = row?.total_sets != null ? Number(row.total_sets) : 0;

    if (totalSets === 0) {
      await tx
        .delete(exerciseSnapshots)
        .where(and(
          eq(exerciseSnapshots.userId, userId),
          eq(exerciseSnapshots.exerciseLibraryId, exerciseLibraryId)
        ));
      return;
    }

    const toIntOrNull = (v: any): number | null =>
      v == null ? null : Number(v);
    const toFloatOrNull = (v: any): number | null =>
      v == null ? null : Number(v);

    const newValues = {
      lastReps: toIntOrNull(row.last_reps),
      lastWeight: toFloatOrNull(row.last_weight),
      lastTimeSeconds: toIntOrNull(row.last_time_seconds),
      lastPerformedAt: row.last_performed_at ? new Date(row.last_performed_at) : null,
      bestReps: toIntOrNull(row.best_reps),
      bestWeight: toFloatOrNull(row.best_weight),
      bestVolume: toFloatOrNull(row.best_volume),
      bestTimeSeconds: toIntOrNull(row.best_time_seconds),
      totalSets,
      totalReps: Number(row.total_reps ?? 0),
      totalVolume: Number(row.total_volume ?? 0),
      frequencyCount7Days: Number(row.freq_7 ?? 0),
      frequencyCount30Days: Number(row.freq_30 ?? 0),
      updatedAt: new Date(),
    };

    const [existing] = await tx
      .select()
      .from(exerciseSnapshots)
      .where(and(
        eq(exerciseSnapshots.userId, userId),
        eq(exerciseSnapshots.exerciseLibraryId, exerciseLibraryId)
      ));

    if (existing) {
      await tx
        .update(exerciseSnapshots)
        .set(newValues)
        .where(eq(exerciseSnapshots.id, existing.id));
    } else {
      await tx
        .insert(exerciseSnapshots)
        .values({
          userId,
          exerciseLibraryId,
          ...newValues,
        });
    }
  }

  async getCompletedWorkoutLogByContext(userId: string, enrollmentId: number, week: number, day: number): Promise<WorkoutLog | undefined> {
    const [log] = await db
      .select()
      .from(workoutLogs)
      .where(and(
        eq(workoutLogs.userId, userId),
        eq(workoutLogs.enrollmentId, enrollmentId),
        eq(workoutLogs.week, week),
        eq(workoutLogs.day, day),
        eq(workoutLogs.status, 'completed')
      ))
      .orderBy(desc(workoutLogs.completedAt))
      .limit(1);
    return log;
  }

  async getCompletedWorkoutLogByWorkoutId(userId: string, workoutId: number): Promise<WorkoutLog | undefined> {
    const [log] = await db
      .select()
      .from(workoutLogs)
      .where(and(
        eq(workoutLogs.userId, userId),
        eq(workoutLogs.workoutId, workoutId),
        eq(workoutLogs.status, 'completed')
      ))
      .orderBy(desc(workoutLogs.completedAt))
      .limit(1);
    return log;
  }

  // ============================================
  // Workout Exercise Log Operations
  // ============================================

  async createWorkoutExerciseLog(log: InsertWorkoutExerciseLog): Promise<WorkoutExerciseLog> {
    // If exerciseLibraryId is provided and exerciseType is 'strength' (default), fetch from library
    let logWithCorrectType = { ...log };
    if (log.exerciseLibraryId && (!log.exerciseType || log.exerciseType === 'strength')) {
      const [libExercise] = await db
        .select({ exerciseType: exerciseLibrary.exerciseType })
        .from(exerciseLibrary)
        .where(eq(exerciseLibrary.id, log.exerciseLibraryId));
      if (libExercise?.exerciseType) {
        logWithCorrectType.exerciseType = libExercise.exerciseType;
      }
    }
    
    const [created] = await db
      .insert(workoutExerciseLogs)
      .values(logWithCorrectType)
      .returning();
    return created;
  }

  async getWorkoutExerciseLogs(workoutLogId: number, userId?: string): Promise<any[]> {
    if (userId) {
      const owned = await this.getWorkoutLogById(workoutLogId, userId);
      if (!owned) return [];
    }
    return await db
      .select({
        id: workoutExerciseLogs.id,
        workoutLogId: workoutExerciseLogs.workoutLogId,
        exerciseLibraryId: workoutExerciseLogs.exerciseLibraryId,
        exerciseName: workoutExerciseLogs.exerciseName,
        blockType: workoutExerciseLogs.blockType,
        blockGroupId: workoutExerciseLogs.blockGroupId,
        section: workoutExerciseLogs.section,
        position: workoutExerciseLogs.position,
        restPeriod: workoutExerciseLogs.restPeriod,
        durationType: workoutExerciseLogs.durationType,
        exerciseType: sql`COALESCE(${workoutExerciseLogs.exerciseType}, ${exerciseLibrary.exerciseType}, 'strength')`.as('exerciseType'),
        kind: workoutExerciseLogs.kind,
        restDuration: workoutExerciseLogs.restDuration,
        targetDuration: workoutExerciseLogs.targetDuration,
        targetReps: workoutExerciseLogs.targetReps,
        imageUrl: exerciseLibrary.imageUrl,
        createdAt: workoutExerciseLogs.createdAt,
      })
      .from(workoutExerciseLogs)
      .leftJoin(exerciseLibrary, eq(workoutExerciseLogs.exerciseLibraryId, exerciseLibrary.id))
      .where(eq(workoutExerciseLogs.workoutLogId, workoutLogId))
      .orderBy(asc(workoutExerciseLogs.position));
  }

  // Exercise/set logs carry no userId: ownership is derived from the parent workout log.
  private async exerciseLogOwnerId(exerciseLogId: number): Promise<string | undefined> {
    const [row] = await db
      .select({ userId: workoutLogs.userId })
      .from(workoutExerciseLogs)
      .innerJoin(workoutLogs, eq(workoutExerciseLogs.workoutLogId, workoutLogs.id))
      .where(eq(workoutExerciseLogs.id, exerciseLogId))
      .limit(1);
    return row?.userId;
  }

  private async setLogOwnerId(setLogId: number): Promise<string | undefined> {
    const [row] = await db
      .select({ userId: workoutLogs.userId })
      .from(workoutSetLogs)
      .innerJoin(workoutExerciseLogs, eq(workoutSetLogs.exerciseLogId, workoutExerciseLogs.id))
      .innerJoin(workoutLogs, eq(workoutExerciseLogs.workoutLogId, workoutLogs.id))
      .where(eq(workoutSetLogs.id, setLogId))
      .limit(1);
    return row?.userId;
  }

  async ownsExerciseLog(exerciseLogId: number, userId: string): Promise<boolean> {
    return (await this.exerciseLogOwnerId(exerciseLogId)) === userId;
  }

  async updateWorkoutExerciseLog(id: number, updates: Partial<InsertWorkoutExerciseLog>, userId?: string): Promise<WorkoutExerciseLog | undefined> {
    if (userId && !(await this.ownsExerciseLog(id, userId))) return undefined;
    const [updated] = await db
      .update(workoutExerciseLogs)
      .set(updates)
      .where(eq(workoutExerciseLogs.id, id))
      .returning();
    return updated;
  }

  async deleteWorkoutExerciseLog(id: number, userId?: string): Promise<boolean> {
    if (userId && !(await this.ownsExerciseLog(id, userId))) return false;
    // First delete all associated set logs
    await db.delete(workoutSetLogs).where(eq(workoutSetLogs.exerciseLogId, id));
    // Then delete the exercise log
    const deleted = await db.delete(workoutExerciseLogs).where(eq(workoutExerciseLogs.id, id)).returning({ id: workoutExerciseLogs.id });
    return deleted.length > 0;
  }

  // ============================================
  // Workout Set Log Operations
  // ============================================

  async createWorkoutSetLog(log: InsertWorkoutSetLog): Promise<WorkoutSetLog> {
    const [created] = await db
      .insert(workoutSetLogs)
      .values(log)
      .returning();
    return created;
  }

  async getWorkoutSetLogs(exerciseLogId: number, userId?: string): Promise<WorkoutSetLog[]> {
    if (userId && !(await this.ownsExerciseLog(exerciseLogId, userId))) return [];
    return await db
      .select()
      .from(workoutSetLogs)
      .where(eq(workoutSetLogs.exerciseLogId, exerciseLogId))
      .orderBy(asc(workoutSetLogs.setNumber));
  }

  async updateWorkoutSetLog(id: number, updates: Partial<InsertWorkoutSetLog>, userId?: string): Promise<WorkoutSetLog | undefined> {
    if (userId && (await this.setLogOwnerId(id)) !== userId) return undefined;
    const [updated] = await db
      .update(workoutSetLogs)
      .set(updates)
      .where(eq(workoutSetLogs.id, id))
      .returning();
    return updated;
  }

  async bulkUpdateWorkoutSetLogs(logs: { id: number; updates: Partial<InsertWorkoutSetLog> }[], userId?: string): Promise<WorkoutSetLog[]> {
    const results: WorkoutSetLog[] = [];
    for (const log of logs) {
      const updated = await this.updateWorkoutSetLog(log.id, log.updates, userId);
      if (updated) results.push(updated);
    }
    return results;
  }

  async deleteWorkoutSetLog(id: number, userId?: string): Promise<boolean> {
    if (userId && (await this.setLogOwnerId(id)) !== userId) return false;
    const deleted = await db.delete(workoutSetLogs).where(eq(workoutSetLogs.id, id)).returning({ id: workoutSetLogs.id });
    return deleted.length > 0;
  }

  // ============================================
  // Previous Exercise Performance
  // ============================================

  async getPreviousExercisePerformance(userId: string, exerciseLibraryId: number): Promise<{
    sets: { setNumber: number; reps: number | null; weight: number | null; durationMinutes: number | null; durationSeconds: number | null }[];
  } | null> {
    // Find the most recent completed workout log that contains this exercise
    const exerciseLogs = await db
      .select({
        exerciseLog: workoutExerciseLogs,
        workoutLog: workoutLogs,
      })
      .from(workoutExerciseLogs)
      .innerJoin(workoutLogs, eq(workoutExerciseLogs.workoutLogId, workoutLogs.id))
      .where(and(
        eq(workoutLogs.userId, userId),
        eq(workoutLogs.status, 'completed'),
        eq(workoutExerciseLogs.exerciseLibraryId, exerciseLibraryId)
      ))
      .orderBy(desc(workoutLogs.completedAt))
      .limit(1);

    if (exerciseLogs.length === 0) {
      return null;
    }

    const exerciseLogId = exerciseLogs[0].exerciseLog.id;
    const setLogs = await this.getWorkoutSetLogs(exerciseLogId);

    return {
      sets: setLogs.map(s => ({
        setNumber: s.setNumber,
        reps: s.actualReps,
        weight: s.actualWeight,
        durationMinutes: s.actualDurationMinutes,
        durationSeconds: s.actualDurationSeconds,
      })),
    };
  }

  // ============================================
  // Video Workout Progress
  // ============================================

  async getVideoWorkoutProgress(userId: string, workoutId: number): Promise<VideoWorkoutProgress | undefined> {
    const [progress] = await db
      .select()
      .from(videoWorkoutProgress)
      .where(and(
        eq(videoWorkoutProgress.userId, userId),
        eq(videoWorkoutProgress.workoutId, workoutId)
      ));
    return progress;
  }

  async saveVideoWorkoutProgress(
    userId: string,
    workoutId: number,
    progressTime: number,
    duration: number,
    completed?: boolean
  ): Promise<VideoWorkoutProgress> {
    const [existing] = await db
      .select()
      .from(videoWorkoutProgress)
      .where(and(
        eq(videoWorkoutProgress.userId, userId),
        eq(videoWorkoutProgress.workoutId, workoutId)
      ));

    if (existing) {
      const [updated] = await db
        .update(videoWorkoutProgress)
        .set({
          progressTime,
          duration,
          completed: completed ?? existing.completed,
          lastWatchedAt: new Date(),
        })
        .where(eq(videoWorkoutProgress.id, existing.id))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(videoWorkoutProgress)
      .values({
        userId,
        workoutId,
        progressTime,
        duration,
        completed: completed ?? false,
        lastWatchedAt: new Date(),
      })
      .returning();
    return created;
  }

  // ============================================
  // Exercise Snapshots (PR and Performance Tracking)
  // ============================================

  async getExerciseSnapshot(userId: string, exerciseLibraryId: number): Promise<ExerciseSnapshot | undefined> {
    const [snapshot] = await db
      .select()
      .from(exerciseSnapshots)
      .where(and(
        eq(exerciseSnapshots.userId, userId),
        eq(exerciseSnapshots.exerciseLibraryId, exerciseLibraryId)
      ));
    return snapshot;
  }

  async getUserExerciseSnapshots(userId: string): Promise<ExerciseSnapshot[]> {
    return await db
      .select()
      .from(exerciseSnapshots)
      .where(eq(exerciseSnapshots.userId, userId))
      .orderBy(desc(exerciseSnapshots.lastPerformedAt));
  }

  async updateExerciseSnapshot(
    userId: string, 
    exerciseLibraryId: number, 
    setData: { reps?: number; weight?: number; timeSeconds?: number }
  ): Promise<ExerciseSnapshot> {
    const existing = await this.getExerciseSnapshot(userId, exerciseLibraryId);
    const now = new Date();
    
    // Calculate volume for this set (weight x reps)
    const setVolume = (setData.weight || 0) * (setData.reps || 0);
    
    if (existing) {
      // Update existing snapshot with new performance data
      const updates: Partial<InsertExerciseSnapshot> = {
        lastPerformedAt: now,
        updatedAt: now,
      };
      
      // Update last performance
      if (setData.reps !== undefined) updates.lastReps = setData.reps;
      if (setData.weight !== undefined) updates.lastWeight = setData.weight;
      if (setData.timeSeconds !== undefined) updates.lastTimeSeconds = setData.timeSeconds;
      
      // Update personal bests if exceeded
      if (setData.reps !== undefined && (existing.bestReps === null || setData.reps > existing.bestReps)) {
        updates.bestReps = setData.reps;
      }
      if (setData.weight !== undefined && (existing.bestWeight === null || setData.weight > existing.bestWeight)) {
        updates.bestWeight = setData.weight;
      }
      if (setVolume > 0 && (existing.bestVolume === null || setVolume > existing.bestVolume)) {
        updates.bestVolume = setVolume;
      }
      if (setData.timeSeconds !== undefined && (existing.bestTimeSeconds === null || setData.timeSeconds > existing.bestTimeSeconds)) {
        updates.bestTimeSeconds = setData.timeSeconds;
      }
      
      // Increment totals
      updates.totalSets = (existing.totalSets || 0) + 1;
      updates.totalReps = (existing.totalReps || 0) + (setData.reps || 0);
      updates.totalVolume = (existing.totalVolume || 0) + setVolume;
      
      const [updated] = await db
        .update(exerciseSnapshots)
        .set(updates)
        .where(eq(exerciseSnapshots.id, existing.id))
        .returning();
      return updated;
    }
    
    // Create new snapshot
    const [created] = await db
      .insert(exerciseSnapshots)
      .values({
        userId,
        exerciseLibraryId,
        lastReps: setData.reps || null,
        lastWeight: setData.weight || null,
        lastTimeSeconds: setData.timeSeconds || null,
        lastPerformedAt: now,
        bestReps: setData.reps || null,
        bestWeight: setData.weight || null,
        bestVolume: setVolume > 0 ? setVolume : null,
        bestTimeSeconds: setData.timeSeconds || null,
        totalSets: 1,
        totalReps: setData.reps || 0,
        totalVolume: setVolume,
        frequencyCount7Days: 1,
        frequencyCount30Days: 1,
      })
      .returning();
    return created;
  }

  // ============================================
  // Enhanced Workout Completion with Rating
  // ============================================

  async completeWorkoutLogWithRating(id: number, workoutRating: number, durationOverrideSeconds?: number): Promise<WorkoutLog & { prs: any[]; summary: any }> {
    console.log(`[completeWorkoutLogWithRating] Starting for id=${id}, rating=${workoutRating}`);
    
    const log = await this.getWorkoutLogById(id);
    if (!log) {
      console.error(`[completeWorkoutLogWithRating] Workout log id=${id} not found`);
      throw new Error('Workout log not found');
    }
    
    // Check if already completed to prevent double-counting
    const wasAlreadyCompleted = log.status === 'completed';
    console.log(`[completeWorkoutLogWithRating] Found log: userId=${log.userId}, status=${log.status}, wasAlreadyCompleted=${wasAlreadyCompleted}`);
    
    const now = new Date();
    const startedAt = log.startedAt ? new Date(log.startedAt) : now;
    const calculatedSeconds = Math.floor((now.getTime() - startedAt.getTime()) / 1000);
    const durationSeconds = (typeof durationOverrideSeconds === 'number' && durationOverrideSeconds > 0)
      ? durationOverrideSeconds
      : calculatedSeconds;
    console.log('[DURATION DEBUG] override arg =', durationOverrideSeconds, 'calculated =', calculatedSeconds, 'final =', durationSeconds);
    
    // Get all exercise logs for this workout
    const exerciseLogs = await this.getWorkoutExerciseLogs(id);
    
    // Calculate totals and detect PRs
    let totalVolume = 0;
    let totalTimeSeconds = 0;
    const prs: any[] = [];
    
    for (const exerciseLog of exerciseLogs) {
      if (exerciseLog.section === 'warmup' || exerciseLog.kind === 'rest') continue;
      const setLogs = await this.getWorkoutSetLogs(exerciseLog.id);

      for (const setLog of setLogs) {
        // Calculate volume (weight x reps)
        const setVolume = (setLog.actualWeight || 0) * (setLog.actualReps || 0);
        totalVolume += setVolume;

        // Calculate time
        const setTimeSeconds = (setLog.actualDurationMinutes || 0) * 60 + (setLog.actualDurationSeconds || 0);
        totalTimeSeconds += setTimeSeconds;

        // Update exercise snapshot and check for PRs
        if (exerciseLog.exerciseLibraryId && (setLog.actualReps || setLog.actualWeight || setTimeSeconds > 0)) {
          const existingSnapshot = await this.getExerciseSnapshot(log.userId, exerciseLog.exerciseLibraryId);

          // Check for PRs before updating
          if (existingSnapshot) {
            if (setLog.actualWeight && existingSnapshot.bestWeight && setLog.actualWeight > existingSnapshot.bestWeight) {
              prs.push({ type: 'weight', exerciseName: exerciseLog.exerciseName, value: setLog.actualWeight, previous: existingSnapshot.bestWeight });
            }
            if (setLog.actualReps && existingSnapshot.bestReps && setLog.actualReps > existingSnapshot.bestReps) {
              prs.push({ type: 'reps', exerciseName: exerciseLog.exerciseName, value: setLog.actualReps, previous: existingSnapshot.bestReps });
            }
            if (setVolume > 0 && existingSnapshot.bestVolume && setVolume > existingSnapshot.bestVolume) {
              prs.push({ type: 'volume', exerciseName: exerciseLog.exerciseName, value: setVolume, previous: existingSnapshot.bestVolume });
            }
          } else if (setLog.actualReps || setLog.actualWeight) {
            // First time doing this exercise - could be considered a PR
            prs.push({ type: 'first', exerciseName: exerciseLog.exerciseName, reps: setLog.actualReps, weight: setLog.actualWeight });
          }

          // Update snapshot
          await this.updateExerciseSnapshot(log.userId, exerciseLog.exerciseLibraryId, {
            reps: setLog.actualReps || undefined,
            weight: setLog.actualWeight || undefined,
            timeSeconds: setTimeSeconds > 0 ? setTimeSeconds : undefined,
          });
        }
      }
    }
    
    // Update the workout log with completion data
    const [updated] = await db
      .update(workoutLogs)
      .set({
        status: 'completed',
        completedAt: now,
        duration: durationSeconds,
        workoutRating,
        autoCalculatedVolume: totalVolume,
        autoCalculatedTime: totalTimeSeconds,
      })
      .where(eq(workoutLogs.id, id))
      .returning();
    
    console.log(`[completeWorkoutLogWithRating] Updated workout log. enrollmentId=${log.enrollmentId}, week=${log.week}, day=${log.day}, workoutId=${log.workoutId}`);
    
    // Only update enrollment stats and scheduled workouts if this is a NEW completion
    if (!wasAlreadyCompleted) {
      // Mark the related enrollment workout as completed (if this is a programme workout)
      if (log.enrollmentId && log.week && log.day) {
        // Find the enrollment workout by matching enrollment + week + day
        const [enrollmentWorkout] = await db
          .select()
          .from(enrollmentWorkouts)
          .where(
            and(
              eq(enrollmentWorkouts.enrollmentId, log.enrollmentId),
              eq(enrollmentWorkouts.weekNumber, log.week),
              eq(enrollmentWorkouts.dayNumber, log.day)
            )
          );
        
        if (enrollmentWorkout) {
          console.log(`[completeWorkoutLogWithRating] Found enrollment workout id=${enrollmentWorkout.id}`);
          
          // Increment the workoutsCompleted counter on the enrollment (only on first completion)
          const [enrollment] = await db
            .select({ workoutsCompleted: userProgramEnrollments.workoutsCompleted })
            .from(userProgramEnrollments)
            .where(eq(userProgramEnrollments.id, log.enrollmentId));
          
          if (enrollment) {
            const newCount = (enrollment.workoutsCompleted || 0) + 1;
            console.log(`[completeWorkoutLogWithRating] Incrementing workoutsCompleted from ${enrollment.workoutsCompleted || 0} to ${newCount}`);
            await db
              .update(userProgramEnrollments)
              .set({ workoutsCompleted: newCount })
              .where(eq(userProgramEnrollments.id, log.enrollmentId));
          }
          
          // Mark any related scheduled workout as completed (match by workout name for programme workouts)
          const matchingScheduled = await db
            .select()
            .from(scheduledWorkouts)
            .where(
              and(
                eq(scheduledWorkouts.userId, log.userId),
                eq(scheduledWorkouts.workoutName, log.workoutName),
                eq(scheduledWorkouts.isCompleted, false)
              )
            )
            .limit(1);
          
          if (matchingScheduled.length > 0) {
            console.log(`[completeWorkoutLogWithRating] Marking scheduled workout id=${matchingScheduled[0].id} as completed (by name match)`);
            await db
              .update(scheduledWorkouts)
              .set({
                isCompleted: true,
                completedAt: now,
              })
              .where(eq(scheduledWorkouts.id, matchingScheduled[0].id));
          }
        }
      } else if (log.workoutId) {
        // For standalone workouts, find by workoutId
        const matchingScheduled = await db
          .select()
          .from(scheduledWorkouts)
          .where(
            and(
              eq(scheduledWorkouts.userId, log.userId),
              eq(scheduledWorkouts.workoutId, log.workoutId),
              eq(scheduledWorkouts.isCompleted, false)
            )
          )
          .limit(1);
        
        if (matchingScheduled.length > 0) {
          console.log(`[completeWorkoutLogWithRating] Marking scheduled workout id=${matchingScheduled[0].id} as completed`);
          await db
            .update(scheduledWorkouts)
            .set({
              isCompleted: true,
              completedAt: now,
            })
            .where(eq(scheduledWorkouts.id, matchingScheduled[0].id));
        }
      }
    }
    
    return {
      ...updated,
      prs,
      summary: {
        totalVolume,
        totalTimeSeconds,
        durationSeconds,
        exerciseCount: exerciseLogs.length,
        workoutRating,
      },
    };
  }

  // ============================================
  // PROGRESS TRACKING - Bodyweight
  // ============================================

  async getBodyweightEntries(userId: string, limit?: number): Promise<BodyweightEntry[]> {
    const query = db
      .select()
      .from(bodyweightEntries)
      .where(eq(bodyweightEntries.userId, userId))
      .orderBy(desc(bodyweightEntries.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createBodyweightEntry(entry: InsertBodyweightEntry): Promise<BodyweightEntry> {
    const [created] = await db
      .insert(bodyweightEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteBodyweightEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(bodyweightEntries)
      .where(and(eq(bodyweightEntries.id, id), eq(bodyweightEntries.userId, userId)));
  }

  async getBodyweightEntryById(id: number, userId: string): Promise<BodyweightEntry | null> {
    const [entry] = await db
      .select()
      .from(bodyweightEntries)
      .where(and(eq(bodyweightEntries.id, id), eq(bodyweightEntries.userId, userId)))
      .limit(1);
    return entry || null;
  }

  async updateBodyweightEntry(id: number, userId: string, updates: Partial<InsertBodyweightEntry>): Promise<BodyweightEntry | null> {
    const [updated] = await db
      .update(bodyweightEntries)
      .set(updates)
      .where(and(eq(bodyweightEntries.id, id), eq(bodyweightEntries.userId, userId)))
      .returning();
    return updated || null;
  }

  // ============================================
  // PROGRESS TRACKING - Body Measurements
  // ============================================

  async getBodyMeasurements(userId: string, limit?: number): Promise<BodyMeasurement[]> {
    const query = db
      .select()
      .from(bodyMeasurements)
      .where(eq(bodyMeasurements.userId, userId))
      .orderBy(desc(bodyMeasurements.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async getBodyMeasurementById(id: number, userId: string): Promise<BodyMeasurement | null> {
    const [measurement] = await db
      .select()
      .from(bodyMeasurements)
      .where(and(eq(bodyMeasurements.id, id), eq(bodyMeasurements.userId, userId)))
      .limit(1);
    return measurement || null;
  }

  async createBodyMeasurement(measurement: InsertBodyMeasurement): Promise<BodyMeasurement> {
    const [created] = await db
      .insert(bodyMeasurements)
      .values(measurement)
      .returning();
    return created;
  }

  async deleteBodyMeasurement(id: number, userId: string): Promise<void> {
    await db
      .delete(bodyMeasurements)
      .where(and(eq(bodyMeasurements.id, id), eq(bodyMeasurements.userId, userId)));
  }

  async getBodyMeasurementsByDate(userId: string, date: Date): Promise<BodyMeasurement | null> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const [measurement] = await db
      .select()
      .from(bodyMeasurements)
      .where(and(
        eq(bodyMeasurements.userId, userId),
        gte(bodyMeasurements.date, startOfDay),
        lte(bodyMeasurements.date, endOfDay)
      ))
      .limit(1);
    return measurement || null;
  }

  async updateBodyMeasurement(id: number, userId: string, updates: Partial<InsertBodyMeasurement>): Promise<BodyMeasurement | null> {
    const [updated] = await db
      .update(bodyMeasurements)
      .set(updates)
      .where(and(eq(bodyMeasurements.id, id), eq(bodyMeasurements.userId, userId)))
      .returning();
    return updated || null;
  }

  // ============================================
  // PROGRESS TRACKING - Progress Pictures
  // ============================================

  async getProgressPictures(userId: string, limit?: number): Promise<ProgressPicture[]> {
    const query = db
      .select()
      .from(progressPictures)
      .where(eq(progressPictures.userId, userId))
      .orderBy(desc(progressPictures.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createProgressPicture(picture: InsertProgressPicture): Promise<ProgressPicture> {
    const [created] = await db
      .insert(progressPictures)
      .values(picture)
      .returning();
    return created;
  }

  async deleteProgressPicture(id: number, userId: string): Promise<void> {
    await db
      .delete(progressPictures)
      .where(and(eq(progressPictures.id, id), eq(progressPictures.userId, userId)));
  }

  // ============================================
  // PROGRESS TRACKING - Sleep
  // ============================================

  /**
   * Read-time merge of wearable metrics and manual sleep entries.
   * Wearable data wins per day when present; manual entries fill gaps.
   * Each returned entry carries source: "wearable" | "manual".
   */
  async getSleepEntries(userId: string, limit?: number): Promise<SleepEntryWithSource[]> {
    const manual = await db
      .select()
      .from(sleepEntries)
      .where(eq(sleepEntries.userId, userId))
      .orderBy(desc(sleepEntries.date));

    const wearRowsRaw = await db
      // Explicit projection: every column EXCEPT `raw`, the provider audit
      // payload. Nothing on this path reads `raw`, but a bare .select() pulled
      // that JSONB blob for every wearable row the user has ever had, which is
      // what made this query scale with wearable history. Every other column
      // is kept: mergeMetricsPerDay() needs `provider` for priority and reads
      // all physio/activity fields plus strainScore.
      .select({
        id: wearableMetricsDaily.id,
        userId: wearableMetricsDaily.userId,
        provider: wearableMetricsDaily.provider,
        date: wearableMetricsDaily.date,
        sleepMinutes: wearableMetricsDaily.sleepMinutes,
        sleepDeepMinutes: wearableMetricsDaily.sleepDeepMinutes,
        sleepRemMinutes: wearableMetricsDaily.sleepRemMinutes,
        sleepLightMinutes: wearableMetricsDaily.sleepLightMinutes,
        sleepAwakeMinutes: wearableMetricsDaily.sleepAwakeMinutes,
        sleepScore: wearableMetricsDaily.sleepScore,
        hrvMs: wearableMetricsDaily.hrvMs,
        restingHrBpm: wearableMetricsDaily.restingHrBpm,
        steps: wearableMetricsDaily.steps,
        activeMinutes: wearableMetricsDaily.activeMinutes,
        caloriesBurned: wearableMetricsDaily.caloriesBurned,
        readinessScore: wearableMetricsDaily.readinessScore,
        strainScore: wearableMetricsDaily.strainScore,
        workoutCount: wearableMetricsDaily.workoutCount,
        vo2MaxMlKgMin: wearableMetricsDaily.vo2MaxMlKgMin,
        createdAt: wearableMetricsDaily.createdAt,
        updatedAt: wearableMetricsDaily.updatedAt,
      })
      .from(wearableMetricsDaily)
      .where(and(eq(wearableMetricsDaily.userId, userId), sql`${wearableMetricsDaily.sleepMinutes} IS NOT NULL`))
      .orderBy(desc(wearableMetricsDaily.date));
    // Honour provider priority (100% of the time): collapse multi-provider days
    // to one canonical row per date via the shared per-metric merge, instead of
    // letting arbitrary DB row order decide which provider wins.
    const { mergeMetricsPerDay, getConnectedOauthProvider, stripNonOauthPhysio } = await import("./wearables");
    // Same rule as readiness: while WHOOP/Oura is connected, Apple Health /
    // Health Connect never supply sleep (the WHOOP app writes its own data
    // into Apple Health, so a half-recorded night would show up here while
    // readiness ignored it). A day the wearable has nothing for shows no data.
    const oauthProvider = await getConnectedOauthProvider(userId);
    const wearRows = mergeMetricsPerDay(wearRowsRaw as any)
      .map((r: any) => (oauthProvider ? stripNonOauthPhysio(r) : r))
      .filter((r: any) => !!r && r.sleepMinutes != null);

    const byDate = new Map<string, SleepEntryWithSource>();

    for (const w of wearRows) {
      const d = w.date;
      byDate.set(d, {
        id: 0, userId: w.userId,
        date: new Date(`${d}T00:00:00Z`),
        durationMinutes: w.sleepMinutes ?? 0,
        quality: null,
        bedTime: null,
        wakeTime: null,
        deepSleepMinutes: w.sleepDeepMinutes ?? null,
        lightSleepMinutes: w.sleepLightMinutes ?? null,
        remSleepMinutes: w.sleepRemMinutes ?? null,
        awakeMinutes: w.sleepAwakeMinutes ?? null,
        sleepScore: w.sleepScore ?? null,
        notes: null,
        createdAt: w.createdAt,
        source: "wearable",
      } as SleepEntryWithSource);
    }

    for (const m of manual) {
      const d = m.date.toISOString().slice(0, 10);
      if (!byDate.has(d)) {
        byDate.set(d, { ...m, source: "manual" });
      }
    }

    const merged = Array.from(byDate.values()).sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    if (limit) return merged.slice(0, limit);
    return merged;
  }

  /** Legacy raw manual sleep entries (kept for write paths). */
  async getSleepEntriesRaw(userId: string, limit?: number): Promise<SleepEntry[]> {
    const query = db
      .select()
      .from(sleepEntries)
      .where(eq(sleepEntries.userId, userId))
      .orderBy(desc(sleepEntries.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createSleepEntry(entry: InsertSleepEntry): Promise<SleepEntry> {
    const [created] = await db
      .insert(sleepEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteSleepEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(sleepEntries)
      .where(and(eq(sleepEntries.id, id), eq(sleepEntries.userId, userId)));
  }

  // ============================================
  // PROGRESS TRACKING - Steps
  // ============================================

  /**
   * Read-time merge of wearable metrics and manual step entries.
   * Wearable data wins per day when present; manual entries fill gaps.
   */
  async getStepEntries(userId: string, limit?: number): Promise<StepEntryWithSource[]> {
    const manual = await db
      .select()
      .from(stepEntries)
      .where(eq(stepEntries.userId, userId))
      .orderBy(desc(stepEntries.date));

    const wearRowsRaw = await db
      // Explicit projection: every column EXCEPT `raw`, the provider audit
      // payload. Nothing on this path reads `raw`, but a bare .select() pulled
      // that JSONB blob for every wearable row the user has ever had, which is
      // what made this query scale with wearable history. Every other column
      // is kept: mergeMetricsPerDay() needs `provider` for priority and reads
      // all physio/activity fields plus strainScore.
      .select({
        id: wearableMetricsDaily.id,
        userId: wearableMetricsDaily.userId,
        provider: wearableMetricsDaily.provider,
        date: wearableMetricsDaily.date,
        sleepMinutes: wearableMetricsDaily.sleepMinutes,
        sleepDeepMinutes: wearableMetricsDaily.sleepDeepMinutes,
        sleepRemMinutes: wearableMetricsDaily.sleepRemMinutes,
        sleepLightMinutes: wearableMetricsDaily.sleepLightMinutes,
        sleepAwakeMinutes: wearableMetricsDaily.sleepAwakeMinutes,
        sleepScore: wearableMetricsDaily.sleepScore,
        hrvMs: wearableMetricsDaily.hrvMs,
        restingHrBpm: wearableMetricsDaily.restingHrBpm,
        steps: wearableMetricsDaily.steps,
        activeMinutes: wearableMetricsDaily.activeMinutes,
        caloriesBurned: wearableMetricsDaily.caloriesBurned,
        readinessScore: wearableMetricsDaily.readinessScore,
        strainScore: wearableMetricsDaily.strainScore,
        workoutCount: wearableMetricsDaily.workoutCount,
        vo2MaxMlKgMin: wearableMetricsDaily.vo2MaxMlKgMin,
        createdAt: wearableMetricsDaily.createdAt,
        updatedAt: wearableMetricsDaily.updatedAt,
      })
      .from(wearableMetricsDaily)
      .where(and(eq(wearableMetricsDaily.userId, userId), sql`${wearableMetricsDaily.steps} IS NOT NULL`))
      .orderBy(desc(wearableMetricsDaily.date));
    // Honour provider priority (100% of the time): collapse multi-provider days
    // to one canonical row per date via the shared per-metric merge, instead of
    // letting arbitrary DB row order decide which provider wins.
    const { mergeMetricsPerDay } = await import("./wearables");
    const wearRows = mergeMetricsPerDay(wearRowsRaw as any);

    const byDate = new Map<string, StepEntryWithSource>();

    for (const w of wearRows) {
      const d = w.date;
      byDate.set(d, {
        id: 0, userId: w.userId,
        date: new Date(`${d}T00:00:00Z`),
        steps: w.steps ?? 0,
        distance: null,
        activeMinutes: w.activeMinutes ?? null,
        notes: null,
        createdAt: w.createdAt,
        source: "wearable",
      } as StepEntryWithSource);
    }

    for (const m of manual) {
      const d = m.date.toISOString().slice(0, 10);
      if (!byDate.has(d)) {
        byDate.set(d, { ...m, source: "manual" });
      }
    }

    const merged = Array.from(byDate.values()).sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    if (limit) return merged.slice(0, limit);
    return merged;
  }

  /** Legacy raw manual step entries (kept for write paths). */
  async getStepEntriesRaw(userId: string, limit?: number): Promise<StepEntry[]> {
    const query = db
      .select()
      .from(stepEntries)
      .where(eq(stepEntries.userId, userId))
      .orderBy(desc(stepEntries.date));

    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createStepEntry(entry: InsertStepEntry): Promise<StepEntry> {
    const [created] = await db
      .insert(stepEntries)
      .values(entry)
      .returning();
    return created;
  }

  async updateStepEntry(id: number, userId: string, data: Partial<{ steps: number; distance: number | null; activeMinutes: number | null; notes: string | null }>): Promise<StepEntry | undefined> {
    const [updated] = await db
      .update(stepEntries)
      .set(data)
      .where(and(eq(stepEntries.id, id), eq(stepEntries.userId, userId)))
      .returning();
    return updated;
  }

  async deleteStepEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(stepEntries)
      .where(and(eq(stepEntries.id, id), eq(stepEntries.userId, userId)));
  }

  // ============================================
  // PROGRESS TRACKING - Stress/Burnout
  // ============================================

  async getStressEntries(userId: string, limit?: number): Promise<StressEntry[]> {
    const query = db
      .select()
      .from(stressEntries)
      .where(eq(stressEntries.userId, userId))
      .orderBy(desc(stressEntries.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createStressEntry(entry: InsertStressEntry): Promise<StressEntry> {
    const [created] = await db
      .insert(stressEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteStressEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(stressEntries)
      .where(and(eq(stressEntries.id, id), eq(stressEntries.userId, userId)));
  }

  // ============================================
  // PROGRESS TRACKING - Workout History
  // ============================================

  async getCompletedWorkoutLogs(userId: string, limit?: number): Promise<WorkoutLog[]> {
    const query = db
      .select()
      .from(workoutLogs)
      .where(and(
        eq(workoutLogs.userId, userId),
        eq(workoutLogs.status, 'completed')
      ))
      .orderBy(desc(workoutLogs.completedAt));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  // ============================================
  // PROGRESS TRACKING - Exercise Snapshots (PRs)
  // ============================================

  async getAllExerciseSnapshots(userId: string): Promise<ExerciseSnapshot[]> {
    return db
      .select()
      .from(exerciseSnapshots)
      .where(eq(exerciseSnapshots.userId, userId))
      .orderBy(desc(exerciseSnapshots.updatedAt));
  }

  // ============================================
  // PROGRESS TRACKING - Body Fat
  // ============================================

  async getBodyFatEntries(userId: string, limit?: number): Promise<BodyFatEntry[]> {
    const query = db
      .select()
      .from(bodyFatEntries)
      .where(eq(bodyFatEntries.userId, userId))
      .orderBy(desc(bodyFatEntries.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async getBodyFatEntryById(id: number, userId: string): Promise<BodyFatEntry | null> {
    const [entry] = await db
      .select()
      .from(bodyFatEntries)
      .where(and(eq(bodyFatEntries.id, id), eq(bodyFatEntries.userId, userId)))
      .limit(1);
    return entry || null;
  }

  async createBodyFatEntry(entry: InsertBodyFatEntry): Promise<BodyFatEntry> {
    const [created] = await db
      .insert(bodyFatEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteBodyFatEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(bodyFatEntries)
      .where(and(eq(bodyFatEntries.id, id), eq(bodyFatEntries.userId, userId)));
  }

  async getBodyFatByDate(userId: string, date: Date): Promise<BodyFatEntry | null> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const [entry] = await db
      .select()
      .from(bodyFatEntries)
      .where(and(
        eq(bodyFatEntries.userId, userId),
        gte(bodyFatEntries.date, startOfDay),
        lte(bodyFatEntries.date, endOfDay)
      ))
      .limit(1);
    return entry || null;
  }

  async updateBodyFatEntry(id: number, userId: string, updates: Partial<InsertBodyFatEntry>): Promise<BodyFatEntry | null> {
    const [updated] = await db
      .update(bodyFatEntries)
      .set(updates)
      .where(and(eq(bodyFatEntries.id, id), eq(bodyFatEntries.userId, userId)))
      .returning();
    return updated || null;
  }

  // ============================================
  // PROGRESS TRACKING - Resting Heart Rate
  // ============================================

  /**
   * Read-time merge of wearable metrics and manual resting HR entries.
   * Wearable data wins per day when present; manual entries fill gaps.
   */
  async getRestingHREntries(userId: string, limit?: number): Promise<RestingHREntryWithSource[]> {
    const manual = await db
      .select()
      .from(restingHREntries)
      .where(eq(restingHREntries.userId, userId))
      .orderBy(desc(restingHREntries.date));

    // Merge multi-provider rows to ONE per day via the per-metric hierarchy
    // (oura > whoop > apple > google) BEFORE mapping. Previously the raw rows
    // were deduped by insertion order, so on days with two providers an
    // arbitrary provider won instead of the highest-priority one.
    const { getMergedDailyMetrics } = await import("./wearables");
    const mergedWear = await getMergedDailyMetrics(userId, 400);

    const byDate = new Map<string, RestingHREntryWithSource>();

    for (const w of mergedWear) {
      if (w.restingHrBpm === null || w.restingHrBpm === undefined) continue;
      const d = w.date;
      byDate.set(d, {
        id: 0, userId: w.userId,
        date: new Date(`${d}T00:00:00Z`),
        bpm: w.restingHrBpm ?? 0,
        notes: null,
        createdAt: w.createdAt,
        source: "wearable",
      } as RestingHREntryWithSource);
    }

    for (const m of manual) {
      const d = m.date.toISOString().slice(0, 10);
      if (!byDate.has(d)) {
        byDate.set(d, { ...m, source: "manual" });
      }
    }

    const merged = Array.from(byDate.values()).sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    if (limit) return merged.slice(0, limit);
    return merged;
  }

  /** Legacy raw manual resting HR entries (kept for write paths). */
  async getRestingHREntriesRaw(userId: string, limit?: number): Promise<RestingHREntry[]> {
    const query = db
      .select()
      .from(restingHREntries)
      .where(eq(restingHREntries.userId, userId))
      .orderBy(desc(restingHREntries.date));

    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createRestingHREntry(entry: InsertRestingHREntry): Promise<RestingHREntry> {
    const [created] = await db
      .insert(restingHREntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteRestingHREntry(id: number, userId: string): Promise<void> {
    await db
      .delete(restingHREntries)
      .where(and(eq(restingHREntries.id, id), eq(restingHREntries.userId, userId)));
  }

  // ============================================
  // PROGRESS TRACKING - HRV
  // ============================================

  async getHRVEntries(userId: string): Promise<{ id: number; date: string; hrvMs: number }[]> {
    // Collapse multi-provider rows to ONE per day using the per-metric
    // hierarchy (oura > whoop > apple > google). Returning raw rows produced
    // duplicate points per day when two providers were connected.
    const { getMergedDailyMetrics } = await import("./wearables");
    const merged = await getMergedDailyMetrics(userId, 400);
    return merged
      .filter(r => r.hrvMs !== null && r.hrvMs !== undefined)
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(r => ({
        id: r.id,
        date: r.date,
        hrvMs: r.hrvMs ?? 0,
      }));
  }

  // ============================================
  // PROGRESS TRACKING - VO2 Max
  // ============================================

  async getVO2MaxEntries(userId: string): Promise<{ id: number; date: string; vo2MaxMlKgMin: number }[]> {
    const rowsRaw = await db
      .select()
      .from(wearableMetricsDaily)
      .where(and(eq(wearableMetricsDaily.userId, userId), sql`${wearableMetricsDaily.vo2MaxMlKgMin} IS NOT NULL`))
      .orderBy(desc(wearableMetricsDaily.date));
    // Honour provider priority (100% of the time): collapse multi-provider days
    // to one canonical row per date via the shared per-metric merge, instead of
    // letting arbitrary DB row order decide which provider wins.
    const { mergeMetricsPerDay } = await import("./wearables");
    const rows = mergeMetricsPerDay(rowsRaw as any);

    return rows.map(r => ({
      id: r.id,
      date: r.date,
      vo2MaxMlKgMin: r.vo2MaxMlKgMin ?? 0,
    }));
  }

  // ============================================
  // PROGRESS TRACKING - Blood Pressure
  // ============================================

  async getBloodPressureEntries(userId: string, limit?: number): Promise<BloodPressureEntry[]> {
    const query = db
      .select()
      .from(bloodPressureEntries)
      .where(eq(bloodPressureEntries.userId, userId))
      .orderBy(desc(bloodPressureEntries.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createBloodPressureEntry(entry: InsertBloodPressureEntry): Promise<BloodPressureEntry> {
    const [created] = await db
      .insert(bloodPressureEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteBloodPressureEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(bloodPressureEntries)
      .where(and(eq(bloodPressureEntries.id, id), eq(bloodPressureEntries.userId, userId)));
  }

  // ============================================
  // PROGRESS TRACKING - Lean Body Mass
  // ============================================

  async getLeanBodyMassEntries(userId: string, limit?: number): Promise<LeanBodyMassEntry[]> {
    const query = db
      .select()
      .from(leanBodyMassEntries)
      .where(eq(leanBodyMassEntries.userId, userId))
      .orderBy(desc(leanBodyMassEntries.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createLeanBodyMassEntry(entry: InsertLeanBodyMassEntry): Promise<LeanBodyMassEntry> {
    const [created] = await db
      .insert(leanBodyMassEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteLeanBodyMassEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(leanBodyMassEntries)
      .where(and(eq(leanBodyMassEntries.id, id), eq(leanBodyMassEntries.userId, userId)));
  }

  async getLeanBodyMassByDate(userId: string, date: Date): Promise<LeanBodyMassEntry | null> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    const [entry] = await db
      .select()
      .from(leanBodyMassEntries)
      .where(and(
        eq(leanBodyMassEntries.userId, userId),
        gte(leanBodyMassEntries.date, startOfDay),
        lte(leanBodyMassEntries.date, endOfDay)
      ))
      .limit(1);
    return entry || null;
  }

  async updateLeanBodyMassEntry(id: number, userId: string, updates: Partial<InsertLeanBodyMassEntry>): Promise<LeanBodyMassEntry | null> {
    const [updated] = await db
      .update(leanBodyMassEntries)
      .set(updates)
      .where(and(eq(leanBodyMassEntries.id, id), eq(leanBodyMassEntries.userId, userId)))
      .returning();
    return updated || null;
  }

  // ============================================
  // PROGRESS TRACKING - Caloric Intake
  // ============================================

  async getCaloricIntakeEntries(userId: string, limit?: number): Promise<CaloricIntakeEntry[]> {
    const query = db
      .select()
      .from(caloricIntakeEntries)
      .where(eq(caloricIntakeEntries.userId, userId))
      .orderBy(desc(caloricIntakeEntries.date));
    
    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createCaloricIntakeEntry(entry: InsertCaloricIntakeEntry): Promise<CaloricIntakeEntry> {
    const [created] = await db
      .insert(caloricIntakeEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteCaloricIntakeEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(caloricIntakeEntries)
      .where(and(eq(caloricIntakeEntries.id, id), eq(caloricIntakeEntries.userId, userId)));
  }

  // ============================================
  // PROGRESS TRACKING - Caloric Burn
  // ============================================

  async getCaloricBurnEntries(userId: string, limit?: number): Promise<any[]> {
    const manual = await db
      .select()
      .from(caloricBurnEntries)
      .where(eq(caloricBurnEntries.userId, userId))
      .orderBy(desc(caloricBurnEntries.date));

    const wearRowsRaw = await db
      // Explicit projection: every column EXCEPT `raw`, the provider audit
      // payload. Nothing on this path reads `raw`, but a bare .select() pulled
      // that JSONB blob for every wearable row the user has ever had, which is
      // what made this query scale with wearable history. Every other column
      // is kept: mergeMetricsPerDay() needs `provider` for priority and reads
      // all physio/activity fields plus strainScore.
      .select({
        id: wearableMetricsDaily.id,
        userId: wearableMetricsDaily.userId,
        provider: wearableMetricsDaily.provider,
        date: wearableMetricsDaily.date,
        sleepMinutes: wearableMetricsDaily.sleepMinutes,
        sleepDeepMinutes: wearableMetricsDaily.sleepDeepMinutes,
        sleepRemMinutes: wearableMetricsDaily.sleepRemMinutes,
        sleepLightMinutes: wearableMetricsDaily.sleepLightMinutes,
        sleepAwakeMinutes: wearableMetricsDaily.sleepAwakeMinutes,
        sleepScore: wearableMetricsDaily.sleepScore,
        hrvMs: wearableMetricsDaily.hrvMs,
        restingHrBpm: wearableMetricsDaily.restingHrBpm,
        steps: wearableMetricsDaily.steps,
        activeMinutes: wearableMetricsDaily.activeMinutes,
        caloriesBurned: wearableMetricsDaily.caloriesBurned,
        readinessScore: wearableMetricsDaily.readinessScore,
        strainScore: wearableMetricsDaily.strainScore,
        workoutCount: wearableMetricsDaily.workoutCount,
        vo2MaxMlKgMin: wearableMetricsDaily.vo2MaxMlKgMin,
        createdAt: wearableMetricsDaily.createdAt,
        updatedAt: wearableMetricsDaily.updatedAt,
      })
      .from(wearableMetricsDaily)
      .where(and(eq(wearableMetricsDaily.userId, userId), sql`${wearableMetricsDaily.caloriesBurned} IS NOT NULL`))
      .orderBy(desc(wearableMetricsDaily.date));
    // Honour provider priority (100% of the time): collapse multi-provider days
    // to one canonical row per date via the shared per-metric merge, instead of
    // letting arbitrary DB row order decide which provider wins.
    const { mergeMetricsPerDay } = await import("./wearables");
    const wearRows = mergeMetricsPerDay(wearRowsRaw as any);

    const byDate = new Map<string, any>();

    for (const w of wearRows) {
      const d = w.date;
      byDate.set(d, {
        id: 0,
        userId: w.userId,
        date: new Date(`${d}T00:00:00Z`),
        calories: w.caloriesBurned ?? 0,
        notes: null,
        createdAt: w.createdAt,
        source: "wearable",
      });
    }

    for (const m of manual) {
      const d = m.date.toISOString().slice(0, 10);
      if (!byDate.has(d)) {
        byDate.set(d, { ...m, source: "manual" });
      }
    }

    const merged = Array.from(byDate.values()).sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    if (limit) return merged.slice(0, limit);
    return merged;
  }

  async createCaloricBurnEntry(entry: InsertCaloricBurnEntry): Promise<CaloricBurnEntry> {
    const [created] = await db
      .insert(caloricBurnEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteCaloricBurnEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(caloricBurnEntries)
      .where(and(eq(caloricBurnEntries.id, id), eq(caloricBurnEntries.userId, userId)));
  }

  // ============================================
  // EXERCISE MINUTES
  // ============================================

  /**
   * Read-time merge of wearable metrics and manual exercise-minutes entries.
   * Wearable data wins per day when present; manual entries fill gaps.
   */
  async getExerciseMinutesEntries(userId: string, limit?: number): Promise<ExerciseMinutesEntryWithSource[]> {
    const manual = await db
      .select()
      .from(exerciseMinutesEntries)
      .where(eq(exerciseMinutesEntries.userId, userId))
      .orderBy(desc(exerciseMinutesEntries.date));

    const wearRowsRaw = await db
      // Explicit projection: every column EXCEPT `raw`, the provider audit
      // payload. Nothing on this path reads `raw`, but a bare .select() pulled
      // that JSONB blob for every wearable row the user has ever had, which is
      // what made this query scale with wearable history. Every other column
      // is kept: mergeMetricsPerDay() needs `provider` for priority and reads
      // all physio/activity fields plus strainScore.
      .select({
        id: wearableMetricsDaily.id,
        userId: wearableMetricsDaily.userId,
        provider: wearableMetricsDaily.provider,
        date: wearableMetricsDaily.date,
        sleepMinutes: wearableMetricsDaily.sleepMinutes,
        sleepDeepMinutes: wearableMetricsDaily.sleepDeepMinutes,
        sleepRemMinutes: wearableMetricsDaily.sleepRemMinutes,
        sleepLightMinutes: wearableMetricsDaily.sleepLightMinutes,
        sleepAwakeMinutes: wearableMetricsDaily.sleepAwakeMinutes,
        sleepScore: wearableMetricsDaily.sleepScore,
        hrvMs: wearableMetricsDaily.hrvMs,
        restingHrBpm: wearableMetricsDaily.restingHrBpm,
        steps: wearableMetricsDaily.steps,
        activeMinutes: wearableMetricsDaily.activeMinutes,
        caloriesBurned: wearableMetricsDaily.caloriesBurned,
        readinessScore: wearableMetricsDaily.readinessScore,
        strainScore: wearableMetricsDaily.strainScore,
        workoutCount: wearableMetricsDaily.workoutCount,
        vo2MaxMlKgMin: wearableMetricsDaily.vo2MaxMlKgMin,
        createdAt: wearableMetricsDaily.createdAt,
        updatedAt: wearableMetricsDaily.updatedAt,
      })
      .from(wearableMetricsDaily)
      .where(and(eq(wearableMetricsDaily.userId, userId), sql`${wearableMetricsDaily.activeMinutes} IS NOT NULL`))
      .orderBy(desc(wearableMetricsDaily.date));
    // Honour provider priority (100% of the time): collapse multi-provider days
    // to one canonical row per date via the shared per-metric merge, instead of
    // letting arbitrary DB row order decide which provider wins.
    const { mergeMetricsPerDay } = await import("./wearables");
    const wearRows = mergeMetricsPerDay(wearRowsRaw as any);

    const byDate = new Map<string, ExerciseMinutesEntryWithSource>();

    for (const w of wearRows) {
      const d = w.date;
      byDate.set(d, {
        id: 0, userId: w.userId,
        date: new Date(`${d}T00:00:00Z`),
        minutes: w.activeMinutes ?? 0,
        notes: null,
        createdAt: w.createdAt,
        source: "wearable",
      } as ExerciseMinutesEntryWithSource);
    }

    for (const m of manual) {
      const d = m.date.toISOString().slice(0, 10);
      if (!byDate.has(d)) {
        byDate.set(d, { ...m, source: "manual" });
      }
    }

    const merged = Array.from(byDate.values()).sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    if (limit) return merged.slice(0, limit);
    return merged;
  }

  /** Legacy raw manual exercise-minutes entries (kept for write paths). */
  async getExerciseMinutesEntriesRaw(userId: string, limit?: number): Promise<ExerciseMinutesEntry[]> {
    const query = db
      .select()
      .from(exerciseMinutesEntries)
      .where(eq(exerciseMinutesEntries.userId, userId))
      .orderBy(desc(exerciseMinutesEntries.date));

    if (limit) {
      return query.limit(limit);
    }
    return query;
  }

  async createExerciseMinutesEntry(entry: InsertExerciseMinutesEntry): Promise<ExerciseMinutesEntry> {
    const [created] = await db
      .insert(exerciseMinutesEntries)
      .values(entry)
      .returning();
    return created;
  }

  async deleteExerciseMinutesEntry(id: number, userId: string): Promise<void> {
    await db
      .delete(exerciseMinutesEntries)
      .where(and(eq(exerciseMinutesEntries.id, id), eq(exerciseMinutesEntries.userId, userId)));
  }

  // ============================================
  // NUTRITION TRACKING
  // ============================================

  async getNutritionGoal(userId: string): Promise<NutritionGoal | undefined> {
    const [goal] = await db
      .select()
      .from(nutritionGoals)
      .where(and(eq(nutritionGoals.userId, userId), eq(nutritionGoals.isActive, true)))
      .limit(1);
    return goal;
  }

  async createOrUpdateNutritionGoal(userId: string, goal: { calorieTarget: number; proteinTarget: number; carbsTarget: number; fatTarget: number }): Promise<NutritionGoal> {
    const existing = await this.getNutritionGoal(userId);
    
    if (existing) {
      const [updated] = await db
        .update(nutritionGoals)
        .set({
          ...goal,
          updatedAt: new Date(),
        })
        .where(eq(nutritionGoals.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(nutritionGoals)
        .values({
          userId,
          ...goal,
        })
        .returning();
      return created;
    }
  }

  async getFoodLogsForDate(userId: string, date: Date): Promise<FoodLog[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return db
      .select()
      .from(foodLogs)
      .where(
        and(
          eq(foodLogs.userId, userId),
          gte(foodLogs.date, startOfDay),
          lte(foodLogs.date, endOfDay)
        )
      )
      .orderBy(desc(foodLogs.createdAt));
  }

  async getNutritionHistory(userId: string, days: number): Promise<{ date: string; calories: number; protein: number; carbs: number; fat: number }[]> {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    startDate.setHours(0, 0, 0, 0);

    // Fetch from old foodLogs table
    const oldLogs = await db
      .select()
      .from(foodLogs)
      .where(
        and(
          eq(foodLogs.userId, userId),
          gte(foodLogs.date, startDate),
          lte(foodLogs.date, endDate)
        )
      );

    // Fetch from new meal-based system (mealLogs + mealFoodEntries)
    const mealLogsData = await db
      .select()
      .from(mealLogs)
      .where(
        and(
          eq(mealLogs.userId, userId),
          gte(mealLogs.date, startDate),
          lte(mealLogs.date, endDate)
        )
      );

    const mealLogIds = mealLogsData.map(ml => ml.id);
    let mealFoodEntriesData: any[] = [];
    if (mealLogIds.length > 0) {
      mealFoodEntriesData = await db
        .select({
          mealLogId: mealFoodEntries.mealLogId,
          calories: mealFoodEntries.calories,
          protein: mealFoodEntries.protein,
          carbs: mealFoodEntries.carbs,
          fat: mealFoodEntries.fat,
          mealDate: mealLogs.date,
        })
        .from(mealFoodEntries)
        .innerJoin(mealLogs, eq(mealFoodEntries.mealLogId, mealLogs.id))
        .where(inArray(mealFoodEntries.mealLogId, mealLogIds));
    }

    // Group by date and sum
    const grouped: Record<string, { calories: number; protein: number; carbs: number; fat: number }> = {};
    
    for (let i = 0; i < days; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      grouped[key] = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    }

    // Add old food logs
    for (const log of oldLogs) {
      const key = new Date(log.date).toISOString().split('T')[0];
      if (grouped[key]) {
        grouped[key].calories += log.calories || 0;
        grouped[key].protein += log.protein || 0;
        grouped[key].carbs += log.carbs || 0;
        grouped[key].fat += log.fat || 0;
      }
    }

    // Add new meal food entries
    for (const entry of mealFoodEntriesData) {
      const key = new Date(entry.mealDate).toISOString().split('T')[0];
      if (grouped[key]) {
        grouped[key].calories += entry.calories || 0;
        grouped[key].protein += entry.protein || 0;
        grouped[key].carbs += entry.carbs || 0;
        grouped[key].fat += entry.fat || 0;
      }
    }

    return Object.entries(grouped)
      .map(([date, totals]) => ({ date, ...totals }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  async createFoodLog(log: InsertFoodLog): Promise<FoodLog> {
    const [created] = await db
      .insert(foodLogs)
      .values(log)
      .returning();
    return created;
  }

  async updateFoodLog(id: number, updates: Partial<InsertFoodLog>, userId: string): Promise<FoodLog | undefined> {
    const [updated] = await db
      .update(foodLogs)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(and(eq(foodLogs.id, id), eq(foodLogs.userId, userId)))
      .returning();
    return updated;
  }

  async deleteFoodLog(id: number, userId: string): Promise<boolean> {
    const rows = await db.delete(foodLogs)
      .where(and(eq(foodLogs.id, id), eq(foodLogs.userId, userId)))
      .returning({ id: foodLogs.id });
    return rows.length > 0;
  }

  // ============================================
  // SUPPLEMENT STACK
  // ============================================

  async getUserSupplements(userId: string): Promise<Supplement[]> {
    return db
      .select()
      .from(supplements)
      .where(and(eq(supplements.userId, userId), eq(supplements.isActive, true)))
      .orderBy(supplements.timeOfDay, supplements.name);
  }

  async getAllUserSupplements(userId: string): Promise<Supplement[]> {
    return db
      .select()
      .from(supplements)
      .where(eq(supplements.userId, userId))
      .orderBy(supplements.timeOfDay, supplements.name);
  }

  async createSupplement(supplement: InsertSupplement): Promise<Supplement> {
    const [created] = await db
      .insert(supplements)
      .values(supplement)
      .returning();
    return created;
  }

  async updateSupplement(id: number, data: Partial<InsertSupplement>): Promise<Supplement> {
    const [updated] = await db
      .update(supplements)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(supplements.id, id))
      .returning();
    return updated;
  }

  async deleteSupplement(id: number, userId: string): Promise<boolean> {
    const updated = await db
      .update(supplements)
      .set({ isActive: false })
      .where(and(eq(supplements.id, id), eq(supplements.userId, userId)))
      .returning({ id: supplements.id });
    return updated.length > 0;
  }

  async permanentlyDeleteSupplement(id: number, userId: string): Promise<boolean> {
    const owned = await db.select({ id: supplements.id }).from(supplements)
      .where(and(eq(supplements.id, id), eq(supplements.userId, userId)))
      .limit(1);
    if (owned.length === 0) return false;
    await db.delete(supplementLogs).where(eq(supplementLogs.supplementId, id));
    await db.delete(supplements).where(eq(supplements.id, id));
    return true;
  }

  async hasSupplementLogs(supplementId: number, userId?: string): Promise<boolean> {
    const logs = await db
      .select()
      .from(supplementLogs)
      .where(
        and(
          eq(supplementLogs.supplementId, supplementId),
          eq(supplementLogs.taken, true),
          ...(userId ? [eq(supplementLogs.userId, userId)] : [])
        )
      )
      .limit(1);
    return logs.length > 0;
  }

  async getSupplementById(id: number): Promise<Supplement | null> {
    const [supplement] = await db
      .select()
      .from(supplements)
      .where(eq(supplements.id, id));
    return supplement || null;
  }

  async getSupplementLogs(userId: string, supplementId: number): Promise<SupplementLog[]> {
    return db
      .select()
      .from(supplementLogs)
      .where(
        and(
          eq(supplementLogs.userId, userId),
          eq(supplementLogs.supplementId, supplementId),
          eq(supplementLogs.taken, true)
        )
      )
      .orderBy(desc(supplementLogs.date));
  }

  async getSupplementStats(userId: string, supplementId: number): Promise<{ totalLogs: number; currentStreak: number; longestStreak: number; monthlyPercentage: number }> {
    // Get the supplement to check its frequency
    const supplement = await this.getSupplementById(supplementId);
    const frequency = supplement?.frequency || 1; // Default to daily if not set

    const logs = await db
      .select()
      .from(supplementLogs)
      .where(
        and(
          eq(supplementLogs.userId, userId),
          eq(supplementLogs.supplementId, supplementId),
          eq(supplementLogs.taken, true)
        )
      )
      .orderBy(desc(supplementLogs.date));

    const totalLogs = logs.length;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Calculate current streak (accounting for frequency)
    let currentStreak = 0;
    let expectedDate = new Date(today);
    
    for (let i = 0; i < logs.length; i++) {
      const logDate = new Date(logs[i].date);
      logDate.setHours(0, 0, 0, 0);
      
      // Allow for some flexibility: log can be within frequency days of expected date
      const daysDiff = Math.abs((expectedDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff <= frequency) {
        currentStreak++;
        // Move expected date back by frequency days from the log date
        expectedDate = new Date(logDate);
        expectedDate.setDate(expectedDate.getDate() - frequency);
      } else {
        break;
      }
    }
    
    // Calculate longest streak (accounting for frequency)
    let longestStreak = 0;
    let tempStreak = 0;
    let prevDate: Date | null = null;
    
    for (const log of logs) {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);
      
      if (prevDate) {
        const dayDiff = (prevDate.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24);
        // For frequency-based supplements, consecutive is within frequency+1 days
        if (dayDiff <= frequency + 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      } else {
        tempStreak = 1;
      }
      prevDate = logDate;
    }
    longestStreak = Math.max(longestStreak, tempStreak);
    
    // Calculate monthly percentage (accounting for frequency)
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const daysInMonth = today.getDate();
    const expectedLogsThisMonth = Math.ceil(daysInMonth / frequency);
    const logsThisMonth = logs.filter(log => {
      const logDate = new Date(log.date);
      return logDate >= monthStart && logDate <= today;
    }).length;
    const monthlyPercentage = expectedLogsThisMonth > 0 ? Math.min(100, Math.round((logsThisMonth / expectedLogsThisMonth) * 100)) : 0;
    
    return { totalLogs, currentStreak, longestStreak, monthlyPercentage };
  }

  async getSupplementLogsForDate(userId: string, date: Date): Promise<SupplementLog[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return db
      .select()
      .from(supplementLogs)
      .where(
        and(
          eq(supplementLogs.userId, userId),
          gte(supplementLogs.date, startOfDay),
          lte(supplementLogs.date, endOfDay)
        )
      );
  }

  async toggleSupplementTaken(userId: string, supplementId: number, date: Date): Promise<{ taken: boolean }> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    // Check if log exists for today
    const [existingLog] = await db
      .select()
      .from(supplementLogs)
      .where(
        and(
          eq(supplementLogs.userId, userId),
          eq(supplementLogs.supplementId, supplementId),
          gte(supplementLogs.date, startOfDay),
          lte(supplementLogs.date, endOfDay)
        )
      );

    if (existingLog) {
      // Toggle existing
      const newTaken = !existingLog.taken;
      await db
        .update(supplementLogs)
        .set({
          taken: newTaken,
          takenAt: newTaken ? new Date() : null,
        })
        .where(eq(supplementLogs.id, existingLog.id));
      return { taken: newTaken };
    } else {
      // Create new log as taken
      await db
        .insert(supplementLogs)
        .values({
          userId,
          supplementId,
          date: startOfDay,
          taken: true,
          takenAt: new Date(),
        });
      return { taken: true };
    }
  }

  // ============================================
  // Enhanced Meal/Food Operations
  // ============================================

  async getMealLogsForDate(userId: string, date: Date): Promise<MealLog[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return db
      .select()
      .from(mealLogs)
      .where(
        and(
          eq(mealLogs.userId, userId),
          gte(mealLogs.date, startOfDay),
          lte(mealLogs.date, endOfDay)
        )
      )
      .orderBy(mealLogs.mealTime);
  }

  async getMealLogWithFoods(mealLogId: number): Promise<{ mealLog: MealLog; foods: MealFoodEntry[] } | null> {
    const [mealLog] = await db.select().from(mealLogs).where(eq(mealLogs.id, mealLogId));
    if (!mealLog) return null;
    
    const foods = await db
      .select()
      .from(mealFoodEntries)
      .where(eq(mealFoodEntries.mealLogId, mealLogId))
      .orderBy(mealFoodEntries.createdAt);
    
    return { mealLog, foods };
  }

  async createMealLog(log: InsertMealLog): Promise<MealLog> {
    const [created] = await db.insert(mealLogs).values(log).returning();
    return created;
  }

  async getOrCreateMealLog(userId: string, date: Date, mealName: string): Promise<MealLog> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    // Check if meal log already exists for this date and meal name
    const [existing] = await db
      .select()
      .from(mealLogs)
      .where(
        and(
          eq(mealLogs.userId, userId),
          eq(mealLogs.mealName, mealName),
          gte(mealLogs.date, startOfDay),
          lte(mealLogs.date, endOfDay)
        )
      );

    if (existing) return existing;

    // Create new meal log
    const [created] = await db
      .insert(mealLogs)
      .values({
        userId,
        date: startOfDay,
        mealName,
      })
      .returning();
    
    return created;
  }

  async deleteMealLog(id: number, userId: string): Promise<boolean> {
    const rows = await db.delete(mealLogs)
      .where(and(eq(mealLogs.id, id), eq(mealLogs.userId, userId)))
      .returning({ id: mealLogs.id });
    return rows.length > 0;
  }

  async addFoodToMeal(entry: InsertMealFoodEntry): Promise<MealFoodEntry> {
    const [created] = await db.insert(mealFoodEntries).values(entry).returning();
    
    // Also add/update food history
    const servingSize = entry.servingSize || 100;
    const servingQuantity = entry.servingQuantity || 1;
    const totalAmount = servingSize * servingQuantity;
    await this.addOrUpdateFoodHistory(entry.userId, {
      foodName: entry.foodName,
      brand: entry.brand || undefined,
      defaultServingSize: servingSize,
      defaultServingSizeUnit: entry.servingSizeUnit || 'gram',
      caloriesPer100: totalAmount > 0 ? Math.round((entry.calories / totalAmount) * 100) : entry.calories,
      proteinPer100: entry.protein && totalAmount > 0 ? (entry.protein / totalAmount) * 100 : 0,
      carbsPer100: entry.carbs && totalAmount > 0 ? (entry.carbs / totalAmount) * 100 : 0,
      fatPer100: entry.fat && totalAmount > 0 ? (entry.fat / totalAmount) * 100 : 0,
    });
    
    return created;
  }

  async updateMealFoodEntry(id: number, updates: Partial<InsertMealFoodEntry>, userId: string): Promise<MealFoodEntry | undefined> {
    const [updated] = await db
      .update(mealFoodEntries)
      .set(updates)
      .where(and(eq(mealFoodEntries.id, id), eq(mealFoodEntries.userId, userId)))
      .returning();
    return updated;
  }

  async deleteMealFoodEntry(id: number, userId: string): Promise<boolean> {
    const rows = await db.delete(mealFoodEntries)
      .where(and(eq(mealFoodEntries.id, id), eq(mealFoodEntries.userId, userId)))
      .returning({ id: mealFoodEntries.id });
    return rows.length > 0;
  }

  async getMealDayTotals(userId: string, date: Date): Promise<{ calories: number; protein: number; carbs: number; fat: number }> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const result = await db
      .select({
        totalCalories: sql<number>`COALESCE(SUM(${mealFoodEntries.calories}), 0)`,
        totalProtein: sql<number>`COALESCE(SUM(${mealFoodEntries.protein}), 0)`,
        totalCarbs: sql<number>`COALESCE(SUM(${mealFoodEntries.carbs}), 0)`,
        totalFat: sql<number>`COALESCE(SUM(${mealFoodEntries.fat}), 0)`,
      })
      .from(mealFoodEntries)
      .innerJoin(mealLogs, eq(mealFoodEntries.mealLogId, mealLogs.id))
      .where(
        and(
          eq(mealFoodEntries.userId, userId),
          gte(mealLogs.date, startOfDay),
          lte(mealLogs.date, endOfDay)
        )
      );

    return {
      calories: Number(result[0]?.totalCalories || 0),
      protein: Number(result[0]?.totalProtein || 0),
      carbs: Number(result[0]?.totalCarbs || 0),
      fat: Number(result[0]?.totalFat || 0),
    };
  }

  // ============================================
  // Food History Operations
  // ============================================

  async getUserFoodHistory(userId: string, limit: number = 50): Promise<UserFoodHistoryItem[]> {
    return db
      .select()
      .from(userFoodHistory)
      .where(eq(userFoodHistory.userId, userId))
      .orderBy(desc(userFoodHistory.lastUsedAt))
      .limit(limit);
  }

  async searchUserFoodHistory(userId: string, query: string): Promise<UserFoodHistoryItem[]> {
    return db
      .select()
      .from(userFoodHistory)
      .where(
        and(
          eq(userFoodHistory.userId, userId),
          or(
            ilike(userFoodHistory.foodName, `%${query}%`),
            ilike(userFoodHistory.brand, `%${query}%`)
          )
        )
      )
      .orderBy(desc(userFoodHistory.timesUsed))
      .limit(20);
  }

  async addOrUpdateFoodHistory(userId: string, food: Omit<InsertUserFoodHistoryItem, 'userId'>): Promise<UserFoodHistoryItem> {
    // Check if similar food already exists
    const [existing] = await db
      .select()
      .from(userFoodHistory)
      .where(
        and(
          eq(userFoodHistory.userId, userId),
          eq(userFoodHistory.foodName, food.foodName),
          food.brand ? eq(userFoodHistory.brand, food.brand) : sql`${userFoodHistory.brand} IS NULL`
        )
      );

    if (existing) {
      // Update times used and last used timestamp
      const [updated] = await db
        .update(userFoodHistory)
        .set({
          timesUsed: (existing.timesUsed || 1) + 1,
          lastUsedAt: new Date(),
        })
        .where(eq(userFoodHistory.id, existing.id))
        .returning();
      return updated;
    }

    // Create new history item
    const [created] = await db
      .insert(userFoodHistory)
      .values({
        userId,
        ...food,
      })
      .returning();
    return created;
  }

  async deleteFoodHistoryItem(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(userFoodHistory)
      .where(and(eq(userFoodHistory.id, id), eq(userFoodHistory.userId, userId)))
      .returning({ id: userFoodHistory.id });
    return deleted.length > 0;
  }

  // ============================================
  // Saved Meal Templates Operations
  // ============================================

  async getUserSavedMeals(userId: string): Promise<SavedMealTemplate[]> {
    return db
      .select()
      .from(savedMealTemplates)
      .where(eq(savedMealTemplates.userId, userId))
      .orderBy(desc(savedMealTemplates.updatedAt));
  }

  async getSavedMealWithItems(savedMealId: number, userId?: string): Promise<{ template: SavedMealTemplate; items: SavedMealItem[] } | null> {
    const [template] = await db.select().from(savedMealTemplates)
      .where(userId ? and(eq(savedMealTemplates.id, savedMealId), eq(savedMealTemplates.userId, userId)) : eq(savedMealTemplates.id, savedMealId));
    if (!template) return null;
    
    const items = await db
      .select()
      .from(savedMealItems)
      .where(eq(savedMealItems.savedMealId, savedMealId));
    
    return { template, items };
  }

  async createSavedMealTemplate(template: InsertSavedMealTemplate): Promise<SavedMealTemplate> {
    const [created] = await db.insert(savedMealTemplates).values(template).returning();
    return created;
  }

  async updateSavedMealTemplate(id: number, updates: Partial<InsertSavedMealTemplate>, userId: string): Promise<SavedMealTemplate | undefined> {
    const [updated] = await db
      .update(savedMealTemplates)
      .set({ ...updates, updatedAt: new Date() })
      .where(and(eq(savedMealTemplates.id, id), eq(savedMealTemplates.userId, userId)))
      .returning();
    return updated;
  }

  async deleteSavedMealTemplate(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(savedMealTemplates)
      .where(and(eq(savedMealTemplates.id, id), eq(savedMealTemplates.userId, userId)))
      .returning({ id: savedMealTemplates.id });
    return deleted.length > 0;
  }

  async addItemToSavedMeal(item: InsertSavedMealItem, userId?: string): Promise<SavedMealItem | undefined> {
    if (userId) {
      const owned = await db.select({ id: savedMealTemplates.id }).from(savedMealTemplates)
        .where(and(eq(savedMealTemplates.id, item.savedMealId), eq(savedMealTemplates.userId, userId)))
        .limit(1);
      if (owned.length === 0) return undefined;
    }
    const [created] = await db.insert(savedMealItems).values(item).returning();
    
    // Recalculate template totals
    await this.recalculateSavedMealTotals(item.savedMealId);
    
    return created;
  }

  async deleteItemFromSavedMeal(id: number, userId: string): Promise<boolean> {
    // Get the saved meal ID before deleting; items carry no userId so check the parent template.
    const [item] = await db
      .select({ id: savedMealItems.id, savedMealId: savedMealItems.savedMealId })
      .from(savedMealItems)
      .innerJoin(savedMealTemplates, eq(savedMealItems.savedMealId, savedMealTemplates.id))
      .where(and(eq(savedMealItems.id, id), eq(savedMealTemplates.userId, userId)));
    if (!item) return false;
    await db.delete(savedMealItems).where(eq(savedMealItems.id, id));
    await this.recalculateSavedMealTotals(item.savedMealId);
    return true;
  }

  private async recalculateSavedMealTotals(savedMealId: number): Promise<void> {
    const items = await db.select().from(savedMealItems).where(eq(savedMealItems.savedMealId, savedMealId));
    
    const totals = items.reduce((acc, item) => ({
      calories: acc.calories + item.calories,
      protein: acc.protein + (item.protein || 0),
      carbs: acc.carbs + (item.carbs || 0),
      fat: acc.fat + (item.fat || 0),
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

    await db
      .update(savedMealTemplates)
      .set({
        totalCalories: totals.calories,
        totalProtein: totals.protein,
        totalCarbs: totals.carbs,
        totalFat: totals.fat,
        updatedAt: new Date(),
      })
      .where(eq(savedMealTemplates.id, savedMealId));
  }

  async addSavedMealToLog(userId: string, savedMealId: number, mealLogId: number, servings: number): Promise<MealFoodEntry[]> {
    const savedMeal = await this.getSavedMealWithItems(savedMealId, userId);
    if (!savedMeal) return [];

    const entries: MealFoodEntry[] = [];
    for (const item of savedMeal.items) {
      const [entry] = await db
        .insert(mealFoodEntries)
        .values({
          mealLogId,
          userId,
          foodName: item.foodName,
          brand: item.brand,
          servingSize: item.servingSize,
          servingSizeUnit: item.servingSizeUnit,
          servingQuantity: item.servingQuantity * servings,
          calories: Math.round(item.calories * servings),
          protein: (item.protein || 0) * servings,
          carbs: (item.carbs || 0) * servings,
          fat: (item.fat || 0) * servings,
          sourceType: 'saved_meal',
          sourceId: savedMealId,
        })
        .returning();
      entries.push(entry);
    }

    // Update times used
    await db
      .update(savedMealTemplates)
      .set({ timesUsed: sql`${savedMealTemplates.timesUsed} + 1` })
      .where(eq(savedMealTemplates.id, savedMealId));

    return entries;
  }

  // ============================================
  // Recipe to Meal Integration
  // ============================================

  async addRecipeToMeal(userId: string, recipeId: number, mealLogId: number, servings: number): Promise<MealFoodEntry> {
    const [recipe] = await db.select().from(recipes).where(eq(recipes.id, recipeId));
    if (!recipe) throw new Error('Recipe not found');

    // Recipe macros are stored PER SERVING (see shared/schema.ts).
    // `servings` is the number of servings the user is logging, so just multiply.
    const [entry] = await db
      .insert(mealFoodEntries)
      .values({
        mealLogId,
        userId,
        foodName: recipe.title,
        servingSize: 1,
        servingSizeUnit: 'serving',
        servingQuantity: servings,
        calories: Math.round(recipe.calories * servings),
        protein: recipe.protein * servings,
        carbs: recipe.carbs * servings,
        fat: recipe.fat * servings,
        sourceType: 'recipe',
        sourceId: recipeId,
      })
      .returning();
    
    return entry;
  }

  // ============================================
  // User Meal Categories
  // ============================================

  async getUserMealCategories(userId: string): Promise<UserMealCategory[]> {
    const categories = await db
      .select()
      .from(userMealCategories)
      .where(eq(userMealCategories.userId, userId))
      .orderBy(asc(userMealCategories.displayOrder));
    
    // If no categories exist, initialize defaults
    if (categories.length === 0) {
      return this.initializeDefaultMealCategories(userId);
    }
    
    return categories;
  }

  async createUserMealCategory(category: InsertUserMealCategory): Promise<UserMealCategory> {
    const [created] = await db.insert(userMealCategories).values(category).returning();
    return created;
  }

  async updateUserMealCategory(id: number, updates: Partial<InsertUserMealCategory>, userId: string): Promise<UserMealCategory | undefined> {
    const [updated] = await db
      .update(userMealCategories)
      .set({ ...updates, updatedAt: new Date() })
      .where(and(eq(userMealCategories.id, id), eq(userMealCategories.userId, userId)))
      .returning();
    return updated;
  }

  async deleteUserMealCategory(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(userMealCategories)
      .where(and(eq(userMealCategories.id, id), eq(userMealCategories.userId, userId)))
      .returning({ id: userMealCategories.id });
    return deleted.length > 0;
  }

  async initializeDefaultMealCategories(userId: string): Promise<UserMealCategory[]> {
    // Double-check to prevent race condition duplicates
    const existing = await db
      .select()
      .from(userMealCategories)
      .where(eq(userMealCategories.userId, userId));
    
    if (existing.length > 0) {
      return existing;
    }
    
    const defaults = [
      { userId, name: 'Meal 1', displayOrder: 0, isDefault: true },
      { userId, name: 'Meal 2', displayOrder: 1, isDefault: true },
      { userId, name: 'Meal 3', displayOrder: 2, isDefault: true },
      { userId, name: 'Meal 4', displayOrder: 3, isDefault: true },
    ];
    
    const created = await db.insert(userMealCategories).values(defaults).returning();
    return created;
  }

  // ============================================
  // Breath Work Operations
  // ============================================

  async getBreathTechniques(): Promise<BreathTechnique[]> {
    return await db
      .select()
      .from(breathTechniques)
      .where(eq(breathTechniques.isActive, true))
      .orderBy(asc(breathTechniques.sortOrder));
  }

  async getBreathTechniqueById(id: number): Promise<BreathTechnique | undefined> {
    const [technique] = await db.select().from(breathTechniques).where(eq(breathTechniques.id, id));
    return technique;
  }

  async getBreathTechniqueBySlug(slug: string): Promise<BreathTechnique | undefined> {
    const [technique] = await db.select().from(breathTechniques).where(eq(breathTechniques.slug, slug));
    return technique;
  }

  async createBreathTechnique(technique: InsertBreathTechnique): Promise<BreathTechnique> {
    const [created] = await db.insert(breathTechniques).values(technique).returning();
    return created;
  }

  async updateBreathTechnique(id: number, technique: Partial<InsertBreathTechnique>): Promise<BreathTechnique> {
    const [updated] = await db.update(breathTechniques).set(technique).where(eq(breathTechniques.id, id)).returning();
    return updated;
  }

  async deleteBreathTechnique(id: number): Promise<void> {
    await db.delete(breathTechniques).where(eq(breathTechniques.id, id));
  }

  async getBreathWorkSessionLogs(userId: string, limit?: number): Promise<BreathWorkSessionLog[]> {
    if (limit) {
      return await db
        .select()
        .from(breathWorkSessionLogs)
        .where(eq(breathWorkSessionLogs.userId, userId))
        .orderBy(desc(breathWorkSessionLogs.completedAt))
        .limit(limit);
    }
    
    return await db
      .select()
      .from(breathWorkSessionLogs)
      .where(eq(breathWorkSessionLogs.userId, userId))
      .orderBy(desc(breathWorkSessionLogs.completedAt));
  }

  async createBreathWorkSessionLog(session: InsertBreathWorkSessionLog): Promise<BreathWorkSessionLog> {
    const [created] = await db.insert(breathWorkSessionLogs).values(session).returning();
    return created;
  }

  async getBreathWorkSessionLogById(id: number): Promise<BreathWorkSessionLog | null> {
    const [row] = await db
      .select()
      .from(breathWorkSessionLogs)
      .where(eq(breathWorkSessionLogs.id, id))
      .limit(1);
    return row ?? null;
  }

  async deleteBreathWorkSessionLog(id: number): Promise<void> {
    await db.delete(breathWorkSessionLogs).where(eq(breathWorkSessionLogs.id, id));
  }

  async getBreathWorkStats(userId: string): Promise<{ totalSessions: number; totalMinutes: number; currentStreak: number }> {
    const sessions = await db
      .select()
      .from(breathWorkSessionLogs)
      .where(eq(breathWorkSessionLogs.userId, userId))
      .orderBy(desc(breathWorkSessionLogs.completedAt));

    const totalSessions = sessions.length;
    const totalMinutes = Math.round(sessions.reduce((sum, s) => sum + s.durationSeconds, 0) / 60);

    // Calculate streak - count consecutive days with sessions
    let currentStreak = 0;
    if (sessions.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const sessionDates = [...new Set(sessions.map(s => {
        const date = new Date(s.completedAt);
        date.setHours(0, 0, 0, 0);
        return date.getTime();
      }))].sort((a, b) => b - a);

      const todayTime = today.getTime();
      const oneDayMs = 24 * 60 * 60 * 1000;
      
      // Check if there's a session today or yesterday (streak continues)
      if (sessionDates.length > 0 && (sessionDates[0] === todayTime || sessionDates[0] === todayTime - oneDayMs)) {
        let expectedDate = sessionDates[0];
        for (const dateTime of sessionDates) {
          if (dateTime === expectedDate) {
            currentStreak++;
            expectedDate -= oneDayMs;
          } else {
            break;
          }
        }
      }
    }

    return { totalSessions, totalMinutes, currentStreak };
  }

  async getCustomBreathRoutines(userId: string): Promise<CustomBreathRoutine[]> {
    return await db
      .select()
      .from(customBreathRoutines)
      .where(eq(customBreathRoutines.userId, userId))
      .orderBy(desc(customBreathRoutines.createdAt));
  }

  async getCustomBreathRoutineById(id: number, userId?: string): Promise<CustomBreathRoutine | undefined> {
    const [routine] = await db.select().from(customBreathRoutines)
      .where(userId ? and(eq(customBreathRoutines.id, id), eq(customBreathRoutines.userId, userId)) : eq(customBreathRoutines.id, id));
    return routine;
  }

  async createCustomBreathRoutine(routine: InsertCustomBreathRoutine): Promise<CustomBreathRoutine> {
    const [created] = await db.insert(customBreathRoutines).values(routine).returning();
    return created;
  }

  async updateCustomBreathRoutine(id: number, routine: Partial<InsertCustomBreathRoutine>, userId: string): Promise<CustomBreathRoutine | undefined> {
    const [updated] = await db
      .update(customBreathRoutines)
      .set({ ...routine, updatedAt: new Date() })
      .where(and(eq(customBreathRoutines.id, id), eq(customBreathRoutines.userId, userId)))
      .returning();
    return updated;
  }

  async deleteCustomBreathRoutine(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(customBreathRoutines)
      .where(and(eq(customBreathRoutines.id, id), eq(customBreathRoutines.userId, userId)))
      .returning({ id: customBreathRoutines.id });
    return deleted.length > 0;
  }

  async getBreathRoutinePhases(routineId: number): Promise<BreathRoutinePhase[]> {
    return await db
      .select()
      .from(breathRoutinePhases)
      .where(eq(breathRoutinePhases.routineId, routineId))
      .orderBy(asc(breathRoutinePhases.position));
  }

  async createBreathRoutinePhase(phase: InsertBreathRoutinePhase): Promise<BreathRoutinePhase> {
    const [created] = await db.insert(breathRoutinePhases).values(phase).returning();
    return created;
  }

  async updateBreathRoutinePhase(id: number, phase: Partial<InsertBreathRoutinePhase>): Promise<BreathRoutinePhase> {
    const [updated] = await db
      .update(breathRoutinePhases)
      .set(phase)
      .where(eq(breathRoutinePhases.id, id))
      .returning();
    return updated;
  }

  async deleteBreathRoutinePhase(id: number): Promise<void> {
    await db.delete(breathRoutinePhases).where(eq(breathRoutinePhases.id, id));
  }

  async deleteBreathRoutinePhasesByRoutineId(routineId: number): Promise<void> {
    await db.delete(breathRoutinePhases).where(eq(breathRoutinePhases.routineId, routineId));
  }

  async getBreathFavourites(userId: string): Promise<BreathFavourite[]> {
    return await db
      .select()
      .from(breathFavourites)
      .where(eq(breathFavourites.userId, userId))
      .orderBy(desc(breathFavourites.createdAt));
  }

  async getBreathFavouritesWithTechniques(userId: string): Promise<(BreathFavourite & { technique: BreathTechnique })[]> {
    const results = await db
      .select()
      .from(breathFavourites)
      .innerJoin(breathTechniques, eq(breathFavourites.techniqueId, breathTechniques.id))
      .where(eq(breathFavourites.userId, userId))
      .orderBy(desc(breathFavourites.createdAt));
    
    return results.map(r => ({
      ...r.breath_favourites,
      technique: r.breath_techniques,
    }));
  }

  async isBreathTechniqueFavourite(userId: string, techniqueId: number): Promise<boolean> {
    const [fav] = await db
      .select()
      .from(breathFavourites)
      .where(and(
        eq(breathFavourites.userId, userId),
        eq(breathFavourites.techniqueId, techniqueId)
      ));
    return !!fav;
  }

  async addBreathFavourite(favourite: InsertBreathFavourite): Promise<BreathFavourite> {
    const [created] = await db.insert(breathFavourites).values(favourite).returning();
    return created;
  }

  async removeBreathFavourite(userId: string, techniqueId: number): Promise<void> {
    await db
      .delete(breathFavourites)
      .where(and(
        eq(breathFavourites.userId, userId),
        eq(breathFavourites.techniqueId, techniqueId)
      ));
  }

  // Meditation operations
  async createMeditationSession(session: InsertMeditationSessionLog): Promise<MeditationSessionLog> {
    const [created] = await db.insert(meditationSessionLogs).values(session).returning();
    return created;
  }

  async getMeditationSessions(userId: string, limit?: number): Promise<MeditationSessionLog[]> {
    const query = db
      .select()
      .from(meditationSessionLogs)
      .where(eq(meditationSessionLogs.userId, userId))
      .orderBy(desc(meditationSessionLogs.completedAt));
    if (limit) {
      return await query.limit(limit);
    }
    return await query;
  }

  async getMeditationStats(userId: string): Promise<{ totalSessions: number; totalMinutes: number; currentStreak: number }> {
    const sessions = await db
      .select()
      .from(meditationSessionLogs)
      .where(eq(meditationSessionLogs.userId, userId))
      .orderBy(desc(meditationSessionLogs.completedAt));

    const totalSessions = sessions.length;
    const totalMinutes = Math.round(sessions.reduce((sum, s) => sum + s.durationSeconds, 0) / 60);

    let currentStreak = 0;
    if (sessions.length > 0) {
      const uniqueDates = [...new Set(sessions.map(s => {
        const d = s.completedAt ? new Date(s.completedAt) : new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      }))].sort().reverse();

      const today = new Date();
      const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

      if (uniqueDates[0] === todayStr || uniqueDates[0] === yesterdayStr) {
        currentStreak = 1;
        for (let i = 1; i < uniqueDates.length; i++) {
          const prev = new Date(uniqueDates[i - 1]);
          const curr = new Date(uniqueDates[i]);
          const diffMs = prev.getTime() - curr.getTime();
          const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
          if (diffDays === 1) {
            currentStreak++;
          } else {
            break;
          }
        }
      }
    }

    return { totalSessions, totalMinutes, currentStreak };
  }

  // Gratitude Journal operations
  async createGratitudeEntry(entry: InsertGratitudeEntry): Promise<GratitudeEntry> {
    const [created] = await db.insert(gratitudeEntries).values(entry).returning();
    return created;
  }

  async getGratitudeEntries(userId: string, date?: string): Promise<GratitudeEntry[]> {
    if (date) {
      const startOfDay = new Date(date + 'T00:00:00.000Z');
      const endOfDay = new Date(date + 'T23:59:59.999Z');
      return await db
        .select()
        .from(gratitudeEntries)
        .where(and(
          eq(gratitudeEntries.userId, userId),
          gte(gratitudeEntries.createdAt, startOfDay),
          lte(gratitudeEntries.createdAt, endOfDay)
        ))
        .orderBy(desc(gratitudeEntries.createdAt));
    }
    return await db
      .select()
      .from(gratitudeEntries)
      .where(eq(gratitudeEntries.userId, userId))
      .orderBy(desc(gratitudeEntries.createdAt));
  }

  async getGratitudeEntryDates(userId: string): Promise<string[]> {
    const entries = await db
      .select({ createdAt: gratitudeEntries.createdAt })
      .from(gratitudeEntries)
      .where(eq(gratitudeEntries.userId, userId))
      .orderBy(desc(gratitudeEntries.createdAt));
    const dates = [...new Set(entries.map(e => {
      const d = e.createdAt ? new Date(e.createdAt) : new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }))];
    return dates;
  }

  // Meal Plan operations
  async getUserMealPlan(userId: string): Promise<MealPlan | undefined> {
    const [plan] = await db
      .select()
      .from(mealPlans)
      .where(and(eq(mealPlans.userId, userId), eq(mealPlans.isActive, true)))
      .orderBy(desc(mealPlans.createdAt))
      .limit(1);
    return plan;
  }

  async getMealPlanWithDetails(mealPlanId: number): Promise<{ plan: MealPlan; days: (MealPlanDay & { meals: (MealPlanMeal & { recipe: Recipe })[] })[] } | undefined> {
    const [plan] = await db.select().from(mealPlans).where(eq(mealPlans.id, mealPlanId));
    if (!plan) return undefined;

    const days = await db
      .select()
      .from(mealPlanDays)
      .where(eq(mealPlanDays.mealPlanId, mealPlanId))
      .orderBy(asc(mealPlanDays.dayIndex));

    const daysWithMeals = await Promise.all(
      days.map(async (day) => {
        const mealsData = await db
          .select()
          .from(mealPlanMeals)
          .innerJoin(recipes, eq(mealPlanMeals.recipeId, recipes.id))
          .where(eq(mealPlanMeals.mealPlanDayId, day.id))
          .orderBy(asc(mealPlanMeals.position));

        const meals = mealsData.map((m) => ({
          ...m.meal_plan_meals,
          recipe: m.recipes,
        }));

        return { ...day, meals };
      })
    );

    return { plan, days: daysWithMeals };
  }

  async createMealPlan(plan: InsertMealPlan): Promise<MealPlan> {
    await db.update(mealPlans).set({ isActive: false }).where(eq(mealPlans.userId, plan.userId));
    const [created] = await db.insert(mealPlans).values(plan).returning();
    return created;
  }

  // Insert a plan without touching the user's currently-active plan. Use
  // together with `activateMealPlan` to perform a safe, atomic swap.
  async createMealPlanInactive(plan: InsertMealPlan): Promise<MealPlan> {
    const [created] = await db.insert(mealPlans).values({ ...plan, isActive: false }).returning();
    return created;
  }

  // Atomically deactivate every other plan for this user and activate `planId`.
  async activateMealPlan(planId: number, userId: string): Promise<void> {
    await db.transaction(async (tx) => {
      await tx.update(mealPlans).set({ isActive: false })
        .where(and(eq(mealPlans.userId, userId), ne(mealPlans.id, planId)));
      await tx.update(mealPlans).set({ isActive: true })
        .where(eq(mealPlans.id, planId));
    });
  }

  async updateMealPlan(id: number, plan: Partial<InsertMealPlan>, userId: string): Promise<MealPlan | undefined> {
    const [updated] = await db
      .update(mealPlans)
      .set({ ...plan, updatedAt: new Date() })
      .where(and(eq(mealPlans.id, id), eq(mealPlans.userId, userId)))
      .returning();
    return updated;
  }

  async deleteMealPlan(id: number, userId: string): Promise<boolean> {
    const deleted = await db.delete(mealPlans)
      .where(and(eq(mealPlans.id, id), eq(mealPlans.userId, userId)))
      .returning({ id: mealPlans.id });
    return deleted.length > 0;
  }

  async createMealPlanDay(day: InsertMealPlanDay): Promise<MealPlanDay> {
    const [created] = await db.insert(mealPlanDays).values(day).returning();
    return created;
  }

  async updateMealPlanDay(id: number, day: Partial<InsertMealPlanDay>): Promise<MealPlanDay> {
    const [updated] = await db
      .update(mealPlanDays)
      .set(day)
      .where(eq(mealPlanDays.id, id))
      .returning();
    return updated;
  }

  async createMealPlanMeal(meal: InsertMealPlanMeal): Promise<MealPlanMeal> {
    const [created] = await db.insert(mealPlanMeals).values(meal).returning();
    return created;
  }

  async updateMealPlanMeal(id: number, meal: Partial<InsertMealPlanMeal>): Promise<MealPlanMeal> {
    const [updated] = await db
      .update(mealPlanMeals)
      .set(meal)
      .where(eq(mealPlanMeals.id, id))
      .returning();
    return updated;
  }

  async deleteMealPlanMeal(id: number): Promise<void> {
    await db.delete(mealPlanMeals).where(eq(mealPlanMeals.id, id));
  }

  async getShoppingListByPlan(planId: number): Promise<ShoppingList | undefined> {
    const [list] = await db.select().from(shoppingLists).where(eq(shoppingLists.mealPlanId, planId)).limit(1);
    return list;
  }

  async upsertShoppingList(list: InsertShoppingList): Promise<ShoppingList> {
    const existing = await this.getShoppingListByPlan(list.mealPlanId);
    if (existing) {
      const [updated] = await db
        .update(shoppingLists)
        .set({ items: list.items, aiGenerated: list.aiGenerated ?? false, updatedAt: new Date() })
        .where(eq(shoppingLists.id, existing.id))
        .returning();
      return updated;
    }
    const [created] = await db.insert(shoppingLists).values(list).returning();
    return created;
  }

  async updateShoppingListItems(id: number, items: ShoppingListItem[]): Promise<ShoppingList> {
    const [updated] = await db
      .update(shoppingLists)
      .set({ items, updatedAt: new Date() })
      .where(eq(shoppingLists.id, id))
      .returning();
    return updated;
  }

  async getRecipesForMealPlan(options: {
    caloriesPerDay: number;
    macroSplit: string;
    mealsPerDay: number;
    dietaryPreference: string;
    excludedIngredients: string[];
    excludeRecipeIds?: number[];
    mealType?: string;
    targetCaloriesPerMeal?: number;
    maxCalories?: number;
    maxPrepTime?: number | null;
    // When provided, the candidate pool also includes recipes owned by this user
    // (in addition to the master library). Other users' custom recipes are never included.
    includeUserId?: string;
  }): Promise<Recipe[]> {
    const conditions: any[] = [];

    if (options.mealType) {
      const category = options.mealType === 'snack' ? 'snacks' : options.mealType;
      conditions.push(eq(recipes.category, category));
    }

    if (options.dietaryPreference && options.dietaryPreference !== 'no_preference') {
      conditions.push(
        sql`${recipes.dietaryPreferences} @> ARRAY[${options.dietaryPreference}]::text[]`
      );
    }

    // Candidate pool: master/admin library plus (optionally) the user's own custom recipes.
    // Admin-library AI-generated recipes are excluded — those are orphaned gap-fill
    // recipes from previous plan generations and shouldn't be reused as library content.
    // The user's own AI-generated recipes (e.g. photo-based) are kept available.
    const adminLibrary = and(isNull(recipes.userId), eq(recipes.aiGenerated, false))!;
    const ownershipFilter = options.includeUserId
      ? or(adminLibrary, eq(recipes.userId, options.includeUserId))!
      : adminLibrary;

    let allRecipes: Recipe[];
    if (conditions.length > 0) {
      allRecipes = await db.select().from(recipes).where(and(ownershipFilter, ...conditions));
    } else {
      allRecipes = await db.select().from(recipes).where(ownershipFilter);
    }

    if (options.excludedIngredients && options.excludedIngredients.length > 0) {
      allRecipes = allRecipes.filter((recipe) => {
        const allergens = recipe.allergens || [];
        const keyIngredients = recipe.keyIngredients || [];
        const combined = [...allergens, ...keyIngredients].map((i) => i?.toLowerCase());
        return !options.excludedIngredients.some((excluded) =>
          combined.includes(excluded.toLowerCase())
        );
      });
    }

    if (options.excludeRecipeIds && options.excludeRecipeIds.length > 0) {
      allRecipes = allRecipes.filter((r) => !options.excludeRecipeIds!.includes(r.id));
    }

    if (options.maxPrepTime && options.maxPrepTime > 0) {
      const cap = options.maxPrepTime;
      allRecipes = allRecipes.filter((r) => !r.totalTime || r.totalTime <= cap);
    }

    // Score and sort recipes by how well they match calorie and macro targets
    if (options.targetCaloriesPerMeal && allRecipes.length > 0) {
      const targetCals = options.targetCaloriesPerMeal;
      const maxAllowedCals = options.maxCalories || targetCals * 1.5; // Hard cap
      
      // Define ideal macro ratios based on macro split (in caloric percentages)
      const macroTargets: { protein: number; carbs: number; fat: number } = {
        balanced: { protein: 0.30, carbs: 0.40, fat: 0.30 },
        high_protein: { protein: 0.40, carbs: 0.35, fat: 0.25 },
        low_carb: { protein: 0.35, carbs: 0.25, fat: 0.40 },
        high_carb: { protein: 0.25, carbs: 0.50, fat: 0.25 },
      }[options.macroSplit] || { protein: 0.30, carbs: 0.40, fat: 0.30 };

      // Hard filter: never exceed max allowed calories
      let filteredRecipes = allRecipes.filter(r => r.calories <= maxAllowedCals);
      
      // If no recipes under max, return empty to skip this meal
      // This ensures strict calorie budget enforcement
      if (filteredRecipes.length === 0) {
        return [];
      }

      // Then prefer recipes within ±25% of target. Slightly wider than
      // ±20% so library mains that sit just below the preferred band still
      // make the scoring pool — combined with the asymmetric calorie
      // scoring, the picker tends toward the upper end of the band so day
      // totals land closer to budget.
      const minCals = targetCals * 0.75;
      const maxCals = targetCals * 1.25;
      const preferredRecipes = filteredRecipes.filter(r => r.calories >= minCals && r.calories <= maxCals);
      
      // Use preferred if available, otherwise use all filtered
      const recipesToScore = preferredRecipes.length > 0 ? preferredRecipes : filteredRecipes;

      // Score each recipe
      const scoredRecipes = recipesToScore.map((recipe) => {
        // Calorie score: how close to target (0-100, higher is better).
        // Asymmetric: under-target picks are penalised 2x harder than over-target
        // ones. With a library that skews lower than typical calorie targets,
        // symmetric scoring biased every meal downward; this favours recipes at
        // or slightly above target so day totals land on budget.
        const calorieDiff = recipe.calories - targetCals;
        const normalisedDiff = calorieDiff < 0
          ? Math.abs(calorieDiff) / targetCals * 2
          : Math.abs(calorieDiff) / targetCals;
        const calorieScore = Math.max(0, 100 - normalisedDiff * 100);
        
        // Macro score: use CALORIC ratios, not gram ratios
        // Protein: 4 cal/g, Carbs: 4 cal/g, Fat: 9 cal/g
        const proteinCals = recipe.protein * 4;
        const carbsCals = recipe.carbs * 4;
        const fatCals = recipe.fat * 9;
        const totalMacroCals = proteinCals + carbsCals + fatCals;
        
        if (totalMacroCals === 0) {
          return { recipe, score: calorieScore };
        }
        
        const actualProteinRatio = proteinCals / totalMacroCals;
        const actualCarbsRatio = carbsCals / totalMacroCals;
        const actualFatRatio = fatCals / totalMacroCals;
        
        const proteinDiff = Math.abs(actualProteinRatio - macroTargets.protein);
        const carbsDiff = Math.abs(actualCarbsRatio - macroTargets.carbs);
        const fatDiff = Math.abs(actualFatRatio - macroTargets.fat);
        
        const macroScore = Math.max(0, 100 - (proteinDiff + carbsDiff + fatDiff) * 100);
        
        // Combined score: 60% calorie match, 40% macro match
        const totalScore = calorieScore * 0.6 + macroScore * 0.4;
        
        return { recipe, score: totalScore };
      });

      // Sort by score descending and return recipes
      scoredRecipes.sort((a, b) => b.score - a.score);
      return scoredRecipes.map((sr) => sr.recipe);
    }

    return allRecipes;
  }

  // Workday Engine - Positions operations
  async getWorkdayPositions(): Promise<WorkdayPosition[]> {
    return await db.select().from(workdayPositions)
      .where(eq(workdayPositions.isActive, true))
      .orderBy(asc(workdayPositions.orderIndex));
  }

  async getAllWorkdayPositions(): Promise<WorkdayPosition[]> {
    return await db.select().from(workdayPositions)
      .orderBy(asc(workdayPositions.orderIndex));
  }

  async getWorkdayPositionById(id: number): Promise<WorkdayPosition | undefined> {
    const [position] = await db.select().from(workdayPositions).where(eq(workdayPositions.id, id));
    return position;
  }

  async createWorkdayPosition(position: InsertWorkdayPosition): Promise<WorkdayPosition> {
    const values = { ...position };
    if (values.orderIndex === undefined || values.orderIndex === null) {
      const [{ maxOrder }] = await db
        .select({ maxOrder: sql<number>`COALESCE(MAX(${workdayPositions.orderIndex}), -1)` })
        .from(workdayPositions);
      values.orderIndex = Number(maxOrder) + 1;
    }
    const [created] = await db.insert(workdayPositions).values(values).returning();
    return created;
  }

  async updateWorkdayPosition(id: number, position: Partial<InsertWorkdayPosition>): Promise<WorkdayPosition> {
    const [updated] = await db
      .update(workdayPositions)
      .set({ ...position, updatedAt: new Date() })
      .where(eq(workdayPositions.id, id))
      .returning();
    return updated;
  }

  async deleteWorkdayPosition(id: number): Promise<void> {
    await db.delete(workdayPositions).where(eq(workdayPositions.id, id));
  }

  // ── Desk Setups ───────────────────────────────────────────────────────────
  // The "how do I set this up" guides. Separate from workdayPositions, which is
  // rotation planning.

  async getWorkdayDeskSetups(): Promise<WorkdayDeskSetup[]> {
    return await db.select().from(workdayDeskSetups)
      .where(eq(workdayDeskSetups.isActive, true))
      .orderBy(asc(workdayDeskSetups.orderIndex));
  }

  async getAllWorkdayDeskSetups(): Promise<WorkdayDeskSetup[]> {
    return await db.select().from(workdayDeskSetups)
      .orderBy(asc(workdayDeskSetups.orderIndex));
  }

  async getWorkdayDeskSetupById(id: number): Promise<WorkdayDeskSetup | undefined> {
    const [setup] = await db.select().from(workdayDeskSetups).where(eq(workdayDeskSetups.id, id));
    return setup;
  }

  async createWorkdayDeskSetup(setup: InsertWorkdayDeskSetup): Promise<WorkdayDeskSetup> {
    const values = { ...setup };
    if (values.orderIndex === undefined || values.orderIndex === null) {
      const [{ maxOrder }] = await db
        .select({ maxOrder: sql<number>`COALESCE(MAX(${workdayDeskSetups.orderIndex}), -1)` })
        .from(workdayDeskSetups);
      values.orderIndex = Number(maxOrder) + 1;
    }
    const [created] = await db.insert(workdayDeskSetups).values(values).returning();
    return created;
  }

  async updateWorkdayDeskSetup(id: number, setup: Partial<InsertWorkdayDeskSetup>): Promise<WorkdayDeskSetup> {
    const [updated] = await db
      .update(workdayDeskSetups)
      .set({ ...setup, updatedAt: new Date() })
      .where(eq(workdayDeskSetups.id, id))
      .returning();
    return updated;
  }

  async deleteWorkdayDeskSetup(id: number): Promise<void> {
    await db.delete(workdayDeskSetups).where(eq(workdayDeskSetups.id, id));
  }

  async reorderWorkdayDeskSetups(orderedIds: number[]): Promise<void> {
    if (orderedIds.length === 0) return;
    await db.transaction(async (tx) => {
      for (let i = 0; i < orderedIds.length; i++) {
        await tx
          .update(workdayDeskSetups)
          .set({ orderIndex: i, updatedAt: new Date() })
          .where(eq(workdayDeskSetups.id, orderedIds[i]));
      }
    });
  }

  async reorderWorkdayPositions(orderedIds: number[]): Promise<void> {
    if (orderedIds.length === 0) return;
    await db.transaction(async (tx) => {
      for (let i = 0; i < orderedIds.length; i++) {
        await tx
          .update(workdayPositions)
          .set({ orderIndex: i, updatedAt: new Date() })
          .where(eq(workdayPositions.id, orderedIds[i]));
      }
    });
  }

  // Workday Engine - Micro-Resets operations
  async getWorkdayMicroResets(targetArea?: string): Promise<WorkdayMicroReset[]> {
    if (targetArea) {
      return await db.select().from(workdayMicroResets)
        .where(and(eq(workdayMicroResets.isActive, true), eq(workdayMicroResets.targetArea, targetArea)))
        .orderBy(asc(workdayMicroResets.orderIndex));
    }
    return await db.select().from(workdayMicroResets)
      .where(eq(workdayMicroResets.isActive, true))
      .orderBy(asc(workdayMicroResets.orderIndex));
  }

  async getWorkdayMicroResetById(id: number): Promise<WorkdayMicroReset | undefined> {
    const [reset] = await db.select().from(workdayMicroResets).where(eq(workdayMicroResets.id, id));
    return reset;
  }

  async createWorkdayMicroReset(reset: InsertWorkdayMicroReset): Promise<WorkdayMicroReset> {
    const [created] = await db.insert(workdayMicroResets).values(reset).returning();
    return created;
  }

  async updateWorkdayMicroReset(id: number, reset: Partial<InsertWorkdayMicroReset>): Promise<WorkdayMicroReset> {
    const [updated] = await db
      .update(workdayMicroResets)
      .set({ ...reset, updatedAt: new Date() })
      .where(eq(workdayMicroResets.id, id))
      .returning();
    return updated;
  }

  async deleteWorkdayMicroReset(id: number): Promise<void> {
    await db.delete(workdayMicroResets).where(eq(workdayMicroResets.id, id));
  }

  // Workday Engine - Aches & Fixes operations
  async getWorkdayAchesFixes(): Promise<WorkdayAchesFix[]> {
    return await db.select().from(workdayAchesFixes)
      .where(eq(workdayAchesFixes.isActive, true))
      .orderBy(asc(workdayAchesFixes.orderIndex));
  }

  async getWorkdayAchesFixById(id: number): Promise<WorkdayAchesFix | undefined> {
    const [fix] = await db.select().from(workdayAchesFixes).where(eq(workdayAchesFixes.id, id));
    return fix;
  }

  async getWorkdayAchesFixByIssueType(issueType: string): Promise<WorkdayAchesFix | undefined> {
    const [fix] = await db.select().from(workdayAchesFixes)
      .where(and(eq(workdayAchesFixes.issueType, issueType), eq(workdayAchesFixes.isActive, true)));
    return fix;
  }

  async createWorkdayAchesFix(fix: InsertWorkdayAchesFix): Promise<WorkdayAchesFix> {
    const [created] = await db.insert(workdayAchesFixes).values(fix).returning();
    return created;
  }

  async updateWorkdayAchesFix(id: number, fix: Partial<InsertWorkdayAchesFix>): Promise<WorkdayAchesFix> {
    const [updated] = await db
      .update(workdayAchesFixes)
      .set({ ...fix, updatedAt: new Date() })
      .where(eq(workdayAchesFixes.id, id))
      .returning();
    return updated;
  }

  async deleteWorkdayAchesFix(id: number): Promise<void> {
    await db.delete(workdayAchesFixes).where(eq(workdayAchesFixes.id, id));
  }

  // Workday Engine - Desk Tips operations
  async getWorkdayDeskTips(): Promise<WorkdayDeskTip[]> {
    return await db.select().from(workdayDeskTips)
      .where(eq(workdayDeskTips.isActive, true))
      .orderBy(asc(workdayDeskTips.priority));
  }

  async getWorkdayDeskTipById(id: number): Promise<WorkdayDeskTip | undefined> {
    const [tip] = await db.select().from(workdayDeskTips).where(eq(workdayDeskTips.id, id));
    return tip;
  }

  async getWorkdayDeskTipByCode(issueCode: string): Promise<WorkdayDeskTip | undefined> {
    const [tip] = await db.select().from(workdayDeskTips)
      .where(and(eq(workdayDeskTips.issueCode, issueCode), eq(workdayDeskTips.isActive, true)));
    return tip;
  }

  async createWorkdayDeskTip(tip: InsertWorkdayDeskTip): Promise<WorkdayDeskTip> {
    const [created] = await db.insert(workdayDeskTips).values(tip).returning();
    return created;
  }

  async updateWorkdayDeskTip(id: number, tip: Partial<InsertWorkdayDeskTip>): Promise<WorkdayDeskTip> {
    const [updated] = await db
      .update(workdayDeskTips)
      .set({ ...tip, updatedAt: new Date() })
      .where(eq(workdayDeskTips.id, id))
      .returning();
    return updated;
  }

  async deleteWorkdayDeskTip(id: number): Promise<void> {
    await db.delete(workdayDeskTips).where(eq(workdayDeskTips.id, id));
  }

  // Workday Engine - User Profile operations
  async getWorkdayUserProfile(userId: string): Promise<WorkdayUserProfile | undefined> {
    const [profile] = await db.select().from(workdayUserProfiles).where(eq(workdayUserProfiles.userId, userId));
    return profile;
  }

  async createWorkdayUserProfile(profile: InsertWorkdayUserProfile): Promise<WorkdayUserProfile> {
    const [created] = await db.insert(workdayUserProfiles).values(profile).returning();
    return created;
  }

  async updateWorkdayUserProfile(userId: string, profile: Partial<InsertWorkdayUserProfile>): Promise<WorkdayUserProfile> {
    const [updated] = await db
      .update(workdayUserProfiles)
      .set({ ...profile, updatedAt: new Date() })
      .where(eq(workdayUserProfiles.userId, userId))
      .returning();
    return updated;
  }

  async upsertWorkdayUserProfile(
    userId: string,
    payload: Partial<InsertWorkdayUserProfile>,
  ): Promise<WorkdayUserProfile> {
    const existing = await this.getWorkdayUserProfile(userId);
    const isInsert = !existing;
    const incoming: Partial<InsertWorkdayUserProfile> = { ...payload };

    // Cascade-strip: if caller supplied preferredPositions, drop schedule blocks
    // whose positionId is no longer in the preferred set. Operate over the
    // candidate scheduleBlocks (incoming if present, else existing).
    if (incoming.preferredPositions !== undefined && incoming.preferredPositions !== null) {
      const preferredSet = new Set<string>(incoming.preferredPositions as string[]);
      const candidateBlocks: ScheduleBlock[] | null | undefined =
        incoming.scheduleBlocks !== undefined
          ? (incoming.scheduleBlocks as ScheduleBlock[] | null)
          : (existing?.scheduleBlocks ?? null);
      if (Array.isArray(candidateBlocks)) {
        const stripped = candidateBlocks.filter(
          (b) => b.type !== "position" || (b.positionId !== null && preferredSet.has(b.positionId)),
        );
        // Only persist a stripped scheduleBlocks if blocks exist somewhere
        if (incoming.scheduleBlocks !== undefined || stripped.length !== candidateBlocks.length) {
          incoming.scheduleBlocks = stripped;
        }
      }
    }

    // Derivation: if scheduleBlocks supplied (non-null), derive legacy fields
    // from blocks. Caller-supplied rotationInterval / activePositions are
    // ignored in this branch (logged). preferredPositions is honored as a floor.
    if (incoming.scheduleBlocks !== undefined && incoming.scheduleBlocks !== null) {
      const blocks = incoming.scheduleBlocks as ScheduleBlock[];

      if (incoming.rotationInterval !== undefined) {
        console.warn(
          "[workday/profile] Ignoring caller-supplied rotationInterval; deriving from scheduleBlocks",
        );
      }
      if (incoming.activePositions !== undefined) {
        console.warn(
          "[workday/profile] Ignoring caller-supplied activePositions; deriving from scheduleBlocks",
        );
      }

      const positionBlocks = blocks.filter(
        (b): b is ScheduleBlock & { positionId: string } =>
          b.type === "position" && b.positionId !== null,
      );

      // rotationInterval = avg duration of position blocks, rounded to nearest 5,
      // clamped 15..180. Fall back to prior value, else 60.
      let rotationInterval: number;
      if (positionBlocks.length > 0) {
        const avg =
          positionBlocks.reduce((s, b) => s + b.durationMinutes, 0) / positionBlocks.length;
        const rounded = Math.round(avg / 5) * 5;
        rotationInterval = Math.min(180, Math.max(15, rounded));
      } else {
        rotationInterval = existing?.rotationInterval ?? 60;
      }

      // activePositions = unique positionIds in first-seen order
      const seen = new Set<string>();
      const activePositions: string[] = [];
      for (const b of positionBlocks) {
        if (!seen.has(b.positionId)) {
          seen.add(b.positionId);
          activePositions.push(b.positionId);
        }
      }

      // preferredPositions = union of caller-supplied floor (if any) ∪ activePositions.
      // If caller did not supply preferredPositions, result is just derived activePositions
      // (we do NOT carry forward stale prior preferred IDs — schedule_blocks is the source
      // of truth in this branch).
      const callerPreferred =
        incoming.preferredPositions !== undefined && incoming.preferredPositions !== null
          ? (incoming.preferredPositions as string[])
          : [];
      const preferredSet = new Set<string>(callerPreferred);
      for (const pid of activePositions) preferredSet.add(pid);

      incoming.rotationInterval = rotationInterval;
      incoming.activePositions = activePositions;
      incoming.preferredPositions = Array.from(preferredSet);
    }

    if (isInsert) {
      // Default workdayDays on insert only; explicit [] from client respected on update.
      if (incoming.workdayDays === undefined) {
        incoming.workdayDays = ["mon", "tue", "wed", "thu", "fri"];
      }
      const [created] = await db
        .insert(workdayUserProfiles)
        .values({ ...incoming, userId })
        .returning();
      return created;
    }

    return this.updateWorkdayUserProfile(userId, incoming);
  }

  // Workday Engine - Desk Scans operations
  async getWorkdayDeskScans(userId: string): Promise<WorkdayDeskScan[]> {
    return await db.select().from(workdayDeskScans)
      .where(eq(workdayDeskScans.userId, userId))
      .orderBy(desc(workdayDeskScans.scanDate));
  }

  async createWorkdayDeskScan(scan: InsertWorkdayDeskScan): Promise<WorkdayDeskScan> {
    const [created] = await db.insert(workdayDeskScans).values(scan).returning();
    return created;
  }

  async deleteWorkdayDeskScan(id: number): Promise<void> {
    await db.delete(workdayDeskScans).where(eq(workdayDeskScans.id, id));
  }

  async getWorkdayDeskScanById(id: number): Promise<WorkdayDeskScan | null> {
    const [row] = await db.select().from(workdayDeskScans).where(eq(workdayDeskScans.id, id)).limit(1);
    return row ?? null;
  }

  // Per-user Desk Fix Tasks operations
  async getUserDeskFixTasks(userId: string): Promise<UserDeskFixTask[]> {
    return await db.select().from(userDeskFixTasks)
      .where(eq(userDeskFixTasks.userId, userId))
      .orderBy(desc(userDeskFixTasks.createdAt));
  }

  async createUserDeskFixTask(task: InsertUserDeskFixTask): Promise<UserDeskFixTask> {
    const [created] = await db.insert(userDeskFixTasks).values(task).returning();
    return created;
  }

  async updateUserDeskFixTaskStatus(id: number, status: 'todo' | 'done'): Promise<UserDeskFixTask> {
    const [updated] = await db.update(userDeskFixTasks)
      .set({ status, completedAt: status === 'done' ? new Date() : null })
      .where(eq(userDeskFixTasks.id, id))
      .returning();
    return updated;
  }

  async deleteUserDeskFixTask(id: number): Promise<void> {
    await db.delete(userDeskFixTasks).where(eq(userDeskFixTasks.id, id));
  }

  async getUserDeskFixTaskById(id: number): Promise<UserDeskFixTask | null> {
    const [row] = await db.select().from(userDeskFixTasks).where(eq(userDeskFixTasks.id, id)).limit(1);
    return row ?? null;
  }

  // AI Coaching Settings operations
  async getAiCoachingSetting(feature: string): Promise<AiCoachingSetting | undefined> {
    const [setting] = await db.select().from(aiCoachingSettings).where(eq(aiCoachingSettings.feature, feature));
    return setting;
  }

  async getAllAiCoachingSettings(): Promise<AiCoachingSetting[]> {
    return await db.select().from(aiCoachingSettings).orderBy(aiCoachingSettings.feature);
  }

  async upsertAiCoachingSetting(setting: InsertAiCoachingSetting): Promise<AiCoachingSetting> {
    const [result] = await db
      .insert(aiCoachingSettings)
      .values(setting)
      .onConflictDoUpdate({
        target: aiCoachingSettings.feature,
        set: {
          ...setting,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result;
  }

  // Badges and Milestones operations
  async getAllBadges(): Promise<Badge[]> {
    return await db.select().from(badges).where(eq(badges.isActive, true)).orderBy(badges.sortOrder);
  }

  async getBadgeById(id: number): Promise<Badge | undefined> {
    const [badge] = await db.select().from(badges).where(eq(badges.id, id));
    return badge;
  }

  async getBadgesByCategory(category: string): Promise<Badge[]> {
    return await db.select().from(badges)
      .where(and(eq(badges.category, category), eq(badges.isActive, true)))
      .orderBy(badges.sortOrder);
  }

  async getUserBadges(userId: string, limit?: number): Promise<(UserBadge & { badge: Badge })[]> {
    let query = db
      .select({
        id: userBadges.id,
        userId: userBadges.userId,
        badgeId: userBadges.badgeId,
        earnedAt: userBadges.earnedAt,
        notified: userBadges.notified,
        badge: badges,
      })
      .from(userBadges)
      .innerJoin(badges, eq(userBadges.badgeId, badges.id))
      .where(eq(userBadges.userId, userId))
      .orderBy(desc(userBadges.earnedAt));
    
    if (limit) {
      query = query.limit(limit) as typeof query;
    }
    
    const results = await query;
    
    return results.map(r => ({
      id: r.id,
      userId: r.userId,
      badgeId: r.badgeId,
      earnedAt: r.earnedAt,
      notified: r.notified,
      badge: r.badge,
    }));
  }

  async getUserUnnotifiedBadges(userId: string): Promise<(UserBadge & { badge: Badge })[]> {
    const results = await db
      .select({
        id: userBadges.id,
        userId: userBadges.userId,
        badgeId: userBadges.badgeId,
        earnedAt: userBadges.earnedAt,
        notified: userBadges.notified,
        badge: badges,
      })
      .from(userBadges)
      .innerJoin(badges, eq(userBadges.badgeId, badges.id))
      .where(and(eq(userBadges.userId, userId), eq(userBadges.notified, false)))
      .orderBy(desc(userBadges.earnedAt));
    
    return results.map(r => ({
      id: r.id,
      userId: r.userId,
      badgeId: r.badgeId,
      earnedAt: r.earnedAt,
      notified: r.notified,
      badge: r.badge,
    }));
  }

  async awardBadge(userId: string, badgeId: number): Promise<UserBadge | null> {
    // Check if user already has this badge
    const [existing] = await db
      .select()
      .from(userBadges)
      .where(and(eq(userBadges.userId, userId), eq(userBadges.badgeId, badgeId)));
    
    if (existing) return null; // Already has badge
    
    const [result] = await db.insert(userBadges).values({ userId, badgeId }).returning();

    // Fire a notification for the new badge. Dynamic import keeps the
    // notify helper out of the module-init cycle (notifications.ts depends
    // on storage). Failures here must never block badge awarding.
    try {
      const [b] = await db.select().from(badges).where(eq(badges.id, badgeId));
      if (b) {
        const { notify } = await import("./notifications");
        // Running badges are stored worded in km. Someone who uses miles is
        // told about them in miles, as the app shows them on screen.
        let badgeName = b.name;
        let badgeDescription = b.description;
        if (b.category === "running") {
          const { distanceWording } = await import("./distanceUnits");
          const owner = await this.getUser(userId);
          badgeName = distanceWording(b.name, owner?.distanceUnit);
          badgeDescription = distanceWording(b.description, owner?.distanceUnit);
        }
        notify({
          userId,
          category: "admin",
          title: `Badge unlocked: ${badgeName}`,
          body: badgeDescription || `You earned the ${badgeName} badge.`,
          data: { url: "/badges", badgeId },
          disableEmail: true,
          prefKey: "badgeAlerts",
        }).catch(err => console.error("[awardBadge] notify failed:", err));
      }
    } catch (err) {
      console.error("[awardBadge] notify dispatch error:", err);
    }

    return result;
  }

  async markBadgeNotified(userBadgeId: number, userId: string): Promise<boolean> {
    const updated = await db.update(userBadges).set({ notified: true })
      .where(and(eq(userBadges.id, userBadgeId), eq(userBadges.userId, userId)))
      .returning({ id: userBadges.id });
    return updated.length > 0;
  }

  async resetBadgeNotified(userBadgeId: number): Promise<UserBadge | null> {
    const [row] = await db.update(userBadges).set({ notified: false }).where(eq(userBadges.id, userBadgeId)).returning();
    return row ?? null;
  }

  async markAllBadgesNotified(userId: string): Promise<void> {
    await db.update(userBadges).set({ notified: true }).where(eq(userBadges.userId, userId));
  }

  async checkUserBadgeEligibility(userId: string): Promise<Badge[]> {
    // Get all badges and user's current badges
    const allBadges = await this.getAllBadges();
    const userBadgesList = await this.getUserBadges(userId);
    const earnedBadgeIds = new Set(userBadgesList.map(ub => ub.badgeId));
    
    // Get user stats for eligibility checking
    const stats = await this.getUserBadgeStats(userId);
    
    const newlyEligible: Badge[] = [];
    
    for (const badge of allBadges) {
      if (earnedBadgeIds.has(badge.id)) continue; // Already earned
      
      try {
        const requirement = JSON.parse(badge.requirement);
        const isEligible = this.checkBadgeRequirement(requirement, stats);
        
        if (isEligible) {
          // Award the badge
          await this.awardBadge(userId, badge.id);
          newlyEligible.push(badge);
        }
      } catch (e) {
        console.error(`Error parsing badge requirement for badge ${badge.id}:`, e);
      }
    }
    
    return newlyEligible;
  }

  private async computeStreak(datesSql: string, params: any[]): Promise<number> {
    const result = await pool.query(`
      WITH days AS (${datesSql}),
      grp AS (
        SELECT d::date,
          d::date - ROW_NUMBER() OVER (ORDER BY d ASC)::integer AS grp_date
        FROM days
      ),
      latest AS (SELECT grp_date FROM grp ORDER BY d DESC LIMIT 1)
      SELECT CASE
        WHEN (SELECT MAX(d) FROM days) >= CURRENT_DATE - 1
        THEN (SELECT COUNT(*)::integer FROM grp WHERE grp_date = (SELECT grp_date FROM latest))
        ELSE 0
      END AS streak
    `, params);
    return Number(result.rows[0]?.streak || 0);
  }

  private async getUserBadgeStats(userId: string): Promise<Record<string, number>> {
    const stats: Record<string, number> = {};

    // ---- WORKOUTS ----
    const [workoutCount] = await db.select({ count: sql<number>`count(*)` }).from(workoutLogs)
      .where(and(eq(workoutLogs.userId, userId), eq(workoutLogs.status, 'completed')));
    stats.workouts = Number(workoutCount?.count || 0);

    const [videoWorkoutCount] = await db.select({ count: sql<number>`count(*)` }).from(workoutLogs)
      .where(and(eq(workoutLogs.userId, userId), eq(workoutLogs.status, 'completed'), eq(workoutLogs.workoutStyle, 'video')));
    stats.video_workouts = Number(videoWorkoutCount?.count || 0);

    const [stretchingCount] = await db.select({ count: sql<number>`count(*)` }).from(workoutLogs)
      .where(and(eq(workoutLogs.userId, userId), eq(workoutLogs.status, 'completed'),
        // Bracketed: without the parentheses the OR escaped the user/status
        // filter and counted every user's mobility sessions for everyone, so a
        // brand-new account was awarded First Stretch on its first badge check.
        sql`(${workoutLogs.workoutName} ILIKE '%stretch%' OR ${workoutLogs.workoutName} ILIKE '%mobility%')`));
    stats.stretching_workouts = Number(stretchingCount?.count || 0);

    const [yogaCount] = await db.select({ count: sql<number>`count(*)` }).from(workoutLogs)
      .where(and(eq(workoutLogs.userId, userId), eq(workoutLogs.status, 'completed'),
        sql`${workoutLogs.workoutName} ILIKE '%yoga%'`));
    stats.yoga_workouts = Number(yogaCount?.count || 0);

    // ---- BREATHWORK ----
    const [breathworkCount] = await db.select({ count: sql<number>`count(*)` }).from(breathWorkSessionLogs)
      .where(eq(breathWorkSessionLogs.userId, userId));
    stats.breathwork_sessions = Number(breathworkCount?.count || 0);

    const [breathworkMinutes] = await db.select({ total: sql<number>`COALESCE(SUM(duration_seconds), 0) / 60` })
      .from(breathWorkSessionLogs).where(eq(breathWorkSessionLogs.userId, userId));
    stats.breathwork_minutes = Number(breathworkMinutes?.total || 0);

    // ---- MEDITATION ----
    const [meditationCount] = await db.select({ count: sql<number>`count(*)` }).from(meditationSessionLogs)
      .where(eq(meditationSessionLogs.userId, userId));
    stats.meditation_sessions = Number(meditationCount?.count || 0);

    // ---- PROGRAMMES ----
    const [enrollmentCount] = await db.select({ count: sql<number>`count(*)` }).from(userProgramEnrollments)
      .where(eq(userProgramEnrollments.userId, userId));
    stats.programme_enrollments = Number(enrollmentCount?.count || 0);

    const [completedProgCount] = await db.select({ count: sql<number>`count(*)` }).from(userProgramEnrollments)
      .where(and(eq(userProgramEnrollments.userId, userId), eq(userProgramEnrollments.status, 'completed')));
    stats.programmes_completed = Number(completedProgCount?.count || 0);

    const totalEnrollments = Number(enrollmentCount?.count || 0);
    const completedProgs = Number(completedProgCount?.count || 0);
    stats.programme_completion_rate = totalEnrollments > 0 ? (completedProgs / totalEnrollments) * 100 : 0;
    // Perfect Record = completed 3+ programmes AND never quit one.
    // IMPORTANT: quitting a programme DELETES its enrollment row (see
    // unenrollFromProgram), so an abandoned programme silently vanishes from
    // the counts above — completion_rate would read 100% even after a quit.
    // The quit IS permanently recorded as an 'abandoned' recommendation event,
    // so count those: any abandonment disqualifies the badge.
    const [abandonedProgCount] = await db.select({ count: sql<number>`count(*)` }).from(recommendationEvents)
      .where(and(eq(recommendationEvents.userId, userId), eq(recommendationEvents.eventType, 'abandoned')));
    const abandonedProgs = Number(abandonedProgCount?.count || 0);
    stats.programme_perfect_record = (completedProgs >= 3 && abandonedProgs === 0) ? 1 : 0;

    // ---- LEARNING ----
    const [videosWatched] = await db.select({ count: sql<number>`count(*)` }).from(userContentProgress)
      .where(and(eq(userContentProgress.userId, userId), eq(userContentProgress.completed, true)));
    stats.videos_watched = Number(videosWatched?.count || 0);

    const [pathsCompleted] = await db.select({ count: sql<number>`count(*)` }).from(userPathAssignments)
      .where(and(eq(userPathAssignments.userId, userId), sql`${userPathAssignments.completedDate} IS NOT NULL`));
    stats.learning_paths_completed = Number(pathsCompleted?.count || 0);

    // ---- BOOKMARKS & RECIPES ----
    const [bookmarksCount] = await db.select({ count: sql<number>`count(*)` }).from(bookmarks)
      .where(eq(bookmarks.userId, userId));
    stats.bookmarks_count = Number(bookmarksCount?.count || 0);

    const [recipesSaved] = await db.select({ count: sql<number>`count(*)` }).from(bookmarks)
      .where(and(eq(bookmarks.userId, userId), eq(bookmarks.contentType, 'recipe')));
    stats.recipes_saved = Number(recipesSaved?.count || 0);

    // ---- DESK ----
    const [deskScans] = await db.select({ count: sql<number>`count(*)` }).from(workdayDeskScans)
      .where(eq(workdayDeskScans.userId, userId));
    stats.desk_scans = Number(deskScans?.count || 0);

    const workdayProfile = await db.select({ id: workdayUserProfiles.id }).from(workdayUserProfiles)
      .where(eq(workdayUserProfiles.userId, userId)).limit(1);
    stats.workday_setup_done = workdayProfile.length > 0 ? 1 : 0;

    // ---- BODY MAP ----
    const [bodyMapCount] = await db.select({ count: sql<number>`count(*)` }).from(bodyMapLogs)
      .where(eq(bodyMapLogs.userId, userId));
    stats.body_map_assessments = Number(bodyMapCount?.count || 0);

    const [recoveryPlansCount] = await db.select({ count: sql<number>`count(*)` }).from(recoveryPlanSuggestions)
      .where(and(eq(recoveryPlanSuggestions.userId, userId), eq(recoveryPlanSuggestions.status, 'accepted')));
    stats.recovery_plans_completed = Number(recoveryPlansCount?.count || 0);

    // Pain score reduced: any body_part where latest severity < earliest severity
    const painReduced = await pool.query(`
      SELECT CASE WHEN COUNT(*) > 0 THEN 1 ELSE 0 END::integer AS reduced
      FROM (
        SELECT body_part,
          FIRST_VALUE(severity) OVER (PARTITION BY body_part ORDER BY created_at ASC) AS first_sev,
          FIRST_VALUE(severity) OVER (PARTITION BY body_part ORDER BY created_at DESC) AS last_sev
        FROM body_map_logs WHERE user_id = $1
      ) t WHERE last_sev < first_sev - 1
    `, [userId]);
    stats.pain_score_reduced = Number(painReduced.rows[0]?.reduced || 0);

    // ---- ONBOARDING ----
    const userRow = await db.select({
      onboarding: users.onboardingCompleted,
      profileImg: users.profileImageUrl,
      firstName: users.firstName,
      currentStreak: users.currentStreak,
    }).from(users).where(eq(users.id, userId)).limit(1);
    const u = userRow[0];
    stats.onboarding_done = u?.onboarding ? 1 : 0;
    stats.profile_complete = (u?.profileImg && u?.firstName) ? 1 : 0;
    stats.activity_streak = Number(u?.currentStreak || 0);

    // All Systems Go: has at least one goal, one habit, one supplement
    const [goalExists] = await db.select({ count: sql<number>`count(*)` }).from(goals).where(eq(goals.userId, userId));
    const [habitExists] = await db.select({ count: sql<number>`count(*)` }).from(habits).where(eq(habits.userId, userId));
    const [suppExists] = await db.select({ count: sql<number>`count(*)` }).from(supplements)
      .where(and(eq(supplements.userId, userId), eq(supplements.isActive, true)));
    stats.all_systems_go = (Number(goalExists?.count) > 0 && Number(habitExists?.count) > 0 && Number(suppExists?.count) > 0) ? 1 : 0;

    // ---- FOOD / NUTRITION ---- (mobile writes go to meal_food_entries, not food_logs)
    const [foodLogsTotal] = await db.select({ count: sql<number>`count(*)` }).from(mealFoodEntries)
      .where(eq(mealFoodEntries.userId, userId));
    stats.food_logs_total = Number(foodLogsTotal?.count || 0);

    const [barcodeScans] = await db.select({ count: sql<number>`count(*)` }).from(mealFoodEntries)
      .where(and(eq(mealFoodEntries.userId, userId), eq(mealFoodEntries.sourceType, 'barcode')));
    stats.barcode_scans = Number(barcodeScans?.count || 0);

    // Check-ins total
    const [checkInTotal] = await db.select({ count: sql<number>`count(*)` }).from(checkIns)
      .where(and(eq(checkIns.userId, userId), eq(checkIns.completed, true)));
    stats.check_ins_total = Number(checkInTotal?.count || 0);

    // ---- GOALS ----
    const [goalsCompleted] = await db.select({ count: sql<number>`count(*)` }).from(goals)
      .where(and(eq(goals.userId, userId), eq(goals.isCompleted, true)));
    stats.goals_completed = Number(goalsCompleted?.count || 0);

    const [bwGoal] = await db.select({ count: sql<number>`count(*)` }).from(goals)
      .where(and(eq(goals.userId, userId), eq(goals.isCompleted, true),
        sql`${goals.type} IN ('bodyweight', 'custom')`));
    stats.bodyweight_goal_achieved = Number(bwGoal?.count || 0) > 0 ? 1 : 0;

    // ---- HABITS ----
    const [habitsTotal] = await db.select({ count: sql<number>`count(*)` }).from(habits)
      .where(eq(habits.userId, userId));
    stats.habits_total = Number(habitsTotal?.count || 0);

    // habit cycle = a habit where longest_streak >= 21 or 60 days
    const [habitCycles21] = await db.select({ count: sql<number>`count(*)` }).from(habits)
      .where(and(eq(habits.userId, userId), sql`${habits.longestStreak} >= 21`));
    stats.habit_cycles_21 = Number(habitCycles21?.count || 0);

    const [habitCycles60] = await db.select({ count: sql<number>`count(*)` }).from(habits)
      .where(and(eq(habits.userId, userId), sql`${habits.longestStreak} >= 60`));
    stats.habit_cycles_60 = Number(habitCycles60?.count || 0);

    // total cycles = habits where longest_streak >= duration_in_days (duration col is in weeks)
    const [habitCyclesTotal] = await db.select({ count: sql<number>`count(*)` }).from(habits)
      .where(and(eq(habits.userId, userId), sql`${habits.longestStreak} >= ${habits.duration} * 7`));
    stats.habit_cycles_total = Number(habitCyclesTotal?.count || 0);

    // Concurrent 3+ habits for max consecutive days
    const concurrentRes = await pool.query(`
      WITH daily AS (
        SELECT date_trunc('day', completed_date)::date AS d,
          COUNT(DISTINCT habit_id) AS cnt
        FROM habit_completions WHERE user_id = $1
        GROUP BY 1 HAVING COUNT(DISTINCT habit_id) >= 3
      ),
      grp AS (
        SELECT d, d - ROW_NUMBER() OVER (ORDER BY d ASC)::integer AS gd FROM daily
      ),
      lens AS (SELECT COUNT(*)::integer AS len FROM grp GROUP BY gd)
      SELECT COALESCE(MAX(len), 0)::integer AS max_streak FROM lens
    `, [userId]);
    stats.habits_concurrent_3_7days = Number(concurrentRes.rows[0]?.max_streak || 0);

    // ---- SUPPLEMENTS ----
    const [supplementsTotal] = await db.select({ count: sql<number>`count(*)` }).from(supplements)
      .where(and(eq(supplements.userId, userId), eq(supplements.isActive, true)));
    stats.supplements_total = Number(supplementsTotal?.count || 0);

    // ---- BURNOUT ----
    // A score counts for Self-Aware only when the member's own check-in fed it.
    // Wearable-only scores (sleep, steps) used to count, so a new member with a
    // watch got "Self-Aware" on day two without having told us anything.
    const [burnoutCount] = await db.select({ count: sql<number>`count(*)` }).from(burnoutScores)
      .where(and(eq(burnoutScores.userId, userId), sql`${burnoutScores.dataSourceCount} > 0`, sql`${burnoutScores.checkInCount} > 0`));
    stats.burnout_scores_count = Number(burnoutCount?.count || 0);

    const bouncedBackRes = await pool.query(`
      SELECT CASE WHEN COUNT(*) > 0 THEN 1 ELSE 0 END::integer AS bounced
      FROM burnout_scores b_low
      WHERE b_low.user_id = $1 AND b_low.score <= 33 AND b_low.data_source_count > 0
        AND EXISTS (
          SELECT 1 FROM burnout_scores b_high
          WHERE b_high.user_id = $1 AND b_high.score >= 67
            AND b_high.computed_date < b_low.computed_date
        )
    `, [userId]);
    stats.burnout_bounced_back = Number(bouncedBackRes.rows[0]?.bounced || 0);

    // ---- AI ----
    const aiMsgRes = await pool.query(`
      SELECT COALESCE(SUM((
        SELECT COUNT(*) FROM jsonb_array_elements(messages) m WHERE m->>'role' = 'user'
      )), 0)::integer AS total
      FROM coach_conversations WHERE user_id = $1
    `, [userId]);
    stats.ai_coach_messages = Number(aiMsgRes.rows[0]?.total || 0);

    const [aiRecipes] = await db.select({ count: sql<number>`count(*)` }).from(recipes)
      .where(and(eq(recipes.userId, userId),
        sql`(${recipes.aiGenerated} = true OR ${recipes.aiDraftedFromPhoto} = true)`));
    stats.ai_recipes_created = Number(aiRecipes?.count || 0);

    const [aiInsightCount] = await db.select({ count: sql<number>`count(*)` }).from(aiInsightReads)
      .where(eq(aiInsightReads.userId, userId));
    stats.ai_insight_reads = Number(aiInsightCount?.count || 0);

    // ---- SLEEP ----
    const sleepAvgRes = await pool.query(`
      SELECT
        COALESCE(AVG(CASE WHEN date >= CURRENT_DATE - 7  THEN duration_minutes END), 0) AS avg7,
        COALESCE(AVG(CASE WHEN date >= CURRENT_DATE - 30 THEN duration_minutes END), 0) AS avg30,
        COALESCE(AVG(CASE WHEN date >= CURRENT_DATE - 42 THEN duration_minutes END), 0) AS avg42
      FROM sleep_entries WHERE user_id = $1
    `, [userId]);
    const s = sleepAvgRes.rows[0];
    stats.sleep_avg_7day_hours_7  = Number(s?.avg7  || 0) >= 420 ? 1 : 0;
    stats.sleep_avg_30day_hours_7 = Number(s?.avg30 || 0) >= 420 ? 1 : 0;
    stats.sleep_avg_42day_hours_7 = Number(s?.avg42 || 0) >= 420 ? 1 : 0;

    // ---- STREAKS (gap-and-island via computeStreak) ----
    stats.check_in_streak = await this.computeStreak(
      `SELECT DISTINCT date_trunc('day', check_in_date)::date AS d FROM check_ins WHERE user_id = $1 AND completed = true`,
      [userId]
    );

    stats.nutrition_log_streak = await this.computeStreak(
      `SELECT DISTINCT date_trunc('day', ml.date)::date AS d
       FROM meal_food_entries mfe
       JOIN meal_logs ml ON ml.id = mfe.meal_log_id
       WHERE mfe.user_id = $1`,
      [userId]
    );

    stats.supplement_streak = await this.computeStreak(
      `SELECT DISTINCT date_trunc('day', date)::date AS d FROM supplement_logs WHERE user_id = $1 AND taken = true`,
      [userId]
    );

    stats.desk_break_streak = await this.computeStreak(
      `SELECT DISTINCT date_trunc('day', logged_at)::date AS d FROM workday_break_logs WHERE user_id = $1`,
      [userId]
    );

    stats.sleep_score_streak_80 = await this.computeStreak(
      `SELECT DISTINCT date_trunc('day', date)::date AS d FROM sleep_entries WHERE user_id = $1 AND sleep_score >= 80`,
      [userId]
    );

    stats.burnout_lowest_tier_days = await this.computeStreak(
      `SELECT DISTINCT date_trunc('day', computed_date)::date AS d FROM burnout_scores WHERE user_id = $1 AND score <= 33 AND data_source_count > 0`,
      [userId]
    );

    stats.alcohol_free_streak = await this.computeStreak(
      `SELECT DISTINCT date_trunc('day', check_in_date)::date AS d FROM check_ins WHERE user_id = $1 AND completed = true AND (alcohol = false OR alcohol IS NULL)`,
      [userId]
    );

    // Protein target streak: days where meal_food_entries protein sum >= nutrition goal target
    const proteinStreakRes = await pool.query(`
      WITH goal AS (
        SELECT protein_target FROM nutrition_goals WHERE user_id = $1 AND is_active = true ORDER BY created_at DESC LIMIT 1
      ),
      daily_p AS (
        SELECT date_trunc('day', ml.date)::date AS d, SUM(mfe.protein) AS p
        FROM meal_food_entries mfe
        JOIN meal_logs ml ON ml.id = mfe.meal_log_id
        WHERE mfe.user_id = $1
        GROUP BY 1
        HAVING SUM(mfe.protein) >= COALESCE((SELECT protein_target FROM goal), 999999)
      ),
      grp AS (
        SELECT d, d - ROW_NUMBER() OVER (ORDER BY d ASC)::integer AS gd FROM daily_p
      ),
      latest AS (SELECT gd FROM grp ORDER BY d DESC LIMIT 1)
      SELECT CASE
        WHEN (SELECT MAX(d) FROM daily_p) >= CURRENT_DATE - 1
        THEN (SELECT COUNT(*)::integer FROM grp WHERE gd = (SELECT gd FROM latest))
        ELSE 0
      END AS streak
    `, [userId]);
    stats.protein_target_streak = Number(proteinStreakRes.rows[0]?.streak || 0);

    // Hydration streak: days where daily hydration >= goal (hydration_goals has no is_active col)
    const hydrationStreakRes = await pool.query(`
      WITH goal AS (
        SELECT goal_ml FROM hydration_goals WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1
      ),
      daily_h AS (
        SELECT date_trunc('day', date)::date AS d, SUM(amount_ml) AS ml
        FROM hydration_logs WHERE user_id = $1 GROUP BY 1
        HAVING SUM(amount_ml) >= COALESCE((SELECT goal_ml FROM goal), 999999)
      ),
      grp AS (
        SELECT d, d - ROW_NUMBER() OVER (ORDER BY d ASC)::integer AS gd FROM daily_h
      ),
      latest AS (SELECT gd FROM grp ORDER BY d DESC LIMIT 1)
      SELECT CASE
        WHEN (SELECT MAX(d) FROM daily_h) >= CURRENT_DATE - 1
        THEN (SELECT COUNT(*)::integer FROM grp WHERE gd = (SELECT gd FROM latest))
        ELSE 0
      END AS streak
    `, [userId]);
    stats.hydration_streak = Number(hydrationStreakRes.rows[0]?.streak || 0);

    // ---- DAILY READINESS ----
    // Fetch all scored days (non-null score) ordered chronologically.
    // Streak: only broken by a scored day with score < 85; days with no score are absent
    // from this table and do not break the streak.
    const readinessRows = await db
      .select({ score: dailyReadinessHistory.score })
      .from(dailyReadinessHistory)
      .where(and(
        eq(dailyReadinessHistory.userId, userId),
        isNotNull(dailyReadinessHistory.score),
      ))
      .orderBy(asc(dailyReadinessHistory.date));

    let readinessPeakStreak = 0;
    let readinessCurrentStreak = 0;
    let readinessPeakDays = 0;
    let readinessPerfectDays = 0;

    for (const row of readinessRows) {
      const s = row.score ?? 0;
      if (s >= 85) {
        readinessCurrentStreak++;
        if (readinessCurrentStreak > readinessPeakStreak) {
          readinessPeakStreak = readinessCurrentStreak;
        }
        readinessPeakDays++;
      } else {
        readinessCurrentStreak = 0;
      }
      if (s === 100) readinessPerfectDays++;
    }

    stats.readiness_peak_streak = readinessPeakStreak;
    stats.readiness_peak_days = readinessPeakDays;
    stats.readiness_perfect_days = readinessPerfectDays;

    // ---- RUNNING ----
    // Runs are done outside the app (typed in, or recorded on a watch or
    // phone), so the distances come from loggedWorkouts.ts, in metres. A
    // failure here leaves the two numbers out and every other badge unaffected.
    try {
      const { getRunningTotals } = await import("./loggedWorkouts");
      const running = await getRunningTotals(userId);
      stats.run_longest_m = running.longestMeters;
      stats.run_total_m = running.totalMeters;
    } catch (e) {
      console.error("[badges] running totals failed:", e);
    }

    return stats;
  }

  private checkBadgeRequirement(requirement: { type: string; metric: string; target: number }, stats: Record<string, number>): boolean {
    const value = stats[requirement.metric] || 0;
    
    switch (requirement.type) {
      case 'count':
      case 'duration':
      case 'streak':
        return value >= requirement.target;
      case 'percentage':
        return value >= requirement.target;
      case 'achievement':
        return value >= requirement.target;
      default:
        return false;
    }
  }

  async getCoachConversations(userId: string): Promise<CoachConversation[]> {
    return db.select({
      id: coachConversations.id,
      userId: coachConversations.userId,
      title: coachConversations.title,
      messages: coachConversations.messages,
      createdAt: coachConversations.createdAt,
      updatedAt: coachConversations.updatedAt,
    }).from(coachConversations)
      .where(eq(coachConversations.userId, userId))
      .orderBy(desc(coachConversations.updatedAt));
  }

  async getCoachConversation(id: number, userId: string): Promise<CoachConversation | undefined> {
    const [conversation] = await db.select().from(coachConversations)
      .where(and(eq(coachConversations.id, id), eq(coachConversations.userId, userId)));
    return conversation;
  }

  async createCoachConversation(userId: string, title: string, messages: any[]): Promise<CoachConversation> {
    const [conversation] = await db.insert(coachConversations).values({
      userId,
      title: title || 'New conversation',
      messages,
    }).returning();
    return conversation;
  }

  async linkCoachBriefingConversation(briefingId: number, userId: string, conversationId: number): Promise<void> {
    await db.update(coachBriefings)
      .set({ conversationId })
      .where(and(eq(coachBriefings.id, briefingId), eq(coachBriefings.userId, userId)));
  }

  async updateCoachConversation(id: number, userId: string, data: { messages?: any[]; title?: string }): Promise<CoachConversation | undefined> {
    const updateData: any = { updatedAt: new Date() };
    if (data.messages) updateData.messages = data.messages;
    if (data.title) updateData.title = data.title;
    const [updated] = await db.update(coachConversations)
      .set(updateData)
      .where(and(eq(coachConversations.id, id), eq(coachConversations.userId, userId)))
      .returning();
    return updated;
  }

  async deleteCoachConversation(id: number, userId: string): Promise<void> {
    await db.delete(coachConversations)
      .where(and(eq(coachConversations.id, id), eq(coachConversations.userId, userId)));
  }

  // ---- Coach briefings ----
  async getCoachBriefingForDay(userId: string, briefingDate: string, type: string): Promise<CoachBriefing | undefined> {
    const [row] = await db.select().from(coachBriefings)
      .where(and(
        eq(coachBriefings.userId, userId),
        eq(coachBriefings.briefingDate, briefingDate),
        eq(coachBriefings.type, type),
      ))
      .limit(1);
    return row;
  }

  
  async deleteCoachBriefingForDay(userId: string, briefingDate: string, type: 'morning' | 'evening'): Promise<number> {
    const result = await db
      .delete(coachBriefings)
      .where(and(
        eq(coachBriefings.userId, userId),
        eq(coachBriefings.briefingDate, briefingDate),
        eq(coachBriefings.type, type as any),
      ))
      .returning({ id: coachBriefings.id });
    return result.length;
  }

  async createCoachBriefing(briefing: InsertCoachBriefing): Promise<CoachBriefing> {
    // Idempotent at the DB level. If a real AI briefing already exists for
    // (user, date, type), keep it. If the existing row is a generic
    // "fallback" placeholder, replace its content with the new (real) one
    // so the user always sees the AI-generated briefing.
    const [inserted] = await db.insert(coachBriefings)
      .values(briefing)
      .onConflictDoUpdate({
        target: [coachBriefings.userId, coachBriefings.briefingDate, coachBriefings.type],
        set: {
          content: briefing.content as any,
          contextSnapshot: briefing.contextSnapshot as any,
          source: briefing.source as any,
        },
        setWhere: eq(coachBriefings.source, "fallback"),
      })
      .returning();
    if (inserted) return inserted;
    const existing = await this.getCoachBriefingForDay(
      briefing.userId,
      briefing.briefingDate,
      briefing.type,
    );
    if (!existing) throw new Error("Failed to create or fetch coach briefing");
    return existing;
  }

  async replaceCoachBriefing(
    userId: string,
    briefingDate: string,
    type: string,
    content: any,
    contextSnapshot: any,
  ): Promise<CoachBriefing | undefined> {
    // Unconditional overwrite used when the underlying wearable data has
    // drifted and we must regenerate the briefing. Resets read/dismissed
    // state so the user sees the fresh card.
    const [row] = await db.update(coachBriefings)
      .set({
        content: content as any,
        contextSnapshot: contextSnapshot as any,
        source: "ai" as any,
        readAt: null,
        dismissedAt: null,
        createdAt: new Date(),
      })
      .where(and(
        eq(coachBriefings.userId, userId),
        eq(coachBriefings.briefingDate, briefingDate),
        eq(coachBriefings.type, type),
      ))
      .returning();
    return row;
  }

  async listCoachBriefings(userId: string, limit: number = 30): Promise<CoachBriefing[]> {
    return db.select().from(coachBriefings)
      .where(eq(coachBriefings.userId, userId))
      .orderBy(desc(coachBriefings.createdAt))
      .limit(limit);
  }

  async getCoachBriefingById(id: number, userId: string): Promise<CoachBriefing | undefined> {
    const [row] = await db.select().from(coachBriefings)
      .where(and(eq(coachBriefings.id, id), eq(coachBriefings.userId, userId)))
      .limit(1);
    return row;
  }

  async markCoachBriefingRead(id: number, userId: string): Promise<CoachBriefing | undefined> {
    const [row] = await db.update(coachBriefings)
      .set({ readAt: new Date() })
      .where(and(eq(coachBriefings.id, id), eq(coachBriefings.userId, userId), isNull(coachBriefings.readAt)))
      .returning();
    if (row) return row;
    // Already read (or not owned): only return if this user owns the row.
    return this.getCoachBriefingById(id, userId);
  }

  async markCoachBriefingDismissed(id: number, userId: string): Promise<CoachBriefing | undefined> {
    const [row] = await db.update(coachBriefings)
      .set({ dismissedAt: new Date() })
      .where(and(eq(coachBriefings.id, id), eq(coachBriefings.userId, userId), isNull(coachBriefings.dismissedAt)))
      .returning();
    if (row) return row;
    // Already dismissed (or not owned): only return the row if this user owns it.
    return this.getCoachBriefingById(id, userId);
  }

  // ---- Coach memory ----
  async getCoachMemory(userId: string): Promise<CoachMemory[]> {
    return db.select().from(coachMemory)
      .where(eq(coachMemory.userId, userId))
      .orderBy(desc(coachMemory.importance), desc(coachMemory.updatedAt));
  }

  async getTopCoachMemory(userId: string, limit: number): Promise<CoachMemory[]> {
    return db.select().from(coachMemory)
      .where(eq(coachMemory.userId, userId))
      .orderBy(desc(coachMemory.importance), desc(coachMemory.updatedAt))
      .limit(limit);
  }

  async upsertCoachMemory(
    userId: string,
    key: string,
    value: string,
    opts?: { category?: string; source?: string; importance?: number },
  ): Promise<CoachMemory> {
    const [row] = await db.insert(coachMemory).values({
      userId,
      key,
      value,
      category: opts?.category ?? "general",
      source: opts?.source ?? "chat",
      importance: opts?.importance ?? 3,
    })
    .onConflictDoUpdate({
      target: [coachMemory.userId, coachMemory.key],
      set: {
        value,
        category: opts?.category ?? sql`${coachMemory.category}`,
        source: opts?.source ?? sql`${coachMemory.source}`,
        importance: opts?.importance ?? sql`${coachMemory.importance}`,
        updatedAt: new Date(),
      },
    })
    .returning();
    return row;
  }

  async updateCoachMemory(
    id: number,
    userId: string,
    patch: Partial<Pick<CoachMemory, "value" | "category" | "importance">>,
  ): Promise<CoachMemory | undefined> {
    const updateData: Partial<typeof coachMemory.$inferInsert> = { updatedAt: new Date() };
    if (patch.value !== undefined) updateData.value = patch.value;
    if (patch.category !== undefined) updateData.category = patch.category;
    if (patch.importance !== undefined) updateData.importance = patch.importance;
    const [row] = await db.update(coachMemory)
      .set(updateData)
      .where(and(eq(coachMemory.id, id), eq(coachMemory.userId, userId)))
      .returning();
    return row;
  }

  async deleteCoachMemory(id: number, userId: string): Promise<void> {
    await db.delete(coachMemory)
      .where(and(eq(coachMemory.id, id), eq(coachMemory.userId, userId)));
  }

  async clearCoachMemory(userId: string): Promise<void> {
    await db.delete(coachMemory).where(eq(coachMemory.userId, userId));
  }

  // Recommendation feedback loop implementations
  async createRecommendationEvent(event: InsertRecommendationEvent): Promise<RecommendationEvent> {
    const [created] = await db.insert(recommendationEvents).values(event).returning();
    return created;
  }

  async createRecommendationEvents(events: InsertRecommendationEvent[]): Promise<RecommendationEvent[]> {
    if (events.length === 0) return [];
    const created = await db.insert(recommendationEvents).values(events).returning();
    return created;
  }

  async getRecommendationEventsForUser(userId: string): Promise<RecommendationEvent[]> {
    return await db.select().from(recommendationEvents)
      .where(eq(recommendationEvents.userId, userId))
      .orderBy(desc(recommendationEvents.createdAt));
  }

  async updateRecommendationEvent(id: number, data: Partial<InsertRecommendationEvent>): Promise<RecommendationEvent | undefined> {
    const [updated] = await db.update(recommendationEvents)
      .set(data)
      .where(eq(recommendationEvents.id, id))
      .returning();
    return updated;
  }

  async getRecommendationMetrics(programIds: number[]): Promise<{
    programId: number;
    totalRecommended: number;
    totalEnrolled: number;
    totalCompleted: number;
    totalAbandoned: number;
    avgCompletionPercent: number;
    enrollmentRate: number;
    completionRate: number;
  }[]> {
    if (programIds.length === 0) return [];
    const results = await db.select({
      programId: recommendationEvents.programId,
      eventType: recommendationEvents.eventType,
      completionPercent: recommendationEvents.completionPercent,
    }).from(recommendationEvents)
      .where(inArray(recommendationEvents.programId, programIds));

    const metricsMap = new Map<number, { recommended: number; enrolled: number; completed: number; abandoned: number; completionSum: number; completionCount: number }>();
    for (const pid of programIds) {
      metricsMap.set(pid, { recommended: 0, enrolled: 0, completed: 0, abandoned: 0, completionSum: 0, completionCount: 0 });
    }
    for (const r of results) {
      const m = metricsMap.get(r.programId);
      if (!m) continue;
      if (r.eventType === 'recommended') m.recommended++;
      else if (r.eventType === 'enrolled') m.enrolled++;
      else if (r.eventType === 'completed') { m.completed++; if (r.completionPercent != null) { m.completionSum += r.completionPercent; m.completionCount++; } }
      else if (r.eventType === 'abandoned') { m.abandoned++; if (r.completionPercent != null) { m.completionSum += r.completionPercent; m.completionCount++; } }
    }

    return programIds.map(pid => {
      const m = metricsMap.get(pid)!;
      const enrolledTotal = m.enrolled + m.completed + m.abandoned;
      return {
        programId: pid,
        totalRecommended: m.recommended,
        totalEnrolled: enrolledTotal,
        totalCompleted: m.completed,
        totalAbandoned: m.abandoned,
        avgCompletionPercent: m.completionCount > 0 ? Math.round(m.completionSum / m.completionCount) : 0,
        enrollmentRate: m.recommended > 0 ? Math.round((enrolledTotal / m.recommended) * 100) : 0,
        completionRate: enrolledTotal > 0 ? Math.round((m.completed / enrolledTotal) * 100) : 0,
      };
    });
  }

  async getRecommendationMetricsByProfile(programIds: number[], intakeBucket: { environment?: string; experienceLevel?: string }): Promise<{
    programId: number;
    completionRate: number;
    avgCompletionPercent: number;
    sampleSize: number;
  }[]> {
    if (programIds.length === 0) return [];
    const allEvents = await db.select().from(recommendationEvents)
      .where(and(
        inArray(recommendationEvents.programId, programIds),
        inArray(recommendationEvents.eventType, ['enrolled', 'completed', 'abandoned'])
      ));

    const filtered = allEvents.filter(e => {
      const snapshot = e.intakeSnapshot as any;
      if (!snapshot) return true;
      if (intakeBucket.environment && snapshot.trainingEnvironment && snapshot.trainingEnvironment !== intakeBucket.environment) return false;
      if (intakeBucket.experienceLevel && snapshot.experienceLevel && snapshot.experienceLevel !== intakeBucket.experienceLevel) return false;
      return true;
    });

    const metricsMap = new Map<number, { completed: number; total: number; completionSum: number; completionCount: number }>();
    for (const pid of programIds) {
      metricsMap.set(pid, { completed: 0, total: 0, completionSum: 0, completionCount: 0 });
    }
    for (const e of filtered) {
      const m = metricsMap.get(e.programId);
      if (!m) continue;
      m.total++;
      if (e.eventType === 'completed') m.completed++;
      if (e.completionPercent != null) { m.completionSum += e.completionPercent; m.completionCount++; }
    }

    return programIds.map(pid => {
      const m = metricsMap.get(pid)!;
      return {
        programId: pid,
        completionRate: m.total > 0 ? Math.round((m.completed / m.total) * 100) : 0,
        avgCompletionPercent: m.completionCount > 0 ? Math.round(m.completionSum / m.completionCount) : 0,
        sampleSize: m.total,
      };
    });
  }

  // Weekly AI Check-in operations
  async getWeeklyCheckin(userId: string, weekStart: Date): Promise<WeeklyCheckin | undefined> {
    const [row] = await db.select().from(weeklyCheckins)
      .where(and(eq(weeklyCheckins.userId, userId), eq(weeklyCheckins.weekStart, weekStart)))
      .limit(1);
    return row;
  }

  async getWeeklyCheckinById(id: number): Promise<WeeklyCheckin | undefined> {
    const [row] = await db.select().from(weeklyCheckins).where(eq(weeklyCheckins.id, id)).limit(1);
    return row;
  }

  async getUserWeeklyCheckins(userId: string, limit: number = 12): Promise<WeeklyCheckin[]> {
    return await db.select().from(weeklyCheckins)
      .where(eq(weeklyCheckins.userId, userId))
      .orderBy(desc(weeklyCheckins.weekStart))
      .limit(limit);
  }

  async createWeeklyCheckin(checkIn: InsertWeeklyCheckin): Promise<WeeklyCheckin> {
    const [created] = await db.insert(weeklyCheckins).values(checkIn).returning();
    return created;
  }

  async updateWeeklyCheckinSuggestions(id: number, accepted: string[], dismissed: string[]): Promise<WeeklyCheckin> {
    const [updated] = await db.update(weeklyCheckins)
      .set({ acceptedSuggestions: accepted, dismissedSuggestions: dismissed })
      .where(eq(weeklyCheckins.id, id))
      .returning();
    return updated;
  }

  async updateWeeklyCheckinPayload(id: number, payload: any): Promise<WeeklyCheckin> {
    const [updated] = await db.update(weeklyCheckins)
      .set({ payload, generatedAt: new Date() })
      .where(eq(weeklyCheckins.id, id))
      .returning();
    return updated;
  }

  async updateProgressPictureUrl(id: number, imageUrl: string): Promise<void> {
    await db.update(progressPictures)
      .set({ imageUrl })
      .where(eq(progressPictures.id, id));
  }

  // Burnout Early Warning operations
  async getBurnoutScore(userId: string): Promise<BurnoutScore | undefined> {
    const [score] = await db.select().from(burnoutScores)
      .where(eq(burnoutScores.userId, userId))
      .orderBy(desc(burnoutScores.computedDate))
      .limit(1);
    return score;
  }

  async getBurnoutScoreHistory(userId: string, startDate: Date, endDate: Date): Promise<BurnoutScore[]> {
    return await db.select().from(burnoutScores)
      .where(and(
        eq(burnoutScores.userId, userId),
        gte(burnoutScores.computedDate, startDate),
        lte(burnoutScores.computedDate, endDate),
      ))
      .orderBy(asc(burnoutScores.computedDate));
  }

  async getMonthlyBurnoutLog(userId: string): Promise<MonthlyBurnoutLogEntry[]> {
    // This used to take the LAST score row in each month and print its `score`
    // and `trajectory` under the month's name. Two things were wrong with that,
    // and together they made the log say things it had not measured:
    //
    //   1. One day was labelled as a month. Whatever happened to be computed
    //      last in August became "August". A single bad night at the end of a
    //      month became the month's headline, and the current month's row was
    //      just today - on the 2nd, "September" was one day old.
    //
    //   2. The trajectory shown was not a month-over-month figure at all. The
    //      engine computes trajectory as the last 7 check-ins vs the ones before
    //      (>= 5 points -> 'rising'), a rolling window that mostly sits in the
    //      PREVIOUS month. Printed beside a month name it reads as "September vs
    //      August", which is not what it measures. That is why a month could show
    //      -5 month-over-month and still be labelled Stable while another showed
    //      +5 and was labelled Rising.
    //
    // A monthly log should show the month, so: average the month's scores, and
    // derive the label from the change against the previous month's average.
    const allScores = await db.select().from(burnoutScores)
      .where(eq(burnoutScores.userId, userId))
      .orderBy(desc(burnoutScores.computedDate));

    const buckets = new Map<string, { rows: BurnoutScore[] }>();
    for (const score of allScores) {
      const date = new Date(score.computedDate);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (!buckets.has(key)) buckets.set(key, { rows: [] });
      buckets.get(key)!.rows.push(score);
    }

    const now = new Date();
    const currentKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const months = Array.from(buckets.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([key, { rows }]) => {
        const avg = rows.reduce((sum, r) => sum + r.score, 0) / rows.length;
        // Newest row in the month - `allScores` is ordered desc, so it is first.
        const representative = rows[0];
        return { key, avg, dayCount: rows.length, representative };
      });

    return months.map((m, i) => {
      const prev = i > 0 ? months[i - 1] : null;
      const isCurrentMonth = m.key === currentKey;

      // A month barely underway has no honest verdict yet. Comparing two days of
      // September against the whole of August is the same mistake in a new place,
      // so say "in progress" rather than invent a direction.
      const tooEarlyToCall = isCurrentMonth && m.dayCount < MONTH_TRAJECTORY_MIN_DAYS;

      let trajectory: string;
      if (tooEarlyToCall) {
        trajectory = 'pending';
      } else if (!prev) {
        trajectory = 'stable';
      } else {
        const diff = m.avg - prev.avg;
        // Thresholds on a month's AVERAGE, which is far steadier than the 7-day
        // rolling window - so these describe a real move, not a couple of poor
        // nights. Bands are 20 points wide; 4 is a fifth of one.
        if (diff >= 10) trajectory = 'elevated';
        else if (diff >= 4) trajectory = 'rising';
        else if (diff <= -4) trajectory = 'recovering';
        else trajectory = 'stable';
      }

      const [year, month] = m.key.split('-').map(Number);
      return {
        id: m.representative.id,
        score: Math.round(m.avg),
        trajectory,
        // Anchored to the month itself, not to whichever day was computed last.
        computedDate: new Date(year, month - 1, 1).toISOString(),
        partial: isCurrentMonth,
        dayCount: m.dayCount,
      };
    });
    // Ascending (oldest month first) - the screen renders this order top-down and
    // reads April -> September. Do not flip it.

  }

  async createBurnoutScore(score: InsertBurnoutScore): Promise<BurnoutScore> {
    const safe = { ...score, score: Math.round(score.score) };
    const [created] = await db.insert(burnoutScores).values(safe).returning();
    return created;
  }

  async getBurnoutSettings(userId: string): Promise<BurnoutSettings | undefined> {
    const [settings] = await db.select().from(burnoutSettings)
      .where(eq(burnoutSettings.userId, userId));
    return settings;
  }

  async upsertBurnoutSettings(userId: string, data: Partial<InsertBurnoutSettings>): Promise<BurnoutSettings> {
    const existing = await this.getBurnoutSettings(userId);
    if (existing) {
      const [updated] = await db.update(burnoutSettings)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(burnoutSettings.userId, userId))
        .returning();
      return updated;
    }
    const [created] = await db.insert(burnoutSettings)
      .values({ userId, ...data })
      .returning();
    return created;
  }

  async getHealthIntegrations(userId: string): Promise<HealthIntegration[]> {
    return await db.select().from(healthIntegrations)
      .where(eq(healthIntegrations.userId, userId));
  }

  async upsertHealthIntegration(userId: string, provider: string, data: Partial<InsertHealthIntegration>): Promise<HealthIntegration> {
    const [existing] = await db.select().from(healthIntegrations)
      .where(and(
        eq(healthIntegrations.userId, userId),
        eq(healthIntegrations.provider, provider),
      ));
    if (existing) {
      const [updated] = await db.update(healthIntegrations)
        .set(data)
        .where(and(
          eq(healthIntegrations.userId, userId),
          eq(healthIntegrations.provider, provider),
        ))
        .returning();
      return updated;
    }
    const [created] = await db.insert(healthIntegrations)
      .values({ userId, provider, ...data })
      .returning();
    return created;
  }

  async getCheckInsInRange(userId: string, startDate: Date, endDate: Date): Promise<CheckIn[]> {
    return await db.select().from(checkIns)
      .where(and(
        eq(checkIns.userId, userId),
        gte(checkIns.checkInDate, startDate),
        lte(checkIns.checkInDate, endDate),
      ))
      .orderBy(desc(checkIns.checkInDate));
  }

  async getCompanies(search?: string): Promise<(Company & { userCount: number; activeUserCount: number })[]> {
    const allCompanies = search
      ? await db.select().from(companies).where(ilike(companies.name, `%${search}%`)).orderBy(asc(companies.name))
      : await db.select().from(companies).orderBy(asc(companies.name));

    const result = [];
    for (const company of allCompanies) {
      const companyUsers = await db.select().from(users).where(eq(users.companyId, company.id));
      const activeCount = companyUsers.filter(u => u.password != null).length;
      result.push({ ...company, userCount: companyUsers.length, activeUserCount: activeCount });
    }
    return result;
  }

  async getCompanyById(id: number): Promise<(Company & { userCount: number; activeUserCount: number; benefits: CompanyBenefit[] }) | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.id, id));
    if (!company) return undefined;
    const companyUsers = await db.select().from(users).where(eq(users.companyId, id));
    const activeCount = companyUsers.filter(u => u.password != null).length;
    const benefits = await db.select().from(companyBenefits).where(eq(companyBenefits.companyId, id)).orderBy(asc(companyBenefits.category));
    return { ...company, userCount: companyUsers.length, activeUserCount: activeCount, benefits };
  }

  async createCompany(data: InsertCompany): Promise<Company> {
    const [company] = await db.insert(companies).values(data).returning();
    return company;
  }

  async updateCompany(id: number, data: Partial<InsertCompany>): Promise<Company> {
    const [company] = await db.update(companies).set({ ...data, updatedAt: new Date() }).where(eq(companies.id, id)).returning();
    return company;
  }

  async deleteCompany(id: number): Promise<void> {
    await db.update(users).set({ companyId: null }).where(eq(users.companyId, id));
    await db.delete(companies).where(eq(companies.id, id));
  }

  async getCompanyBenefits(companyId: number): Promise<CompanyBenefit[]> {
    return await db.select().from(companyBenefits).where(eq(companyBenefits.companyId, companyId)).orderBy(asc(companyBenefits.category));
  }

  async createCompanyBenefit(data: InsertCompanyBenefit): Promise<CompanyBenefit> {
    const [benefit] = await db.insert(companyBenefits).values(data).returning();
    return benefit;
  }

  async updateCompanyBenefit(id: number, data: Partial<InsertCompanyBenefit>): Promise<CompanyBenefit> {
    const [benefit] = await db.update(companyBenefits).set(data).where(eq(companyBenefits.id, id)).returning();
    return benefit;
  }

  async deleteCompanyBenefit(id: number): Promise<void> {
    await db.delete(companyBenefits).where(eq(companyBenefits.id, id));
  }

  // ─── Wellbeing contacts ────────────────────────────────────────────────
  // The people an employee can ask to check in with them from the Burnout
  // Index -> Talk to Your Manager screen. Configured per company by the
  // platform admin (Mark), never by the company itself.

  /**
   * Resolve a user's company. Prefers the FK, but falls back to matching on
   * company_name — there are legacy user rows carrying only the name, and those
   * people should still get the button.
   */
  async getCompanyForUser(userId: string): Promise<Company | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user) return undefined;
    if (user.companyId) {
      const [company] = await db.select().from(companies).where(eq(companies.id, user.companyId));
      if (company) return company;
    }
    if (user.companyName) {
      const [company] = await db.select().from(companies).where(eq(companies.name, user.companyName));
      return company;
    }
    return undefined;
  }

  async getWellbeingContacts(companyId: number, activeOnly = false): Promise<CompanyWellbeingContact[]> {
    const where = activeOnly
      ? and(eq(companyWellbeingContacts.companyId, companyId), eq(companyWellbeingContacts.isActive, true))
      : eq(companyWellbeingContacts.companyId, companyId);
    return await db
      .select()
      .from(companyWellbeingContacts)
      .where(where)
      .orderBy(asc(companyWellbeingContacts.sortOrder), asc(companyWellbeingContacts.id));
  }

  async getWellbeingContactById(id: number): Promise<CompanyWellbeingContact | undefined> {
    const [contact] = await db.select().from(companyWellbeingContacts).where(eq(companyWellbeingContacts.id, id));
    return contact;
  }

  async createWellbeingContact(data: InsertCompanyWellbeingContact): Promise<CompanyWellbeingContact> {
    const [contact] = await db.insert(companyWellbeingContacts).values(data).returning();
    return contact;
  }

  async updateWellbeingContact(id: number, data: Partial<InsertCompanyWellbeingContact>): Promise<CompanyWellbeingContact> {
    const [contact] = await db
      .update(companyWellbeingContacts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(companyWellbeingContacts.id, id))
      .returning();
    return contact;
  }

  async deleteWellbeingContact(id: number): Promise<void> {
    await db.delete(companyWellbeingContacts).where(eq(companyWellbeingContacts.id, id));
  }

  /**
   * Most recent SUCCESSFUL request by this user — overall, or to one contact.
   * Failed sends are excluded so a Resend outage never locks someone out of
   * asking for help.
   */
  async getLastWellbeingRequest(userId: string, contactId?: number): Promise<WellbeingContactRequest | undefined> {
    const conditions = [
      eq(wellbeingContactRequests.userId, userId),
      eq(wellbeingContactRequests.status, "sent"),
    ];
    if (contactId != null) conditions.push(eq(wellbeingContactRequests.contactId, contactId));
    const [row] = await db
      .select()
      .from(wellbeingContactRequests)
      .where(and(...conditions))
      .orderBy(desc(wellbeingContactRequests.createdAt))
      .limit(1);
    return row;
  }

  async logWellbeingRequest(data: InsertWellbeingContactRequest): Promise<WellbeingContactRequest> {
    const [row] = await db.insert(wellbeingContactRequests).values(data).returning();
    return row;
  }

  async assignUserToCompany(userId: string, companyId: number): Promise<void> {
    const [company] = await db.select().from(companies).where(eq(companies.id, companyId));
    await db.update(users).set({ companyId, companyName: company?.name || null }).where(eq(users.id, userId));
  }

  async removeUserFromCompany(userId: string): Promise<void> {
    await db.update(users).set({ companyId: null, companyName: null }).where(eq(users.id, userId));
  }

  async getUsersByCompany(companyId: number): Promise<User[]> {
    return await db.select().from(users).where(eq(users.companyId, companyId)).orderBy(asc(users.email));
  }

  async getUserCompanyBenefits(userId: string): Promise<CompanyBenefit[]> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user?.companyId) return [];
    return await db.select().from(companyBenefits).where(eq(companyBenefits.companyId, user.companyId)).orderBy(asc(companyBenefits.category));
  }

  async getDepartments(companyId: number): Promise<Department[]> {
    return await db.select().from(departments).where(eq(departments.companyId, companyId)).orderBy(asc(departments.name));
  }

  async createDepartment(data: InsertDepartment): Promise<Department> {
    const [dept] = await db.insert(departments).values(data).returning();
    return dept;
  }

  async updateDepartment(id: number, name: string): Promise<Department> {
    const [dept] = await db.update(departments).set({ name }).where(eq(departments.id, id)).returning();
    return dept;
  }

  async deleteDepartment(id: number): Promise<void> {
    await db.update(users).set({ departmentId: null }).where(eq(users.departmentId, id));
    await db.delete(departments).where(eq(departments.id, id));
  }

  async getCompanyInvites(companyId: number): Promise<CompanyInvite[]> {
    return await db.select().from(companyInvites).where(eq(companyInvites.companyId, companyId)).orderBy(desc(companyInvites.invitedAt));
  }

  async createCompanyInvites(invites: InsertCompanyInvite[]): Promise<CompanyInvite[]> {
    if (invites.length === 0) return [];
    return await db.insert(companyInvites).values(invites).returning();
  }

  async updateInviteStatus(id: number, status: string): Promise<void> {
    const updateData: any = { status };
    if (status === 'accepted') updateData.acceptedAt = new Date();
    await db.update(companyInvites).set(updateData).where(eq(companyInvites.id, id));
  }

  async getUsageAlerts(companyId: number): Promise<UsageAlert[]> {
    return await db.select().from(usageAlerts).where(eq(usageAlerts.companyId, companyId)).orderBy(desc(usageAlerts.createdAt));
  }

  async createUsageAlert(data: InsertUsageAlert): Promise<UsageAlert> {
    const [alert] = await db.insert(usageAlerts).values(data).returning();
    return alert;
  }

  async markAlertRead(id: number): Promise<void> {
    await db.update(usageAlerts).set({ isRead: true }).where(eq(usageAlerts.id, id));
  }

  async getMindfulnessTools(): Promise<MindfulnessTool[]> {
    return await db.select().from(mindfulnessTools).orderBy(asc(mindfulnessTools.orderIndex));
  }

  async getMindfulnessToolById(id: number): Promise<MindfulnessTool | undefined> {
    const [tool] = await db.select().from(mindfulnessTools).where(eq(mindfulnessTools.id, id));
    return tool;
  }

  async createMindfulnessTool(tool: InsertMindfulnessTool): Promise<MindfulnessTool> {
    const [created] = await db.insert(mindfulnessTools).values(tool).returning();
    return created;
  }

  async updateMindfulnessTool(id: number, tool: Partial<InsertMindfulnessTool>): Promise<MindfulnessTool> {
    const [updated] = await db.update(mindfulnessTools)
      .set({ ...tool, updatedAt: new Date() })
      .where(eq(mindfulnessTools.id, id))
      .returning();
    return updated;
  }

  // ============================================
  // Meditations catalog
  // ============================================
  async getMeditations(category?: string): Promise<Meditation[]> {
    if (category && category !== "All") {
      return await db.select().from(meditations)
        .where(and(eq(meditations.isActive, true), eq(meditations.category, category)))
        .orderBy(asc(meditations.orderIndex), asc(meditations.id));
    }
    return await db.select().from(meditations)
      .where(eq(meditations.isActive, true))
      .orderBy(asc(meditations.orderIndex), asc(meditations.id));
  }

  async getMeditationById(id: number): Promise<Meditation | undefined> {
    const [m] = await db.select().from(meditations).where(eq(meditations.id, id));
    return m;
  }

  async getMeditationsByIds(ids: number[]): Promise<Meditation[]> {
    if (!ids.length) return [];
    return await db.select().from(meditations).where(inArray(meditations.id, ids));
  }

  async createMeditation(med: InsertMeditation): Promise<Meditation> {
    const [created] = await db.insert(meditations).values(med).returning();
    return created;
  }

  async getAllMeditations(): Promise<Meditation[]> {
    return await db.select().from(meditations)
      .orderBy(asc(meditations.orderIndex), asc(meditations.id));
  }

  async updateMeditation(id: number, med: Partial<InsertMeditation>): Promise<Meditation> {
    const [updated] = await db.update(meditations).set(med).where(eq(meditations.id, id)).returning();
    return updated;
  }

  async deleteMeditation(id: number): Promise<void> {
    await db.delete(meditations).where(eq(meditations.id, id));
  }

  // ============================================
  // Smart Recommendations
  // ============================================
  async getRecommendations(userId: string): Promise<Recommendation[]> {
    return await db.select().from(recommendations)
      .where(eq(recommendations.userId, userId))
      .orderBy(asc(recommendations.rank));
  }

  async replaceRecommendations(userId: string, items: InsertRecommendation[]): Promise<Recommendation[]> {
    await db.delete(recommendations).where(eq(recommendations.userId, userId));
    if (items.length === 0) return [];
    const inserted = await db.insert(recommendations).values(items).returning();
    return inserted;
  }

  async clearRecommendations(userId: string): Promise<void> {
    await db.delete(recommendations).where(eq(recommendations.userId, userId));
  }

  async getActiveDismissals(userId: string): Promise<RecommendationDismissal[]> {
    const now = new Date();
    return await db.select().from(recommendationDismissals)
      .where(and(eq(recommendationDismissals.userId, userId), gte(recommendationDismissals.until, now)));
  }

  async createDismissal(dismissal: InsertRecommendationDismissal): Promise<RecommendationDismissal> {
    const [created] = await db
      .insert(recommendationDismissals)
      .values(dismissal)
      .onConflictDoUpdate({
        target: [recommendationDismissals.userId, recommendationDismissals.contentType, recommendationDismissals.contentId],
        set: { until: dismissal.until },
      })
      .returning();
    return created;
  }

  async deleteMindfulnessTool(id: number): Promise<void> {
    await db.delete(mindfulnessTools).where(eq(mindfulnessTools.id, id));
  }

  // ============================================
  // AI Prompt Library
  // ============================================
  async listAiPrompts(kind?: string, includeInactive = false): Promise<AiPrompt[]> {
    const conds: SQL[] = [];
    if (kind) conds.push(eq(aiPrompts.kind, kind));
    if (!includeInactive) conds.push(eq(aiPrompts.isActive, true));
    const where = conds.length === 0 ? undefined : (conds.length === 1 ? conds[0] : and(...conds));
    const q = where ? db.select().from(aiPrompts).where(where) : db.select().from(aiPrompts);
    return await q.orderBy(asc(aiPrompts.kind), asc(aiPrompts.sortOrder), asc(aiPrompts.id));
  }

  async getAiPrompt(id: number): Promise<AiPrompt | undefined> {
    const [row] = await db.select().from(aiPrompts).where(eq(aiPrompts.id, id));
    return row;
  }

  async createAiPrompt(data: InsertAiPrompt): Promise<AiPrompt> {
    const [created] = await db.insert(aiPrompts).values(data).returning();
    return created;
  }

  async updateAiPrompt(id: number, data: Partial<InsertAiPrompt>): Promise<AiPrompt> {
    const [updated] = await db.update(aiPrompts).set(data).where(eq(aiPrompts.id, id)).returning();
    return updated;
  }

  async deleteAiPrompt(id: number): Promise<void> {
    await db.delete(aiPrompts).where(eq(aiPrompts.id, id));
  }

  async reorderAiPrompts(orderedIds: number[]): Promise<void> {
    for (let i = 0; i < orderedIds.length; i++) {
      await db.update(aiPrompts).set({ sortOrder: i }).where(eq(aiPrompts.id, orderedIds[i]));
    }
  }
}

export const storage = new DatabaseStorage();
