import apiClient from './apiClient';
import type { Ambulance } from '../types';

export const ambulanceService = {
    getAll: async (): Promise<Ambulance[]> => {
        const response = await apiClient.get('/ambulances');
        return response.data.data;
    },

    updateLocation: async (id: number, latitude: number, longitude: number) => {
        const response = await apiClient.patch(`/ambulances/${id}/location`, {
            latitude,
            longitude,
        });
        return response.data;
    },
};
