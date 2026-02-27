import React from "react";
import { PaperProvider } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { appTheme } from "@/theme/theme";
import { RootNavigator } from "@/navigation/RootNavigator";
import { ToastProvider } from "@/providers/ToastProvider";
import { queryClient } from "@/query/queryClient";

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <PaperProvider theme={appTheme}>
                <ToastProvider>
                    <NavigationContainer>
                        <RootNavigator />
                    </NavigationContainer>
                </ToastProvider>
            </PaperProvider>
        </QueryClientProvider>
    );
}