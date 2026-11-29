import { Router } from "express";
import { StatsController } from "../controllers/stats.controller.js";
import { resolveGuest } from "../middleware/guest.middleware.js";

const router = Router();

router.get("/me/stats", resolveGuest, StatsController.getMine);

export { router as statsRoutes };
