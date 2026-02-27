import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "./requireAuth.js";

export function requireAdmin(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
) {
    if (!req.auth) {
        return res.status(401).json({ error: "MISSING_AUTH" });
    }

    if (req.auth.role !== "ADMIN") {
        return res.status(403).json({ error: "FORBIDDEN_ADMIN_ONLY" });
    }

    return next();
}