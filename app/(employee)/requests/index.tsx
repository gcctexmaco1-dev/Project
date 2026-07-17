import React, { useCallback, useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Text, useTheme, Surface, ActivityIndicator, Chip, FAB } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useIncidents } from '@/src/features/incidents/hooks/useIncidents';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Incident } from '@/src/features/incidents/types';
import { semanticColors } from '@/src/theme/colors';

export default function RequestsScreen() {
  const [filter, setFilter] = useState<'All' | 'Open' | 'Closed'>('All');
  const theme = useTheme();
  const router = useRouter();
  
  const { data: incidents, isLoading } = useIncidents();

  const filteredIncidents = useMemo(() => incidents?.filter(incident => {
    if (filter === 'All') return true;
    if (filter === 'Open') return !['Resolved', 'Closed'].includes(incident.incident_state);
    if (filter === 'Closed') return ['Resolved', 'Closed'].includes(incident.incident_state);
    return true;
  }), [filter, incidents]);

  const getStatusColor = (state: string) => {
    switch (state) {
      case 'Resolved':
      case 'Closed':
        return semanticColors.resolved;
      case 'On Hold':
        return semanticColors.onHold;
      case 'New':
        return theme.colors.primary;
      default:
        return theme.colors.primary;
    }
  };

  const renderItem = useCallback(({ item }: { item: Incident }) => (
    <TouchableOpacity onPress={() => router.push(`/(employee)/requests/${item.sys_id}` as any)}>
      <Surface style={styles.card} elevation={1}>
        <View style={styles.cardHeader}>
          <Text variant="labelLarge" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>{item.number}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.incident_state) + '20' }]}>
            <Text style={{ color: getStatusColor(item.incident_state), fontSize: 12, fontWeight: 'bold' }}>
              {item.incident_state}
            </Text>
          </View>
        </View>
        <Text variant="titleMedium" style={styles.title} numberOfLines={2}>{item.short_description}</Text>
        <View style={styles.cardFooter}>
          <MaterialCommunityIcons name="clock-outline" size={16} color={theme.colors.onSurfaceVariant} />
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 4 }}>
            Updated: {new Date(item.sys_updated_on).toLocaleDateString()}
          </Text>
        </View>
      </Surface>
    </TouchableOpacity>
  ), [router, theme.colors]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold' }}>My Requests</Text>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {(['All', 'Open', 'Closed'] as const).map(f => (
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

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color="white"
        onPress={() => router.push('/(employee)/requests/create' as any)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 48,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  chip: {
    marginRight: 8,
    backgroundColor: 'white',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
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
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  title: {
    fontWeight: '600',
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
