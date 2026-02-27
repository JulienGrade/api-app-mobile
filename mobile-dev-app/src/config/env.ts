import Constants from "expo-constants";
import { Platform } from "react-native";

function nonEmpty(value: unknown): string | null {
    if (typeof value !== "string") return null;
    const v = value.trim();
    return v.length > 0 ? v : null;
}

function guessLocalApiUrlFromExpoHost() {
    const hostUri =
        nonEmpty(Constants.expoConfig?.hostUri) ??
        nonEmpty((Constants as any)?.manifest2?.extra?.expoClient?.hostUri) ??
        nonEmpty((Constants as any)?.manifest?.debuggerHost);

    if (!hostUri) return null;

    const host = hostUri.split(":")[0]?.trim();
    if (!host) return null;

    if (Platform.OS === "android") return "http://10.0.2.2:3000";
    return `http://${host}:3000`;
}

function guessFallback() {
    if (Platform.OS === "android") return "http://10.0.2.2:3000";
    return "http://localhost:3000";
}

const apiUrl =
    nonEmpty(process.env.EXPO_PUBLIC_API_URL) ??
    nonEmpty(Constants.expoConfig?.extra?.apiUrl) ??
    guessLocalApiUrlFromExpoHost() ??
    guessFallback();

export const BASE_URL = apiUrl;

if (__DEV__) {
    console.log("BASE_URL =", BASE_URL);
}