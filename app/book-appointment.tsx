import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Avatar, Chip, Button, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../constants/theme';

// Mock doctor data
const mockDoctor = {
  id: 'd1',
  firstName: 'Sarah',
  lastName: 'Johnson',
  specialization: 'Cardiologist',
  yearsOfExperience: 12,
  rating: 4.9,
  totalPatients: 1200,
  consultationFee: 85,
};

const specialties = ['Cardiology', 'General', 'Neurology', 'Dental'];

const availableDates = [
  { day: '21', weekday: 'Mon', date: '2023-10-21' },
  { day: '22', weekday: 'Tue', date: '2023-10-22' },
  { day: '23', weekday: 'Wed', date: '2023-10-23' },
  { day: '24', weekday: 'Thu', date: '2023-10-24' },
  { day: '25', weekday: 'Fri', date: '2023-10-25' },
];

const timeSlots = {
  morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM'],
  afternoon: ['02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'],
};

export default function BookAppointmentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [selectedSpecialty, setSelectedSpecialty] = useState('Cardiology');
  const [selectedDate, setSelectedDate] = useState('2023-10-22');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');

  const handleConfirmBooking = () => {
    // TODO: Implement booking logic with API
    console.log('Booking:', {
      doctorId: mockDoctor.id,
      date: selectedDate,
      time: selectedTime,
    });
    router.back();
  };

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
          Book Appointment
        </Text>
        <IconButton icon="magnify" size={24} onPress={() => {}} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Specialty Filter */}
        <View style={styles.section}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.specialtyScroll}
          >
            {specialties.map((specialty) => (
              <Chip
                key={specialty}
                selected={selectedSpecialty === specialty}
                onPress={() => setSelectedSpecialty(specialty)}
                style={styles.specialtyChip}
                mode={selectedSpecialty === specialty ? 'flat' : 'outlined'}
                selectedColor={theme.colors.primary}
              >
                {specialty}
              </Chip>
            ))}
          </ScrollView>
        </View>

        {/* Available Doctors */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Available Doctors
            </Text>
            <Text variant="bodyMedium" style={styles.seeAll}>
              See All
            </Text>
          </View>

          <Card style={styles.doctorCard}>
            <Card.Content style={styles.doctorCardContent}>
              <View style={styles.doctorHeader}>
                <Avatar.Image
                  size={80}
                  source={require('../assets/doctor-placeholder.png')}
                  style={styles.doctorAvatar}
                />
                <View style={styles.onlineIndicator} />
              </View>

              <Text variant="titleLarge" style={styles.doctorName}>
                Dr. {mockDoctor.firstName} {mockDoctor.lastName}
              </Text>
              <Text variant="bodyMedium" style={styles.doctorSpecialty}>
                {mockDoctor.specialization} • {mockDoctor.yearsOfExperience} years exp
              </Text>

              <View style={styles.doctorStats}>
                <View style={styles.statItem}>
                  <MaterialCommunityIcons
                    name="star"
                    size={20}
                    color="#FFB800"
                  />
                  <Text variant="bodyMedium" style={styles.statText}>
                    {mockDoctor.rating} ({mockDoctor.totalPatients} reviews)
                  </Text>
                </View>
              </View>

              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Text variant="titleMedium" style={styles.statValue}>
                    Patients
                  </Text>
                  <Text variant="bodyLarge" style={styles.statLabel}>
                    {mockDoctor.totalPatients}+
                  </Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text variant="titleMedium" style={styles.statValue}>
                    Exp
                  </Text>
                  <Text variant="bodyLarge" style={styles.statLabel}>
                    {mockDoctor.yearsOfExperience} yrs
                  </Text>
                </View>
              </View>

              <View style={styles.checkmark}>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={28}
                  color={theme.colors.primary}
                />
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Calendar */}
        <View style={styles.section}>
          <View style={styles.calendarHeader}>
            <Text variant="titleLarge" style={styles.monthTitle}>
              October 2023
            </Text>
            <View style={styles.calendarNav}>
              <IconButton
                icon="chevron-left"
                size={20}
                onPress={() => {}}
              />
              <IconButton
                icon="chevron-right"
                size={20}
                onPress={() => {}}
              />
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.datesScroll}
          >
            {availableDates.map((dateItem) => (
              <TouchableOpacity
                key={dateItem.date}
                style={[
                  styles.dateCard,
                  selectedDate === dateItem.date && styles.dateCardSelected,
                ]}
                onPress={() => setSelectedDate(dateItem.date)}
              >
                <Text
                  variant="bodySmall"
                  style={[
                    styles.weekday,
                    selectedDate === dateItem.date && styles.weekdaySelected,
                  ]}
                >
                  {dateItem.weekday}
                </Text>
                <Text
                  variant="headlineMedium"
                  style={[
                    styles.day,
                    selectedDate === dateItem.date && styles.daySelected,
                  ]}
                >
                  {dateItem.day}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Available Time */}
        <View style={styles.section}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Available Time
          </Text>

          <Text variant="bodyMedium" style={styles.timeSlotLabel}>
            MORNING
          </Text>
          <View style={styles.timeSlotsGrid}>
            {timeSlots.morning.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeSlot,
                  selectedTime === time && styles.timeSlotSelected,
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text
                  variant="bodyMedium"
                  style={[
                    styles.timeSlotText,
                    selectedTime === time && styles.timeSlotTextSelected,
                  ]}
                >
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text variant="bodyMedium" style={styles.timeSlotLabel}>
            AFTERNOON
          </Text>
          <View style={styles.timeSlotsGrid}>
            {timeSlots.afternoon.slice(0, 3).map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeSlot,
                  selectedTime === time && styles.timeSlotSelected,
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text
                  variant="bodyMedium"
                  style={[
                    styles.timeSlotText,
                    selectedTime === time && styles.timeSlotTextSelected,
                  ]}
                >
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Booking Summary */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text variant="titleMedium" style={styles.summaryLabel}>
              Total Cost
            </Text>
            <Text variant="headlineMedium" style={styles.summaryValue}>
              ${mockDoctor.consultationFee.toFixed(2)}
            </Text>
          </View>
          <View style={styles.appointmentSummary}>
            <Text variant="bodyMedium" style={styles.appointmentText}>
              Appointment
            </Text>
            <Text variant="bodyLarge" style={styles.appointmentDetails}>
              Tue 22 Oct, {selectedTime}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomButton}>
        <Button
          mode="contained"
          onPress={handleConfirmBooking}
          style={styles.confirmButton}
          contentStyle={styles.confirmButtonContent}
          labelStyle={styles.confirmButtonLabel}
        >
          Confirm Booking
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
  section: {
    marginTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  seeAll: {
    color: theme.colors.primary,
    fontFamily: 'Inter-Medium',
  },
  specialtyScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  specialtyChip: {
    borderRadius: 20,
  },
  doctorCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  doctorCardContent: {
    padding: spacing.lg,
    alignItems: 'center',
    position: 'relative',
  },
  doctorHeader: {
    position: 'relative',
    marginBottom: spacing.md,
  },
  doctorAvatar: {
    backgroundColor: theme.colors.outline,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: theme.colors.success,
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  doctorName: {
    fontFamily: 'Inter-Bold',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  doctorSpecialty: {
    fontFamily: 'Inter',
    color: theme.colors.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  doctorStats: {
    marginBottom: spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statText: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: spacing.md,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontFamily: 'Inter-Bold',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.outline,
  },
  checkmark: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  monthTitle: {
    fontFamily: 'Inter-Bold',
  },
  calendarNav: {
    flexDirection: 'row',
  },
  datesScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  dateCard: {
    width: 64,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.outline,
  },
  dateCardSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  weekday: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    marginBottom: spacing.xs,
  },
  weekdaySelected: {
    color: '#FFFFFF',
  },
  day: {
    fontFamily: 'Inter-Bold',
  },
  daySelected: {
    color: '#FFFFFF',
  },
  timeSlotLabel: {
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.onSurface,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  timeSlot: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 8,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.outline,
  },
  timeSlotSelected: {
    backgroundColor: `${theme.colors.primary}20`,
    borderColor: theme.colors.primary,
  },
  timeSlotText: {
    fontFamily: 'Inter-Medium',
    color: theme.colors.text,
  },
  timeSlotTextSelected: {
    color: theme.colors.primary,
  },
  summarySection: {
    margin: spacing.lg,
    padding: spacing.lg,
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  summaryLabel: {
    fontFamily: 'Inter-Medium',
  },
  summaryValue: {
    fontFamily: 'Inter-Bold',
  },
  appointmentSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appointmentText: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
  },
  appointmentDetails: {
    fontFamily: 'Inter-SemiBold',
  },
  bottomButton: {
    padding: spacing.lg,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.outline,
  },
  confirmButton: {
    borderRadius: 12,
  },
  confirmButtonContent: {
    paddingVertical: spacing.sm,
  },
  confirmButtonLabel: {
    fontSize: fontSize.md,
    fontFamily: 'Inter-SemiBold',
  },
});
