import { pgTable, text, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const challengeProgressTable = pgTable("challenge_progress", {
  sessionId: text("session_id").primaryKey(),
  completedDays: jsonb("completed_days").notNull().default([]).$type<number[]>(),
  startedAt: timestamp("started_at", { withTimezone: true }),
});

export const insertChallengeProgressSchema = createInsertSchema(challengeProgressTable);
export type InsertChallengeProgress = z.infer<typeof insertChallengeProgressSchema>;
export type ChallengeProgress = typeof challengeProgressTable.$inferSelect;
