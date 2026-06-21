import type { Request, Response } from "express";
import { supabase } from "../services/supabase.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function adminLogin(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email y contraseña son requeridos." });
  }

  const { data, error } = await supabase.from("admins").select("id, password_hash").eq("email", email).maybeSingle();
  if (error) {
    return res.status(500).json({ error: error.message });
  }

  const admin: any = data;
  if (!admin) {
    return res.status(401).json({ error: "Credenciales inválidas." });
  }

  const match = bcrypt.compareSync(password, admin.password_hash);
  if (!match) {
    return res.status(401).json({ error: "Credenciales inválidas." });
  }

  const secret = process.env.ADMIN_JWT_SECRET || "change_this_secret";
  const token = jwt.sign({ adminId: admin.id }, secret, { expiresIn: "8h" });

  return res.status(200).json({ token });
}

export function adminMe(req: Request, res: Response) {
  const adminId = (req as any).adminId ?? null;
  if (!adminId) return res.status(401).json({ error: "No autenticado." });
  return res.status(200).json({ adminId });
}
