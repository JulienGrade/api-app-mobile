type Session = {
    accessToken: string | null;
    onUnauthorized: null | (() => Promise<void> | void);
};

const session: Session = {
    accessToken: null,
    onUnauthorized: null,
};

export const authSession = {
    setAccessToken(token: string | null) {
        session.accessToken = token;
    },

    getAccessToken() {
        return session.accessToken;
    },

    setOnUnauthorized(fn: Session["onUnauthorized"]) {
        session.onUnauthorized = fn;
    },

    async notifyUnauthorized() {
        await session.onUnauthorized?.();
    },
};