import { Router } from "express";
import { login, getMe } from "../controllers/authController.js";
import { requireAuth } from "../middlewares/auth.js";
export const authRouter = Router();
authRouter.post("/login", login);
authRouter.get("/me", requireAuth, getMe);
//# sourceMappingURL=auth.js.map