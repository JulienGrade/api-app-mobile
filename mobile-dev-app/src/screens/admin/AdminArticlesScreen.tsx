import React, {useState} from "react";
import {View} from "react-native";
import {Button} from "react-native-paper";
import {Screen} from "@/ui/Screen";
import {useInfiniteArticles} from "@/features/articles/useInfiniteArticles";
import type {Article} from "@/features/articles/types";
import {useNavigation} from "@react-navigation/native";
import type {NativeStackNavigationProp} from "@react-navigation/native-stack";
import type {AdminStackParamList} from "@/navigation/admin/AdminStack";
import {EmptyState} from "@/components/ui/EmptyState";
import {ErrorState} from "@/components/ui/ErrorState";
import {ArticleList} from "@/features/articles/components/ArticleList";
import {ConfirmDialog} from "@/components/ui/ConfirmDialog";
import {type InfiniteData, useMutation, useQueryClient} from "@tanstack/react-query";
import {articlesApi} from "@/features/articles/articlesApi";
import {ArticleSkeletonItem} from "@/components/ui/skeletons/ArticleSkeletonItem";

type Nav = NativeStackNavigationProp<AdminStackParamList, "AdminArticles">;

type ArticlesPage = {
    articles: Article[];
    pagination?: any;
};

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

function filterArticles(articles: Article[] | undefined, id: string) {
    const list = articles ?? [];
    return list.filter((a) => a.id !== id);
}

function removeArticleFromInfiniteData(old: unknown, id: string): unknown {
    const data = old as InfiniteData<ArticlesPage> | undefined;
    if (!data?.pages) return old;

    const pages = data.pages.map((page) => ({
        ...page,
        articles: filterArticles(page.articles, id),
    }));

    return {...data, pages};
}

export function AdminArticlesScreen() {
    const navigation = useNavigation<Nav>();
    const queryClient = useQueryClient();
    const [confirmId, setConfirmId] = useState<string | null>(null);

    const {
        data,
        isLoading,
        isError,
        error,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
        refetch,
        isRefetching,
    } = useInfiniteArticles({ sort: "newest" });

    const articles: Article[] = data?.pages.flatMap((p: ArticlesPage) => p.articles) ?? [];

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            await articlesApi.deleteArticle(id);
        },

        onMutate: async (id: string) => {
            setConfirmId(null);

            await queryClient.cancelQueries({ queryKey: ["articles"] });

            const previous = queryClient.getQueriesData({ queryKey: ["articles"] });

            queryClient.setQueriesData({ queryKey: ["articles"] }, (old) =>
                removeArticleFromInfiniteData(old, id)
            );

            return { previous };
        },

        onError: (_err, _id, ctx) => {
            if (!ctx?.previous) return;
            for (const [key, value] of ctx.previous) {
                queryClient.setQueryData(key, value);
            }
        },

        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: ["articles"] });
        },
    });

    function renderContent() {
        if (isLoading) {
            return (
                <View>
                    {SKELETON_KEYS.map((k) => (
                        <ArticleSkeletonItem key={k} />
                    ))}
                </View>
            );
        }

        if (isError) {
            return (
                <ErrorState
                    title="Erreur de chargement"
                    description={String((error as any)?.message ?? "")}
                    actionLabel="Réessayer"
                    onAction={refetch}
                />
            );
        }

        if (articles.length === 0) {
            return (
                <EmptyState
                    title="Aucun article"
                    actionLabel="Créer"
                    onAction={() => navigation.navigate("AdminArticleCreate")}
                />
            );
        }

        return (
            <ArticleList
                articles={articles}
                onPressItem={(id) => navigation.navigate("AdminArticleEdit", { id })}
                onLongPressItem={(id) => setConfirmId(id)}
                refreshing={isRefetching}
                onRefresh={refetch}
                onEndReached={() => {
                    if (hasNextPage) void fetchNextPage();
                }}
                isFetchingNextPage={isFetchingNextPage}
            />
        );
    }

    return (
        <Screen>
            <View style={{ marginBottom: 12 }}>
                <Button mode="contained" onPress={() => navigation.navigate("AdminArticleCreate")}>
                    + Créer un article
                </Button>
            </View>

            {renderContent()}

            <ConfirmDialog
                visible={!!confirmId}
                title="Supprimer l’article"
                message="Confirmer la suppression ?"
                confirmLabel="Supprimer"
                confirmColor="red"
                loading={deleteMutation.isPending}
                onCancel={() => setConfirmId(null)}
                onConfirm={() => {
                    if (confirmId) deleteMutation.mutate(confirmId);
                }}
            />
        </Screen>
    );
}