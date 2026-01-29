import { X, Ambulance as AmbulanceIcon, Clock, MapPin, Send } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function ProximityModal() {
    const {
        isProximityModalOpen,
        setProximityModalOpen,
        nearestAmbulanceData,
        selectedHospital,
        setDispatchedAmbulance,
        incrementActiveRequests
    } = useAppStore();

    if (!isProximityModalOpen || !nearestAmbulanceData) return null;

    const { nearestAmbulance, hospital } = nearestAmbulanceData;

    const handleDispatch = () => {
        if (selectedHospital && selectedHospital.id === hospital.id) {
            setDispatchedAmbulance({
                id: nearestAmbulance.id,
                destination: {
                    lat: selectedHospital.location.latitude,
                    lng: selectedHospital.location.longitude
                }
            });
            incrementActiveRequests();
        }
        setProximityModalOpen(false);
    };

    return (
        <div className="absolute top-4 right-4 z-50 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
            {/* Header */}
            <div className="bg-blue-600 p-4 text-white flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg">Nearest Ambulance Found</h3>
                    <p className="text-blue-100 text-xs">For {hospital.name}</p>
                </div>
                <button
                    onClick={() => setProximityModalOpen(false)}
                    className="p-1 hover:bg-blue-700 rounded-full transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
                <div className="flex items-center space-x-3 pb-4 border-b border-gray-100">
                    <div className="bg-green-100 p-3 rounded-full text-green-600">
                        <AmbulanceIcon className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xl font-bold text-gray-900">{nearestAmbulance.estimatedArrivalMinutes} min</p>
                        <p className="text-xs text-gray-500">Estimated Arrival Time</p>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            Distance
                        </span>
                        <span className="font-semibold text-gray-900">{nearestAmbulance.distanceKm} km</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 flex items-center">
                            <AmbulanceIcon className="w-4 h-4 mr-2" />
                            Vehicle ID
                        </span>
                        <span className="font-semibold text-gray-900">{nearestAmbulance.vehicleNumber}</span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 flex items-center">
                            <Clock className="w-4 h-4 mr-2" />
                            Status
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 capitalize">
                            {nearestAmbulance.status}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                        onClick={() => {
                            // In a real app, this would trigger a backend dispatch
                            setProximityModalOpen(false);
                        }}
                        className="flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 rounded-lg transition-colors text-sm"
                    >
                        Close
                    </button>
                    <button
                        onClick={handleDispatch}
                        className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors text-sm"
                    >
                        <Send className="w-4 h-4 mr-2" />
                        Dispatch
                    </button>
                </div>
            </div>
        </div>
    );
}
