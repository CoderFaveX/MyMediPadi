import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Searchbar, Card, Avatar, IconButton, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme, spacing, fontSize } from '../constants/theme';
import { Doctor } from '../types';

// Mock doctors data - will be fetched from API
const mockDoctors: Doctor[] = [
  {
    id: 'd1',
    email: 'sarah.johnson@hospital.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'doctor',
    specialization: 'Cardiologist',
    hospital: 'City General Hospital',
    yearsOfExperience: 12,
    rating: 4.9,
    totalPatients: 1200,
    available: true,
    consultationFee: 85,
    createdAt: new Date(),
  },
  {
    id: 'd2',
    email: 'michael.wong@hospital.com',
    firstName: 'Michael',
    lastName: 'Wong',
    role: 'doctor',
    specialization: 'Cardiologist',
    hospital: 'St. Mary Hospital',
    yearsOfExperience: 15,
    rating: 4.8,
    totalPatients: 1500,
    available: true,
    consultationFee: 90,
    createdAt: new Date(),
  },
  {
    id: 'd3',
    email: 'emily.chen@clinic.com',
    firstName: 'Emily',
    lastName: 'Chen',
    role: 'doctor',
    specialization: 'Cardiologist',
    hospital: 'Heart Center',
    yearsOfExperience: 10,
    rating: 4.7,
    totalPatients: 980,
    available: true,
    consultationFee: 80,
    createdAt: new Date(),
  },
  {
    id: 'd4',
    email: 'david.kim@hospital.com',
    firstName: 'David',
    lastName: 'Kim',
    role: 'doctor',
    specialization: 'General Physician',
    hospital: 'City General Hospital',
    yearsOfExperience: 8,
    rating: 4.6,
    totalPatients: 750,
    available: true,
    consultationFee: 60,
    createdAt: new Date(),
  },
];

const specialties = ['All', 'Cardiology', 'General', 'Neurology', 'Dental', 'Pediatrics'];

export default function DoctorsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const specialtyParam = params.specialty as string;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(specialtyParam || 'All');

  // TODO: Fetch doctors from API based on specialty
  // const doctors = await doctorService.getDoctorsBySpecialty(selectedSpecialty);

  // Filter doctors based on search and specialty
  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesSearch =
      searchQuery === '' ||
      `${doctor.firstName} ${doctor.lastName}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSpecialty =
      selectedSpecialty === 'All' ||
      doctor.specialization.toLowerCase().includes(selectedSpecialty.toLowerCase());

    return matchesSearch && matchesSpecialty;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton icon="arrow-left" size={24} onPress={() => router.back()} />
        <Text variant="titleLarge" style={styles.headerTitle}>
          Find Doctors
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search doctors..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={styles.searchInput}
        />
      </View>

      {/* Specialty Filter */}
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

      {/* Results Count */}
      <View style={styles.resultsHeader}>
        <Text variant="titleMedium" style={styles.resultsText}>
          {filteredDoctors.length} Doctors Found
        </Text>
      </View>

      {/* Doctors List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {filteredDoctors.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="doctor"
              size={64}
              color={theme.colors.onSurface}
            />
            <Text variant="titleMedium" style={styles.emptyText}>
              No doctors found
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              Try adjusting your search or filters
            </Text>
          </View>
        ) : (
          <View style={styles.doctorsList}>
            {filteredDoctors.map((doctor) => (
              <Card
                key={doctor.id}
                style={styles.doctorCard}
                onPress={() => router.push(`/doctor/${doctor.id}`)}
              >
                <Card.Content style={styles.cardContent}>
                  <Avatar.Image
                    size={64}
                    source={require('../assets/doctor-placeholder.png')}
                  />
                  
                  <View style={styles.doctorInfo}>
                    <View style={styles.doctorHeader}>
                      <View style={styles.doctorNameContainer}>
                        <Text variant="titleMedium" style={styles.doctorName}>
                          Dr. {doctor.firstName} {doctor.lastName}
                        </Text>
                        {doctor.available && (
                          <View style={styles.availableBadge}>
                            <View style={styles.availableDot} />
                            <Text variant="bodySmall" style={styles.availableText}>
                              Available
                            </Text>
                          </View>
                        )}
                      </View>
                      
                      <IconButton
                        icon="chevron-right"
                        size={24}
                        onPress={() => router.push(`/doctor/${doctor.id}`)}
                      />
                    </View>

                    <Text variant="bodyMedium" style={styles.specialization}>
                      {doctor.specialization}
                    </Text>

                    <View style={styles.metaInfo}>
                      <MaterialCommunityIcons
                        name="hospital-building"
                        size={16}
                        color={theme.colors.onSurface}
                      />
                      <Text variant="bodySmall" style={styles.hospital}>
                        {doctor.hospital}
                      </Text>
                    </View>

                    <View style={styles.statsRow}>
                      <View style={styles.statItem}>
                        <MaterialCommunityIcons
                          name="star"
                          size={16}
                          color="#FFB800"
                        />
                        <Text variant="bodySmall" style={styles.statText}>
                          {doctor.rating}
                        </Text>
                      </View>

                      <View style={styles.statItem}>
                        <MaterialCommunityIcons
                          name="briefcase"
                          size={16}
                          color={theme.colors.onSurface}
                        />
                        <Text variant="bodySmall" style={styles.statText}>
                          {doctor.yearsOfExperience} years
                        </Text>
                      </View>

                      <View style={styles.statItem}>
                        <MaterialCommunityIcons
                          name="currency-usd"
                          size={16}
                          color={theme.colors.primary}
                        />
                        <Text variant="bodySmall" style={styles.feeText}>
                          ${doctor.consultationFee}
                        </Text>
                      </View>
                    </View>
                  </View>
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
  specialtyScroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.md,
    backgroundColor: theme.colors.surface,
  },
  specialtyChip: {
    borderRadius: 20,
  },
  resultsHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: theme.colors.surface,
  },
  resultsText: {
    fontFamily: 'Inter-SemiBold',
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
  doctorsList: {
    padding: spacing.lg,
  },
  doctorCard: {
    marginBottom: spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
  },
  cardContent: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  doctorNameContainer: {
    flex: 1,
  },
  doctorName: {
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  availableBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  availableDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.success,
  },
  availableText: {
    fontFamily: 'Inter-Medium',
    color: theme.colors.success,
  },
  specialization: {
    fontFamily: 'Inter-Medium',
    color: theme.colors.primary,
    marginBottom: spacing.sm,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  hospital: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontFamily: 'Inter',
    color: theme.colors.onSurface,
  },
  feeText: {
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.primary,
  },
});
