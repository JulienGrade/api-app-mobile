import React from "react";
import { View } from "react-native";
import { Chip, Text } from "react-native-paper";
import type { Article } from "@/features/articles/types";
import { AppCard } from "@/components/ui/AppCard";
import { tokens } from "@/theme/tokens";
import { formatDate } from "@/utils/date";

export function ArticleListItem(props: {
    article: Article;
    onPress?: () => void;
    onLongPress?: () => void;
}) {
    const a = props.article;

    return (
        <AppCard
            onPress={props.onPress}
            onLongPress={props.onLongPress}
        >
            <View style={{ gap: tokens.spacing.sm }}>
                <Text variant="titleMedium" style={{ fontWeight: "700" }}>
                    {a.title}
                </Text>

                <View style={{ flexDirection: "row", alignItems: "center", gap: tokens.spacing.sm }}>
                    {!!a.category?.name && <Chip compact>{a.category.name}</Chip>}
                    {!!a.createdAt && <Text style={{ opacity: 0.6 }}>{formatDate(a.createdAt)}</Text>}
                </View>

                <Text numberOfLines={3} style={{ opacity: 0.9 }}>
                    {a.content}
                </Text>
            </View>
        </AppCard>
    );
}