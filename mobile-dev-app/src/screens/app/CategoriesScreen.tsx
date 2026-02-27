import React, { useMemo } from "react";
import { FlatList, View } from "react-native";
import { Text } from "react-native-paper";
import { Screen } from "@/ui/Screen";
import { useCategories } from "@/features/categories/useCategories";
import type { Category } from "@/features/categories/types";
import { AppCard } from "@/components/ui/AppCard";
import { tokens } from "@/theme/tokens";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { SkeletonBlock } from "@/components/ui/skeletons/SkeletonBlock";
import { useNavigation } from "@react-navigation/native";
import type { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import type { AppTabParamList } from "@/navigation/AppNavigator";

type Nav = BottomTabNavigationProp<AppTabParamList, "Categories">;

function CategorySkeletonItem() {
    return (
        <AppCard>
            <View style={{ gap: tokens.spacing.sm }}>
                <SkeletonBlock width="55%" height={18} radius={10} />
                <SkeletonBlock width="35%" height={12} radius={8} />
            </View>
        </AppCard>
    );
}

export function CategoriesScreen() {
    const navigation = useNavigation<Nav>();
    const { data, isLoading, isError, error, refetch, isRefetching } = useCategories();

    const categories: Category[] = useMemo(() => data ?? [], [data]);

    if (isLoading) {
        return (
            <Screen>
                <Text variant="headlineSmall" style={{ fontWeight: "800", marginBottom: tokens.spacing.md }}>
                    Catégories
                </Text>
                {["sk-1", "sk-2", "sk-3", "sk-4", "sk-5"].map((k) => (
                    <CategorySkeletonItem key={k} />
                ))}
            </Screen>
        );
    }

    if (isError) {
        return (
            <Screen>
                <ErrorState
                    title="Impossible de charger les catégories"
                    description={String((error as any)?.message ?? "")}
                    actionLabel="Réessayer"
                    onAction={refetch}
                />
            </Screen>
        );
    }

    if (categories.length === 0) {
        return (
            <Screen>
                <EmptyState
                    title="Aucune catégorie"
                    description="Ajoute des catégories côté admin pour organiser les articles."
                    actionLabel="Rafraîchir"
                    onAction={refetch}
                />
            </Screen>
        );
    }

    return (
        <Screen>
            <Text variant="headlineSmall" style={{ fontWeight: "800", marginBottom: tokens.spacing.md }}>
                Catégories
            </Text>

            <FlatList
                data={categories}
                keyExtractor={(item) => item.id}
                refreshing={isRefetching}
                onRefresh={refetch}
                renderItem={({ item }) => (
                    <AppCard
                        onPress={() => {
                            // On renvoie vers l’onglet Home (ArticlesStack) avec un filtre catégorie
                            // Si ton Home est un stack: Home -> ArticlesList
                            navigation.navigate("Home", {
                                screen: "ArticlesList",
                                params: { categoryId: item.id },
                            });
                        }}
                    >
                        <View style={{ gap: tokens.spacing.xs }}>
                            <Text variant="titleMedium" style={{ fontWeight: "700" }}>
                                {item.name}
                            </Text>
                            <Text style={{ opacity: 0.65 }}>
                                Appuie pour filtrer les articles
                            </Text>
                        </View>
                    </AppCard>
                )}
                ItemSeparatorComponent={() => <View style={{ height: 0 }} />}
                contentContainerStyle={{ paddingBottom: 8 }}
                removeClippedSubviews
                initialNumToRender={10}
                windowSize={7}
            />
        </Screen>
    );
}