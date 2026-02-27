import swaggerJSDoc from "swagger-jsdoc";
import path from "path";

const apisGlobTs = path.join(process.cwd(), "src", "**", "*.ts");
const apisGlobJs = path.join(process.cwd(), "src", "**", "*.js");

export const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: "3.0.3",
        info: {
            title: "Mobile API (Express + TS)",
            version: "1.0.0",
            description:
                "API de démonstration pour app mobile/desktop (JWT access token + refresh token).",
        },
        servers: [{ url: "http://localhost:3000", description: "Local" }],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    apis: [apisGlobTs, apisGlobJs],
});
