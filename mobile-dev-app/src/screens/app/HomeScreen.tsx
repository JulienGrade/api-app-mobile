import React, { useCallback, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { Button, Menu, useTheme } from "react-native-paper";
import { Screen } from "@/ui/Screen";
import { useInfiniteArticles, type ArticleSort } from "@/features/articles/useInfiniteArticles";
import type { Article } from "@/features/articles/types";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { ArticlesStackParamList } from "@/navigation/ArticlesStack";
import type { RouteProp } from "@react-navigation/native";
import { useCategories } from "@/features/categories/useCategories";
import type { Category } from "@/features/categories/types";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { ArticleList } from "@/features/articles/components/ArticleList";
import { ArticleSkeletonItem } from "@/components/ui/skeletons/ArticleSkeletonItem";
import { tokens } from "@/theme/tokens";

type Nav = NativeStackNavigationProp<ArticlesStackParamList, "ArticlesList">;
type Route = RouteProp<ArticlesStackParamList, "ArticlesList">;

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

export function HomeScreen() {
    const navigation = useNavigation<Nav>();
    const route = useRoute<Route>();
    const theme = useTheme();

    const [categoryId, setCategoryId] = useState<string | undefined>(undefined);
    const [sort, setSort] = useState<ArticleSort>("newest");
    const [catMenuOpen, setCatMenuOpen] = useState(false);
    const [sortMenuOpen, setSortMenuOpen] = useState(false);

    // ✅ Si on arrive depuis CategoriesScreen avec un categoryId, on l’applique
    useEffect(() => {
        const incomingCategoryId = route.params?.categoryId;
        if (!incomingCategoryId) return;

        setCategoryId(incomingCategoryId);

        // ✅ on "consomme" le param pour éviter de le réappliquer au re-render
        navigation.setParams({ categoryId: undefined });
    }, [route.params?.categoryId, navigation]);

    const categoriesQuery = useCategories();

    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        isRefetching,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
    } = useInfiniteArticles({ categoryId, sort });

    const articles: Article[] = data?.pages.flatMap((p) => p.articles) ?? [];

    const selectedCategoryLabel = useMemo(() => {
        if (!categoryId) return "Toutes";
        const found = categoriesQuery.data?.find((c) => c.id === categoryId);
        return found?.name ?? "Toutes";
    }, [categoryId, categoriesQuery.data]);

    const selectedSortLabel = useMemo(() => {
        if (sort === "newest") return "Plus récents";
        if (sort === "oldest") return "Plus anciens";
        return "Titre (A→Z)";
    }, [sort]);

    const onPressArticle = useCallback(
        (id: string) => {
            navigation.navigate("ArticleDetails", { id });
        },
        [navigation]
    );

    const header = useMemo(() => {
        return (
            <View
                style={{
                    paddingBottom: tokens.spacing.sm,
                    paddingTop: tokens.spacing.sm,
                    backgroundColor: theme.colors.background,
                }}
            >
                <View style={{ flexDirection: "row", gap: 12 }}>
                    <Menu
                        visible={catMenuOpen}
                        onDismiss={() => setCatMenuOpen(false)}
                        anchor={
                            <Button mode="outlined" onPress={() => setCatMenuOpen(true)}>
                                Catégorie: {selectedCategoryLabel}
                            </Button>
                        }
                    >
                        <Menu.Item
                            onPress={() => {
                                setCategoryId(undefined);
                                setCatMenuOpen(false);
                            }}
                            title="Toutes"
                        />
                        {(categoriesQuery.data ?? []).map((c: Category) => (
                            <Menu.Item
                                key={c.id}
                                onPress={() => {
                                    setCategoryId(c.id);
                                    setCatMenuOpen(false);
                                }}
                                title={c.name}
                            />
                        ))}
                    </Menu>

                    <Menu
                        visible={sortMenuOpen}
                        onDismiss={() => setSortMenuOpen(false)}
                        anchor={
                            <Button mode="outlined" onPress={() => setSortMenuOpen(true)}>
                                Tri: {selectedSortLabel}
                            </Button>
                        }
                    >
                        <Menu.Item
                            onPress={() => {
                                setSort("newest");
                                setSortMenuOpen(false);
                            }}
                            title="Plus récents"
                        />
                        <Menu.Item
                            onPress={() => {
                                setSort("oldest");
                                setSortMenuOpen(false);
                            }}
                            title="Plus anciens"
                        />
                        <Menu.Item
                            onPress={() => {
                                setSort("title");
                                setSortMenuOpen(false);
                            }}
                            title="Titre (A→Z)"
                        />
                    </Menu>
                </View>
            </View>
        );
    }, [
        theme.colors.background,
        catMenuOpen,
        sortMenuOpen,
        selectedCategoryLabel,
        selectedSortLabel,
        categoriesQuery.data,
    ]);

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
            console.error("Articles error:", error);
            return (
                <ErrorState
                    title="Impossible de charger les articles"
                    description="Vérifie ta connexion ou réessaie."
                    actionLabel="Réessayer"
                    onAction={refetch}
                />
            );
        }

        if (articles.length === 0) {
            return (
                <EmptyState
                    title="Aucun article"
                    description="Aucun article ne correspond à ce filtre."
                    actionLabel="Réinitialiser"
                    onAction={() => setCategoryId(undefined)}
                />
            );
        }

        return (
            <ArticleList
                header={header}
                stickyHeader
                articles={articles}
                onPressItem={onPressArticle}
                refreshing={isRefetching}
                onRefresh={refetch}
                onEndReached={() => {
                    if (hasNextPage) void fetchNextPage();
                }}
                isFetchingNextPage={isFetchingNextPage}
            />
        );
    }

    return <Screen>{renderContent()}</Screen>;
}