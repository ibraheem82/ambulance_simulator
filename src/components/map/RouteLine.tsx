import { Polyline } from 'react-leaflet';
import type { Location } from '../../types';

interface RouteLineProps {
    start: Location;
    end: Location;
}

export function RouteLine({ start, end }: RouteLineProps) {
    const positions: [number, number][] = [
        [start.latitude, start.longitude],
        [end.latitude, end.longitude]
    ];

    return (
        <Polyline
            positions={positions}
            pathOptions={{
                color: '#2563eb',
                weight: 4,
                opacity: 0.7,
                dashArray: '10, 10',
                className: 'animate-dash' // This applies the CSS animation
            }}
        />
    );
}
