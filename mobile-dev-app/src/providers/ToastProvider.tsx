import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Snackbar } from "react-native-paper";
import { registerToast } from "@/providers/toastBridge";

type ToastContextType = {
    show: (message: string) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: Readonly<{ children: React.ReactNode }>) {
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState("");

    const show = useCallback((msg: string) => {
        setMessage(msg);
        setVisible(true);
    }, []);

    const value = useMemo(() => ({ show }), [show]);

    useEffect(() => {
        registerToast(show);
    }, [show]);

    return (
        <ToastContext.Provider value={value}>
            {children}
            <Snackbar visible={visible} onDismiss={() => setVisible(false)} duration={3000}>
                {message}
            </Snackbar>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast must be used within ToastProvider");
    return ctx;
}