import { Router } from "express";
import { adminLogin, adminMe } from "../controllers/adminController.js";
import { requireAdminAuth } from "../middlewares/adminAuth.js";
export const adminRouter = Router();
adminRouter.post("/login", adminLogin);
adminRouter.get("/me", requireAdminAuth, adminMe);
//# sourceMappingURL=admin.js.map