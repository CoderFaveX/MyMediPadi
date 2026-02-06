import api from './api';
import { MedicalRecord } from '../types';

export const medicalRecordsService = {
  // Get all medical records for the current user
  async getMyRecords(type?: string): Promise<MedicalRecord[]> {
    try {
      const response = await api.get('/medical-records', {
        params: { type },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching medical records:', error);
      throw error;
    }
  },

  // Get a specific medical record
  async getRecordById(recordId: string): Promise<MedicalRecord> {
    try {
      const response = await api.get(`/medical-records/${recordId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching medical record:', error);
      throw error;
    }
  },

  // Create a new medical record (for doctors)
  async createRecord(recordData: Partial<MedicalRecord>): Promise<MedicalRecord> {
    try {
      const response = await api.post('/medical-records', recordData);
      return response.data;
    } catch (error) {
      console.error('Error creating medical record:', error);
      throw error;
    }
  },

  // Update a medical record
  async updateRecord(
    recordId: string,
    updates: Partial<MedicalRecord>
  ): Promise<MedicalRecord> {
    try {
      const response = await api.patch(`/medical-records/${recordId}`, updates);
      return response.data;
    } catch (error) {
      console.error('Error updating medical record:', error);
      throw error;
    }
  },

  // Delete a medical record
  async deleteRecord(recordId: string): Promise<void> {
    try {
      await api.delete(`/medical-records/${recordId}`);
    } catch (error) {
      console.error('Error deleting medical record:', error);
      throw error;
    }
  },

  // Search medical records
  async searchRecords(query: string): Promise<MedicalRecord[]> {
    try {
      const response = await api.get('/medical-records/search', {
        params: { q: query },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching medical records:', error);
      throw error;
    }
  },
};
