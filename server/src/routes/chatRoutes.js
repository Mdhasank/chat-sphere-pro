import { Router } from "express";
import { authGuard } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { sendMessageSchema } from "../validation/chatValidation.js";
import { getMessages, postMessage } from "../controllers/chatController.js";

const router = Router();

router.use(authGuard);

router.get("/:room", getMessages);
router.post("/", validateRequest(sendMessageSchema), postMessage);

export default router;
