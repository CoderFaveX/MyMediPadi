import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Button, IconButton, Chip, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../constants/theme';

// Mock doctor data - will be fetched from API using the id parameter
const mockDoctor = {
  id: 'd1',
  firstName: 'Sarah',
  lastName: 'Johnson',
  email: 'sarah.johnson@hospital.com',
  specialization: 'Cardiologist',
  hospital: 'City General Hospital',
  yearsOfExperience: 12,
  rating: 4.9,
  totalPatients: 1200,
  consultationFee: 85,
  about: 'Dr. Sarah Johnson is a board-certified cardiologist with over 12 years of experience in treating cardiovascular diseases. She specializes in preventive cardiology and heart failure management.',
  education: [
    'MD - Harvard Medical School',
    'Residency - Johns Hopkins Hospital',
    'Fellowship - Cleveland Clinic',
  ],
  languages: ['English', 'Spanish'],
  workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  workingHours: '9:00 AM - 5:00 PM',
};

export default function DoctorDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const doctorId = params.id as string;

  // TODO: Fetch doctor data using doctorId
  // const doctor = await doctorService.getDoctorById(doctorId);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          size={24}
          onPress={() => router.back()}
        />
        <Text variant="titleLarge" style={styles.headerTitle}>
          Doctor Profile
        </Text>
        <IconButton
          icon="heart-outline"
          size={24}
          onPress={() => {}}
        />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Doctor Card */}
        <View style={styles.doctorCard}>
          <Image
            source={require('../assets/doctor-placeholder.png')}
            style={styles.doctorImage}
          />
          
          <Text variant="headlineSmall" style={styles.doctorName}>
            Dr. {mockDoctor.firstName} {mockDoctor.lastName}
          </Text>
          
          <Text variant="titleMedium" style={styles.specialization}>
            {mockDoctor.specialization}
          </Text>

          <Text variant="bodyMedium" style={styles.hospital}>
            {mockDoctor.hospital}
          </Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <MaterialCommunityIcons
                  name="account-group"
                  size={24}
                  color={theme.colors.primary}
                />
              </View>
              <Text variant="titleMedium" style={styles.statValue}>
                {mockDoctor.totalPatients}+
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Patients
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <MaterialCommunityIcons
                  name="briefcase"
                  size={24}
                  color={theme.colors.primary}
                />
              </View>
              <Text variant="titleMedium" style={styles.statValue}>
                {mockDoctor.yearsOfExperience}+
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Years Exp.
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View style={styles.statIcon}>
                <MaterialCommunityIcons
                  name="star"
                  size={24}
                  color="#FFB800"
                />
              </View>
              <Text variant="titleMedium" style={styles.statValue}>
                {mockDoctor.rating}
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Rating
              </Text>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            About
          </Text>
          <Text variant="bodyMedium" style={styles.aboutText}>
            {mockDoctor.about}
          </Text>
        </View>

        <Divider style={styles.divider} />

        {/* Education Section */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Education
          </Text>
          {mockDoctor.education.map((edu, index) => (
            <View key={index} style={styles.listItem}>
              <MaterialCommunityIcons
                name="school"
                size={20}
                color={theme.colors.primary}
              />
              <Text variant="bodyMedium" style={styles.listItemText}>
                {edu}
              </Text>
            </View>
          ))}
        </View>

        <Divider style={styles.divider} />

        {/* Working Hours */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Working Hours
          </Text>
          <View style={styles.listItem}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={20}
              color={theme.colors.primary}
            />
            <Text variant="bodyMedium" style={styles.listItemText}>
              {mockDoctor.workingHours}
            </Text>
          </View>
          <View style={styles.workingDays}>
            {mockDoctor.workingDays.map((day) => (
              <Chip key={day} mode="outlined" style={styles.dayChip}>
                {day.slice(0, 3)}
              </Chip>
            ))}
          </View>
        </View>

        <Divider style={styles.divider} />

        {/* Languages */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Languages
          </Text>
          <View style={styles.languagesContainer}>
            {mockDoctor.languages.map((language) => (
              <Chip key={language} mode="flat" style={styles.languageChip}>
                {language}
              </Chip>
            ))}
          </View>
        </View>

        {/* Consultation Fee */}
        <View style={[styles.section, styles.feeSection]}>
          <View style={styles.feeContent}>
            <View>
              <Text variant="bodyMedium" style={styles.feeLabel}>
                Consultation Fee
              </Text>
              <Text variant="headlineMedium" style={styles.feeAmount}>
                ${mockDoctor.consultationFee}.00
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButton}>
        <Button
          mode="contained"
          onPress={() => router.push('/book-appointment')}
          style={styles.bookButton}
          contentStyle={styles.bookButtonContent}
          labelStyle={styles.bookButtonLabel}
        >
          Book Appointment
        </Button>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    backgroundColor: theme.colors.surface,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
  },
  scrollView: {
    flex: 1,
  },
  doctorCard: {
    backgroundColor: theme.colors.surface,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  doctorImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: spacing.md,
  },
  doctorName: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  specialization: {
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.primary,
    marginBottom: spacing.xs,
  },
  hospital: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    marginBottom: spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.outline,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
  },
  statDivider: {
    width: 1,
    height: 60,
    backgroundColor: theme.colors.outline,
  },
  section: {
    backgroundColor: theme.colors.surface,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.md,
  },
  aboutText: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    lineHeight: 24,
  },
  divider: {
    height: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  listItemText: {
    fontFamily: 'Inter',
    flex: 1,
  },
  workingDays: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  dayChip: {
    borderRadius: 8,
  },
  languagesContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  languageChip: {
    backgroundColor: `${theme.colors.primary}20`,
  },
  feeSection: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: 12,
    marginHorizontal: spacing.lg,
  },
  feeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feeLabel: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    marginBottom: spacing.xs,
  },
  feeAmount: {
    fontFamily: 'Inter-Bold',
    color: theme.colors.primary,
  },
  bottomButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.outline,
  },
  bookButton: {
    borderRadius: 12,
  },
  bookButtonContent: {
    paddingVertical: spacing.sm,
  },
  bookButtonLabel: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
  },
});
