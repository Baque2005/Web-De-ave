import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { authRouter } from "./routes/auth.js";
import { productsRouter } from "./routes/products.js";
import { uploadRouter } from "./routes/upload.js";
import { adminRouter } from "./routes/admin.js";
import { adminProductsRouter } from "./routes/adminProducts.js";
import { adminUploadRouter } from "./routes/adminUpload.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/admin", adminRouter);
app.use("/api/admin", adminProductsRouter);
app.use("/api/admin", adminUploadRouter);

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

const port = process.env.PORT ? Number(process.env.PORT) : 3001;
app.listen(port, () => {
  console.log(`Backend escuchando en http://localhost:${port}`);
});
