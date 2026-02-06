import api from './api';
import { Appointment, Doctor, TimeSlot } from '../types';

export const appointmentService = {
  // Get available doctors by specialty
  async getDoctorsBySpecialty(specialty: string): Promise<Doctor[]> {
    try {
      const response = await api.get(`/doctors`, {
        params: { specialty },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching doctors:', error);
      throw error;
    }
  },

  // Get doctor availability for a specific date
  async getDoctorAvailability(
    doctorId: string,
    date: string
  ): Promise<TimeSlot[]> {
    try {
      const response = await api.get(`/doctors/${doctorId}/availability`, {
        params: { date },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching availability:', error);
      throw error;
    }
  },

  // Book an appointment
  async bookAppointment(appointmentData: {
    doctorId: string;
    date: string;
    time: string;
    notes?: string;
  }): Promise<Appointment> {
    try {
      const response = await api.post('/appointments', appointmentData);
      return response.data;
    } catch (error) {
      console.error('Error booking appointment:', error);
      throw error;
    }
  },

  // Get user's appointments
  async getMyAppointments(
    status?: 'scheduled' | 'completed' | 'cancelled'
  ): Promise<Appointment[]> {
    try {
      const response = await api.get('/appointments/my', {
        params: { status },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching appointments:', error);
      throw error;
    }
  },

  // Cancel an appointment
  async cancelAppointment(appointmentId: string): Promise<void> {
    try {
      await api.patch(`/appointments/${appointmentId}/cancel`);
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      throw error;
    }
  },

  // Get top-rated doctors
  async getTopDoctors(limit: number = 10): Promise<Doctor[]> {
    try {
      const response = await api.get('/doctors/top', {
        params: { limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching top doctors:', error);
      throw error;
    }
  },
};
