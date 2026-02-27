import { useAuthStore } from "@/store/authStore";

export function usePermissions() {
    const user = useAuthStore((s) => s.user);

    return {
        isAuthenticated: !!user,
        isAdmin: user?.role === "ADMIN",
    };
}