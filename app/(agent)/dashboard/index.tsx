import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, useTheme, Surface, Avatar } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/src/store/authStore';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { semanticColors } from '@/src/theme/colors';

export default function AgentDashboard() {
  const { user } = useAuthStore();
  const theme = useTheme();
  const router = useRouter();

  const QUICK_METRICS = [
    { label: 'Unassigned', value: 5, color: semanticColors.error, icon: 'alert-circle-outline' },
    { label: 'My Open', value: 12, color: theme.colors.primary, icon: 'ticket-account' },
    { label: 'Breached SLA', value: 2, color: semanticColors.error, icon: 'clock-alert-outline' },
    { label: 'Resolved Today', value: 8, color: semanticColors.success, icon: 'check-circle-outline' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.profileRow}>
          <View>
            <Text variant="titleMedium" style={{ color: 'rgba(255,255,255,0.8)' }}>IT Service Desk</Text>
            <Text variant="headlineMedium" style={{ color: 'white', fontWeight: 'bold' }}>{user?.name}</Text>
          </View>
          <Avatar.Text size={56} label={user?.name?.[0] || 'A'} color={theme.colors.primary} style={{ backgroundColor: 'white' }} />
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Overview</Text>
        <View style={styles.metricsGrid}>
          {QUICK_METRICS.map((metric, index) => (
            <Surface key={index} style={styles.metricCard} elevation={1}>
              <View style={styles.metricHeader}>
                <MaterialCommunityIcons name={metric.icon as any} size={24} color={metric.color} />
                <Text variant="headlineMedium" style={{ color: metric.color, fontWeight: 'bold' }}>{metric.value}</Text>
              </View>
              <Text variant="labelMedium" style={{ color: '#6B7280', marginTop: 8 }}>{metric.label}</Text>
            </Surface>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Queues</Text>
        <Surface style={styles.queueCard} elevation={1}>
          <TouchableOpacity style={styles.queueItem} onPress={() => router.push('/(agent)/queue' as any)}>
            <View style={styles.queueItemLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.colors.primaryContainer }]}>
                <MaterialCommunityIcons name="format-list-bulleted" size={24} color={theme.colors.primary} />
              </View>
              <Text variant="titleMedium" style={{ marginLeft: 16 }}>My Work</Text>
            </View>
            <View style={styles.queueItemRight}>
              <Text style={{ fontWeight: 'bold', color: theme.colors.primary }}>12</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#6B7280" />
            </View>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.queueItem} onPress={() => router.push('/(agent)/queue' as any)}>
            <View style={styles.queueItemLeft}>
              <View style={[styles.iconBox, { backgroundColor: theme.colors.secondaryContainer }]}>
                <MaterialCommunityIcons name="account-group" size={24} color={theme.colors.secondary} />
              </View>
              <Text variant="titleMedium" style={{ marginLeft: 16 }}>Unassigned</Text>
            </View>
            <View style={styles.queueItemRight}>
              <Text style={{ fontWeight: 'bold', color: semanticColors.error }}>5</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#6B7280" />
            </View>
          </TouchableOpacity>
        </Surface>
      </View>
    </ScrollView>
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
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  section: { padding: 24, paddingBottom: 0 },
  sectionTitle: { fontWeight: 'bold', marginBottom: 16, color: '#1A1D26' },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    width: '48%',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  queueCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
  },
  queueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  queueItemLeft: { flexDirection: 'row', alignItems: 'center' },
  queueItemRight: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginHorizontal: 16 },
});
