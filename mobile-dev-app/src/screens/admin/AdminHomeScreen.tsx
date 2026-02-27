import React from "react";
import { Screen } from "@/ui/Screen";
import { Button, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { AdminStackParamList } from "@/navigation/admin/AdminStack";

type Nav = NativeStackNavigationProp<AdminStackParamList, "AdminHome">;

export function AdminHomeScreen() {
    const navigation = useNavigation<Nav>();

    return (
        <Screen>
            <Text variant="headlineSmall" style={{ fontWeight: "700", marginBottom: 12 }}>
                Espace administrateur
            </Text>

            <Button mode="contained" onPress={() => navigation.navigate("AdminArticles")}>
                Gérer les articles
            </Button>
            <Button
                mode="outlined"
                style={{ marginTop: 12 }}
                onPress={() => navigation.navigate("AdminCategories")}
            >
                Gérer les catégories
            </Button>
        </Screen>
    );
}