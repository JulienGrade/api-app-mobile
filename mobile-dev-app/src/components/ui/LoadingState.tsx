import React from "react";
import { View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";

export function LoadingState(props: { message?: string }) {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 16, gap: 10 }}>
            <ActivityIndicator />
            {!!props.message && <Text style={{ opacity: 0.7 }}>{props.message}</Text>}
        </View>
    );
}