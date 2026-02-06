import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Searchbar, Chip, Card, FAB, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../constants/theme';
import { MedicalRecord } from '../types';

// Mock data matching the UI design
const mockRecords: MedicalRecord[] = [
  {
    id: '1',
    patientId: 'p1',
    doctorId: 'd1',
    doctor: {
      id: 'd1',
      email: 'emily.chen@hospital.com',
      firstName: 'Emily',
      lastName: 'Chen',
      role: 'doctor',
      specialization: 'General Consultation',
      yearsOfExperience: 10,
      available: true,
      createdAt: new Date(),
    },
    type: 'consultation',
    title: 'Dr. Emily Chen',
    description: 'General Consultation',
    date: new Date('2023-10-24'),
    referenceNumber: '4829-AB',
  },
  {
    id: '2',
    patientId: 'p1',
    doctorId: 'd2',
    type: 'prescription',
    title: 'Pharmacy Order',
    date: new Date('2023-10-12'),
    prescription: {
      medication: 'Amoxicillin 500mg',
      dosage: '500mg',
      frequency: 'Twice daily',
      duration: '7 days',
      filled: true,
      filledDate: new Date('2023-10-12'),
    },
  },
  {
    id: '3',
    patientId: 'p1',
    doctorId: 'd3',
    type: 'lab_test',
    title: 'BioLabs Inc.',
    description: 'Blood Work Panel',
    date: new Date('2023-09-28'),
    labTest: {
      testName: 'Blood Work Panel',
      laboratory: 'BioLabs Inc.',
      pdfUrl: '/results/blood-test-123.pdf',
    },
  },
  {
    id: '4',
    patientId: 'p1',
    doctorId: 'd4',
    doctor: {
      id: 'd4',
      email: 'michael.wong@hospital.com',
      firstName: 'Michael',
      lastName: 'Wong',
      role: 'doctor',
      specialization: 'Cardiology',
      yearsOfExperience: 15,
      available: true,
      createdAt: new Date(),
    },
    type: 'consultation',
    title: 'Dr. Michael Wong',
    description: 'Heart Checkup',
    date: new Date('2023-09-15'),
  },
];

const recordTypes = ['All Records', 'Consultations', 'Prescriptions', 'Lab Tests'];

export default function MedicalRecordsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All Records');

  const getRecordIcon = (type: string) => {
    switch (type) {
      case 'consultation':
        return 'stethoscope';
      case 'prescription':
        return 'pill';
      case 'lab_test':
        return 'flask';
      default:
        return 'file-document';
    }
  };

  const getRecordColor = (type: string) => {
    switch (type) {
      case 'consultation':
        return theme.colors.primary;
      case 'prescription':
        return theme.colors.success;
      case 'lab_test':
        return '#9C27B0';
      default:
        return theme.colors.onSurface;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const groupRecordsByMonth = (records: MedicalRecord[]) => {
    const grouped: { [key: string]: MedicalRecord[] } = {};

    records.forEach((record) => {
      const monthYear = record.date.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }).toUpperCase();

      if (!grouped[monthYear]) {
        grouped[monthYear] = [];
      }
      grouped[monthYear].push(record);
    });

    return grouped;
  };

  const groupedRecords = groupRecordsByMonth(mockRecords);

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
          Medical Records
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search doctor, diagnosis, etc."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={styles.searchInput}
        />
      </View>

      {/* Filter Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScroll}
      >
        {recordTypes.map((type) => (
          <Chip
            key={type}
            selected={selectedType === type}
            onPress={() => setSelectedType(type)}
            style={styles.filterChip}
            mode={selectedType === type ? 'flat' : 'outlined'}
            selectedColor={theme.colors.primary}
          >
            {type}
          </Chip>
        ))}
      </ScrollView>

      {/* Records List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {Object.entries(groupedRecords).map(([monthYear, records]) => (
          <View key={monthYear} style={styles.monthSection}>
            <Text variant="titleSmall" style={styles.monthTitle}>
              {monthYear}
            </Text>

            {records.map((record) => (
              <Card
                key={record.id}
                style={styles.recordCard}
                onPress={() => {}}
              >
                <Card.Content style={styles.recordContent}>
                  <View style={styles.recordLeft}>
                    <View
                      style={[
                        styles.iconContainer,
                        { backgroundColor: `${getRecordColor(record.type)}20` },
                      ]}
                    >
                      <MaterialCommunityIcons
                        name={getRecordIcon(record.type)}
                        size={28}
                        color={getRecordColor(record.type)}
                      />
                    </View>

                    <View style={styles.recordInfo}>
                      <Text variant="titleMedium" style={styles.recordTitle}>
                        {record.title}
                      </Text>
                      <View style={styles.recordMeta}>
                        <MaterialCommunityIcons
                          name={
                            record.type === 'consultation'
                              ? 'stethoscope'
                              : record.type === 'prescription'
                              ? 'pill'
                              : 'flask'
                          }
                          size={14}
                          color={theme.colors.onSurface}
                        />
                        <Text variant="bodySmall" style={styles.recordDescription}>
                          {formatDate(record.date)} •{' '}
                          {record.description || record.type}
                        </Text>
                      </View>

                      {record.referenceNumber && (
                        <Text variant="bodySmall" style={styles.referenceNumber}>
                          Ref: {record.referenceNumber}
                        </Text>
                      )}

                      {record.prescription?.filled && (
                        <Chip
                          mode="flat"
                          style={styles.statusChip}
                          textStyle={styles.statusText}
                        >
                          Filled
                        </Chip>
                      )}

                      {record.labTest?.pdfUrl && (
                        <Text variant="bodySmall" style={styles.pdfAvailable}>
                          PDF Available
                        </Text>
                      )}

                      {record.type === 'consultation' && (
                        <Text variant="bodySmall" style={styles.followUp}>
                          Follow-up req.
                        </Text>
                      )}
                    </View>
                  </View>

                  <TouchableOpacity style={styles.actionButton}>
                    <Text variant="bodyMedium" style={styles.actionText}>
                      View {record.type === 'prescription' ? 'Prescription' : record.type === 'lab_test' ? 'Results' : 'Details'}
                    </Text>
                  </TouchableOpacity>
                </Card.Content>
              </Card>
            ))}
          </View>
        ))}
      </ScrollView>

      {/* FAB */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {}}
        color="#FFFFFF"
      />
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
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: theme.colors.surface,
  },
  searchBar: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    elevation: 0,
  },
  searchInput: {
    fontFamily: 'Inter',
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.md,
    backgroundColor: theme.colors.surface,
  },
  filterChip: {
    borderRadius: 20,
  },
  scrollView: {
    flex: 1,
  },
  monthSection: {
    marginTop: spacing.lg,
  },
  monthTitle: {
    fontFamily: 'Inter-Bold',
    color: theme.colors.onSurface,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  recordCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
  },
  recordContent: {
    padding: spacing.md,
  },
  recordLeft: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordInfo: {
    flex: 1,
  },
  recordTitle: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  recordMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  recordDescription: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
  },
  referenceNumber: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    marginTop: spacing.xs,
  },
  statusChip: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
    backgroundColor: `${theme.colors.success}20`,
    height: 24,
  },
  statusText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: fontSize.xs,
    color: theme.colors.success,
  },
  pdfAvailable: {
    fontFamily: 'Inter-Medium',
    color: theme.colors.onSurface,
    marginTop: spacing.xs,
  },
  followUp: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
    marginTop: spacing.xs,
  },
  actionButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontFamily: 'Inter-SemiBold',
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    backgroundColor: theme.colors.primary,
  },
});
