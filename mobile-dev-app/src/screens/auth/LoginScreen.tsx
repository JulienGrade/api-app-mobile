import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { Button, HelperText, Text, TextInput, Card } from "react-native-paper";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@/store/authStore";
import { Screen } from "@/ui/Screen";
import { authApi } from "@/api/authApi";
import { setRefreshToken } from "@/auth/tokenStorage";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const schema = z.object({
    email: z
        .string()
        .min(1, "Email requis")
        .regex(emailRegex, "Email invalide"),
    password: z.string().min(6, "Min 6 caractères"),
});

type FormValues = z.infer<typeof schema>;

export function LoginScreen() {
    const setSession = useAuthStore((s) => s.setSession);
    const [serverError, setServerError] = useState<string | null>(null);

    const defaultValues = useMemo<FormValues>(() => ({ email: "", password: "" }), []);

    const {
        handleSubmit,
        formState: { isSubmitting, errors, isValid },
        watch,
        setValue,
    } = useForm<FormValues>({
        defaultValues,
        resolver: zodResolver(schema),
        mode: "onChange",
    });

    const email = watch("email");
    const password = watch("password");

    const onSubmit = handleSubmit(async (values) => {
        setServerError(null);

        try {
            const res = await authApi.login({
                email: values.email.trim().toLowerCase(),
                password: values.password,
            });


            await setRefreshToken(res.refreshToken);

            // access token + user en mémoire
            setSession({ user: res.user, accessToken: res.accessToken });
        } catch (e: any) {
            const status = e?.response?.status;
            const message = status === 401 ? "Identifiants invalides." : "Erreur réseau. Réessaie.";
            setServerError(message);
        }
    });

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.select({ ios: "padding", android: undefined })}
        >
            <Screen>
                <View style={{ flex: 1, justifyContent: "center", gap: 16 }}>
                    <Text variant="headlineMedium" style={{ fontWeight: "700" }}>
                        Connexion
                    </Text>
                    <Text variant="bodyMedium">Connecte-toi pour accéder aux contenus.</Text>

                    <Card mode="elevated">
                        <Card.Content style={{ gap: 12 }}>
                            <TextInput
                                label="Email"
                                autoCapitalize="none"
                                keyboardType="email-address"
                                value={email}
                                onChangeText={(t) => setValue("email", t, { shouldValidate: true })}
                                error={!!errors.email}
                            />
                            <HelperText type="error" visible={!!errors.email}>
                                {errors.email?.message}
                            </HelperText>

                            <TextInput
                                label="Mot de passe"
                                secureTextEntry
                                value={password}
                                onChangeText={(t) => setValue("password", t, { shouldValidate: true })}
                                error={!!errors.password}
                            />
                            <HelperText type="error" visible={!!errors.password}>
                                {errors.password?.message}
                            </HelperText>

                            <HelperText type="error" visible={!!serverError}>
                                {serverError}
                            </HelperText>

                            <Button
                                mode="contained"
                                onPress={onSubmit}
                                loading={isSubmitting}
                                disabled={isSubmitting || !isValid}
                            >
                                Se connecter
                            </Button>
                        </Card.Content>
                    </Card>
                </View>
            </Screen>
        </KeyboardAvoidingView>
    );
}