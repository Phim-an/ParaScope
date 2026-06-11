import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, forumPostsTable } from "@workspace/db";
import {
  CreateForumPostBody,
  LikeForumPostParams,
  ListForumPostsResponse,
  LikeForumPostResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/forum", async (_req, res): Promise<void> => {
  const rows = await db.select().from(forumPostsTable).orderBy(desc(forumPostsTable.createdAt));
  res.json(ListForumPostsResponse.parse(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() }))));
});

router.post("/forum", async (req, res): Promise<void> => {
  const parsed = CreateForumPostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(forumPostsTable).values({
    category: parsed.data.category,
    content: parsed.data.content,
    nickname: parsed.data.nickname ?? "Anonymous",
  }).returning();

  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.post("/forum/:id/like", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = LikeForumPostParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [existing] = await db.select().from(forumPostsTable).where(eq(forumPostsTable.id, params.data.id));
  if (!existing) {
    res.status(404).json({ error: "Post not found" });
    return;
  }

  const [row] = await db.update(forumPostsTable)
    .set({ likes: existing.likes + 1 })
    .where(eq(forumPostsTable.id, params.data.id))
    .returning();

  res.json(LikeForumPostResponse.parse({ ...row, createdAt: row.createdAt.toISOString() }));
});

export default router;
