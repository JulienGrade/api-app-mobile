import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { categoriesRouter } from "./modules/categories/categories.routes.js";
import { articlesRouter } from "./modules/articles/articles.routes.js";



export function createApp() {
    const app = express();

    app.use(helmet());
    app.use(morgan("dev"));
    app.use(express.json());

    // CORS
    app.use(
        cors({
            origin: true,
            credentials: false,
        })
    );

    // Swagger
    app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

    /**
     * @openapi
     * /health:
     *   get:
     *     tags:
     *       - Health
     *     summary: Vérifie que l'API tourne
     *     responses:
     *       200:
     *         description: OK
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: ok
     */
    app.get("/health", (_req, res) => {
        res.status(200).json({ status: "ok" });
    });

    app.use("/auth", authRouter);
    app.use("/categories", categoriesRouter);
    app.use("/articles", articlesRouter);

    app.use((_req, res) => {
        res.status(404).json({ error: "ROUTE_NOT_FOUND" });
    });
    app.use(errorHandler);

    return app;
}
