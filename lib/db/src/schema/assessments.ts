import { pgTable, text, serial, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const assessmentsTable = pgTable("assessments", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  figureName: text("figure_name").notNull(),
  figureType: text("figure_type").notNull(),
  totalScore: integer("total_score").notNull(),
  attachmentLevel: text("attachment_level").notNull(),
  affectiveScore: integer("affective_score").notNull(),
  cognitiveScore: integer("cognitive_score").notNull(),
  behaviorScore: integer("behavior_score").notNull(),
  answers: jsonb("answers").notNull().$type<number[]>(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertAssessmentSchema = createInsertSchema(assessmentsTable).omit({ id: true, createdAt: true });
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessmentsTable.$inferSelect;
