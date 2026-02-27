import React, { useMemo, useState } from "react";
import { View } from "react-native";
import { Button, HelperText, Menu, TextInput } from "react-native-paper";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCategories } from "@/features/categories/useCategories";
import type { Category } from "@/features/categories/types";

const schema = z.object({
    title: z.string().min(3, "Titre trop court (min 3)"),
    content: z.string().min(10, "Contenu trop court (min 10)"),
    categoryId: z.string().min(1, "Catégorie obligatoire"),
});

export type ArticleFormValues = z.infer<typeof schema>;

export function AdminArticleForm(props: {
    initialValues: ArticleFormValues;
    submitLabel: string;
    onSubmit: (values: ArticleFormValues) => Promise<void> | void;
    loading?: boolean;
    serverError?: string | null;
}) {
    const categoriesQuery = useCategories();
    const [catMenuOpen, setCatMenuOpen] = useState(false);

    const {
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isValid },
    } = useForm<ArticleFormValues>({
        defaultValues: props.initialValues,
        resolver: zodResolver(schema),
        mode: "onChange",
    });

    const categoryId = watch("categoryId");

    const selectedCategoryLabel = useMemo(() => {
        const list = categoriesQuery.data ?? [];
        const found = list.find((c) => c.id === categoryId);
        return found?.name ?? "Choisir...";
    }, [categoriesQuery.data, categoryId]);

    return (
        <View style={{ gap: 12 }}>
            <TextInput
                label="Titre"
                mode="outlined"
                defaultValue={props.initialValues.title}
                onChangeText={(t) => setValue("title", t, { shouldValidate: true })}
                error={!!errors.title}
            />
            <HelperText type="error" visible={!!errors.title}>
                {errors.title?.message}
            </HelperText>

            <TextInput
                label="Contenu"
                mode="outlined"
                multiline
                numberOfLines={6}
                defaultValue={props.initialValues.content}
                onChangeText={(t) => setValue("content", t, { shouldValidate: true })}
                error={!!errors.content}
            />
            <HelperText type="error" visible={!!errors.content}>
                {errors.content?.message}
            </HelperText>

            <Menu
                visible={catMenuOpen}
                onDismiss={() => setCatMenuOpen(false)}
                anchor={
                    <Button mode="outlined" onPress={() => setCatMenuOpen(true)}>
                        Catégorie: {selectedCategoryLabel}
                    </Button>
                }
            >
                {(categoriesQuery.data ?? []).map((c: Category) => (
                    <Menu.Item
                        key={c.id}
                        title={c.name}
                        onPress={() => {
                            setValue("categoryId", c.id, { shouldValidate: true });
                            setCatMenuOpen(false);
                        }}
                    />
                ))}
            </Menu>

            <HelperText type="error" visible={!!errors.categoryId}>
                {errors.categoryId?.message}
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