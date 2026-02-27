import bcrypt from "bcrypt";
import { prisma } from "../../prisma.js";
import {
    generateRefreshToken,
    getRefreshExpiryDate,
    hashToken,
    signAccessToken,
} from "./auth.tokens.js";

function safeUser(user: { id: string; email: string; role: string }) {
    return { id: user.id, email: user.email, role: user.role };
}

export async function register(email: string, password: string) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        const err = new Error("EMAIL_ALREADY_USED");
        (err as any).status = 409;
        throw err;
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: { email, password: hashed, role: "USER" },
        select: { id: true, email: true, role: true },
    });

    return safeUser(user);
}

export async function login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        const err = new Error("INVALID_CREDENTIALS");
        (err as any).status = 401;
        throw err;
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
        const err = new Error("INVALID_CREDENTIALS");
        (err as any).status = 401;
        throw err;
    }

    const accessToken = signAccessToken({ sub: user.id, role: user.role });

    const refreshToken = generateRefreshToken();
    const tokenHash = hashToken(refreshToken);

    await prisma.refreshToken.create({
        data: {
            tokenHash,
            userId: user.id,
            expiresAt: getRefreshExpiryDate(),
        },
    });

    return {
        user: safeUser({ id: user.id, email: user.email, role: user.role }),
        accessToken,
        refreshToken,
    };
}

/**
 * Refresh (avec rotation simple)
 * - vérifie le refresh token (hash en DB, non révoqué, non expiré)
 * - révoque l'ancien
 * - crée un nouveau refresh token
 * - renvoie nouveau access token + refresh token
 */
export async function refresh(refreshToken: string) {
    const tokenHash = hashToken(refreshToken);

    const stored = await prisma.refreshToken.findUnique({
        where: { tokenHash },
        include: { user: true },
    });

    if (!stored || stored.revokedAt) {
        const err = new Error("INVALID_REFRESH_TOKEN");
        (err as any).status = 401;
        throw err;
    }

    if (stored.expiresAt.getTime() < Date.now()) {
        const err = new Error("REFRESH_TOKEN_EXPIRED");
        (err as any).status = 401;
        throw err;
    }

    await prisma.refreshToken.update({
        where: { id: stored.id },
        data: { revokedAt: new Date() },
    });

    const newAccessToken = signAccessToken({
        sub: stored.user.id,
        role: stored.user.role,
    });

    const newRefreshToken = generateRefreshToken();
    const newHash = hashToken(newRefreshToken);

    await prisma.refreshToken.create({
        data: {
            tokenHash: newHash,
            userId: stored.user.id,
            expiresAt: getRefreshExpiryDate(),
        },
    });

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
    };
}

export async function logout(refreshToken: string) {
    const tokenHash = hashToken(refreshToken);

    const stored = await prisma.refreshToken.findUnique({
        where: { tokenHash },
    });

    if (!stored) return;

    await prisma.refreshToken.update({
        where: { id: stored.id },
        data: { revokedAt: new Date() },
    });
}

export async function getMe(userId: string) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, email: true, role: true },
    });

    if (!user) {
        const err = new Error("USER_NOT_FOUND");
        (err as any).status = 404;
        throw err;
    }

    return safeUser(user);
}
