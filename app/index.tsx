import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LoadingState } from '@/src/components/ui/LoadingState';

export default function Index() {
  return (
    <View style={styles.container}>
      <LoadingState message="Starting Invariz..." fullScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
