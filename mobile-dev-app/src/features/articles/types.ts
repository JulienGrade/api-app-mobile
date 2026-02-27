export type Category = {
    id: string;
    name: string;
};

export type Article = {
    id: string;
    title: string;
    content: string;
    categoryId: string;
    createdAt: string;
    updatedAt: string;
    category?: Category;
};

export type ArticlesPagination = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type ArticlesResponse = {
    articles: Article[];
    pagination: ArticlesPagination;
};