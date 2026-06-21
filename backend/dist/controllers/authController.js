import { supabase } from "../services/supabase.js";
export async function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "Email y contraseña son requeridos." });
    }
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if (error) {
        return res.status(401).json({ error: error.message });
    }
    return res.status(200).json({ session: data.session });
}
export async function getMe(req, res) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.replace("Bearer ", "") ?? "";
    const { data: { user }, error, } = await supabase.auth.getUser(token);
    if (error) {
        return res.status(401).json({ error: error.message });
    }
    return res.status(200).json({ user });
}
//# sourceMappingURL=authController.js.map