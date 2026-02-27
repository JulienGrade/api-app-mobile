import React, { useState } from "react";
import { View } from "react-native";
import { Button, Chip, Text } from "react-native-paper";
import { Screen } from "@/ui/Screen";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ArticlesStackParamList } from "@/navigation/ArticlesStack";
import { articlesApi } from "@/features/articles/articlesApi";
import type { Article } from "@/features/articles/types";
import { usePermissions } from "@/features/auth/usePermissions";
import { LoadingState } from "@/components/ui/LoadingState";
import { ErrorState } from "@/components/ui/ErrorState";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { AppCard } from "@/components/ui/AppCard";
import { tokens } from "@/theme/tokens";
import { formatDate } from "@/utils/date";
import {ArticleDetailsSkeleton} from "@/components/ui/skeletons/ArticleDetailsSkeleton";

type RouteType = RouteProp<ArticlesStackParamList, "ArticleDetails">;

export function ArticleDetailsScreen() {
    const route = useRoute<RouteType>();
    const navigation = useNavigation();
    const queryClient = useQueryClient();
    const { isAdmin } = usePermissions();
    const { id } = route.params;

    const [confirmVisible, setConfirmVisible] = useState(false);

    const { data, isLoading, isError } = useQuery<Article>({
        queryKey: ["article", id],
        queryFn: () => articlesApi.getArticle(id),
    });

    const deleteMutation = useMutation({
        mutationFn: () => articlesApi.deleteArticle(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["articles"] });
            navigation.goBack();
        },
    });

    if (isLoading) {
        return (
            <Screen>
                <ArticleDetailsSkeleton />
            </Screen>
        );
    }

    if (isError || !data) {
        return (
            <Screen>
                <ErrorState title="Erreur" description="Impossible de charger l’article." />
            </Screen>
        );
    }

    return (
        <Screen>
            <AppCard>
                <View style={{ gap: tokens.spacing.md }}>
                    <Text variant="headlineSmall" style={{ fontWeight: "800" }}>
                        {data.title}
                    </Text>

                    <View style={{ flexDirection: "row", alignItems: "center", gap: tokens.spacing.sm, flexWrap: "wrap" }}>
                        {!!data.category?.name && <Chip>{data.category.name}</Chip>}
                        {!!data.createdAt && <Text style={{ opacity: 0.6 }}>Créé le {formatDate(data.createdAt)}</Text>}
                        {!!data.updatedAt && <Text style={{ opacity: 0.6 }}>• Modifié le {formatDate(data.updatedAt)}</Text>}
                    </View>

                    <Text style={{ lineHeight: 20 }}>{data.content}</Text>

                    {isAdmin && (
                        <View style={{ marginTop: tokens.spacing.sm, gap: tokens.spacing.sm }}>
                            <Button mode="outlined" textColor="red" onPress={() => setConfirmVisible(true)}>
                                Supprimer
                            </Button>
                        </View>
                    )}
                </View>
            </AppCard>

            <ConfirmDialog
                visible={confirmVisible}
                title="Confirmation"
                message="Supprimer cet article ?"
                confirmLabel="Supprimer"
                confirmColor="red"
                loading={deleteMutation.isPending}
                onCancel={() => setConfirmVisible(false)}
                onConfirm={() => {
                    setConfirmVisible(false);
                    deleteMutation.mutate();
                }}
            />
        </Screen>
    );
}