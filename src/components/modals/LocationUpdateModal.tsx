import { useState } from 'react';
import { X, Navigation } from 'lucide-react';
import { useAmbulances } from '../../hooks/useAmbulances';
import { ambulanceService } from '../../api/ambulance.service';
import { useQueryClient } from '@tanstack/react-query';

interface LocationUpdateModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function LocationUpdateModal({ isOpen, onClose }: LocationUpdateModalProps) {
    const { data: ambulances = [] } = useAmbulances();
    const queryClient = useQueryClient();

    const [selectedAmbulanceId, setSelectedAmbulanceId] = useState<string>('');
    const [latitude, setLatitude] = useState<string>('');
    const [longitude, setLongitude] = useState<string>('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    if (!isOpen) return null;

    const handleAmbulanceSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const id = e.target.value;
        setSelectedAmbulanceId(id);
        const ambulance = ambulances.find(a => a.id === parseInt(id));
        if (ambulance) {
            setLatitude(ambulance.location.latitude.toString());
            setLongitude(ambulance.location.longitude.toString());
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedAmbulanceId || !latitude || !longitude) return;

        setIsSubmitting(true);
        setMessage(null);

        try {
            await ambulanceService.updateLocation(
                parseInt(selectedAmbulanceId),
                parseFloat(latitude),
                parseFloat(longitude)
            );

            // Invalidate query to refetch data immediately
            queryClient.invalidateQueries({ queryKey: ['ambulances'] });

            setMessage({ type: 'success', text: 'Location updated successfully!' });

            // Auto close after success
            setTimeout(() => {
                onClose();
                setMessage(null);
            }, 1500);

        } catch (error) {
            console.error(error);
            setMessage({ type: 'error', text: 'Failed to update location' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-1000 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <div className="flex items-center space-x-2 text-gray-800">
                        <Navigation className="w-5 h-5 text-blue-600" />
                        <h2 className="font-semibold">Simulate Movement</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {message && (
                        <div className={`p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                            }`}>
                            {message.text}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Select Ambulance
                        </label>
                        <select
                            value={selectedAmbulanceId}
                            onChange={handleAmbulanceSelect}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        >
                            <option value="">-- Select Vehicle --</option>
                            {ambulances.map(amb => (
                                <option key={amb.id} value={amb.id}>
                                    {amb.vehicleNumber} ({amb.driverName})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Latitude
                            </label>
                            <input
                                type="number"
                                step="any"
                                value={latitude}
                                onChange={(e) => setLatitude(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="6.5244"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Longitude
                            </label>
                            <input
                                type="number"
                                step="any"
                                value={longitude}
                                onChange={(e) => setLongitude(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="3.3792"
                                required
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg 
                                     transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center"
                        >
                            {isSubmitting ? 'Updating...' : 'Update Location'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
