import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AdminHomeScreen } from "@/screens/admin/AdminHomeScreen";
import { AdminArticlesScreen } from "@/screens/admin/AdminArticlesScreen";
import { AdminArticleCreateScreen } from "@/screens/admin/AdminArticleCreateScreen";
import { AdminArticleEditScreen } from "@/screens/admin/AdminArticleEditScreen";
import { AdminCategoriesScreen } from "@/screens/admin/AdminCategoriesScreen";
import { AdminCategoryCreateScreen } from "@/screens/admin/AdminCategoryCreateScreen";
import { AdminCategoryEditScreen } from "@/screens/admin/AdminCategoryEditScreen";

export type AdminStackParamList = {
    AdminHome: undefined;
    AdminArticles: undefined;
    AdminArticleCreate: undefined;
    AdminArticleEdit: { id: string };
    AdminCategories: undefined;
    AdminCategoryCreate: undefined;
    AdminCategoryEdit: { id: string };
};

const Stack = createNativeStackNavigator<AdminStackParamList>();

export function AdminStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="AdminHome" component={AdminHomeScreen} options={{ title: "Admin" }} />
            <Stack.Screen name="AdminArticles" component={AdminArticlesScreen} options={{ title: "Articles" }} />
            <Stack.Screen name="AdminArticleCreate" component={AdminArticleCreateScreen} options={{ title: "Créer un article" }} />
            <Stack.Screen name="AdminArticleEdit" component={AdminArticleEditScreen} options={{ title: "Modifier l’article" }} />
            <Stack.Screen name="AdminCategories" component={AdminCategoriesScreen} options={{ title: "Catégories" }} />
            <Stack.Screen name="AdminCategoryCreate" component={AdminCategoryCreateScreen} options={{ title: "Créer une catégorie" }} />
            <Stack.Screen name="AdminCategoryEdit" component={AdminCategoryEditScreen} options={{ title: "Modifier la catégorie" }} />
        </Stack.Navigator>
    );
}