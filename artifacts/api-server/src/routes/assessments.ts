import { Router, type IRouter } from "express";
import { eq, and, desc } from "drizzle-orm";
import { db, assessmentsTable } from "@workspace/db";
import {
  CreateAssessmentBody,
  ListAssessmentsResponse,
  GetAssessmentParams,
  GetAssessmentResponse,
  GetLatestAssessmentResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function getAttachmentLevel(score: number): string {
  const pct = (score / 90) * 100;
  if (pct <= 25) return "healthy_admiration";
  if (pct <= 50) return "moderate_attachment";
  if (pct <= 75) return "strong_attachment";
  return "high_dependency";
}

router.get("/assessments", async (req, res): Promise<void> => {
  const sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    res.json([]);
    return;
  }
  const rows = await db
    .select()
    .from(assessmentsTable)
    .where(eq(assessmentsTable.sessionId, sessionId))
    .orderBy(desc(assessmentsTable.createdAt));
  res.json(ListAssessmentsResponse.parse(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString(), answers: r.answers as number[] }))));
});

router.post("/assessments", async (req, res): Promise<void> => {
  const parsed = CreateAssessmentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  let sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    res.cookie("sessionId", sessionId, { httpOnly: true, maxAge: 365 * 24 * 60 * 60 * 1000 });
  }

  const { figureName, figureType, answers } = parsed.data;
  const affectiveScore = answers.slice(0, 6).reduce((a, b) => a + b, 0);
  const cognitiveScore = answers.slice(6, 12).reduce((a, b) => a + b, 0);
  const behaviorScore = answers.slice(12, 18).reduce((a, b) => a + b, 0);
  const totalScore = affectiveScore + cognitiveScore + behaviorScore;
  const attachmentLevel = getAttachmentLevel(totalScore);

  const [row] = await db.insert(assessmentsTable).values({
    sessionId,
    figureName,
    figureType,
    totalScore,
    attachmentLevel,
    affectiveScore,
    cognitiveScore,
    behaviorScore,
    answers,
  }).returning();

  res.status(201).json(GetAssessmentResponse.parse({ ...row, createdAt: row.createdAt.toISOString(), answers: row.answers as number[] }));
});

router.get("/assessments/latest", async (req, res): Promise<void> => {
  const sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    res.status(404).json({ error: "No session" });
    return;
  }
  const [row] = await db
    .select()
    .from(assessmentsTable)
    .where(eq(assessmentsTable.sessionId, sessionId))
    .orderBy(desc(assessmentsTable.createdAt))
    .limit(1);
  if (!row) {
    res.status(404).json({ error: "No assessment found" });
    return;
  }
  res.json(GetLatestAssessmentResponse.parse({ ...row, createdAt: row.createdAt.toISOString(), answers: row.answers as number[] }));
});

router.get("/assessments/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetAssessmentParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const sessionId = req.cookies?.sessionId;
  const conditions = sessionId
    ? and(eq(assessmentsTable.id, params.data.id), eq(assessmentsTable.sessionId, sessionId))
    : eq(assessmentsTable.id, params.data.id);
  const [row] = await db.select().from(assessmentsTable).where(conditions);
  if (!row) {
    res.status(404).json({ error: "Assessment not found" });
    return;
  }
  res.json(GetAssessmentResponse.parse({ ...row, createdAt: row.createdAt.toISOString(), answers: row.answers as number[] }));
});

export default router;
