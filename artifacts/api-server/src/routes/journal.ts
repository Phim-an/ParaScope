import { Router, type IRouter } from "express";
import { eq, and, desc } from "drizzle-orm";
import { db, journalEntriesTable } from "@workspace/db";
import {
  CreateJournalEntryBody,
  DeleteJournalEntryParams,
  ListJournalEntriesResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/journal", async (req, res): Promise<void> => {
  const sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    res.json([]);
    return;
  }
  const rows = await db
    .select()
    .from(journalEntriesTable)
    .where(eq(journalEntriesTable.sessionId, sessionId))
    .orderBy(desc(journalEntriesTable.createdAt));
  res.json(ListJournalEntriesResponse.parse(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() }))));
});

router.post("/journal", async (req, res): Promise<void> => {
  const parsed = CreateJournalEntryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  let sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    res.cookie("sessionId", sessionId, { httpOnly: true, maxAge: 365 * 24 * 60 * 60 * 1000 });
  }

  const [row] = await db.insert(journalEntriesTable).values({
    sessionId,
    question: parsed.data.question,
    content: parsed.data.content,
  }).returning();

  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/journal/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteJournalEntryParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const [deleted] = await db
    .delete(journalEntriesTable)
    .where(and(eq(journalEntriesTable.id, params.data.id), eq(journalEntriesTable.sessionId, sessionId)))
    .returning();
  if (!deleted) {
    res.status(404).json({ error: "Journal entry not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
