import { Router } from "express";
import { createProductAsAdmin } from "../controllers/adminProductController.js";
import { requireAdminAuth } from "../middlewares/adminAuth.js";
export const adminProductsRouter = Router();
adminProductsRouter.post("/products", requireAdminAuth, createProductAsAdmin);
//# sourceMappingURL=adminProducts.js.map