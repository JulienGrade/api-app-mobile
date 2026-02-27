import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";
import { toast } from "@/providers/toastBridge";
import { getErrorMessage } from "@/api/errors";

export const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (err) => {
            toast(getErrorMessage(err));
        },
    }),
    mutationCache: new MutationCache({
        onError: (err) => {
            toast(getErrorMessage(err));
        },
    }),
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
        },
        mutations: {
            retry: 0,
        },
    },
});