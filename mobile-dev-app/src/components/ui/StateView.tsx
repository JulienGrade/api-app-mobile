import React from "react";
import { View } from "react-native";
import { Button, Text, useTheme } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { tokens } from "@/theme/tokens";

export function StateView(props: {
    icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
}) {
    const theme = useTheme();

    return (
        <View
            style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                padding: tokens.spacing.lg,
                gap: tokens.spacing.md,
            }}
        >
            <View
                style={{
                    width: 72,
                    height: 72,
                    borderRadius: 20,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: theme.colors.surface,
                    elevation: 2,
                }}
            >
                <MaterialCommunityIcons name={props.icon} size={34} color={theme.colors.primary} />
            </View>

            <View style={{ alignItems: "center", gap: tokens.spacing.xs }}>
                <Text variant="titleLarge" style={{ fontWeight: "800", textAlign: "center" }}>
                    {props.title}
                </Text>
                {!!props.description && (
                    <Text style={{ opacity: 0.7, textAlign: "center" }}>
                        {props.description}
                    </Text>
                )}
            </View>

            {!!props.actionLabel && !!props.onAction && (
                <Button mode="contained" onPress={props.onAction}>
                    {props.actionLabel}
                </Button>
            )}
        </View>
    );
}