import type { Hospital } from '../../types';
import { useAppStore } from '../../store/useAppStore';
import { clsx } from 'clsx';
import { MapPin, Phone } from 'lucide-react';

interface HospitalListProps {
    hospitals: Hospital[];
    isLoading: boolean;
    onSelect: (hospital: Hospital) => void;
}

export function HospitalList({ hospitals, isLoading, onSelect }: HospitalListProps) {
    const selectedHospital = useAppStore((state) => state.selectedHospital);

    if (isLoading) {
        return (
            <div className="space-y-3 p-4">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-24 bg-gray-100 animate-pulse rounded-lg" />
                ))}
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {hospitals.map((hospital) => (
                <div
                    key={hospital.id}
                    onClick={() => onSelect(hospital)}
                    className={clsx(
                        "p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md",
                        selectedHospital?.id === hospital.id
                            ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
                            : "border-gray-200 bg-white hover:border-blue-300"
                    )}
                >
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-gray-900 line-clamp-1">{hospital.name}</h3>
                        {selectedHospital?.id === hospital.id && (
                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                        )}
                    </div>

                    <div className="flex items-start text-sm text-gray-500 mb-1">
                        <MapPin className="w-4 h-4 mr-1 mt-0.5 shrink-0" />
                        <span className="text-xs line-clamp-2">{hospital.address}</span>
                    </div>

                    {hospital.phone && (
                        <div className="flex items-center text-xs text-gray-400">
                            <Phone className="w-3 h-3 mr-1" />
                            <span>{hospital.phone}</span>
                        </div>
                    )}
                </div>
            ))}

            {hospitals.length === 0 && (
                <div className="text-center py-10 text-gray-400 text-sm">
                    No hospitals found.
                </div>
            )}
        </div>
    );
}
