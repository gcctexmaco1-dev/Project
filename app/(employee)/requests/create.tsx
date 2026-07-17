import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, useTheme, Surface, IconButton } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useCreateIncident } from '@/src/features/incidents/hooks/useIncidents';
import { Button } from '@/src/components/ui/Button';
import { useUiStore } from '@/src/store/uiStore';

export default function CreateRequestScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Hardware');
  
  const theme = useTheme();
  const router = useRouter();
  const { showToast } = useUiStore();
  const createIncident = useCreateIncident();

  const handleSubmit = async () => {
    if (!title.trim()) {
      showToast('Please enter a brief description', 'error');
      return;
    }

    try {
      await createIncident.mutateAsync({
        short_description: title,
        description,
        category,
      });
      showToast('Request submitted successfully!', 'success');
      router.back();
    } catch (error) {
      showToast('Failed to submit request', 'error');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <IconButton icon="arrow-left" iconColor="white" onPress={() => router.back()} style={styles.backButton} />
        <Text variant="headlineSmall" style={{ color: 'white', fontWeight: 'bold' }}>Report an Issue</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Surface style={styles.formCard} elevation={1}>
          <Text variant="titleMedium" style={styles.label}>What is the issue?</Text>
          <TextInput
            mode="outlined"
            placeholder="E.g., Laptop won't turn on"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />

          <Text variant="titleMedium" style={styles.label}>Detailed Description</Text>
          <TextInput
            mode="outlined"
            placeholder="Please provide as much detail as possible..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            style={[styles.input, styles.textArea]}
          />

          <Text variant="titleMedium" style={styles.label}>Category</Text>
          <View style={styles.categoryRow}>
            {['Hardware', 'Software', 'Network'].map(cat => (
              <Button
                key={cat}
                mode={category === cat ? 'contained' : 'outlined'}
                onPress={() => setCategory(cat)}
                style={styles.categoryButton}
              >
                {cat}
              </Button>
            ))}
          </View>
        </Surface>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: 'white' }]}>
        <Button 
          mode="contained" 
          onPress={handleSubmit} 
          loading={createIncident.isPending}
          disabled={createIncident.isPending}
          fullWidth
        >
          Submit Request
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8ECEF', // Light Rose background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 48,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: {
    margin: 0,
    marginRight: 8,
  },
  content: {
    padding: 16,
  },
  formCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'white',
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
    color: '#1A1D26',
  },
  input: {
    backgroundColor: 'white',
    marginBottom: 24,
  },
  textArea: {
    height: 120,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    marginBottom: 8,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },
});
