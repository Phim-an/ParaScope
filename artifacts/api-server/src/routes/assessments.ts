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
  if (score <= 44) return "rendah";
  if (score <= 66) return "sedang";
  return "tinggi";
}

function mapRow(row: typeof assessmentsTable.$inferSelect) {
  return {
    ...row,
    createdAt: row.createdAt.toISOString(),
    answers: row.answers as number[],
  };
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
  res.json(ListAssessmentsResponse.parse(rows.map(mapRow)));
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

  if (answers.length !== 22) {
    res.status(400).json({ error: "Assessment requires exactly 22 answers" });
    return;
  }

  // Q1-7: Interest, Q8-12: Knowledge, Q13-18: Identification, Q19-22: Interaction
  const interestScore = answers.slice(0, 7).reduce((a, b) => a + b, 0);
  const knowledgeScore = answers.slice(7, 12).reduce((a, b) => a + b, 0);
  const identificationScore = answers.slice(12, 18).reduce((a, b) => a + b, 0);
  const interactionScore = answers.slice(18, 22).reduce((a, b) => a + b, 0);
  const totalScore = interestScore + knowledgeScore + identificationScore + interactionScore;
  const attachmentLevel = getAttachmentLevel(totalScore);

  const [row] = await db.insert(assessmentsTable).values({
    sessionId,
    figureName,
    figureType,
    totalScore,
    attachmentLevel,
    interestScore,
    knowledgeScore,
    identificationScore,
    interactionScore,
    answers,
  }).returning();

  res.status(201).json(GetAssessmentResponse.parse(mapRow(row)));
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
  res.json(GetLatestAssessmentResponse.parse(mapRow(row)));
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
  res.json(GetAssessmentResponse.parse(mapRow(row)));
});

export default router;
