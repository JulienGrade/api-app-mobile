import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "react-native-paper";
import { tokens } from "@/theme/tokens";

export function Screen({ children }: Readonly<{ children: React.ReactNode }>) {
    const theme = useTheme();

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
            }}
            edges={["top", "left", "right"]}
        >
            <View
                style={{
                    flex: 1,
                    padding: tokens.spacing.md,
                }}
            >
                {children}
            </View>
        </SafeAreaView>
    );
}