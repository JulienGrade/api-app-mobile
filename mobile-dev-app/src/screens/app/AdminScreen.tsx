import { Screen } from "@/ui/Screen";
import { Text } from "react-native-paper";

export function AdminScreen() {
    return (
        <Screen>
            <Text variant="headlineSmall" style={{ fontWeight: "700" }}>
                Espace Administrateur
            </Text>
            <Text style={{ marginTop: 12 }}>
                Gestion des articles et catégories.
            </Text>
        </Screen>
    );
}