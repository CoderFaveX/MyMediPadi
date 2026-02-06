import api from './api';
import { User, Patient, Doctor } from '../types';

export const userService = {
  // Get current user profile
  async getProfile(): Promise<User> {
    try {
      const response = await api.get('/users/me');
      return response.data;
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  },

  // Update user profile
  async updateProfile(updates: Partial<User>): Promise<User> {
    try {
      const response = await api.patch('/users/me', updates);
      return response.data;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  },

  // Create/update user role and additional info
  async setupUserRole(roleData: {
    role: 'patient' | 'doctor';
    additionalInfo: Partial<Patient> | Partial<Doctor>;
  }): Promise<User> {
    try {
      const response = await api.post('/users/setup-role', roleData);
      return response.data;
    } catch (error) {
      console.error('Error setting up user role:', error);
      throw error;
    }
  },

  // Get doctor profile by ID
  async getDoctorById(doctorId: string): Promise<Doctor> {
    try {
      const response = await api.get(`/doctors/${doctorId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching doctor:', error);
      throw error;
    }
  },

  // Search doctors
  async searchDoctors(query: string): Promise<Doctor[]> {
    try {
      const response = await api.get('/doctors/search', {
        params: { q: query },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching doctors:', error);
      throw error;
    }
  },
};
