import React from "react";
import { View } from "react-native";
import { AppCard } from "@/components/ui/AppCard";
import { tokens } from "@/theme/tokens";
import { SkeletonBlock } from "./SkeletonBlock";

export function ArticleSkeletonItem() {
    return (
        <AppCard>
            <View style={{ gap: tokens.spacing.sm }}>
                <SkeletonBlock width="75%" height={18} radius={10} />
                <View style={{ flexDirection: "row", gap: tokens.spacing.sm, alignItems: "center" }}>
                    <SkeletonBlock width={90} height={20} radius={999} />
                    <SkeletonBlock width={70} height={14} radius={8} />
                </View>
                <SkeletonBlock width="100%" height={12} radius={8} />
                <SkeletonBlock width="95%" height={12} radius={8} />
                <SkeletonBlock width="80%" height={12} radius={8} />
            </View>
        </AppCard>
    );
}