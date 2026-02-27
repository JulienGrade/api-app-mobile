import React, { useMemo, useRef } from "react";
import { Animated, Pressable, View } from "react-native";
import { Card } from "react-native-paper";
import { tokens } from "@/theme/tokens";

export function AppCard(props: {
    children: React.ReactNode;
    onPress?: () => void;
    onLongPress?: () => void;
    style?: any;
}) {
    const scale = useRef(new Animated.Value(1)).current;
    const opacity = useRef(new Animated.Value(1)).current;

    const disabled = !props.onPress && !props.onLongPress;

    const pressIn = () => {
        if (disabled) return;
        Animated.parallel([
            Animated.spring(scale, {
                toValue: 0.98,
                useNativeDriver: true,
                speed: 30,
                bounciness: 6,
            }),
            Animated.timing(opacity, {
                toValue: 0.92,
                duration: 80,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const pressOut = () => {
        if (disabled) return;
        Animated.parallel([
            Animated.spring(scale, {
                toValue: 1,
                useNativeDriver: true,
                speed: 22,
                bounciness: 8,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 120,
                useNativeDriver: true,
            }),
        ]).start();
    };

    // permettre de customiser margin etc.
    const cardStyle = useMemo(
        () => [
            {
                marginBottom: tokens.spacing.md,
                borderRadius: tokens.radius.lg,
            },
            props.style,
        ],
        [props.style]
    );

    return (
        <Animated.View style={{ transform: [{ scale }], opacity }}>
            <Card mode="elevated" style={cardStyle}>
                <Pressable
                    disabled={disabled}
                    onPress={props.onPress}
                    onLongPress={props.onLongPress}
                    onPressIn={pressIn}
                    onPressOut={pressOut}
                >
                    <View style={{ borderRadius: tokens.radius.lg, overflow: "hidden" }}>
                        <Card.Content style={{ padding: tokens.spacing.md }}>
                            {props.children}
                        </Card.Content>
                    </View>
                </Pressable>
            </Card>
        </Animated.View>
    );
}