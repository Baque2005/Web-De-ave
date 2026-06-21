import jwt from "jsonwebtoken";
export function requireAdminAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Token de autorización faltante." });
    }
    const token = authHeader.replace("Bearer ", "");
    const secret = process.env.ADMIN_JWT_SECRET || "change_this_secret";
    try {
        const payload = jwt.verify(token, secret);
        req.adminId = payload.adminId;
        next();
    }
    catch (err) {
        return res.status(401).json({ error: "Token inválido." });
    }
}
//# sourceMappingURL=adminAuth.js.map