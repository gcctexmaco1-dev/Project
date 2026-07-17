import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, Surface, useTheme, SegmentedButtons } from 'react-native-paper';
import { Button } from '@/src/components/ui/Button';
import { useAuthStore, UserRole } from '@/src/store/authStore';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState<UserRole>('employee');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { login } = useAuthStore();
  const router = useRouter();
  const theme = useTheme();

  const handleLogin = async () => {
    setIsLoggingIn(true);
    // Simulate API call
    setTimeout(async () => {
      await login({
        sys_id: 'user-123',
        name: 'John Doe',
        email: 'john.doe@invariz.com',
        role,
      }, 'mock-jwt-token-123');
      setIsLoggingIn(false);
    }, 1500);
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
        <Text variant="headlineLarge" style={[styles.title, { color: theme.colors.primary }]}>Invariz</Text>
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
          onPress={handleLogin}
          loading={isLoggingIn}
          disabled={isLoggingIn}
          style={styles.loginButton}
          fullWidth
        >
          Login
        </Button>

        {/* Link to register */}
        <View style={styles.loginLink}>
          <Text style={{ color: '#6B7280' }}>Don't have an account? </Text>
          <Text
            style={{ color: theme.colors.primary, fontWeight: '600' }}
            onPress={() => router.push('/register')}
          >
            Sign Up
          </Text>
        </View>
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
  loginButton: {
    marginTop: 8,
  },
  loginLink: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
});