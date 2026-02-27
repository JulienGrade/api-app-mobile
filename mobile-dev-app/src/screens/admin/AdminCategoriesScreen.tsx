import React, { useState } from "react";
import { FlatList, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { Screen } from "@/ui/Screen";
import { useCategories } from "@/features/categories/useCategories";
import type { Category } from "@/features/categories/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoriesApi } from "@/features/categories/categoriesApi";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { AdminStackParamList } from "@/navigation/admin/AdminStack";
import { LoadingState } from "@/components/ui/LoadingState";
import { ErrorState } from "@/components/ui/ErrorState";
import { EmptyState } from "@/components/ui/EmptyState";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { AppCard } from "@/components/ui/AppCard";

type Nav = NativeStackNavigationProp<AdminStackParamList, "AdminCategories">;

export function AdminCategoriesScreen() {
    const navigation = useNavigation<Nav>();
    const queryClient = useQueryClient();
    const { data, isLoading, isError, refetch } = useCategories();

    const [confirmId, setConfirmId] = useState<string | null>(null);

    const deleteMutation = useMutation({
        mutationFn: (id: string) => categoriesApi.deleteCategory(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["categories"] });
            setConfirmId(null);
        },
    });

    const categories = data ?? [];

    function renderContent() {
        if (isLoading) {
            return <LoadingState message="Chargement..." />;
        }

        if (isError) {
            return (
                <ErrorState
                    title="Erreur chargement catégories"
                    actionLabel="Réessayer"
                    onAction={refetch}
                />
            );
        }

        if (categories.length === 0) {
            return (
                <EmptyState
                    title="Aucune catégorie"
                    actionLabel="Créer"
                    onAction={() => navigation.navigate("AdminCategoryCreate")}
                />
            );
        }

        return (
            <FlatList
                data={categories}
                keyExtractor={(item) => item.id}
                renderItem={({ item }: { item: Category }) => (
                    <AppCard>
                        <Text variant="titleMedium" style={{ fontWeight: "700" }}>
                            {item.name}
                        </Text>
                        <Text style={{ opacity: 0.6 }}>{item.slug}</Text>

                        <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
                            <Button
                                mode="outlined"
                                onPress={() => navigation.navigate("AdminCategoryEdit", { id: item.id })}
                            >
                                Modifier
                            </Button>
                            <Button mode="outlined" textColor="red" onPress={() => setConfirmId(item.id)}>
                                Supprimer
                            </Button>
                        </View>
                    </AppCard>
                )}
            />
        );
    }

    return (
        <Screen>
            <View style={{ marginBottom: 12 }}>
                <Button mode="contained" onPress={() => navigation.navigate("AdminCategoryCreate")}>
                    + Créer une catégorie
                </Button>
            </View>

            {renderContent()}

            <ConfirmDialog
                visible={!!confirmId}
                title="Confirmation"
                message="Supprimer cette catégorie ?"
                confirmLabel="Supprimer"
                confirmColor="red"
                loading={deleteMutation.isPending}
                onCancel={() => setConfirmId(null)}
                onConfirm={() => confirmId && deleteMutation.mutate(confirmId)}
            />
        </Screen>
    );
}