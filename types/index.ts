export type UserRole = 'patient' | 'doctor';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  profileImage?: string;
  createdAt: Date;
}

export interface Patient extends User {
  role: 'patient';
  dateOfBirth?: Date;
  phoneNumber?: string;
  address?: string;
  bloodType?: string;
  allergies?: string[];
}

export interface Doctor extends User {
  role: 'doctor';
  specialization: string;
  yearsOfExperience: number;
  hospital?: string;
  rating?: number;
  totalPatients?: number;
  available: boolean;
  consultationFee?: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctor?: Doctor;
  patient?: Patient;
  date: Date;
  time: string;
  duration: number; // in minutes
  status: 'scheduled' | 'completed' | 'cancelled';
  cost: number;
  notes?: string;
  createdAt: Date;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  doctor?: Doctor;
  appointmentId?: string;
  type: 'consultation' | 'prescription' | 'lab_test' | 'other';
  title: string;
  description?: string;
  diagnosis?: string;
  prescription?: Prescription;
  labTest?: LabTest;
  date: Date;
  referenceNumber?: string;
  attachments?: string[];
}

export interface Prescription {
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  filled: boolean;
  filledDate?: Date;
}

export interface LabTest {
  testName: string;
  laboratory: string;
  results?: string;
  pdfUrl?: string;
}

export interface Specialty {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}

export interface DaySchedule {
  date: Date;
  slots: TimeSlot[];
}
