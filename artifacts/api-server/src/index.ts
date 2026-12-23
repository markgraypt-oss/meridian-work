import app from "./app";
import { logger } from "./lib/logger";
import { registerRoutes } from "./routes/routes";

process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "[process] Unhandled promise rejection (kept alive)");
});
process.on("uncaughtException", (err) => {
  logger.error({ err }, "[process] Uncaught exception (kept alive)");
});

/**
 * Cold-start instrumentation.
 *
 * A republish failed on 10 Sep because the platform killed the new container
 * 4.9s after starting it, while this process takes ~21s from start to serving
 * its first request. Two republishes either side of it succeeded, so it is a
 * race we win most of the time and lose occasionally.
 *
 * This line runs AFTER every static import at the top of this file has been
 * resolved and executed, so process.uptime() here is exactly the cost of
 * loading the module graph — routes.ts alone is ~24,800 lines. That is the
 * number worth knowing before anyone tries to make startup faster, and until
 * now nobody has measured it.
 */
logger.info(
  { seconds: Number(process.uptime().toFixed(2)) },
  "[boot] module graph loaded",
);

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error("PORT environment variable is required but was not provided.");
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

(async () => {
  const routesStartedAt = Date.now();
  const server = await registerRoutes(app);
  logger.info(
    { seconds: Number(((Date.now() - routesStartedAt) / 1000).toFixed(2)) },
    "[boot] routes registered",
  );

  server.listen({ port, host: "0.0.0.0", reusePort: true }, () => {
    logger.info(
      { port, totalSeconds: Number(process.uptime().toFixed(2)) },
      "Server listening",
    );

    import("./startupMigrations").then(({ runSchemaSelfHealOnce, runProfileImageMigrationOnce, seedMeditationsOnce, seedAiPromptsOnce, repairBodyweightGoalUnitsOnce, normalizeRecipeMacrosOnce, seedBadgesV2Once, retireDroppedDeskBadgesOnce, fixHabitTemplateDescriptionsOnce, seedReadinessBadgesOnce, seedStreakLadderOnce, seedRunningBadgesOnce, revokeBackdatedRunningBadgesOnce, recountProgrammeTrainingDays, dedupeCheckInsOnce, backfillContentTagsOnce, revokeEmptyBurnoutBadgesOnce, revokeEmptyAiBadgesOnce, revokeInvalidPerfectRecordOnce, revokeInflatedStretchingBadgesOnce, revokeWearableOnlySelfAwareOnce, seedLabTopicCoversOnce, seedLabPathCoversOnce, seedLabLifeStageOnce, stripEmDashesFromDescriptionsOnce, restoreRecipeImagesFromUploadsOnce, reconcileBreathworkDurationsOnce, seedBreathworkTechniquesV2Once, backfillBriefingConversationsOnce, inlineImagesToStorageOnce, houseStyleContentOnce, mergeSnackRecipeDuplicatesOnce, mergeBeefDupeAndFixGapDescriptionsOnce }) => {
      runSchemaSelfHealOnce()
        .catch((e: any) => logger.error({ e }, "[startup-migration] schema self-heal failed"))
        .then(() => {
          runProfileImageMigrationOnce().catch((e: any) => logger.error({ e }, "[startup-migration] profile-images failed"));
          inlineImagesToStorageOnce().catch((e: any) => logger.error({ e }, "[startup-migration] inline-images failed"));
          houseStyleContentOnce().catch((e: any) => logger.error({ e }, "[startup-migration] house-style failed"));
          seedMeditationsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] meditations failed"));
          seedAiPromptsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] ai-prompts failed"));
          repairBodyweightGoalUnitsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] bodyweight-goal-repair failed"));
          normalizeRecipeMacrosOnce().catch((e: any) => logger.error({ e }, "[startup-migration] recipe-macros-normalize failed"));
          seedBadgesV2Once().catch((e: any) => logger.error({ e }, "[startup-migration] badges-v2 failed"));
          retireDroppedDeskBadgesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] retire-desk-badges failed"));
          fixHabitTemplateDescriptionsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] habit-template-descriptions failed"));
          seedReadinessBadgesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] readiness-badges failed"));
          seedStreakLadderOnce().catch((e: any) => logger.error({ e }, "[startup-migration] streak-ladder failed"));
          seedRunningBadgesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] running-badges failed"));
          revokeBackdatedRunningBadgesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] revoke backdated running badges failed"));
          recountProgrammeTrainingDays().catch((e: any) => logger.error({ e }, "[startup-migration] programme workouts a week recount failed"));
          dedupeCheckInsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] dedupe-check-ins failed"));
          backfillContentTagsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] content-tag backfill failed"));
          revokeEmptyBurnoutBadgesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] revoke empty burnout badges failed"));
          revokeEmptyAiBadgesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] revoke empty AI badges failed"));
          revokeInvalidPerfectRecordOnce().catch((e: any) => logger.error({ e }, "[startup-migration] revoke invalid Perfect Record failed"));
          revokeInflatedStretchingBadgesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] revoke inflated stretching badges failed"));
          revokeWearableOnlySelfAwareOnce().catch((e: any) => logger.error({ e }, "[startup-migration] revoke wearable-only Self-Aware failed"));
          seedLabTopicCoversOnce().catch((e: any) => logger.error({ e }, "[startup-migration] lab topic covers failed"));
          seedLabPathCoversOnce().catch((e: any) => logger.error({ e }, "[startup-migration] lab path covers failed"));
          seedLabLifeStageOnce().catch((e: any) => logger.error({ e }, "[startup-migration] lab life-stage failed"));
          stripEmDashesFromDescriptionsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] strip em dashes from descriptions failed"));
          restoreRecipeImagesFromUploadsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] recipe-images restore failed"));
          reconcileBreathworkDurationsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] breathwork-durations failed"));
          seedBreathworkTechniquesV2Once().catch((e: any) => logger.error({ e }, "[startup-migration] breathwork-techniques-v2 failed"));
          backfillBriefingConversationsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] briefing-conversation-backfill failed"));
          mergeSnackRecipeDuplicatesOnce().catch((e: any) => logger.error({ e }, "[startup-migration] snack-dupes failed"));
          mergeBeefDupeAndFixGapDescriptionsOnce().catch((e: any) => logger.error({ e }, "[startup-migration] beef-dupe/gap-descriptions failed"));
          // Body map movement checks: the shoulder's first set of per-movement
          // questions. Runs here, AFTER the self-heal, because it writes a
          // column the self-heal creates — on its first deploy it ran in
          // parallel, lost the race, and seeded nothing.
          // Then step 3's changes to the questions already there (the lower
          // back's core question split in four, "Jumping and running" narrowed
          // to impact). After the seed, so a new database is seeded first.
          import("./bodyMapChecks").then(async ({ seedShoulderMovementChecksOnce, applyStep3QuestionChangesOnce, applyCarryListsOnce }) => {
            await seedShoulderMovementChecksOnce();
            await applyStep3QuestionChangesOnce();
            // The neck's and wrist's "Carrying" question: the full list of carries.
            await applyCarryListsOnce();
          }).catch((e: any) => logger.error({ e }, "[startup-migration] movement checks seed or step 3 questions failed"));
          // Pain-Free Lower Back programmes: the McGill exercises move to his own
          // method (short holds, descending sets). Once per database.
          import("./lowerBackMcGill").then(({ applyLowerBackMcGillHoldsOnce }) =>
            applyLowerBackMcGillHoldsOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] lower back McGill short holds failed"));
          // Exercise library: single-joint exercises that carried a compound
          // lift's movement tag (clamshells as "Hip Hinge", leg curls as
          // "Squat"), so the body map paused them with the lift. Once per database.
          import("./exerciseTagFixes").then(({ applyExerciseTagFixesOnce }) =>
            applyExerciseTagFixesOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] exercise movement tags failed"));
          // Exercise library: crunches, leg raises and twists get "Core Flexion",
          // the tag the lower back's "Crunches and leg raises" question reads. Once per database.
          import("./exerciseTagFixes").then(({ applyCoreFlexionTagsOnce }) =>
            applyCoreFlexionTagsOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] core flexion tags failed"));
          // Exercise library spelling: "Singe-Leg Calf Isometrics" -> "Single-Leg". Once per database.
          import("./exerciseTagFixes").then(({ fixSingleLegCalfIsometricsNameOnce }) =>
            fixSingleLegCalfIsometricsNameOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] exercise name fix failed"));
          // Exercise library spelling: "Dowell Hip Hinge" -> "Dowel Hip Hinge". Once per database.
          import("./exerciseTagFixes").then(({ fixDowelHipHingeNameOnce }) =>
            fixDowelHipHingeNameOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] dowel name fix failed"));
          // Exercise library: "Machine Row - Neutral" gets its missing tags
          // (Horizontal Pull, Machine). Once per database.
          import("./exerciseTagFixes").then(({ tagMachineRowNeutralOnce }) =>
            tagMachineRowNeutralOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] Machine Row - Neutral tags failed"));
          // Recovery blocks: take out any added exercise a workout already had
          // (Cat Cow twice in one warm-up). Once per database.
          import("./programmeAddedBlocks").then(({ removeDuplicateAddedBlocksOnce }) =>
            removeDuplicateAddedBlocksOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] recovery block duplicates failed"));
          // Knee and quadriceps recovery lists: Spanish squat off both; Wall Sit
          // and the split squat hold off the knee list, hip work ahead of the
          // knee extension. Once per database.
          import("./recoveryListFixes").then(({ tidyKneeAndQuadRecoveryListsOnce }) =>
            tidyKneeAndQuadRecoveryListsOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] recovery lists (knee and quadriceps) failed"));
          // Pain-Free Knees · Front: the Spanish squat comes out of weeks 1-4,
          // a leg extension (holds, then slow lowering) takes its place. Once per database.
          import("./painFreeKneesFront").then(({ removeSpanishSquatFromPainFreeKneesFrontOnce }) =>
            removeSpanishSquatFromPainFreeKneesFrontOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] Pain-Free Knees Front (Spanish squat) failed"));
          // Resilient Achilles and Pain-Free Heel: the calf isometric in weeks 1-2
          // moves from 5 x 45 sec to short holds. Once per database.
          import("./calfProgrammesShortHolds").then(({ applyCalfProgrammeShortHoldsOnce }) =>
            applyCalfProgrammeShortHoldsOnce(),
          ).catch((e: any) => logger.error({ e }, "[startup-migration] calf programmes (short holds) failed"));
        });
    }).catch((e: any) => logger.error({ e }, "[startup-migration] startup migrations import failed"));

    // Are the AI model defaults still served by the provider? Logs and emails
    // the admin if not; calls fall back along the chain regardless.
    import("./ai/modelRegistry").then(({ checkDefaultModelsOnBoot }) => checkDefaultModelsOnBoot())
      .catch((e: any) => logger.error({ e }, "[ai-models] boot check failed"));

    // Primary-muscle backfill: give every exercise one designated muscle, derived
    // from its name. Once per database, only fills NULLs.
    import("./primaryMuscle").then(({ backfillPrimaryMuscleOnce }) => {
      backfillPrimaryMuscleOnce().catch((e) => {
        console.error("[startup-migration] primary muscle backfill failed:", e);
      });
    }).catch((e) => console.error("[startup-migration] primary muscle import failed:", e));

    // Reassessment reminder backfill: give assessments already taken the follow-up
    // row they should have had, so the Home card and the push have something to
    // fire on. Once per database, idempotent.
    import("./bodyMapReassessment").then(({ backfillReassessmentRemindersOnce }) => {
      backfillReassessmentRemindersOnce().catch((e) => {
        console.error("[startup-migration] reassessment reminder backfill failed:", e);
      });
    }).catch((e) => console.error("[startup-migration] reassessment backfill import failed:", e));

    // Content write-ups backfill: description + summary/takeaways/transcript for
    // Mux lab videos, once per database (production included). Ensures the columns
    // exist so the patched API never errors, then populates them via AI.
    import("./startupMigrations").then(({ backfillWriteupsOnce }) => {
      backfillWriteupsOnce().catch((e) => {
        console.error("[startup-migration] content write-ups backfill failed:", e);
      });
    }).catch((e) => console.error("[startup-migration] content write-ups import failed:", e));
    import("./aiGeneratorMigration").then(({ runAiGeneratorMigrationOnce }) => {
      runAiGeneratorMigrationOnce().catch((e: any) => logger.error({ e }, "[startup-migration] ai-generator failed"));
    }).catch((e: any) => logger.error({ e }, "[startup] ai-generator import failed"));

    // WWI demo cohort: seeds an isolated "WWI Demo" company so the Wellbeing
    // Index page can be shown fully populated. Idempotent (skips if present).
    import("./wwiDemoSeed").then(({ seedWwiDemoOnce }) => {
      seedWwiDemoOnce().catch((e: any) => logger.error({ e }, "[startup-migration] wwi-demo failed"));
    }).catch((e: any) => logger.error({ e }, "[startup-migration] wwi-demo import failed"));

    // WWI showcase company (Kestrelmoor Group, 200 people, six months of data) for
    // website screenshots. Runs once per database, guarded by a system_flags marker.
    import("./seedWwiShowcase").then(({ seedWwiShowcaseOnce }) => {
      seedWwiShowcaseOnce().catch((e: any) => logger.error({ e }, "[startup-migration] wwi-showcase failed"));
    }).catch((e: any) => logger.error({ e }, "[startup-migration] wwi-showcase import failed"));

    // App demo account (Sarah, mark+sarah@meridian.work) for App page screenshots.
    // Seeds once per database, then keeps the account current every few hours.
    // Waits a minute so the other start-up migrations and seeds finish first.
    setTimeout(() => {
      import("./appDemoSeed").then(({ startSarahDemo }) => {
        startSarahDemo().catch((e: any) => logger.error({ e }, "[startup-migration] app-demo failed"));
      }).catch((e: any) => logger.error({ e }, "[startup-migration] app-demo import failed"));
    }, 60_000);

    // Workforce Rewards (Phase 1a): create the reward tables on boot if missing.
    import("./rewardsEngine").then(({ ensureRewardsSchemaOnce }) => {
      ensureRewardsSchemaOnce().catch((e: any) => logger.error({ e }, "[startup] rewards schema ensure failed"));
    }).catch((e: any) => logger.error({ e }, "[startup] rewards engine import failed"));

    import("./microResetSeed").then(({ runMicroResetImport }) => {
      runMicroResetImport({ skipCaptions: true }).then((r: any) => {
        if (r.inserted > 0) {
          logger.info({ inserted: r.inserted, skipped: r.skippedExisting }, "[startup-migration] micro-reset seed done");
        }
      }).catch((e: any) => logger.error({ e }, "[startup-migration] micro-reset seed failed"));
    }).catch((e: any) => logger.error({ e }, "[startup] micro-reset seed import failed"));

    import("./wearables/scheduler").then(({ startWearableScheduler }) => {
      startWearableScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] wearables scheduler failed"));

    import("./ouraSubscriptionScheduler").then(({ startOuraSubscriptionScheduler }) => {
      startOuraSubscriptionScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] oura subscription scheduler failed"));

    // Engagement activity log: create it and backfill from the retired
    // points_transactions ledger if it's empty.
    import("./engagementEngine").then(({ ensureActivityLogOnce }) => {
      ensureActivityLogOnce().catch((e: any) => logger.error({ e }, "[startup] activity log ensure failed"));
    }).catch((e: any) => logger.error({ e }, "[startup] engagement engine import failed"));

    import("./rewardsScheduler").then(({ startRewardsScheduler }) => {
      startRewardsScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] rewards scheduler failed"));

    import("./baselineScheduler").then(({ startBaselineScheduler }) => {
      startBaselineScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] baseline scheduler failed"));

    import("./scheduledBriefings").then(({ startBriefingScheduler }) => {
      startBriefingScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] briefings scheduler failed"));

    import("./weeklyCheckinScheduler").then(({ startWeeklyCheckinScheduler }) => {
      startWeeklyCheckinScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] weekly check-in scheduler failed"));

    import("./testerPrompts").then(({ startTesterPromptScheduler }) => {
      startTesterPromptScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] tester prompt scheduler failed"));

    import("./pushNotificationScheduler").then(({ startPushNotificationScheduler }) => {
      startPushNotificationScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] push notification scheduler failed"));

    import("./accountabilityEngine").then(({ startAccountabilityEngine }) => {
      startAccountabilityEngine();
    }).catch((e: any) => logger.error({ e }, "[startup] accountability engine failed"));

    import("./community").then(({ startCommunityScheduler }) => {
      startCommunityScheduler();
    }).catch((e: any) => logger.error({ e }, "[startup] community scheduler failed"));
  });
})();
