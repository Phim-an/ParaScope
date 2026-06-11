import { Router, type IRouter } from "express";
import healthRouter from "./health";
import assessmentsRouter from "./assessments";
import journalRouter from "./journal";
import challengeRouter from "./challenge";
import forumRouter from "./forum";
import articlesRouter from "./articles";

const router: IRouter = Router();

router.use(healthRouter);
router.use(assessmentsRouter);
router.use(journalRouter);
router.use(challengeRouter);
router.use(forumRouter);
router.use(articlesRouter);

export default router;
