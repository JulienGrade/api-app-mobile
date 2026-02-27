import { z } from "zod";

export const createArticleSchema = z.object({
    title: z.string().min(2),
    content: z.string().min(1),
    categoryId: z.string().min(5),
});

export const updateArticleSchema = createArticleSchema;
