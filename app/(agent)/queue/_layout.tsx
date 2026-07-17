import { Stack } from 'expo-router';

export default function QueueLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="[incidentId]" />
    </Stack>
  );
}
