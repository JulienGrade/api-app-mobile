import * as SecureStore from "expo-secure-store";
import { apiClient } from "@/api/apiClient";
import type { AuthUser } from "@/store/authStore";

const REFRESH_KEY = "refresh_token";

export type LoginResponse = {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
};

export type RefreshResponse = {
    accessToken: string;
    refreshToken: string;
};

export async function getStoredRefreshToken(): Promise<string | null> {
    return SecureStore.getItemAsync(REFRESH_KEY);
}

export async function storeRefreshToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(REFRESH_KEY, token);
}

export async function clearRefreshToken(): Promise<void> {
    await SecureStore.deleteItemAsync(REFRESH_KEY);
}

export async function login(email: string, password: string): Promise<LoginResponse> {
    const res = await apiClient.post<LoginResponse>("/auth/login", { email, password });
    return res.data;
}

export async function refresh(refreshToken: string): Promise<RefreshResponse> {
    const res = await apiClient.post<RefreshResponse>("/auth/refresh", { refreshToken });
    return res.data;
}

export async function me(accessToken: string): Promise<AuthUser> {
    const res = await apiClient.get<AuthUser>("/auth/me", {
        headers: { Authorization: `Bearer ${accessToken}` },
    });
    return res.data;
}

export async function logout(refreshToken: string | null, accessToken: string | null): Promise<void> {
    if (!refreshToken || !accessToken) return;

    await apiClient.post(
        "/auth/logout",
        { refreshToken },
        { headers: { Authorization: `Bearer ${accessToken}` } }
    );
}