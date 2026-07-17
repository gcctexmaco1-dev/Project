import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, useTheme, Surface, IconButton } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { Button } from '@/src/components/ui/Button';
import { semanticColors } from '@/src/theme/colors';

type ApprovalState = 'requested' | 'approved' | 'rejected';

interface Approval {
  sys_id: string;
  document_id: string; // the thing being approved
  short_description: string;
  state: ApprovalState;
  created_at: string;
  requester: string;
}

const MOCK_APPROVALS: Approval[] = [
  { sys_id: 'app_1', document_id: 'REQ001234', short_description: 'Adobe Creative Cloud License', state: 'requested', created_at: '2026-07-15T10:00:00Z', requester: 'Jane Smith' },
  { sys_id: 'app_2', document_id: 'REQ001235', short_description: 'MacBook Pro 16"', state: 'requested', created_at: '2026-07-14T14:30:00Z', requester: 'Mike Johnson' },
  { sys_id: 'app_3', document_id: 'CHG000999', short_description: 'Deploy new DB schema to production', state: 'approved', created_at: '2026-07-10T09:00:00Z', requester: 'System Admin' },
];

export default function ApprovalsScreen() {
  const [approvals, setApprovals] = useState(MOCK_APPROVALS);
  const theme = useTheme();
  const router = useRouter();

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    setApprovals(prev => prev.map(app => app.sys_id === id ? { ...app, state: action } : app));
  };

  const renderItem = ({ item }: { item: Approval }) => (
    <Surface style={styles.card} elevation={1}>
      <View style={styles.cardHeader}>
        <Text variant="labelLarge" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>{item.document_id}</Text>
        <Text variant="bodySmall" style={{ color: '#6B7280' }}>{new Date(item.created_at).toLocaleDateString()}</Text>
      </View>
      
      <Text variant="titleMedium" style={styles.title}>{item.short_description}</Text>
      <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>Requested by: {item.requester}</Text>

      {item.state === 'requested' ? (
        <View style={styles.actionRow}>
          <Button 
            mode="outlined" 
            onPress={() => handleAction(item.sys_id, 'rejected')} 
            style={[styles.button, { borderColor: semanticColors.error }]}
            textColor={semanticColors.error}
          >
            Reject
          </Button>
          <Button 
            mode="contained" 
            onPress={() => handleAction(item.sys_id, 'approved')} 
            style={[styles.button, { backgroundColor: semanticColors.success }]}
          >
            Approve
          </Button>
        </View>
      ) : (
        <View style={[styles.statusBadge, { backgroundColor: item.state === 'approved' ? semanticColors.success + '20' : semanticColors.error + '20' }]}>
          <Text style={{ color: item.state === 'approved' ? semanticColors.success : semanticColors.error, fontWeight: 'bold', textAlign: 'center' }}>
            {item.state.toUpperCase()}
          </Text>
        </View>
      )}
    </Surface>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <IconButton icon="arrow-left" iconColor="white" onPress={() => router.back()} style={styles.backButton} />
        <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>My Approvals</Text>
      </View>

      <FlatList
        data={approvals}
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
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: 'white',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: { fontWeight: 'bold', marginBottom: 4 },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  button: { flex: 1 },
  statusBadge: {
    padding: 8,
    borderRadius: 8,
    marginTop: 8,
  },
});
