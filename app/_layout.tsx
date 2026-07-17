import React, { useEffect } from 'react';
import '@/src/suppressWebWarnings';
import { Stack, useRouter, useSegments } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { theme } from '@/src/theme';
import { useAuthStore } from '@/src/store/authStore';
import { LoadingState } from '@/src/components/ui/LoadingState';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function RootLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const userRole = useAuthStore((state) => state.user?.role);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(employee)' || segments[0] === '(agent)';

    if (!isAuthenticated && inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace('/login');
    } else if (isAuthenticated && segments[0] !== '(employee)' && segments[0] !== '(agent)') {
      // Redirect to correct dashboard if authenticated and not already in a protected group
      if (userRole === 'agent') {
        router.replace('/(agent)/dashboard');
      } else {
        router.replace('/(employee)/home');
      }
    }
  }, [isAuthenticated, isLoading, segments, router, userRole]);

  if (isLoading) {
    return <LoadingState message="Starting Invariz..." />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={theme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="(employee)" />
          <Stack.Screen name="(agent)" />
        </Stack>
      </PaperProvider>
    </QueryClientProvider>
  );
}
