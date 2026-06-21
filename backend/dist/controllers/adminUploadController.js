import { supabase } from "../services/supabase.js";
const storageBucket = process.env.SUPABASE_STORAGE_BUCKET ?? "uploads";
export async function uploadFileAsAdmin(req, res) {
    const file = req.file;
    if (!file) {
        return res.status(400).json({ error: "No se recibió ningún archivo." });
    }
    const safeName = file.originalname
        .replace(/\s+/g, "_")
        .replace(/[^a-zA-Z0-9._-]/g, "");
    const filePath = `${Date.now()}_${safeName}`;
    const { data, error } = await supabase.storage
        .from(storageBucket)
        .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        cacheControl: "3600",
        upsert: false,
    });
    if (error) {
        return res.status(500).json({ error: error.message });
    }
    const publicData = supabase.storage.from(storageBucket).getPublicUrl(filePath);
    return res.status(201).json({ url: publicData.data.publicUrl });
}
//# sourceMappingURL=adminUploadController.js.map