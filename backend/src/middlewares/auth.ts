import type { Request, Response, NextFunction } from "express";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token de autorización faltante." });
  }

  const token = authHeader.replace("Bearer ", "");
  req.headers["authorization"] = `Bearer ${token}`;
  next();
}
