import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Avatar, Chip } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../constants/theme';
import { Appointment } from '../types';

interface AppointmentCardProps {
  appointment: Appointment;
  onPress?: () => void;
  showActions?: boolean;
  onCancel?: () => void;
  onReschedule?: () => void;
}

export function AppointmentCard({
  appointment,
  onPress,
  showActions = false,
  onCancel,
  onReschedule,
}: AppointmentCardProps) {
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
    <Card style={styles.card} onPress={onPress}>
      <Card.Content style={styles.content}>
        <View style={styles.header}>
          <Avatar.Image
            size={56}
            source={require('../assets/doctor-placeholder.png')}
          />
          <View style={styles.info}>
            <Text variant="titleMedium" style={styles.doctorName}>
              Dr. {appointment.doctor?.firstName} {appointment.doctor?.lastName}
            </Text>
            <Text variant="bodyMedium" style={styles.specialty}>
              {appointment.doctor?.specialization}
            </Text>
          </View>
          <Chip
            mode="flat"
            textStyle={[styles.statusText, { color: getStatusColor(appointment.status) }]}
            style={[
              styles.statusChip,
              { backgroundColor: `${getStatusColor(appointment.status)}20` },
            ]}
          >
            {appointment.status}
          </Chip>
        </View>

        <View style={styles.divider} />

        <View style={styles.details}>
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

        {showActions && appointment.status === 'scheduled' && (
          <View style={styles.actions}>
            <Chip
              icon="close"
              onPress={onCancel}
              mode="outlined"
              style={styles.actionChip}
              textStyle={styles.cancelText}
            >
              Cancel
            </Chip>
            <Chip
              icon="calendar-edit"
              onPress={onReschedule}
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
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  info: {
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
  details: {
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
