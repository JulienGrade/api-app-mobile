import { prisma } from "../../prisma.js";

export function listCategories() {
    // @ts-ignore
    return prisma.category.findMany({
        orderBy: { name: "asc" },
    });
}

export function getCategory(id: string) {
    // @ts-ignore
    return prisma.category.findUnique({ where: { id } });
}

export function createCategory(name: string, slug: string) {
    // @ts-ignore
    return prisma.category.create({
        data: { name, slug },
    });
}

export function updateCategory(id: string | string[], name: string, slug: string) {
    // @ts-ignore
    return prisma.category.update({
        where: { id },
        data: { name, slug },
    });
}

export function deleteCategory(id: string | string[]) {
    // @ts-ignore
    return prisma.category.delete({ where: { id } });
}
