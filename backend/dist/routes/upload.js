import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middlewares/auth.js";
import { uploadFile } from "../controllers/uploadController.js";
const upload = multer({ storage: multer.memoryStorage() });
export const uploadRouter = Router();
uploadRouter.post("/", requireAuth, upload.single("file"), uploadFile);
//# sourceMappingURL=upload.js.map