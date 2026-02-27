import React, { useMemo, useState } from "react";
import { ActivityIndicator, Text } from "react-native-paper";
import { Screen } from "@/ui/Screen";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoriesApi } from "@/features/categories/categoriesApi";
import { AdminCategoryForm, type CategoryFormValues } from "@/screens/admin/AdminCategoryForm";
import type { AdminStackParamList } from "@/navigation/admin/AdminStack";
import { useCategories } from "@/features/categories/useCategories";
import type { Category } from "@/features/categories/types";

type RouteType = RouteProp<AdminStackParamList, "AdminCategoryEdit">;

export function AdminCategoryEditScreen() {
    const route = useRoute<RouteType>();
    const navigation = useNavigation();
    const queryClient = useQueryClient();

    const { id } = route.params;
    const categoriesQuery = useCategories();
    const [serverError, setServerError] = useState<string | null>(null);

    const category = (categoriesQuery.data ?? []).find((c) => c.id === id);

    const initialValues = useMemo<CategoryFormValues>(() => {
        return {
            name: category?.name ?? "",
            slug: category?.slug ?? "",
        };
    }, [category]);

    const mutation = useMutation({
        mutationFn: (values: CategoryFormValues) => categoriesApi.updateCategory(id, values),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["categories"] });
            navigation.goBack();
        },
        onError: () => setServerError("Impossible de modifier la catégorie. Réessaie."),
    });

    if (categoriesQuery.isLoading) {
        return (
            <Screen>
                <ActivityIndicator />
            </Screen>
        );
    }

    if (!category) {
        return (
            <Screen>
                <Text>Catégorie introuvable.</Text>
            </Screen>
        );
    }

    return (
        <Screen>
            <AdminCategoryForm
                initialValues={initialValues}
                submitLabel="Enregistrer"
                loading={mutation.isPending}
                serverError={serverError}
                onSubmit={async (values) => {
                    setServerError(null);
                    mutation.mutate(values);
                }}
            />
        </Screen>
    );
}