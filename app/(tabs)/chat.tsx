import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../../constants/theme';

export default function ChatScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>
          Messages
        </Text>
      </View>

      <View style={styles.emptyState}>
        <MaterialCommunityIcons
          name="message-text-outline"
          size={64}
          color={theme.colors.onSurface}
        />
        <Text variant="titleMedium" style={styles.emptyText}>
          No messages yet
        </Text>
        <Text variant="bodyMedium" style={styles.emptySubtext}>
          Chat feature coming soon
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontFamily: 'Inter-Bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  emptyText: {
    fontFamily: 'Inter-SemiBold',
    marginTop: spacing.lg,
    color: theme.colors.onSurface,
  },
  emptySubtext: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
