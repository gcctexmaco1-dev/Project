import React, { useCallback, useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Text, useTheme, Surface, ActivityIndicator, Chip } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useIncidents } from '@/src/features/incidents/hooks/useIncidents';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Incident } from '@/src/features/incidents/types';
import { semanticColors } from '@/src/theme/colors';

export default function AgentQueueScreen() {
  const [filter, setFilter] = useState<'My Work' | 'Unassigned' | 'All'>('My Work');
  const theme = useTheme();
  const router = useRouter();
  
  const { data: incidents, isLoading } = useIncidents();

  // Very basic mock filtering
  const filteredIncidents = useMemo(() => incidents?.filter(incident => {
    if (filter === 'Unassigned') return !incident.assigned_to;
    if (filter === 'My Work') return incident.assigned_to;
    return true;
  }), [filter, incidents]);

  const getPriorityColor = (priority: string) => {
    if (priority.includes('1')) return semanticColors.error;
    if (priority.includes('2')) return semanticColors.warning;
    return theme.colors.primary;
  };

  const renderItem = useCallback(({ item }: { item: Incident }) => (
    <TouchableOpacity onPress={() => router.push(`/(agent)/queue/${item.sys_id}` as any)}>
      <Surface style={styles.card} elevation={1}>
        <View style={styles.cardHeader}>
          <Text variant="labelLarge" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>{item.number}</Text>
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) + '20' }]}>
            <Text style={{ color: getPriorityColor(item.priority), fontSize: 12, fontWeight: 'bold' }}>
              {item.priority}
            </Text>
          </View>
        </View>
        
        <Text variant="titleMedium" style={styles.title} numberOfLines={2}>{item.short_description}</Text>
        
        <View style={styles.cardFooter}>
          <View style={styles.footerItem}>
            <MaterialCommunityIcons name="account-outline" size={16} color={theme.colors.onSurfaceVariant} />
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 4 }}>
              {item.caller_id.name}
            </Text>
          </View>
          <View style={styles.footerItem}>
            <MaterialCommunityIcons name="clock-outline" size={16} color={semanticColors.error} />
            <Text variant="bodySmall" style={{ color: semanticColors.error, marginLeft: 4, fontWeight: 'bold' }}>
              SLA: 2h left
            </Text>
          </View>
        </View>
      </Surface>
    </TouchableOpacity>
  ), [router, theme.colors]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>Ticket Queue</Text>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {(['My Work', 'Unassigned', 'All'] as const).map(f => (
            <Chip 
              key={f}
              selected={filter === f}
              onPress={() => setFilter(f)}
              style={[styles.chip, filter === f && { backgroundColor: theme.colors.primaryContainer }]}
              textStyle={filter === f ? { color: theme.colors.primary, fontWeight: 'bold' } : {}}
            >
              {f}
            </Chip>
          ))}
        </ScrollView>
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ flex: 1 }} color={theme.colors.primary} />
      ) : (
        <FlatList
          data={filteredIncidents}
          renderItem={renderItem}
          keyExtractor={item => item.sys_id}
          contentContainerStyle={styles.list}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 24,
    paddingTop: 48,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  filterContainer: { paddingHorizontal: 16, paddingVertical: 16 },
  chip: { marginRight: 8, backgroundColor: 'white' },
  list: { paddingHorizontal: 16, paddingBottom: 40 },
  card: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: 'white',
    borderLeftWidth: 4,
    borderLeftColor: '#F43F5E', // Example SLA indicator
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priorityBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  title: { fontWeight: '600', marginBottom: 12 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerItem: { flexDirection: 'row', alignItems: 'center' },
});
