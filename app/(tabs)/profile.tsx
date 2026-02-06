import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Avatar, List, Divider, Button } from 'react-native-paper';
import { useUser, useAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../../constants/theme';

export default function ProfileScreen() {
  const { user } = useUser();
  const { signOut } = useAuth();
  const router = useRouter();

  const firstName = user?.firstName || 'John';
  const lastName = user?.lastName || 'Doe';
  const email = user?.primaryEmailAddress?.emailAddress || 'user@example.com';

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/sign-in');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Avatar.Text
            size={80}
            label={`${firstName[0]}${lastName[0]}`}
            style={styles.avatar}
          />
          <Text variant="headlineSmall" style={styles.name}>
            {firstName} {lastName}
          </Text>
          <Text variant="bodyLarge" style={styles.email}>
            {email}
          </Text>
          <Button
            mode="outlined"
            onPress={() => {}}
            style={styles.editButton}
            labelStyle={styles.editButtonLabel}
          >
            Edit Profile
          </Button>
        </View>

        <Divider style={styles.divider} />

        {/* Account Settings */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Account
          </Text>
          
          <List.Item
            title="Personal Information"
            description="Update your details"
            left={(props) => (
              <List.Icon {...props} icon="account-circle-outline" />
            )}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
            titleStyle={styles.listItemTitle}
            descriptionStyle={styles.listItemDescription}
          />

          <List.Item
            title="Medical Records"
            description="View your health records"
            left={(props) => <List.Icon {...props} icon="file-document-outline" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => router.push('/medical-records')}
            style={styles.listItem}
            titleStyle={styles.listItemTitle}
            descriptionStyle={styles.listItemDescription}
          />

          <List.Item
            title="Notifications"
            description="Manage notification preferences"
            left={(props) => <List.Icon {...props} icon="bell-outline" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
            titleStyle={styles.listItemTitle}
            descriptionStyle={styles.listItemDescription}
          />
        </View>

        <Divider style={styles.divider} />

        {/* Support */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Support
          </Text>
          
          <List.Item
            title="Help Center"
            description="Get help and support"
            left={(props) => <List.Icon {...props} icon="help-circle-outline" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
            titleStyle={styles.listItemTitle}
            descriptionStyle={styles.listItemDescription}
          />

          <List.Item
            title="Privacy Policy"
            description="Read our privacy policy"
            left={(props) => <List.Icon {...props} icon="shield-outline" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
            titleStyle={styles.listItemTitle}
            descriptionStyle={styles.listItemDescription}
          />

          <List.Item
            title="Terms of Service"
            description="Read our terms"
            left={(props) => <List.Icon {...props} icon="file-document-outline" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
            style={styles.listItem}
            titleStyle={styles.listItemTitle}
            descriptionStyle={styles.listItemDescription}
          />
        </View>

        <Divider style={styles.divider} />

        {/* Sign Out */}
        <View style={styles.section}>
          <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
            <MaterialCommunityIcons
              name="logout"
              size={24}
              color={theme.colors.error}
            />
            <Text variant="titleMedium" style={styles.signOutText}>
              Sign Out
            </Text>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <Text variant="bodySmall" style={styles.version}>
          Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: theme.colors.surface,
  },
  avatar: {
    backgroundColor: theme.colors.primary,
    marginBottom: spacing.md,
  },
  name: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  email: {
    color: theme.colors.onSurface,
    fontFamily: 'Inter',
    marginBottom: spacing.lg,
  },
  editButton: {
    borderRadius: 8,
    borderColor: theme.colors.primary,
  },
  editButtonLabel: {
    fontFamily: 'Inter-SemiBold',
  },
  divider: {
    marginVertical: spacing.md,
  },
  section: {
    backgroundColor: theme.colors.surface,
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  listItem: {
    paddingHorizontal: spacing.lg,
  },
  listItemTitle: {
    fontFamily: 'Inter-Medium',
  },
  listItemDescription: {
    fontFamily: 'Inter',
    fontSize: fontSize.sm,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  signOutText: {
    color: theme.colors.error,
    fontFamily: 'Inter-SemiBold',
  },
  version: {
    textAlign: 'center',
    color: theme.colors.onSurface,
    fontFamily: 'Inter',
    padding: spacing.lg,
  },
});
