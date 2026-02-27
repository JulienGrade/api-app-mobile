import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthStore } from "@/store/authStore";
import { useAuthBootstrap } from "@/features/auth/useAuthBootstrap";
import { LoadingState } from "@/components/ui/LoadingState";
import { AppNavigator } from "@/navigation/AppNavigator";
import { LoginScreen } from "@/screens/auth/LoginScreen";

export type RootStackParamList = {
    Login: undefined;
    App: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
    const { ready } = useAuthBootstrap();
    const user = useAuthStore((s) => s.user);

    if (!ready) {
        return <LoadingState message="Initialisation..." />;
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {user ? (
                <Stack.Screen name="App" component={AppNavigator} />
            ) : (
                <Stack.Screen name="Login" component={LoginScreen} />
            )}
        </Stack.Navigator>
    );
}