export function getErrorMessage(err: unknown): string {
    const e = err as any;

    const status = e?.response?.status as number | undefined;

    if (status === 401) return "Session expirée. Reconnexion...";
    if (status === 403) return "Accès refusé.";
    if (status === 404) return "Ressource introuvable.";
    if (status && status >= 500) return "Erreur serveur. Réessaie plus tard.";

    const backendMsg = e?.response?.data?.message;
    if (typeof backendMsg === "string" && backendMsg.trim().length > 0) {
        return backendMsg;
    }

    const msg = e?.message;
    if (typeof msg === "string" && msg.toLowerCase().includes("network")) {
        return "Erreur réseau. Vérifie ta connexion.";
    }

    return "Une erreur est survenue. Réessaie.";
}