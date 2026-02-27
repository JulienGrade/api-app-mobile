import React from "react";
import { StateView } from "@/components/ui/StateView";

export function EmptyState(props: Readonly<{
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
}>) {
    return (
        <StateView
            icon="inbox-outline"
            title={props.title}
            description={props.description}
            actionLabel={props.actionLabel}
            onAction={props.onAction}
        />
    );
}