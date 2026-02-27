import { MD3LightTheme, type MD3Theme } from "react-native-paper";

export const appTheme: MD3Theme = {
    ...MD3LightTheme,
    roundness: 14,
    colors: {
        ...MD3LightTheme.colors,
        primary: "#2F6BFF",
        secondary: "#6B7280",
        surface: "#FFFFFF",
        background: "#F7F7FB",
        error: "#DC2626",
    },
};