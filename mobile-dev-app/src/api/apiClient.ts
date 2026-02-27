import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";
import { useAuthStore } from "@/store/authStore";
import { deleteRefreshToken, getRefreshToken, setRefreshToken } from "@/auth/tokenStorage";
import { BASE_URL } from "@/config/env";

type RefreshResponse = {
    accessToken: string;
    refreshToken: string;
};

type RetryConfig = AxiosRequestConfig & { _retry?: boolean };

const api: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 15_000,
});

const refreshClient = axios.create({
    baseURL: BASE_URL,
    timeout: 15_000,
});

let isRefreshing = false;
let refreshQueue: Array<(token: string | null) => void> = [];

function resolveQueue(token: string | null) {
    refreshQueue.forEach((cb) => cb(token));
    refreshQueue = [];
}

async function doRefresh(): Promise<string> {
    const refreshToken = await getRefreshToken();
    if (!refreshToken) throw new Error("No refresh token");

    const { data } = await refreshClient.post<RefreshResponse>("/auth/refresh", {
        refreshToken,
    });

    // rotation refresh token
    await setRefreshToken(data.refreshToken);

    // access token en mémoire (zustand)
    useAuthStore.getState().setAccessToken(data.accessToken);

    return data.accessToken;
}

// 1) Request: inject access token
api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// 2) Response: handle 401 -> refresh -> retry
api.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
        const originalRequest = error.config as RetryConfig | undefined;

        const status = error.response?.status;
        const url = originalRequest?.url ?? "";

        // si pas de config, ou pas 401, ou refresh endpoint -> fail direct
        if (!originalRequest || status !== 401 || url.includes("/auth/refresh")) {
            return Promise.reject(error);
        }

        // éviter boucle infinie
        if (originalRequest._retry) {
            // refresh a échoué ou token invalide, on logout
            await deleteRefreshToken();
            useAuthStore.getState().clearSession();
            return Promise.reject(error);
        }

        // marquer retry
        originalRequest._retry = true;

        // Si un refresh est déjà en cours: on met en queue et on rejoue après
        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                refreshQueue.push((token) => {
                    if (!token) {
                        reject(error);
                        return;
                    }
                    originalRequest.headers = originalRequest.headers ?? {};
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    resolve(api(originalRequest));
                });
            });
        }

        // Sinon on démarre le refresh
        isRefreshing = true;

        try {
            const newAccessToken = await doRefresh();
            resolveQueue(newAccessToken);
            originalRequest.headers = originalRequest.headers ?? {};
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return api(originalRequest);
        } catch (e) {
            resolveQueue(null);
            await deleteRefreshToken();
            useAuthStore.getState().clearSession();
            return Promise.reject(e);
        } finally {
            isRefreshing = false;
        }
    }
);

export const apiClient = api;