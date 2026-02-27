import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { NavigatorScreenParams } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { ArticlesStack, type ArticlesStackParamList } from "@/navigation/ArticlesStack";
import { CategoriesScreen } from "@/screens/app/CategoriesScreen";
import { ProfileScreen } from "@/screens/app/ProfileScreen";
import { useAuthStore } from "@/store/authStore";

// Si tu as un stack admin dédié :
import { AdminStack } from "@/navigation/admin/AdminStack";

export type AppTabParamList = {
    Home: NavigatorScreenParams<ArticlesStackParamList>;
    Categories: undefined;
    Profile: undefined;
    Admin: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

export function AppNavigator() {
    const role = useAuthStore((s) => s.user?.role);

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                headerTitleStyle: { fontWeight: "700" },
                tabBarShowLabel: true,
            }}
        >
            <Tab.Screen
                name="Home"
                component={ArticlesStack}
                options={{
                    title: "Articles",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="newspaper-variant-outline" color={color} size={size} />
                    ),
                }}
            />

            <Tab.Screen
                name="Categories"
                component={CategoriesScreen}
                options={{
                    title: "Catégories",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="shape-outline" color={color} size={size} />
                    ),
                }}
            />

            {role === "ADMIN" && (
                <Tab.Screen
                    name="Admin"
                    component={AdminStack}
                    options={{
                        title: "Admin",
                        tabBarIcon: ({ color, size }) => (
                            <MaterialCommunityIcons name="shield-account-outline" color={color} size={size} />
                        ),
                    }}
                />
            )}

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    title: "Profil",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="account-circle-outline" color={color} size={size} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}