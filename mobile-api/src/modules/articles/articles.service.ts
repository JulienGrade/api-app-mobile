import { prisma } from "../../prisma.js";

type ListOptions = {
    page: number;
    limit: number;
    categoryId?: string;
    sort?: string; // ex: "createdAt" ou "-createdAt"
};

function parseSort(sort?: string) {
    // défaut : plus récent en premier
    if (!sort) return { createdAt: "desc" as const };

    const desc = sort.startsWith("-");
    const field = desc ? sort.slice(1) : sort;

    // on whitelist les champs autorisés
    const allowed = new Set(["createdAt", "updatedAt", "title"]);
    if (!allowed.has(field)) return { createdAt: "desc" as const };

    return { [field]: desc ? "desc" : "asc" } as any;
}

export async function listArticles(opts: ListOptions) {
    const skip = (opts.page - 1) * opts.limit;

    const where = opts.categoryId ? { categoryId: opts.categoryId } : undefined;

    const [items, total] = await Promise.all([
        prisma.article.findMany({
            where,
            include: {
                category: { select: { id: true, name: true, slug: true } },
            },
            orderBy: parseSort(opts.sort),
            skip,
            take: opts.limit,
        }),
        prisma.article.count({ where }),
    ]);

    return {
        items,
        pagination: {
            page: opts.page,
            limit: opts.limit,
            total,
            totalPages: Math.max(1, Math.ceil(total / opts.limit)),
        },
    };
}

export function getArticle(id: string) {
    return prisma.article.findUnique({
        where: { id },
        include: {
            category: { select: { id: true, name: true, slug: true } },
        },
    });
}

export async function createArticle(data: {
    title: string;
    content: string;
    categoryId: string;
}) {
    // vérifie que la catégorie existe (API propre)
    const category = await prisma.category.findUnique({
        where: { id: data.categoryId },
    });
    if (!category) {
        const err = new Error("CATEGORY_NOT_FOUND");
        (err as any).status = 400;
        throw err;
    }

    return prisma.article.create({
        data,
        include: {
            category: { select: { id: true, name: true, slug: true } },
        },
    });
}

export async function updateArticle(
    id: string | string[],
    data: { title: string; content: string; categoryId: string }
) {
    const category = await prisma.category.findUnique({
        where: { id: data.categoryId },
    });
    if (!category) {
        const err = new Error("CATEGORY_NOT_FOUND");
        (err as any).status = 400;
        throw err;
    }

    return prisma.article.update({
        where: { id },
        data,
        include: {
            category: { select: { id: true, name: true, slug: true } },
        },
    });
}

export function deleteArticle(id: string | string[]) {
    return prisma.article.delete({ where: { id } });
}
