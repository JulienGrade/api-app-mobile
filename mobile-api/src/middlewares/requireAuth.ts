import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../modules/auth/auth.tokens.js";

export type AuthenticatedRequest = Request & {
    auth?: { userId: string; role: string };
};

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    const header = req.header("Authorization");
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ error: "MISSING_BEARER_TOKEN" });
    }

    const token = header.slice("Bearer ".length).trim();

    try {
        const payload = verifyAccessToken(token);
        req.auth = { userId: payload.sub, role: payload.role };
        return next();
    } catch {
        return res.status(401).json({ error: "INVALID_OR_EXPIRED_TOKEN" });
    }
}
