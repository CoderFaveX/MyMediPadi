import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Text, Searchbar, Card, Avatar, IconButton } from "react-native-paper";
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { theme, spacing, fontSize } from "../../constants/theme";
import { Appointment, Doctor, Specialty } from "../../types";

// Mock data - will be replaced with API calls
const mockNextAppointment: Appointment = {
  id: "1",
  patientId: "p1",
  doctorId: "d1",
  doctor: {
    id: "d1",
    email: "albert.flores@hospital.com",
    firstName: "Albert",
    lastName: "Flores",
    role: "doctor",
    specialization: "Cardiologist",
    yearsOfExperience: 15,
    rating: 4.8,
    totalPatients: 1200,
    available: true,
    consultationFee: 85,
    createdAt: new Date(),
  },
  date: new Date("2023-10-12"),
  time: "11:00 - 12:00 AM",
  duration: 60,
  status: "scheduled",
  cost: 85,
  createdAt: new Date(),
};

const mockTopDoctors: Doctor[] = [
  {
    id: "d2",
    email: "esther.howard@hospital.com",
    firstName: "Esther",
    lastName: "Howard",
    role: "doctor",
    specialization: "Neurologist",
    hospital: "St. Mary Hospital",
    yearsOfExperience: 12,
    rating: 4.8,
    totalPatients: 980,
    available: true,
    consultationFee: 90,
    createdAt: new Date(),
  },
  {
    id: "d3",
    email: "cameron.will@clinic.com",
    firstName: "Cameron",
    lastName: "Williamson",
    role: "doctor",
    specialization: "Dentist",
    hospital: "Central Clinic",
    yearsOfExperience: 8,
    rating: 4.5,
    totalPatients: 650,
    available: true,
    consultationFee: 75,
    createdAt: new Date(),
  },
];

const specialties: Specialty[] = [
  { id: "1", name: "General", icon: "medical-bag" },
  { id: "2", name: "Heart", icon: "heart-pulse" },
  { id: "3", name: "Dental", icon: "tooth" },
  { id: "4", name: "Brain", icon: "brain" },
];

