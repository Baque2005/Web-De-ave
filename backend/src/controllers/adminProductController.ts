import type { Request, Response } from "express";
import { supabase } from "../services/supabase.js";

export async function createProductAsAdmin(req: Request, res: Response) {
  const { name, species, price: rawPrice, image, tag, description } = req.body as any;
  const rawQuantity = (req.body as any).quantity;

  const price = Number(rawPrice);
  const quantity = rawQuantity == null ? undefined : Number(rawQuantity);

  if (!name || !species || Number.isNaN(price)) {
    return res.status(400).json({ error: "Faltan campos obligatorios: name, species, price (numérico)." });
  }

  const insertPayload: any = { name, species, price, image, tag, description };
  if (quantity != null && !Number.isNaN(quantity)) insertPayload.quantity = quantity;

  const { data, error } = await supabase
    .from("products")
    .insert([insertPayload])
    .select("id, name, species, price, image, tag, description, quantity");

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.status(201).json({ product: data?.[0] });
}
