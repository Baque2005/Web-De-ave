import { Router } from "express";
import { listProducts, createProduct } from "../controllers/productController.js";
import { requireAuth } from "../middlewares/auth.js";
export const productsRouter = Router();
productsRouter.get("/", listProducts);
productsRouter.post("/", requireAuth, createProduct);
//# sourceMappingURL=products.js.map