import { useState } from 'react';
import { Ambulance, Building2, Activity, Settings2 } from 'lucide-react';
import { useHospitals } from '../../hooks/useHospitals';
import { useAmbulances } from '../../hooks/useAmbulances';
import { useAppStore } from '../../store/useAppStore';
import { HospitalList } from '../dashboard/HospitalList';
import { StatCard } from '../dashboard/StatCard';
import { LocationUpdateModal } from '../modals/LocationUpdateModal';

export function Sidebar() {
    const { data: hospitals = [], isLoading: isLoadingHospitals } = useHospitals();
    const { data: ambulances = [] } = useAmbulances();
    const { activeRequests, setSelectedHospital } = useAppStore();

    // UI State for Modal
    const [isLocationModalOpen, setLocationModalOpen] = useState(false);

    const totalHospitals = hospitals.length;
    // Calculate active ambulances (status !== 'offline')
    const activeAmbulances = ambulances.filter(a => a.status !== 'offline').length;

    return (
        <div className="flex flex-col h-full bg-white relative">
            {/* Header */}
            <div className="p-4 border-b border-gray-100">
                <div className="flex items-center space-x-2">
                    <div className="bg-blue-600 p-2 rounded-lg text-white">
                        <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 leading-tight">Hospital GIS</h1>
                        <p className="text-xs text-gray-500">Real-time Emergency Dashboard</p>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2 p-4 pb-2">
                <StatCard
                    label="Hospitals"
                    value={totalHospitals}
                    icon={Building2}
                    color="text-blue-600"
                />
                <StatCard
                    label="Ambulances"
                    value={activeAmbulances}
                    icon={Ambulance}
                    color="text-emerald-500"
                />
                <StatCard
                    label="Requests"
                    value={activeRequests}
                    icon={Activity}
                    color="text-orange-500"
                />
            </div>

            {/* Section Header */}
            <div className="px-4 py-2 bg-gray-50 border-y border-gray-100 flex justify-between items-center">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Nearby Hospitals ({totalHospitals})
                </h2>
            </div>

            {/* List */}
            <HospitalList
                hospitals={hospitals}
                isLoading={isLoadingHospitals}
                onSelect={setSelectedHospital}
            />

            {/* Simulation Controls (Bottom) */}
            <div className="p-4 border-t border-gray-100 bg-gray-50">
                <button
                    onClick={() => setLocationModalOpen(true)}
                    className="flex items-center justify-center w-full py-2 px-4 bg-white border border-gray-200 
                             text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
                >
                    <Settings2 className="w-4 h-4 mr-2 text-gray-500" />
                    Simulate Movement
                </button>
            </div>

            <LocationUpdateModal
                isOpen={isLocationModalOpen}
                onClose={() => setLocationModalOpen(false)}
            />
        </div>
    );
}
