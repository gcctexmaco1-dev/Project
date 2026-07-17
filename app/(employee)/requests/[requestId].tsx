import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, useTheme, Surface, ActivityIndicator, Divider } from 'react-native-paper';
import { useLocalSearchParams } from 'expo-router';
import { useIncident } from '@/src/features/incidents/hooks/useIncidents';
import { semanticColors } from '@/src/theme/colors';

export default function RequestDetailScreen() {
  const { requestId } = useLocalSearchParams<{ requestId: string }>();
  const { data: incident, isLoading } = useIncident(requestId);
  const theme = useTheme();

  if (isLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  if (!incident) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <Text>Request not found.</Text>
      </View>
    );
  }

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

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>{incident.number}</Text>
        <Text variant="bodyLarge" style={{ color: 'rgba(255,255,255,0.8)' }}>Created on {new Date(incident.opened_at).toLocaleDateString()}</Text>
      </View>

      <View style={styles.content}>
        <Surface style={styles.card} elevation={1}>
          <View style={styles.cardHeader}>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(incident.incident_state) + '20' }]}>
              <Text style={{ color: getStatusColor(incident.incident_state), fontWeight: 'bold' }}>
                {incident.incident_state}
              </Text>
            </View>
            <Text style={{ color: theme.colors.onSurfaceVariant }}>Priority: {incident.priority}</Text>
          </View>
          
          <Text variant="titleLarge" style={styles.title}>{incident.short_description}</Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>{incident.description}</Text>
        </Surface>

        <Text variant="titleMedium" style={styles.sectionTitle}>Details</Text>
        <Surface style={styles.card} elevation={1}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Category</Text>
            <Text style={styles.detailValue}>{incident.category}</Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Assigned To</Text>
            <Text style={styles.detailValue}>{incident.assigned_to?.name || 'Unassigned'}</Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Assignment Group</Text>
            <Text style={styles.detailValue}>{incident.assignment_group?.name || 'Unassigned'}</Text>
          </View>
        </Surface>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 24,
    paddingTop: 48,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  content: {
    padding: 16,
    paddingBottom: 48,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'white',
    marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
    marginLeft: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  detailLabel: {
    color: '#6B7280',
  },
  detailValue: {
    fontWeight: '500',
  },
  divider: {
    backgroundColor: '#F3F4F6',
  },
});
