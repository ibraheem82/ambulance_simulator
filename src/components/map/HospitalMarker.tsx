import { divIcon } from 'leaflet';
import { Marker, Popup } from 'react-leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Plus } from 'lucide-react';
import type { Hospital } from '../../types';

interface HospitalMarkerProps {
    hospital: Hospital;
    isSelected: boolean;
    onClick: (hospital: Hospital) => void;
}

export function HospitalMarker({ hospital, isSelected, onClick }: HospitalMarkerProps) {
    const iconMarkup = renderToStaticMarkup(
        <div className={`
      relative flex items-center justify-center w-8 h-8 rounded-full shadow-lg border-2 cursor-pointer
      ${isSelected ? 'bg-red-600 border-white scale-110 z-50' : 'bg-white border-red-500'}
      transition-transform duration-300
    `}>
            <Plus className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-red-600'}`} strokeWidth={3} />
        </div>
    );

    const customIcon = divIcon({
        html: iconMarkup,
        className: 'custom-marker', // Remove default leaflet styles
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
    });

    return (
        <Marker
            position={[hospital.location.latitude, hospital.location.longitude]}
            icon={customIcon}
            eventHandlers={{
                click: () => onClick(hospital),
            }}
        >
            <Popup className="font-sans">
                <div className="text-sm font-bold">{hospital.name}</div>
                <div className="text-xs text-gray-500">{hospital.address}</div>
            </Popup>
        </Marker>
    );
}
