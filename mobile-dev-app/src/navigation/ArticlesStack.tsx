import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "@/screens/app/HomeScreen";
import { ArticleDetailsScreen } from "@/screens/app/ArticleDetailsScreen";

export type ArticlesStackParamList = {
    ArticlesList: { categoryId?: string } | undefined;
    ArticleDetails: { id: string };
};

const Stack = createNativeStackNavigator<ArticlesStackParamList>();

export function ArticlesStack() {
    return (
        <Stack.Navigator screenOptions={{ headerTitleStyle: { fontWeight: "700" } }}>
            <Stack.Screen name="ArticlesList" component={HomeScreen} options={{ title: "Articles" }} />
            <Stack.Screen name="ArticleDetails" component={ArticleDetailsScreen} options={{ title: "Détail" }} />
        </Stack.Navigator>
    );
}