import axios from 'axios';
import { MOCK_HOSPITALS, MOCK_AMBULANCES, getNearestAmbulance } from '../utils/mockData';

export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
    TIMEOUT: 10000,
};

const apiClient = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Mock Data Interceptor - Only active if VITE_USE_MOCK_API is true
if (import.meta.env.VITE_USE_MOCK_API === 'true') {
    apiClient.interceptors.request.use(async (config) => {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        if (config.url === '/hospitals') {
            throw {
                response: {
                    status: 200,
                    data: { success: true, data: MOCK_HOSPITALS }
                }
            };
        }

        if (config.url === '/ambulances') {
            throw {
                response: {
                    status: 200,
                    data: { success: true, data: MOCK_AMBULANCES }
                }
            };
        }

        const proximityMatch = config.url?.match(/\/hospitals\/(\d+)\/nearest-ambulance/);
        if (proximityMatch) {
            const hospitalId = parseInt(proximityMatch[1]);
            const data = getNearestAmbulance(hospitalId);
            throw {
                response: {
                    status: 200,
                    data: { success: true, data: data }
                }
            };
        }

        // For location updates
        const locationMatch = config.url?.match(/\/ambulances\/(\d+)\/location/);
        if (locationMatch && config.method === 'patch') {
            const id = parseInt(locationMatch[1]);
            const { latitude, longitude } = config.data;

            // Update the mock object in memory for this session
            const ambulance = MOCK_AMBULANCES.find(a => a.id === id);
            if (ambulance) {
                ambulance.location = { latitude, longitude };
            }

            throw {
                response: {
                    status: 200,
                    data: { success: true, data: ambulance }
                }
            };
        }

        return config;
    });
}

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // If the error is actually our mocked response, return it as success
        if (error.response && error.response.status === 200) {
            return Promise.resolve(error.response);
        }

        // Handle Standard API Errors
        const apiError = error.response?.data?.error;
        if (apiError) {
            console.error(`API Error [${apiError.code}]: ${apiError.message}`);
        } else {
            console.error('Network/Server Error:', error.message);
        }

        return Promise.reject(error);
    }
);

export default apiClient;
