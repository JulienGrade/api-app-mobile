import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";

export function errorHandler(
    err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) {
    if (err instanceof ZodError) {
        return res.status(400).json({
            error: "VALIDATION_ERROR",
            details: err.issues,
        });
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2002") {
            return res.status(409).json({
                error: "UNIQUE_CONSTRAINT_FAILED",
                meta: err.meta,
            });
        }
    }

    const anyErr = err as any;
    const status = typeof anyErr?.status === "number" ? anyErr.status : 500;
    const message =
        typeof anyErr?.message === "string" ? anyErr.message : "INTERNAL_ERROR";

    return res.status(status).json({ error: message });
}