export default function HomeScreen() {
  const { user } = useUser();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const firstName = user?.firstName || "John";
  const lastName = user?.lastName || "Doe";

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Avatar.Text
              size={56}
              label={`${firstName[0]}${lastName[0]}`}
              style={styles.avatar}
              labelStyle={styles.avatarLabel}
            />
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>
                {firstName} {lastName}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={26} color="#000000" />
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Find your</Text>
          <Text style={styles.heroTitleAccent}>specialist</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={22}
            color="#9CA3AF"
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search doctor, medicines etc."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
        </View>

        {/* Next Appointment */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitleSpecial}>Next Appointment</Text>
            <TouchableOpacity onPress={() => router.push("/schedule")}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.appointmentCard}>
            <View style={styles.appointmentHeader}>
              <View style={styles.doctorInfo}>
                <Image
                  source={require("../../assets/doctor-placeholder.png")}
                  style={styles.doctorAvatar}
                />
                <View style={styles.doctorDetails}>
                  <Text style={styles.doctorName}>
                    Dr. {mockNextAppointment.doctor?.firstName}{" "}
                    {mockNextAppointment.doctor?.lastName}
                  </Text>
                  <Text style={styles.doctorSpecialty}>
                    {mockNextAppointment.doctor?.specialization}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.videoButton}>
                <Ionicons name="videocam" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.appointmentDetails}>
              <View style={styles.appointmentDetailItem}>
                <Ionicons name="calendar-outline" size={20} color="#FFFFFF" />
                <Text style={styles.appointmentDetailText}>Tue, 12 Oct</Text>
              </View>
              <View style={styles.appointmentDetailItem}>
                <Ionicons name="time-outline" size={20} color="#FFFFFF" />
                <Text style={styles.appointmentDetailText}>
                  {mockNextAppointment.time}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Specialties */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Specialties</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.specialtiesContainer}
          >
            {specialties.map((specialty) => (
              <TouchableOpacity
                key={specialty.id}
                style={styles.specialtyCard}
                onPress={() =>
                  router.push(`/doctors?specialty=${specialty.name}`)
                }
              >
                <View style={styles.specialtyIconContainer}>
                  <MaterialCommunityIcons
                    name={specialty.icon as any}
                    size={32}
                    color="#1E88E5"
                  />
                </View>
                <Text style={styles.specialtyName}>{specialty.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Top Doctors */}
        <View style={[styles.section, { marginBottom: spacing.xl }]}>
          <Text style={styles.sectionTitle}>Top Doctors</Text>

          {mockTopDoctors.map((doctor) => (
            <TouchableOpacity
              key={doctor.id}
              style={styles.doctorCard}
              onPress={() => router.push(`/doctor/${doctor.id}`)}
            >
              <View style={styles.doctorCardLeft}>
                <Image
                  source={require("../../assets/doctor-placeholder.png")}
                  style={styles.doctorCardAvatar}
                />
                <View style={styles.doctorCardInfo}>
                  <Text style={styles.doctorCardName}>
                    Dr. {doctor.firstName} {doctor.lastName}
                  </Text>
                  <Text style={styles.doctorCardSpecialty}>
                    {doctor.specialization} • {doctor.hospital}
                  </Text>
                </View>
              </View>
              <View style={styles.ratingBadge}>
                <Ionicons name="star" size={16} color="#FFB800" />
                <Text style={styles.ratingText}>{doctor.rating}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    backgroundColor: "#FFE4CC",
  },
  avatarLabel: {
    fontFamily: "Inter-SemiBold",
    fontSize: 20,
    color: "#FF8C42",
  },
  welcomeText: {
    fontSize: 14,
    color: "#6B7280",
    fontFamily: "Inter",
    marginBottom: 2,
  },
  userName: {
    fontSize: 18,
    fontFamily: "Inter-Bold",
    color: "#000000",
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  heroSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  heroTitle: {
    fontFamily: "Inter-Bold",
    fontSize: 36,
    lineHeight: 44,
    color: "#000000",
  },
  heroTitleAccent: {
    fontFamily: "Inter-Bold",
    fontSize: 36,
    lineHeight: 44,
    color: "#1E88E5",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 28,
    paddingHorizontal: 16,
    height: 56,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter",
    color: "#000000",
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: "Inter-Bold",
    color: "#000000",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitleSpecial: {
    fontSize: 20,
    fontFamily: "Inter-Bold",
    color: "#000000",
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 15,
    color: "#1E88E5",
    fontFamily: "Inter-SemiBold",
  },
  appointmentCard: {
    marginHorizontal: 20,
    backgroundColor: "#1E88E5",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#1E88E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  appointmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  doctorInfo: {
    flexDirection: "row",
    gap: 12,
    flex: 1,
  },
  doctorAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
  },
  doctorDetails: {
    flex: 1,
    justifyContent: "center",
  },
  doctorName: {
    fontSize: 18,
    color: "#FFFFFF",
    fontFamily: "Inter-Bold",
    marginBottom: 4,
  },
  doctorSpecialty: {
    fontSize: 14,
    color: "#E3F2FD",
    fontFamily: "Inter",
  },
  videoButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  appointmentDetails: {
    flexDirection: "row",
    gap: 12,
  },
  appointmentDetailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  appointmentDetailText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontFamily: "Inter-Medium",
  },
  specialtiesContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  specialtyCard: {
    alignItems: "center",
    width: 90,
  },
  specialtyIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  specialtyName: {
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
    textAlign: "center",
    color: "#000000",
  },
  doctorCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  doctorCardLeft: {
    flexDirection: "row",
    gap: 12,
    flex: 1,
  },
  doctorCardAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F3F4F6",
  },
  doctorCardInfo: {
    flex: 1,
    justifyContent: "center",
  },
  doctorCardName: {
    fontSize: 16,
    fontFamily: "Inter-Bold",
    color: "#000000",
    marginBottom: 4,
  },
  doctorCardSpecialty: {
    fontSize: 13,
    color: "#6B7280",
    fontFamily: "Inter",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 15,
    fontFamily: "Inter-SemiBold",
    color: "#000000",
  },
});
