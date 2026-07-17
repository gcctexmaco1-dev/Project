import React, { useCallback, useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Searchbar, useTheme, Surface, ActivityIndicator } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useCatalogItems, useCategories } from '@/src/features/catalog/hooks/useCatalogItems';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { CatalogItem } from '@/src/features/catalog/types';

export default function CatalogScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const theme = useTheme();
  const router = useRouter();

  const { data: categories, isLoading: isCategoriesLoading } = useCategories();
  const { data: items, isLoading: isItemsLoading } = useCatalogItems(selectedCategory || undefined);

  const filteredItems = useMemo(() => items?.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.short_description.toLowerCase().includes(searchQuery.toLowerCase())
  ), [items, searchQuery]);

  const renderCategory = useCallback(({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => setSelectedCategory(item.sys_id)}>
      <Surface style={[styles.categoryCard, selectedCategory === item.sys_id && { backgroundColor: theme.colors.primaryContainer }]} elevation={1}>
        <MaterialCommunityIcons name={item.icon} size={32} color={selectedCategory === item.sys_id ? theme.colors.primary : theme.colors.onSurfaceVariant} />
        <Text style={{ marginTop: 8, fontWeight: selectedCategory === item.sys_id ? 'bold' : 'normal', textAlign: 'center' }}>{item.title}</Text>
      </Surface>
    </TouchableOpacity>
  ), [selectedCategory, theme.colors]);

  const renderItem = useCallback(({ item }: { item: CatalogItem }) => (
    <TouchableOpacity onPress={() => router.push(`/(employee)/catalog/item/${item.sys_id}` as any)}>
      <Surface style={styles.itemCard} elevation={1}>
        <View style={styles.itemContent}>
          <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{item.name}</Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>{item.short_description}</Text>
          <Text variant="labelLarge" style={{ color: theme.colors.primary, marginTop: 8 }}>{item.price}</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.onSurfaceVariant} />
      </Surface>
    </TouchableOpacity>
  ), [router, theme.colors]);

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Searchbar
          placeholder="Search for hardware, software..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={{ fontSize: 16 }}
        />
      </View>

      {isCategoriesLoading ? (
        <ActivityIndicator style={{ marginTop: 24 }} color={theme.colors.primary} />
      ) : (
        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={[{ sys_id: null, title: 'All Items', icon: 'view-grid' }, ...(categories || [])]}
            renderItem={renderCategory}
            keyExtractor={item => item.sys_id || 'all'}
            contentContainerStyle={styles.categoryList}
            initialNumToRender={5}
            maxToRenderPerBatch={5}
            windowSize={5}
          />
        </View>
      )}

      {isItemsLoading ? (
        <ActivityIndicator style={{ marginTop: 48 }} color={theme.colors.primary} />
      ) : (
        <FlatList
          data={filteredItems}
          renderItem={renderItem}
          keyExtractor={item => item.sys_id}
          contentContainerStyle={styles.itemList}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8ECEF', // Light Rose background
  },
  header: {
    padding: 16,
    paddingBottom: 24,
  },
  searchBar: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
  },
  categoriesContainer: {
    marginTop: -20,
    marginBottom: 16,
  },
  categoryList: {
    paddingHorizontal: 16,
  },
  categoryCard: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginRight: 12,
    padding: 8,
  },
  itemList: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  itemContent: {
    flex: 1,
  },
});
