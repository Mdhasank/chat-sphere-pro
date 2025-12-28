import { Router } from "express";
import { register, login, logout, me } from "../controllers/authController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { registerSchema, loginSchema } from "../validation/authValidation.js";
import { authGuard } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", validateRequest(registerSchema), register);
router.post("/login", validateRequest(loginSchema), login);
router.post("/logout", authGuard, logout);
router.get("/me", authGuard, me);

export default router;
