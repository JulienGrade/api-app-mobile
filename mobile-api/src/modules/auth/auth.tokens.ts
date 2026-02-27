import jwt from "jsonwebtoken";
import crypto from "crypto";

const accessSecret = process.env.JWT_ACCESS_SECRET ?? "dev-access-secret";
const accessTtl = Number(process.env.JWT_ACCESS_TTL_SECONDS ?? 900);

export type AccessTokenPayload = {
    sub: string;
    role: string;
};

export function signAccessToken(payload: AccessTokenPayload) {
    return jwt.sign(payload, accessSecret, { expiresIn: accessTtl });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
    return jwt.verify(token, accessSecret) as AccessTokenPayload;
}

export function generateRefreshToken(): string {
    return crypto.randomBytes(48).toString("base64url");
}

export function hashToken(token: string): string {
    return crypto.createHash("sha256").update(token).digest("hex");
}

export function getRefreshExpiryDate(): Date {
    const days = Number(process.env.REFRESH_TOKEN_TTL_DAYS || 7);
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d;
}
