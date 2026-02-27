import { Router } from "express";
import { registerSchema, loginSchema, refreshSchema } from "./auth.schemas.js";
import * as service from "./auth.service.js";
import { requireAuth, type AuthenticatedRequest } from "../../middlewares/requireAuth.js";

export const authRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Auth
 *     description: Authentification (mobile-friendly)
 */

/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Créer un compte
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: "demo@demo.com" }
 *               password: { type: string, example: "Password123!" }
 *     responses:
 *       201:
 *         description: Utilisateur créé
 *       409:
 *         description: Email déjà utilisé
 */
authRouter.post("/register", async (req, res) => {
    const body = registerSchema.parse(req.body);
    const user = await service.register(body.email, body.password);
    res.status(201).json({ user });
});

/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Se connecter (renvoie access + refresh)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: "demo@demo.com" }
 *               password: { type: string, example: "Password123!" }
 *     responses:
 *       200:
 *         description: Tokens + user
 */
authRouter.post("/login", async (req, res) => {
    const body = loginSchema.parse(req.body);
    const result = await service.login(body.email, body.password);
    res.json(result);
});

/**
 * @openapi
 * /auth/refresh:
 *   post:
 *     tags: [Auth]
 *     summary: Renouveler l'access token (rotation refresh)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken: { type: string, example: "opaqueRefreshToken..." }
 *     responses:
 *       200:
 *         description: Nouveaux tokens
 */
authRouter.post("/refresh", async (req, res) => {
    const body = refreshSchema.parse(req.body);
    const result = await service.refresh(body.refreshToken);
    res.json(result);
});

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Déconnexion (révoque le refresh token)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       204:
 *         description: OK
 */
authRouter.post("/logout", async (req, res) => {
    const body = refreshSchema.parse(req.body);
    await service.logout(body.refreshToken);
    res.status(204).send();
});

/**
 * @openapi
 * /auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Profil de l'utilisateur connecté
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User
 *       401:
 *         description: Non authentifié
 */
authRouter.get("/me", requireAuth, async (req: AuthenticatedRequest, res) => {
    const user = await service.getMe(req.auth!.userId);
    res.json({ user });
});
