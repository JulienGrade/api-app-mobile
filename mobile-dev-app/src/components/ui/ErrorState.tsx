import React from "react";
import { StateView } from "@/components/ui/StateView";

export function ErrorState(props: {
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
}) {
    return (
        <StateView
            icon="alert-circle-outline"
            title={props.title}
            description={props.description}
            actionLabel={props.actionLabel}
            onAction={props.onAction}
        />
    );
}