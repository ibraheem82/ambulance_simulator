import { useEffect, useState, useRef } from 'react';
import { MapContainer as LeafletMap, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useAppStore } from '../../store/useAppStore';
import { HospitalMarker } from './HospitalMarker';
import { AmbulanceMarker } from './AmbulanceMarker';
import { RouteLine } from './RouteLine';
import { useHospitals } from '../../hooks/useHospitals';
import { useAmbulances } from '../../hooks/useAmbulances';
import { useProximity } from '../../hooks/useProximity';
import { useQueryClient } from '@tanstack/react-query';
import { ambulanceService } from '../../api/ambulance.service';
import type { Hospital, Location, Ambulance } from '../../types';

// Helper to fit map bounds
interface MapBoundsUpdaterProps {
    selectedHospital: Hospital | null;
    nearestAmbulance: { location: Location } | null;
}

function MapBoundsUpdater({ selectedHospital, nearestAmbulance }: MapBoundsUpdaterProps) {
    const map = useMap();

    useEffect(() => {
        if (selectedHospital && nearestAmbulance) {
            const bounds = [
                [selectedHospital.location.latitude, selectedHospital.location.longitude],
                [nearestAmbulance.location.latitude, nearestAmbulance.location.longitude]
            ] as [number, number][];
            map.fitBounds(bounds, { padding: [50, 50] });
        } else if (selectedHospital) {
            map.flyTo(
                [selectedHospital.location.latitude, selectedHospital.location.longitude],
                14
            );
        }
    }, [selectedHospital, nearestAmbulance, map]);

    return null;
}

export function MapContainer() {
    const queryClient = useQueryClient();
    const { data: hospitalsData } = useHospitals();
    const { data: ambulancesData } = useAmbulances();

    const hospitals = hospitalsData || [];
    const ambulances = ambulancesData || [];

    const selectedHospital = useAppStore((state) => state.selectedHospital);
    const setSelectedHospital = useAppStore((state) => state.setSelectedHospital);
    const setNearestAmbulanceData = useAppStore((state) => state.setNearestAmbulanceData);
    const setProximityModalOpen = useAppStore((state) => state.setProximityModalOpen);
    const incrementActiveRequests = useAppStore((state) => state.incrementActiveRequests);
    const dispatchedAmbulance = useAppStore((state) => state.dispatchedAmbulance);
    const setDispatchedAmbulance = useAppStore((state) => state.setDispatchedAmbulance);

    // Fetch proximity when hospital is selected
    const { data: proximityData } = useProximity(selectedHospital?.id || null);

    useEffect(() => {
        if (proximityData) {
            setNearestAmbulanceData(proximityData);
            setProximityModalOpen(true);
        }
    }, [proximityData, setNearestAmbulanceData, setProximityModalOpen, incrementActiveRequests]);

    // Animation Logic
    const [animatedPosition, setAnimatedPosition] = useState<Location | null>(null);
    const animationFrameRef = useRef<number | undefined>(undefined);
    const startTimeRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (dispatchedAmbulance) {
            const ambulance = ambulances.find(a => a.id === dispatchedAmbulance.id);
            if (!ambulance) return;

            const start = ambulance.location;
            const end = { latitude: dispatchedAmbulance.destination.lat, longitude: dispatchedAmbulance.destination.lng };
            const duration = 5000; // 5 seconds to travel

            const animate = (timestamp: number) => {
                if (startTimeRef.current === undefined) {
                    startTimeRef.current = timestamp;
                }
                const startTime = startTimeRef.current ?? timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);

                const currentLat = start.latitude + (end.latitude - start.latitude) * progress;
                const currentLng = start.longitude + (end.longitude - start.longitude) * progress;

                setAnimatedPosition({ latitude: currentLat, longitude: currentLng });

                if (progress < 1) {
                    animationFrameRef.current = requestAnimationFrame(animate);
                } else {
                    // Animation complete
                    // Snap to end position visually
                    // Animation complete
                    // Snap to end position visually
                    setAnimatedPosition({ latitude: end.latitude, longitude: end.longitude });

                    // 1. Optimistically update the cache so the map renders the new position immediately
                    queryClient.setQueryData(['ambulances'], (oldData: Ambulance[] | undefined) => {
                        if (!oldData) return oldData;
                        return oldData.map(amb =>
                            amb.id === dispatchedAmbulance.id
                                ? { ...amb, location: end, status: 'available' } // Reset status if needed, or keep 'dispatched'
                                : amb
                        );
                    });

                    // 2. Clear the animation state - component will re-render using the cached data we just updated
                    setDispatchedAmbulance(null);
                    setAnimatedPosition(null);
                    startTimeRef.current = undefined;

                    // 3. Persist to backend
                    ambulanceService.updateLocation(dispatchedAmbulance.id, end.latitude, end.longitude).then(() => {
                        // 4. Invalidate to ensure consistency with server
                        queryClient.invalidateQueries({ queryKey: ['ambulances'] });
                    });
                }
            };

            animationFrameRef.current = requestAnimationFrame(animate);
        } else {
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
            startTimeRef.current = undefined;
        }

        return () => {
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        };
    }, [dispatchedAmbulance, ambulances, setDispatchedAmbulance, queryClient]);


    // Initial center (Lagos, Nigeria based on user request hints or default)
    const defaultCenter = [6.5244, 3.3792] as [number, number];

    return (
        <LeafletMap center={defaultCenter} zoom={12} className="w-full h-full z-0">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Markers */}
            {hospitals.map((hospital) => (
                <HospitalMarker
                    key={hospital.id}
                    hospital={hospital}
                    isSelected={selectedHospital?.id === hospital.id}
                    onClick={setSelectedHospital}
                />
            ))}

            {ambulances.map((ambulance) => {
                const isDispatched = dispatchedAmbulance?.id === ambulance.id;
                const location = (isDispatched && animatedPosition) ? animatedPosition : ambulance.location;

                return (
                    <AmbulanceMarker
                        key={ambulance.id}
                        ambulance={{ ...ambulance, location }}
                    />
                );
            })}

            {/* Route Line */}
            {selectedHospital && proximityData?.nearestAmbulance && !dispatchedAmbulance && (
                <RouteLine
                    start={selectedHospital.location}
                    end={proximityData.nearestAmbulance.location}
                />
            )}
            {/* Draw Line while moving? User asked for line when modal appears. We can keep it or hide it. Keeping it until arrival seems nice but if it moves with the car it's better for a "nav line". But usually route is static. Let's hide it during movement or keep it static. The code above keeps it static but hides it if 'dispatchedAmbulance' is active to unclutter? Actually maybe we want the line to stay. I'll conditionally hide it only if preferred. Let's keep it visible for now, or use the condition I wrote above '&& !dispatchedAmbulance' to hide it once moving, as the car is 'on the way'. */}

            {/* Logic for Bounds */}
            <MapBoundsUpdater
                selectedHospital={selectedHospital}
                nearestAmbulance={proximityData?.nearestAmbulance || null}
            />
        </LeafletMap>
    );
}
