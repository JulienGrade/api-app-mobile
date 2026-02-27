import { apiClient } from "@/api/apiClient";
import { setRefreshToken, deleteRefreshToken } from "@/auth/tokenStorage";

export type LoginResponse = {
    user: { id: string; email: string; role: "USER" | "ADMIN" };
    accessToken: string;
    refreshToken: string;
};

export const authApi = {
    async login(payload: { email: string; password: string }): Promise<LoginResponse> {
        const { data } = await apiClient.post<LoginResponse>("/auth/login", payload);
        await setRefreshToken(data.refreshToken);
        return data;
    },

    async me() {
        const { data } = await apiClient.get("/auth/me");
        return data;
    },

    async logout(): Promise<void> {
        try {
            await apiClient.post("/auth/logout");
        } finally {
            await deleteRefreshToken();
        }
    },
};