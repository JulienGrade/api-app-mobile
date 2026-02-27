import { create } from "zustand";
import {
    clearRefreshToken,
    getStoredRefreshToken,
    login as apiLogin,
    logout as apiLogout,
    me as apiMe,
    refresh as apiRefresh,
    storeRefreshToken,
} from "@/features/auth/authSession";

export type UserRole = "USER" | "ADMIN";

export type AuthUser = {
    id: string;
    email: string;
    role: UserRole;
};

type AuthState = {
    user: AuthUser | null;
    accessToken: string | null;
    ready: boolean;

    bootstrap: () => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;

    setSession: (payload: { user: AuthUser; accessToken: string }) => void;
    setAccessToken: (token: string | null) => void;
    clearSession: () => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    accessToken: null,
    ready: false,

    setSession: ({ user, accessToken }) => set({ user, accessToken }),
    setAccessToken: (token) => set({ accessToken: token }),
    clearSession: () => set({ user: null, accessToken: null }),

    bootstrap: async () => {
        set({ ready: false });

        const refreshToken = await getStoredRefreshToken();

        // Pas de refresh token => pas de session
        if (!refreshToken) {
            set({ user: null, accessToken: null, ready: true });
            return;
        }

        try {
            // 1) refresh silencieux
            const refreshed = await apiRefresh(refreshToken);
            await storeRefreshToken(refreshed.refreshToken);
            set({ accessToken: refreshed.accessToken });

            // 2) récupérer /me avec le nouvel accessToken
            const user = await apiMe(refreshed.accessToken);
            set({ user, ready: true });
        } catch {
            // refresh invalide => nettoyage
            await clearRefreshToken();
            set({ user: null, accessToken: null, ready: true });
        }
    },

    login: async (email: string, password: string) => {
        const res = await apiLogin(email, password);
        await storeRefreshToken(res.refreshToken);
        set({ user: res.user, accessToken: res.accessToken });
    },

    logout: async () => {
        const refreshToken = await getStoredRefreshToken();
        const accessToken = get().accessToken;

        try {
            await apiLogout(refreshToken, accessToken);
        } catch {
        }

        await clearRefreshToken();
        set({ user: null, accessToken: null });
    },
}));