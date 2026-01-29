import apiClient from './apiClient';
import type { Hospital, NearestAmbulanceResponse } from '../types';

export const hospitalService = {
    getAll: async (): Promise<Hospital[]> => {
        const response = await apiClient.get('/hospitals');
        return response.data.data;
    },

    getById: async (id: number): Promise<Hospital> => {
        const response = await apiClient.get(`/hospitals/${id}`);
        return response.data.data;
    },

    findNearestAmbulance: async (id: number): Promise<NearestAmbulanceResponse> => {
        const response = await apiClient.get(`/hospitals/${id}/nearest-ambulance`);
        return response.data.data;
    },
};
