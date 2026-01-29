import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Hospital, NearestAmbulanceResponse } from '../types';

interface AppState {
    // Selection State
    selectedHospital: Hospital | null;
    nearestAmbulanceData: NearestAmbulanceResponse | null;
    isProximityModalOpen: boolean;

    // Simulation State
    activeRequests: number;
    dispatchedAmbulance: { id: number; destination: { lat: number; lng: number } } | null;

    // Actions
    setSelectedHospital: (hospital: Hospital | null) => void;
    setNearestAmbulanceData: (data: NearestAmbulanceResponse | null) => void;
    setProximityModalOpen: (isOpen: boolean) => void;
    incrementActiveRequests: () => void;
    resetActiveRequests: () => void;
    setDispatchedAmbulance: (data: { id: number; destination: { lat: number; lng: number } } | null) => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            selectedHospital: null,
            nearestAmbulanceData: null,
            isProximityModalOpen: false,
            activeRequests: 0,
            dispatchedAmbulance: null,

            setSelectedHospital: (hospital) => set({ selectedHospital: hospital }),
            setNearestAmbulanceData: (data) => set({ nearestAmbulanceData: data }),
            setProximityModalOpen: (isOpen) => set({ isProximityModalOpen: isOpen }),
            incrementActiveRequests: () => set((state) => ({ activeRequests: state.activeRequests + 1 })),
            resetActiveRequests: () => set({ activeRequests: 0 }),
            setDispatchedAmbulance: (data) => set({ dispatchedAmbulance: data }),
        }),
        {
            name: 'app-storage',
            partialize: (state) => ({ activeRequests: state.activeRequests }),
        }
    )
);
