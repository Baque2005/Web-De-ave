import { Router } from "express";
import multer from "multer";
import { requireAdminAuth } from "../middlewares/adminAuth.js";
import { uploadFileAsAdmin } from "../controllers/adminUploadController.js";
const upload = multer({ storage: multer.memoryStorage() });
export const adminUploadRouter = Router();
adminUploadRouter.post("/upload", requireAdminAuth, upload.single("file"), uploadFileAsAdmin);
//# sourceMappingURL=adminUpload.js.map