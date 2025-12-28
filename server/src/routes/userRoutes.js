import { Router } from "express";
import { authGuard, requireRole } from "../middleware/authMiddleware.js";
import { getStats, getUsers, getActivities } from "../controllers/userController.js";

const router = Router();

router.use(authGuard, requireRole("admin"));

router.get("/stats", getStats);
router.get("/", getUsers);
router.get("/activities", getActivities);

export default router;
