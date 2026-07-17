import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, useTheme, Surface, ActivityIndicator, IconButton, TextInput, Divider } from 'react-native-paper';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useIncident } from '@/src/features/incidents/hooks/useIncidents';
import { Button } from '@/src/components/ui/Button';
import { semanticColors } from '@/src/theme/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useAuthStore } from '@/src/store/authStore';

export default function AgentIncidentDetail() {
  const { incidentId } = useLocalSearchParams<{ incidentId: string }>();
  const { data: incident, isLoading } = useIncident(incidentId);
  const theme = useTheme();
  const router = useRouter();
  const { user } = useAuthStore();
  
  const [workNote, setWorkNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [activities, setActivities] = useState([
    { id: '1', text: 'Caller updated description.', type: 'additional_comments', time: '1 hour ago', author: 'System' },
    { id: '2', text: 'Assigned to IT Support.', type: 'system', time: '2 hours ago', author: 'System' }
  ]);

  const handleAddNote = () => {
    if (!workNote.trim()) return;
    setIsAddingNote(true);
    setTimeout(() => {
      setActivities(prev => [{
        id: Date.now().toString(),
        text: workNote,
        type: 'work_notes',
        time: 'Just now',
        author: user?.name || 'Agent'
      }, ...prev]);
      setWorkNote('');
      setIsAddingNote(false);
    }, 500);
  };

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
        <Text>Ticket not found.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: theme.colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.headerTop}>
          <IconButton icon="arrow-left" iconColor="white" onPress={() => router.back()} style={{ margin: 0 }} />
          <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold', marginLeft: 8 }}>{incident.number}</Text>
        </View>
        <Text variant="bodyLarge" style={{ color: 'rgba(255,255,255,0.8)', marginLeft: 48 }}>{incident.caller_id.name}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* SLA Tracker */}
        <Surface style={styles.slaCard} elevation={1}>
          <View style={styles.slaHeader}>
            <Text style={{ fontWeight: 'bold', color: semanticColors.error }}>Resolution SLA</Text>
            <Text style={{ fontWeight: 'bold', color: semanticColors.error }}>2h 15m remaining</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '75%', backgroundColor: semanticColors.error }]} />
          </View>
        </Surface>

        <Surface style={styles.card} elevation={1}>
          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: theme.colors.primaryContainer }]}>
              <Text style={{ color: theme.colors.primary, fontWeight: 'bold', fontSize: 12 }}>{incident.incident_state}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: theme.colors.secondaryContainer }]}>
              <Text style={{ color: theme.colors.secondary, fontWeight: 'bold', fontSize: 12 }}>{incident.priority}</Text>
            </View>
          </View>
          
          <Text variant="titleLarge" style={styles.title}>{incident.short_description}</Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>{incident.description}</Text>
          
          <Divider style={styles.divider} />
          
          <View style={styles.detailGrid}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Assigned To</Text>
              <Text style={styles.detailValue}>{incident.assigned_to?.name || 'Unassigned'}</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Assignment Group</Text>
              <Text style={styles.detailValue}>{incident.assignment_group?.name || 'Unassigned'}</Text>
            </View>
          </View>
        </Surface>

        <Text variant="titleMedium" style={styles.sectionTitle}>Work Notes & Activity</Text>
        
        <Surface style={styles.workNoteCard} elevation={1}>
          <TextInput
            mode="outlined"
            placeholder="Type a work note (internal only)..."
            value={workNote}
            onChangeText={setWorkNote}
            multiline
            style={styles.workNoteInput}
          />
          <Button 
            mode="contained" 
            onPress={handleAddNote}
            loading={isAddingNote}
            disabled={!workNote.trim() || isAddingNote}
            style={{ marginTop: 8 }}
          >
            Post Work Note
          </Button>
        </Surface>

        <View style={styles.activityStream}>
          {activities.map((act) => (
            <View key={act.id} style={styles.activityItem}>
              <View style={[styles.activityIcon, { backgroundColor: act.type === 'work_notes' ? '#FEF3C7' : '#F3F4F6' }]}>
                <MaterialCommunityIcons 
                  name={act.type === 'work_notes' ? 'note-edit-outline' : 'message-text-outline'} 
                  size={20} 
                  color={act.type === 'work_notes' ? '#D97706' : '#6B7280'} 
                />
              </View>
              <View style={styles.activityContent}>
                <View style={styles.activityHeader}>
                  <Text style={{ fontWeight: 'bold' }}>{act.author}</Text>
                  <Text style={{ color: '#6B7280', fontSize: 12 }}>{act.time}</Text>
                </View>
                <Surface style={[styles.activityBubble, { backgroundColor: act.type === 'work_notes' ? '#FFFBEB' : '#F9FAFB' }]} elevation={0}>
                  <Text style={{ color: '#374151' }}>{act.text}</Text>
                </Surface>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    padding: 16,
    paddingTop: 48,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center' },
  content: { padding: 16, paddingBottom: 48 },
  slaCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F43F5E',
  },
  slaHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressBarBg: { height: 8, backgroundColor: '#F3F4F6', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%' },
  card: { padding: 20, borderRadius: 16, backgroundColor: 'white', marginBottom: 24 },
  badgeRow: { flexDirection: 'row', marginBottom: 12, gap: 8 },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  title: { fontWeight: 'bold', marginBottom: 8 },
  divider: { marginVertical: 16, backgroundColor: '#F3F4F6' },
  detailGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  detailItem: { width: '50%', marginBottom: 16 },
  detailLabel: { color: '#6B7280', marginBottom: 4 },
  detailValue: { fontWeight: '500' },
  sectionTitle: { fontWeight: 'bold', marginBottom: 12, marginLeft: 4 },
  workNoteCard: { padding: 16, borderRadius: 16, backgroundColor: 'white', marginBottom: 24 },
  workNoteInput: { backgroundColor: 'white', maxHeight: 100 },
  activityStream: { paddingLeft: 8 },
  activityItem: { flexDirection: 'row', marginBottom: 24 },
  activityIcon: {
    width: 36, height: 36, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12, zIndex: 2,
  },
  activityContent: { flex: 1 },
  activityHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  activityBubble: { padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB' },
});
