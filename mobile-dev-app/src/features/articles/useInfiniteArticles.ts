import { useInfiniteQuery } from "@tanstack/react-query";
import { articlesApi } from "./articlesApi";

export type ArticleSort = "newest" | "oldest" | "title";

type Options = {
    categoryId?: string;
    sort?: ArticleSort;
};

export function useInfiniteArticles({ categoryId, sort }: Options) {
    return useInfiniteQuery({
        queryKey: ["articles", { categoryId: categoryId ?? null, sort: sort ?? "newest" }],
        queryFn: ({ pageParam = 1 }) =>
            articlesApi.getArticles({
                page: pageParam,
                limit: 10,
                categoryId,
                sort: sort ?? "newest",
            }),
        getNextPageParam: (lastPage) => {
            const { page, totalPages } = lastPage.pagination;
            return page < totalPages ? page + 1 : undefined;
        },
        initialPageParam: 1,
    });
}