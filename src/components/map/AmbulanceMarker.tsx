import { divIcon } from 'leaflet';
import { Marker, Popup } from 'react-leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Ambulance as AmbulanceIcon } from 'lucide-react';
import type { Ambulance } from '../../types';

interface AmbulanceMarkerProps {
    ambulance: Ambulance;
}

export function AmbulanceMarker({ ambulance }: AmbulanceMarkerProps) {
    const isAvailable = ambulance.status === 'available';
    const colorClass = isAvailable ? 'bg-emerald-500' : 'bg-gray-500';

    const iconMarkup = renderToStaticMarkup(
        <div className="relative w-8 h-8 flex items-center justify-center transition-all duration-1000 ease-in-out cursor-pointer">
            {isAvailable && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            )}
            <div className={`relative inline-flex items-center justify-center w-8 h-8 rounded-full text-white shadow-md ${colorClass} border-2 border-white`}>
                <AmbulanceIcon className="w-4 h-4" />
            </div>
        </div>
    );

    const customIcon = divIcon({
        html: iconMarkup,
        className: 'custom-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
    });

    return (
        <Marker position={[ambulance.location.latitude, ambulance.location.longitude]} icon={customIcon}>
            <Popup>
                <div className="text-sm font-bold">{ambulance.vehicleNumber}</div>
                <div className="text-xs capitalize text-gray-500 text-center">{ambulance.status}</div>
            </Popup>
        </Marker>
    );
}
