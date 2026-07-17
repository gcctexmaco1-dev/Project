import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Searchbar, Surface, useTheme, Avatar, IconButton } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/src/store/authStore';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { colors } from '@/src/theme/colors';

export default function EmployeeHome() {
  const { user } = useAuthStore();
  const theme = useTheme();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState('');

  const QUICK_ACTIONS = [
    { icon: 'alert-circle-outline', label: 'Report Issue', route: '/(employee)/requests/create' },
    { icon: 'cart-outline', label: 'Browse Catalog', route: '/(employee)/catalog' },
    { icon: 'book-open-outline', label: 'Search KB', route: '/(employee)/knowledge' },
    { icon: 'check-circle-outline', label: 'Approvals', route: '/(employee)/approvals' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header Profile Section */}
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.profileRow}>
          <View>
            <Text variant="titleMedium" style={styles.greetingText}>Good morning,</Text>
            <Text variant="headlineMedium" style={styles.nameText}>{user?.name}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <IconButton 
              icon="bell-outline" 
              iconColor="white" 
              size={24} 
              onPress={() => router.push('/(employee)/notifications' as any)} 
            />
            <Avatar.Text size={48} label={user?.name?.[0] || 'U'} color={theme.colors.primary} style={{ backgroundColor: 'white', marginLeft: 8 }} />
          </View>
        </View>

        <Searchbar
          placeholder="How can we help you?"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={styles.searchInput}
          iconColor={theme.colors.primary}
        />
      </View>

      {/* Quick Actions Grid */}
      <View style={styles.section}>
        <Text variant="titleMedium" style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.grid}>
          {QUICK_ACTIONS.map((action, index) => (
            <Surface key={index} style={styles.actionCard} elevation={1}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => router.push(action.route as any)}
              >
                <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryContainer }]}>
                  <MaterialCommunityIcons name={action.icon as any} size={28} color={theme.colors.primary} />
                </View>
                <Text variant="labelMedium" style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            </Surface>
          ))}
        </View>
      </View>

      {/* My Items Summary */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text variant="titleMedium" style={styles.sectionTitle}>My Active Items</Text>
          <TouchableOpacity onPress={() => router.push('/(employee)/requests' as any)}>
            <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>See All</Text>
          </TouchableOpacity>
        </View>

        <Surface style={styles.summaryCard} elevation={1}>
          <View style={styles.summaryItem}>
            <Text variant="headlineMedium" style={{ color: colors.warning }}>2</Text>
            <Text variant="labelLarge">Open Requests</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryItem}>
            <Text variant="headlineMedium" style={{ color: colors.success }}>1</Text>
            <Text variant="labelLarge">Pending Approvals</Text>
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
    marginBottom: 24,
  },
  greetingText: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  nameText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  searchBar: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    elevation: 2,
  },
  searchInput: {
    fontSize: 16,
  },
  section: {
    padding: 24,
    paddingBottom: 0,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1A1D26',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: '#ffffff',
  },
  actionButton: {
    padding: 16,
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionLabel: {
    textAlign: 'center',
    fontWeight: '600',
  },
  summaryCard: {
    flexDirection: 'row',
    borderRadius: 16,
    backgroundColor: '#ffffff',
    padding: 20,
    marginBottom: 24,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 16,
  },
});
