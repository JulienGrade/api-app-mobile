import React, { useMemo, useState } from "react";
import { ActivityIndicator, Text } from "react-native-paper";
import { Screen } from "@/ui/Screen";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { articlesApi } from "@/features/articles/articlesApi";
import { AdminArticleForm, type ArticleFormValues } from "@/screens/admin/AdminArticleForm";
import type { AdminStackParamList } from "@/navigation/admin/AdminStack";
import type { Article } from "@/features/articles/types";

type RouteType = RouteProp<AdminStackParamList, "AdminArticleEdit">;

export function AdminArticleEditScreen() {
    const route = useRoute<RouteType>();
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const { id } = route.params;

    const [serverError, setServerError] = useState<string | null>(null);

    const articleQuery = useQuery<Article>({
        queryKey: ["article", id],
        queryFn: () => articlesApi.getArticle(id),
    });

    const mutation = useMutation({
        mutationFn: (values: ArticleFormValues) => articlesApi.updateArticle(id, values),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["articles"] });
            await queryClient.invalidateQueries({ queryKey: ["article", id] });
            navigation.goBack();
        },
        onError: () => setServerError("Impossible de modifier l’article. Réessaie."),
    });

    const initialValues = useMemo<ArticleFormValues>(() => {
        const a = articleQuery.data;
        return {
            title: a?.title ?? "",
            content: a?.content ?? "",
            categoryId: a?.categoryId ?? "",
        };
    }, [articleQuery.data]);

    if (articleQuery.isLoading) {
        return (
            <Screen>
                <ActivityIndicator />
            </Screen>
        );
    }

    if (articleQuery.isError || !articleQuery.data) {
        return (
            <Screen>
                <Text>Erreur lors du chargement de l’article.</Text>
            </Screen>
        );
    }

    return (
        <Screen>
            <AdminArticleForm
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