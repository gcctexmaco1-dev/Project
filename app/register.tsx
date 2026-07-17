import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, Surface, useTheme, SegmentedButtons } from 'react-native-paper';
import { Button } from '@/src/components/ui/Button';
import { useAuthStore, UserRole } from '@/src/store/authStore';
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('employee');
  const [isRegistering, setIsRegistering] = useState(false);
  const { register } = useAuthStore();
  const router = useRouter();
  const theme = useTheme();

  const handleRegister = async () => {
    setIsRegistering(true);
    try {
      // Prepare user data (name can be derived from username or email)
      const userData = {
        name: username || email.split('@')[0],
        email,
        role,
      };
      await register(userData, password);
      // Registration successful; auth state updated in store.
      // Navigation will be handled by auth state change in _layout.tsx
    } catch (error) {
      console.error('Registration failed:', error);
      // Optionally show error to user
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        {/* Placeholder for Logo */}
        <View style={[styles.logoPlaceholder, { backgroundColor: theme.colors.primary }]}>
          <Text style={{ color: 'white', fontSize: 32, fontWeight: 'bold' }}>I</Text>
        </View>
        <Text variant="headlineLarge" style={[styles.title, { color: theme.colors.primary }]}>
          Invariz
        </Text>
        <Text variant="titleMedium" style={styles.subtitle}>Unified Workspace</Text>
      </View>

      <Surface style={styles.formContainer} elevation={2}>
        <SegmentedButtons
          value={role}
          onValueChange={(val) => setRole(val as UserRole)}
          buttons={[
            { value: 'employee', label: 'Employee' },
            { value: 'agent', label: 'Agent' },
          ]}
          style={styles.segmentedButtons}
        />

        <TextInput
          mode="outlined"
          label="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          style={styles.input}
          outlineColor={theme.colors.outline}
          activeOutlineColor={theme.colors.primary}
        />
        <TextInput
          mode="outlined"
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
          outlineColor={theme.colors.outline}
          activeOutlineColor={theme.colors.primary}
        />
        <TextInput
          mode="outlined"
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          outlineColor={theme.colors.outline}
          activeOutlineColor={theme.colors.primary}
        />

        <Button
          mode="contained"
          onPress={handleRegister}
          loading={isRegistering}
          disabled={isRegistering}
          style={styles.registerButton}
          fullWidth
        >
          Register
        </Button>

        {/* Link to login */}
        <Text style={styles.loginLink} onPress={() => router.replace('/login')}>
          Already have an account? Sign In
        </Text>
      </Surface>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#6B7280',
    marginTop: 4,
  },
  formContainer: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: 'white',
  },
  segmentedButtons: {
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  registerButton: {
    marginTop: 8,
  },
  loginLink: {
    marginTop: 20,
    color: '#0066CC',
    textAlign: 'center',
  },
});