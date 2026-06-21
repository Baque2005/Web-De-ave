import { supabase } from "../services/supabase.js";
export async function listProducts(req, res) {
    const { data, error } = await supabase
        .from("products")
        .select("id, name, species, price, image, tag, description");
    if (error) {
        return res.status(500).json({ error: error.message });
    }
    return res.status(200).json({ products: data });
}
export async function createProduct(req, res) {
    const { name, species, price, image, tag, description } = req.body;
    if (!name || !species || typeof price !== "number") {
        return res.status(400).json({ error: "Faltan campos obligatorios: name, species, price." });
    }
    const { data, error } = await supabase
        .from("products")
        .insert([{ name, species, price, image, tag, description }])
        .select("id, name, species, price, image, tag, description");
    if (error) {
        return res.status(500).json({ error: error.message });
    }
    return res.status(201).json({ product: data?.[0] });
}
//# sourceMappingURL=productController.js.map