import React from "react";
import { View } from "react-native";
import { Button, HelperText, TextInput } from "react-native-paper";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
    name: z.string().min(2, "Nom trop court (min 2)"),
    slug: z
        .string()
        .min(2, "Slug trop court (min 2)")
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug invalide (ex: react-native)"),
});

export type CategoryFormValues = z.infer<typeof schema>;

export function AdminCategoryForm(props: {
    initialValues: CategoryFormValues;
    submitLabel: string;
    onSubmit: (values: CategoryFormValues) => Promise<void> | void;
    loading?: boolean;
    serverError?: string | null;
}) {
    const {
        handleSubmit,
        setValue,
        formState: { errors, isValid },
    } = useForm<CategoryFormValues>({
        defaultValues: props.initialValues,
        resolver: zodResolver(schema),
        mode: "onChange",
    });

    return (
        <View style={{ gap: 12 }}>
            <TextInput
                label="Nom"
                mode="outlined"
                defaultValue={props.initialValues.name}
                onChangeText={(t) => setValue("name", t, { shouldValidate: true })}
                error={!!errors.name}
            />
            <HelperText type="error" visible={!!errors.name}>
                {errors.name?.message}
            </HelperText>

            <TextInput
                label="Slug"
                mode="outlined"
                autoCapitalize="none"
                defaultValue={props.initialValues.slug}
                onChangeText={(t) => setValue("slug", t, { shouldValidate: true })}
                error={!!errors.slug}
            />
            <HelperText type="error" visible={!!errors.slug}>
                {errors.slug?.message}
            </HelperText>

            <HelperText type="error" visible={!!props.serverError}>
                {props.serverError ?? ""}
            </HelperText>

            <Button
                mode="contained"
                onPress={handleSubmit(async (values) => props.onSubmit(values))}
                loading={!!props.loading}
                disabled={!isValid || !!props.loading}
            >
                {props.submitLabel}
            </Button>
        </View>
    );
}