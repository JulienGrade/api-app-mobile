import React, { useCallback, useMemo } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import type { Article } from "@/features/articles/types";
import { ArticleListItem } from "./ArticleListItem";

const ESTIMATED_ITEM_HEIGHT = 140;

export function ArticleList(props: Readonly<{
    articles: Article[];
    onPressItem: (id: string) => void;
    onLongPressItem?: (id: string) => void;

    refreshing?: boolean;
    onRefresh?: () => void;

    onEndReached?: () => void;
    isFetchingNextPage?: boolean;

    header?: React.ReactElement | null;
    stickyHeader?: boolean;
}>) {
    const keyExtractor = useCallback((item: Article) => item.id, []);

    const renderItem = useCallback(
        ({ item }: { item: Article }) => (
            <ArticleListItem
                article={item}
                onPress={() => props.onPressItem(item.id)}
                onLongPress={props.onLongPressItem ? () => props.onLongPressItem!(item.id) : undefined}
            />
        ),
        [props]
    );

    const refreshControl = useMemo(() => {
        if (!props.onRefresh) return undefined;
        return <RefreshControl refreshing={!!props.refreshing} onRefresh={props.onRefresh} />;
    }, [props.onRefresh, props.refreshing]);

    const footer = useMemo(() => {
        if (!props.isFetchingNextPage) return null;
        return (
            <View style={{ padding: 16 }}>
                <ActivityIndicator />
            </View>
        );
    }, [props.isFetchingNextPage]);

    const ListHeaderComponent = props.header ?? null;
    const stickyHeaderIndices = props.header && props.stickyHeader ? [0] : undefined;

    return (
        <FlatList
            data={props.articles}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            refreshControl={refreshControl}
            onEndReached={props.onEndReached}
            onEndReachedThreshold={0.35}
            ListFooterComponent={footer}
            ListHeaderComponent={ListHeaderComponent}
            stickyHeaderIndices={stickyHeaderIndices}
            removeClippedSubviews
            initialNumToRender={8}
            maxToRenderPerBatch={8}
            windowSize={7}
            updateCellsBatchingPeriod={50}
            getItemLayout={(_data, index) => ({
                length: ESTIMATED_ITEM_HEIGHT,
                offset: ESTIMATED_ITEM_HEIGHT * index,
                index,
            })}
        />
    );
}