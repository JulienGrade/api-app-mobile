import React from "react";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import { Screen } from "@/ui/Screen";
import { useAuthStore } from "@/store/authStore";
import { logout } from "@/features/auth/authSession";
import { tokens } from "@/theme/tokens";

export function ProfileScreen() {
    const user = useAuthStore((s) => s.user);
    const logout = useAuthStore((s) => s.logout);
    return (
        <Screen>
            <View style={{ gap: tokens.spacing.md }}>
                <Text variant="headlineSmall" style={{ fontWeight: "800" }}>
                    Profil
                </Text>

                <View style={{ gap: tokens.spacing.sm }}>
                    <Text>Email : {user?.email ?? "-"}</Text>
                    <Text>Rôle : {user?.role ?? "-"}</Text>
                </View>

                <Button
                    mode="contained"
                    onPress={async () => {
                        await logout();
                    }}
                >
                    Se déconnecter
                </Button>
            </View>
        </Screen>
    );
}