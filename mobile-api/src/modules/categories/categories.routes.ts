import { Router } from "express";
import { z } from "zod";
import * as service from "./categories.service.js";
import { requireAuth } from "../../middlewares/requireAuth.js";
import { requireAdmin } from "../../middlewares/requireAdmin.js";
import {
    createCategorySchema,
    updateCategorySchema,
} from "./categories.schemas.js";

export const categoriesRouter = Router();

/**
 * @openapi
 * tags:
 *   - name: Categories
 *     description: Gestion des catégories
 */

/**
 * @openapi
 * /categories:
 *   get:
 *     tags: [Categories]
 *     summary: Lister les catégories
 *     responses:
 *       200:
 *         description: Liste des catégories
 */
categoriesRouter.get("/", async (_req, res) => {
    const categories = await service.listCategories();
    res.json({ categories });
});

/**
 * @openapi
 * /categories:
 *   post:
 *     tags: [Categories]
 *     summary: Créer une catégorie (admin uniquement)
 *     security:
 *       - bearerAuth: []
 */
categoriesRouter.post("/", requireAuth, requireAdmin, async (req, res) => {
    const body = createCategorySchema.parse(req.body);
    const category = await service.createCategory(body.name, body.slug);
    res.status(201).json({ category });
});

/**
 * @openapi
 * /categories/{id}:
 *   get:
 *     tags: [Categories]
 *     summary: Détail d'une catégorie (admin uniquement)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
categoriesRouter.get("/:id", async (req, res) => {
    const category = await service.getCategory(req.params.id);
    if (!category) return res.status(404).json({ error: "NOT_FOUND" });
    res.json({ category });
});

/**
 * @openapi
 * /categories/{id}:
 *   put:
 *     tags: [Categories]
 *     summary: Modifier une catégorie (admin uniquement)
 *     security:
 *       - bearerAuth: []
 */
categoriesRouter.put("/:id", requireAuth, requireAdmin, async (req, res) => {
    const body = updateCategorySchema.parse(req.body);
    const category = await service.updateCategory(
        req.params.id,
        body.name,
        body.slug
    );
    res.json({ category });
});

/**
 * @openapi
 * /categories/{id}:
 *   delete:
 *     tags: [Categories]
 *     summary: Supprimer une catégorie (admin uniquement)
 *     security:
 *       - bearerAuth: []
 */
categoriesRouter.delete("/:id", requireAuth,requireAdmin, async (req, res) => {
    await service.deleteCategory(req.params.id);
    res.status(204).send();
});
