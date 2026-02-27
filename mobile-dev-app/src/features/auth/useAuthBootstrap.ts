import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export function useAuthBootstrap() {
    const ready = useAuthStore((s) => s.ready);
    const bootstrap = useAuthStore((s) => s.bootstrap);

    useEffect(() => {
        void bootstrap();
    }, [bootstrap]);

    return { ready };
}