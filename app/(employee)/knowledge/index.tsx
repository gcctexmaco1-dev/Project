import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, useTheme, Surface, Searchbar, IconButton } from 'react-native-paper';
import { useRouter } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

interface KBArticle {
  sys_id: string;
  number: string;
  short_description: string;
  author: string;
  views: number;
}

const MOCK_ARTICLES: KBArticle[] = [
  { sys_id: 'kb1', number: 'KB0001001', short_description: 'How to set up the corporate VPN on Mac', author: 'IT Support', views: 1240 },
  { sys_id: 'kb2', number: 'KB0001002', short_description: 'Resetting your Okta password', author: 'Security Team', views: 890 },
  { sys_id: 'kb3', number: 'KB0001003', short_description: 'Requesting a software license', author: 'Procurement', views: 450 },
];

export default function KnowledgeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const theme = useTheme();
  const router = useRouter();

  const filteredArticles = MOCK_ARTICLES.filter(a => a.short_description.toLowerCase().includes(searchQuery.toLowerCase()));

  const renderItem = ({ item }: { item: KBArticle }) => (
    <TouchableOpacity onPress={() => {}}>
      <Surface style={styles.card} elevation={1}>
        <View style={styles.cardHeader}>
          <Text variant="labelMedium" style={{ color: theme.colors.primary }}>{item.number}</Text>
          <View style={styles.viewCount}>
            <MaterialCommunityIcons name="eye-outline" size={14} color="#6B7280" />
            <Text variant="bodySmall" style={{ color: '#6B7280', marginLeft: 4 }}>{item.views}</Text>
          </View>
        </View>
        <Text variant="titleMedium" style={styles.title}>{item.short_description}</Text>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>By {item.author}</Text>
      </Surface>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.headerTop}>
          <IconButton icon="arrow-left" iconColor="white" onPress={() => router.back()} style={styles.backButton} />
          <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>Knowledge Base</Text>
        </View>
        <Searchbar
          placeholder="Search articles..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
      </View>

      <FlatList
        data={filteredArticles}
        renderItem={renderItem}
        keyExtractor={item => item.sys_id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 16,
    paddingTop: 48,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: { margin: 0, marginRight: 8 },
  searchBar: { backgroundColor: 'white', borderRadius: 12 },
  list: { padding: 16, paddingBottom: 40 },
  card: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: 'white',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  viewCount: { flexDirection: 'row', alignItems: 'center' },
  title: { fontWeight: 'bold', marginBottom: 8 },
});
