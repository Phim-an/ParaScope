import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, challengeProgressTable } from "@workspace/db";
import { CompleteChallengeDayParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/challenge/progress", async (req, res): Promise<void> => {
  let sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    res.cookie("sessionId", sessionId, { httpOnly: true, maxAge: 365 * 24 * 60 * 60 * 1000 });
  }
  const [row] = await db.select().from(challengeProgressTable).where(eq(challengeProgressTable.sessionId, sessionId));
  if (!row) {
    res.json({ sessionId, completedDays: [], startedAt: null });
    return;
  }
  res.json({ ...row, completedDays: row.completedDays as number[], startedAt: row.startedAt ? row.startedAt.toISOString() : null });
});

router.post("/challenge/progress/:day", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.day) ? req.params.day[0] : req.params.day;
  const params = CompleteChallengeDayParams.safeParse({ day: parseInt(raw, 10) });
  if (!params.success || params.data.day < 1 || params.data.day > 7) {
    res.status(400).json({ error: "Day must be between 1 and 7" });
    return;
  }

  let sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    res.cookie("sessionId", sessionId, { httpOnly: true, maxAge: 365 * 24 * 60 * 60 * 1000 });
  }

  const [existing] = await db.select().from(challengeProgressTable).where(eq(challengeProgressTable.sessionId, sessionId));
  const day = params.data.day;

  if (!existing) {
    const [row] = await db.insert(challengeProgressTable).values({
      sessionId,
      completedDays: [day],
      startedAt: new Date(),
    }).returning();
    res.json({ ...row, completedDays: row.completedDays as number[], startedAt: row.startedAt ? row.startedAt.toISOString() : null });
    return;
  }

  const currentDays = existing.completedDays as number[];
  const updatedDays = currentDays.includes(day) ? currentDays.filter(d => d !== day) : [...currentDays, day];

  const [row] = await db.update(challengeProgressTable)
    .set({ completedDays: updatedDays })
    .where(eq(challengeProgressTable.sessionId, sessionId))
    .returning();

  res.json({ ...row, completedDays: row.completedDays as number[], startedAt: row.startedAt ? row.startedAt.toISOString() : null });
});

export default router;
