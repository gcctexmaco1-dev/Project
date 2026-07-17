import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, useTheme, Surface, IconButton } from 'react-native-paper';
import { useRouter } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { semanticColors } from '@/src/theme/colors';

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Ticket Updated', message: 'INC001234 has been assigned to a technician.', timestamp: new Date().toISOString(), read: false, type: 'info' },
  { id: '2', title: 'Approval Required', message: 'You have a new request pending your approval.', timestamp: new Date(Date.now() - 3600000).toISOString(), read: false, type: 'warning' },
  { id: '3', title: 'Ticket Resolved', message: 'INC000999 has been resolved. Please confirm.', timestamp: new Date(Date.now() - 86400000).toISOString(), read: true, type: 'success' },
];

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const theme = useTheme();
  const router = useRouter();

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return { name: 'check-circle', color: semanticColors.success };
      case 'warning': return { name: 'alert-circle', color: semanticColors.warning };
      case 'error': return { name: 'close-circle', color: semanticColors.error };
      default: return { name: 'information', color: theme.colors.primary };
    }
  };

  const renderItem = ({ item }: { item: Notification }) => {
    const icon = getIcon(item.type);
    
    return (
      <TouchableOpacity onPress={() => markAsRead(item.id)}>
        <Surface style={[styles.card, !item.read && styles.unreadCard]} elevation={1}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name={icon.name as any} size={24} color={icon.color} />
          </View>
          <View style={styles.content}>
            <View style={styles.headerRow}>
              <Text variant="titleSmall" style={[styles.title, !item.read && styles.unreadText]}>{item.title}</Text>
              <Text variant="bodySmall" style={styles.timestamp}>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
            </View>
            <Text variant="bodyMedium" style={styles.message}>{item.message}</Text>
          </View>
          {!item.read && <View style={[styles.unreadDot, { backgroundColor: theme.colors.primary }]} />}
        </Surface>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <IconButton icon="arrow-left" iconColor="white" onPress={() => router.back()} style={styles.backButton} />
        <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>Notifications</Text>
      </View>

      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 48,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: { margin: 0, marginRight: 8 },
  list: { padding: 16, paddingBottom: 40 },
  card: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  unreadCard: {
    backgroundColor: '#F9FAFB',
  },
  iconContainer: {
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontWeight: '600',
  },
  unreadText: {
    fontWeight: 'bold',
  },
  timestamp: {
    color: '#6B7280',
  },
  message: {
    color: '#374151',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 12,
  },
});
