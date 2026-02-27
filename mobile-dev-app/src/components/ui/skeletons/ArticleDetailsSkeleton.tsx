import React from "react";
import { View } from "react-native";
import { AppCard } from "@/components/ui/AppCard";
import { tokens } from "@/theme/tokens";
import { SkeletonBlock } from "./SkeletonBlock";

export function ArticleDetailsSkeleton() {
    return (
        <AppCard>
            <View style={{ gap: tokens.spacing.md }}>
                <SkeletonBlock width="85%" height={22} radius={10} />
                <View style={{ flexDirection: "row", gap: tokens.spacing.sm, alignItems: "center", flexWrap: "wrap" }}>
                    <SkeletonBlock width={110} height={22} radius={999} />
                    <SkeletonBlock width={140} height={14} radius={8} />
                    <SkeletonBlock width={160} height={14} radius={8} />
                </View>

                <View style={{ gap: 8 }}>
                    <SkeletonBlock width="100%" height={12} radius={8} />
                    <SkeletonBlock width="98%" height={12} radius={8} />
                    <SkeletonBlock width="92%" height={12} radius={8} />
                    <SkeletonBlock width="96%" height={12} radius={8} />
                    <SkeletonBlock width="85%" height={12} radius={8} />
                </View>
            </View>
        </AppCard>
    );
}