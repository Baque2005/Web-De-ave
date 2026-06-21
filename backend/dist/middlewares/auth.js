export function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Token de autorización faltante." });
    }
    const token = authHeader.replace("Bearer ", "");
    req.headers["authorization"] = `Bearer ${token}`;
    next();
}
//# sourceMappingURL=auth.js.map