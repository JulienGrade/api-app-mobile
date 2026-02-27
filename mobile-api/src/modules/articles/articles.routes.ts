import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middlewares/requireAuth.js";
import * as service from "./articles.service.js";
import { createArticleSchema, updateArticleSchema } from "./articles.schemas.js";
import { requireAdmin } from "../../middlewares/requireAdmin.js";

export const articlesRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Articles
 *     description: Gestion des articles
 */

/**
 * @openapi
 * /articles:
 *   get:
 *     tags: [Articles]
 *     summary: Lister les articles (pagination + filtres)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 10 }
 *       - in: query
 *         name: categoryId
 *         schema: { type: string }
 *       - in: query
 *         name: sort
 *         description: "Ex: -createdAt, title, -updatedAt"
 *         schema: { type: string, example: "-createdAt" }
 *     responses:
 *       200:
 *         description: Liste paginée
 */
articlesRouter.get("/", async (req, res) => {
    const page = Math.max(1, Number(req.query.page ?? 1));
    const limit = Math.min(50, Math.max(1, Number(req.query.limit ?? 10)));
    const categoryId = typeof req.query.categoryId === "string" ? req.query.categoryId : undefined;
    const sort = typeof req.query.sort === "string" ? req.query.sort : undefined;

    const result = await service.listArticles({ page, limit, categoryId, sort });
    res.json({ articles: result.items, pagination: result.pagination });
});

/**
 * @openapi
 * /articles:
 *   post:
 *     tags: [Articles]
 *     summary: Créer un article (admin uniquement)
 *     security:
 *       - bearerAuth: []
 */
articlesRouter.post("/", requireAuth, requireAdmin, async (req, res) => {
    const body = createArticleSchema.parse(req.body);
    const article = await service.createArticle(body);
    res.status(201).json({ article });
});

/**
 * @openapi
 * /articles/{id}:
 *   get:
 *     tags: [Articles]
 *     summary: Détail d'un article
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
articlesRouter.get("/:id", async (req, res) => {
    const article = await service.getArticle(req.params.id);
    if (!article) return res.status(404).json({ error: "NOT_FOUND" });
    res.json({ article });
});

/**
 * @openapi
 * /articles/{id}:
 *   put:
 *     tags: [Articles]
 *     summary: Modifier un article (admin uniquement)
 *     security:
 *       - bearerAuth: []
 */
articlesRouter.put("/:id", requireAuth,requireAdmin, async (req, res) => {
    const body = updateArticleSchema.parse(req.body);
    const article = await service.updateArticle(req.params.id, body);
    res.json({ article });
});

/**
 * @openapi
 * /articles/{id}:
 *   delete:
 *     tags: [Articles]
 *     summary: Supprimer un article (admin uniquement)
 *     security:
 *       - bearerAuth: []
 */
articlesRouter.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
    await service.deleteArticle(req.params.id);
    res.status(204).send();
});
