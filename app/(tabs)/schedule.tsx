import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, SegmentedButtons, Card, Avatar, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../../constants/theme';
import { Appointment } from '../../types';

// Mock appointments data
const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: 'p1',
    doctorId: 'd1',
    doctor: {
      id: 'd1',
      email: 'albert.flores@hospital.com',
      firstName: 'Albert',
      lastName: 'Flores',
      role: 'doctor',
      specialization: 'Cardiologist',
      yearsOfExperience: 15,
      available: true,
      createdAt: new Date(),
    },
    date: new Date('2023-10-12'),
    time: '11:00 AM',
    duration: 60,
    status: 'scheduled',
    cost: 85,
    createdAt: new Date(),
  },
  {
    id: '2',
    patientId: 'p1',
    doctorId: 'd2',
    doctor: {
      id: 'd2',
      email: 'sarah.chen@hospital.com',
      firstName: 'Sarah',
      lastName: 'Chen',
      role: 'doctor',
      specialization: 'General Physician',
      yearsOfExperience: 8,
      available: true,
      createdAt: new Date(),
    },
    date: new Date('2023-10-15'),
    time: '2:00 PM',
    duration: 30,
    status: 'scheduled',
    cost: 60,
    createdAt: new Date(),
  },
];

const mockPastAppointments: Appointment[] = [
  {
    id: '3',
    patientId: 'p1',
    doctorId: 'd3',
    doctor: {
      id: 'd3',
      email: 'michael.wong@hospital.com',
      firstName: 'Michael',
      lastName: 'Wong',
      role: 'doctor',
      specialization: 'Dentist',
      yearsOfExperience: 12,
      available: true,
      createdAt: new Date(),
    },
    date: new Date('2023-09-28'),
    time: '10:00 AM',
    duration: 45,
    status: 'completed',
    cost: 75,
    createdAt: new Date(),
  },
];

export default function ScheduleScreen() {
  const [selectedTab, setSelectedTab] = useState('upcoming');

  const appointments = selectedTab === 'upcoming' ? mockAppointments : mockPastAppointments;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return theme.colors.primary;
      case 'completed':
        return theme.colors.success;
      case 'cancelled':
        return theme.colors.error;
      default:
        return theme.colors.onSurface;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>
          My Appointments
        </Text>
      </View>

      <View style={styles.tabContainer}>
        <SegmentedButtons
          value={selectedTab}
          onValueChange={setSelectedTab}
          buttons={[
            {
              value: 'upcoming',
              label: 'Upcoming',
              style: styles.tabButton,
            },
            {
              value: 'past',
              label: 'Past',
              style: styles.tabButton,
            },
          ]}
          style={styles.segmentedButton}
        />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {appointments.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="calendar-blank"
              size={64}
              color={theme.colors.onSurface}
            />
            <Text variant="titleMedium" style={styles.emptyText}>
              No {selectedTab} appointments
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              Book an appointment to see it here
            </Text>
          </View>
        ) : (
          <View style={styles.appointmentsList}>
            {appointments.map((appointment) => (
              <Card key={appointment.id} style={styles.appointmentCard}>
                <Card.Content style={styles.cardContent}>
                  <View style={styles.appointmentHeader}>
                    <Avatar.Image
                      size={56}
                      source={require('../../assets/doctor-placeholder.png')}
                    />
                    <View style={styles.appointmentInfo}>
                      <Text variant="titleMedium" style={styles.doctorName}>
                        Dr. {appointment.doctor?.firstName}{' '}
                        {appointment.doctor?.lastName}
                      </Text>
                      <Text variant="bodyMedium" style={styles.specialty}>
                        {appointment.doctor?.specialization}
                      </Text>
                    </View>
                    <Chip
                      mode="flat"
                      textStyle={[
                        styles.statusText,
                        { color: getStatusColor(appointment.status) },
                      ]}
                      style={[
                        styles.statusChip,
                        { backgroundColor: `${getStatusColor(appointment.status)}20` },
                      ]}
                    >
                      {appointment.status}
                    </Chip>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.appointmentDetails}>
                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons
                        name="calendar"
                        size={20}
                        color={theme.colors.onSurface}
                      />
                      <Text variant="bodyMedium" style={styles.detailText}>
                        {formatDate(appointment.date)}
                      </Text>
                    </View>
                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons
                        name="clock-outline"
                        size={20}
                        color={theme.colors.onSurface}
                      />
                      <Text variant="bodyMedium" style={styles.detailText}>
                        {appointment.time}
                      </Text>
                    </View>
                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons
                        name="currency-usd"
                        size={20}
                        color={theme.colors.onSurface}
                      />
                      <Text variant="bodyMedium" style={styles.detailText}>
                        ${appointment.cost.toFixed(2)}
                      </Text>
                    </View>
                  </View>

                  {appointment.status === 'scheduled' && (
                    <View style={styles.actions}>
                      <Chip
                        icon="close"
                        onPress={() => {}}
                        mode="outlined"
                        style={styles.actionChip}
                        textStyle={styles.cancelText}
                      >
                        Cancel
                      </Chip>
                      <Chip
                        icon="calendar-edit"
                        onPress={() => {}}
                        mode="flat"
                        style={[styles.actionChip, styles.rescheduleChip]}
                        textStyle={styles.rescheduleText}
                      >
                        Reschedule
                      </Chip>
                    </View>
                  )}
                </Card.Content>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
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
  tabContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  segmentedButton: {
    backgroundColor: theme.colors.surface,
  },
  tabButton: {
    borderRadius: 8,
  },
  scrollView: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl * 2,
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
  },
  appointmentsList: {
    padding: spacing.lg,
  },
  appointmentCard: {
    marginBottom: spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
  },
  cardContent: {
    padding: spacing.lg,
  },
  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  appointmentInfo: {
    flex: 1,
  },
  doctorName: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  specialty: {
    color: theme.colors.onSurface,
    fontFamily: 'Inter',
  },
  statusChip: {
    height: 28,
  },
  statusText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: fontSize.xs,
    textTransform: 'capitalize',
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.outline,
    marginVertical: spacing.md,
  },
  appointmentDetails: {
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  detailText: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  actionChip: {
    flex: 1,
  },
  rescheduleChip: {
    backgroundColor: theme.colors.primary,
  },
  cancelText: {
    color: theme.colors.error,
    fontFamily: 'Inter-Medium',
  },
  rescheduleText: {
    color: '#FFFFFF',
    fontFamily: 'Inter-Medium',
  },
});
