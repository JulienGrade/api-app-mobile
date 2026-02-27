import React from "react";
import { Button, Dialog, Portal, Text } from "react-native-paper";

export function ConfirmDialog(props: {
    visible: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    confirmColor?: string;
    loading?: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}) {
    return (
        <Portal>
            <Dialog visible={props.visible} onDismiss={props.onCancel}>
                <Dialog.Title>{props.title}</Dialog.Title>
                <Dialog.Content>
                    <Text>{props.message}</Text>
                </Dialog.Content>
                <Dialog.Actions>
                    <Button onPress={props.onCancel} disabled={props.loading}>
                        {props.cancelLabel ?? "Annuler"}
                    </Button>
                    <Button
                        onPress={props.onConfirm}
                        textColor={props.confirmColor}
                        loading={props.loading}
                        disabled={props.loading}
                    >
                        {props.confirmLabel ?? "Confirmer"}
                    </Button>
                </Dialog.Actions>
            </Dialog>
        </Portal>
    );
}