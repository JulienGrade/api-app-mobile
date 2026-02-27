import { apiClient } from "@/api/apiClient";
import type { Category } from "./types";

type CategoriesResponse =
    | Category[]
    | { categories: Category[] }
    | { data: Category[] };

function normalizeCategories(raw: CategoriesResponse): Category[] {
    if (Array.isArray(raw)) return raw;
    if ((raw as any)?.categories) return (raw as any).categories;
    if ((raw as any)?.data) return (raw as any).data;
    return [];
}

type CategoryResponse =
    | Category
    | { category: Category }
    | { data: Category };

function normalizeCategory(raw: CategoryResponse): Category {
    if ((raw as any)?.category?.id) return (raw as any).category;
    if ((raw as any)?.data?.id) return (raw as any).data;
    return raw as Category;
}

export const categoriesApi = {
    async getCategories(): Promise<Category[]> {
        const { data } = await apiClient.get<CategoriesResponse>("/categories");
        return normalizeCategories(data);
    },

    async createCategory(payload: { name: string; slug: string }): Promise<Category> {
        const { data } = await apiClient.post<CategoryResponse>("/categories", payload);
        return normalizeCategory(data);
    },

    async updateCategory(id: string, payload: { name: string; slug: string }): Promise<Category> {
        const { data } = await apiClient.put<CategoryResponse>(`/categories/${id}`, payload);
        return normalizeCategory(data);
    },

    async deleteCategory(id: string): Promise<void> {
        await apiClient.delete(`/categories/${id}`);
    },
};