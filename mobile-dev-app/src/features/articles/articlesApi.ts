import { apiClient } from "@/api/apiClient";
import type { Article, ArticlesResponse } from "./types";

type ArticleDetailsResponse =
    | Article
    | { article: Article }
    | { data: Article };

function normalizeArticle(raw: ArticleDetailsResponse): Article {
    if ((raw as any)?.article?.id) return (raw as any).article;
    if ((raw as any)?.data?.id) return (raw as any).data;
    return raw as Article;
}

type UpsertArticleInput = {
    title: string;
    content: string;
    categoryId: string;
};

type UpsertArticleResponse = ArticleDetailsResponse;

export const articlesApi = {
    async getArticles(params: {
        page: number;
        limit: number;
        categoryId?: string;
        sort?: string;
    }): Promise<ArticlesResponse> {
        const { data } = await apiClient.get<ArticlesResponse>("/articles", { params });
        return data;
    },

    async getArticle(id: string): Promise<Article> {
        const { data } = await apiClient.get<ArticleDetailsResponse>(`/articles/${id}`);
        return normalizeArticle(data);
    },

    async deleteArticle(id: string): Promise<void> {
        await apiClient.delete(`/articles/${id}`);
    },

    async createArticle(payload: UpsertArticleInput): Promise<Article> {
        const { data } = await apiClient.post<UpsertArticleResponse>("/articles", payload);
        return normalizeArticle(data);
    },

    async updateArticle(id: string, payload: UpsertArticleInput): Promise<Article> {
        const { data } = await apiClient.put<UpsertArticleResponse>(`/articles/${id}`, payload);
        return normalizeArticle(data);
    },
};