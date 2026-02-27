import React, { useMemo, useState } from "react";
import { Screen } from "@/ui/Screen";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoriesApi } from "@/features/categories/categoriesApi";
import { AdminCategoryForm, type CategoryFormValues } from "@/screens/admin/AdminCategoryForm";
import { useNavigation } from "@react-navigation/native";

export function AdminCategoryCreateScreen() {
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const [serverError, setServerError] = useState<string | null>(null);

    const initialValues = useMemo<CategoryFormValues>(
        () => ({ name: "", slug: "" }),
        []
    );

    const mutation = useMutation({
        mutationFn: (values: CategoryFormValues) => categoriesApi.createCategory(values),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["categories"] });
            navigation.goBack();
        },
        onError: () => setServerError("Impossible de créer la catégorie. Réessaie."),
    });

    return (
        <Screen>
            <AdminCategoryForm
                initialValues={initialValues}
                submitLabel="Créer"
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