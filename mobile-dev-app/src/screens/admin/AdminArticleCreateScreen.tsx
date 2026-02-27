import React, { useMemo, useState } from "react";
import { Screen } from "@/ui/Screen";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { articlesApi } from "@/features/articles/articlesApi";
import { AdminArticleForm, type ArticleFormValues } from "@/screens/admin/AdminArticleForm";
import { useNavigation } from "@react-navigation/native";

export function AdminArticleCreateScreen() {
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const [serverError, setServerError] = useState<string | null>(null);

    const initialValues = useMemo<ArticleFormValues>(
        () => ({ title: "", content: "", categoryId: "" }),
        []
    );

    const mutation = useMutation({
        mutationFn: (values: ArticleFormValues) => articlesApi.createArticle(values),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["articles"] });
            navigation.goBack();
        },
        onError: () => setServerError("Impossible de créer l’article. Réessaie."),
    });

    return (
        <Screen>
            <AdminArticleForm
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