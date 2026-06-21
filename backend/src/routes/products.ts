import { Router } from "express";
import { listProducts, getProduct, createProduct } from "../controllers/productController.js";
import { requireAuth } from "../middlewares/auth.js";

export const productsRouter = Router();

productsRouter.get("/", listProducts);
productsRouter.get("/:id", getProduct);
productsRouter.post("/", requireAuth, createProduct);
