let showToast: ((message: string) => void) | null = null;

export function registerToast(fn: (message: string) => void) {
    showToast = fn;
}

export function toast(message: string) {
    showToast?.(message);
}