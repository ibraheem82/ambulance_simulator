import type { Hospital, Ambulance, NearestAmbulanceResponse } from '../types';

export const MOCK_HOSPITALS: Hospital[] = [
    {
        id: 1,
        name: "Lagos University Teaching Hospital",
        address: "Ishaga Rd, Idi-Araba, Lagos",
        location: { latitude: 6.5244, longitude: 3.3542 },
        phone: "+234 812 345 6789",
        isActive: true,
        capacity: 500
    },
    {
        id: 2,
        name: "Gbagada General Hospital",
        address: "1 Hospital Rd, Gbagada, Lagos",
        location: { latitude: 6.5540, longitude: 3.3910 },
        phone: "+234 812 345 6790",
        isActive: true,
        capacity: 300
    },
    {
        id: 3,
        name: "Federal Medical Centre Ebute Metta",
        address: "Railway Compound, Ebute Metta, Lagos",
        location: { latitude: 6.4975, longitude: 3.3831 },
        phone: "+234 812 345 6791",
        isActive: true,
        capacity: 250
    },
    {
        id: 4,
        name: "Lagoon Hospital",
        address: "17B Bourdillon Rd, Ikoyi, Lagos",
        location: { latitude: 6.4468, longitude: 3.4243 },
        phone: "+234 812 345 6792",
        isActive: true,
        capacity: 150
    },
    {
        id: 5,
        name: "Reddington Hospital",
        address: "12 Idowu Martins St, Victoria Island, Lagos",
        location: { latitude: 6.4317, longitude: 3.4239 },
        phone: "+234 812 345 6793",
        isActive: true,
        capacity: 100
    },
    {
        id: 6,
        name: "St. Nicholas Hospital",
        address: "57 Campbell St, Lagos Island, Lagos",
        location: { latitude: 6.4513, longitude: 3.3934 },
        phone: "+234 812 345 6794",
        isActive: true,
        capacity: 120
    },
    {
        id: 7,
        name: "Eko Hospital",
        address: "31 Mobolaji Bank Anthony Way, Ikeja, Lagos",
        location: { latitude: 6.5905, longitude: 3.3639 },
        phone: "+234 812 345 6795",
        isActive: true,
        capacity: 200
    },
    {
        id: 8,
        name: "LASUTH",
        address: "1-5 Oba Akinjobi Way, Ikeja, Lagos",
        location: { latitude: 6.5959, longitude: 3.3444 },
        phone: "+234 812 345 6796",
        isActive: true,
        capacity: 600
    },
    {
        id: 9,
        name: "First Cardano Hospital",
        address: "10 Admiralty Way, Lekki Phase 1, Lagos",
        location: { latitude: 6.4427, longitude: 3.4800 },
        phone: "+234 812 345 6797",
        isActive: true,
        capacity: 80
    },
    {
        id: 10,
        name: "General Hospital Lagos",
        address: "1-3 Broad St, Lagos Island, Lagos",
        location: { latitude: 6.4531, longitude: 3.3958 },
        phone: "+234 812 345 6798",
        isActive: true,
        capacity: 400
    }
];

export const MOCK_AMBULANCES: Ambulance[] = [
    {
        id: 1,
        vehicleNumber: "AMB-001",
        status: "available",
        location: { latitude: 6.5300, longitude: 3.3600 },
        driverName: "John Doe",
        lastUpdated: new Date().toISOString()
    },
    {
        id: 2,
        vehicleNumber: "AMB-002",
        status: "dispatched",
        location: { latitude: 6.5500, longitude: 3.3800 },
        driverName: "Jane Smith",
        lastUpdated: new Date().toISOString()
    },
    {
        id: 3,
        vehicleNumber: "AMB-003",
        status: "available",
        location: { latitude: 6.4400, longitude: 3.4200 },
        driverName: "Mike Johnson",
        lastUpdated: new Date().toISOString()
    },
    {
        id: 4,
        vehicleNumber: "AMB-004",
        status: "offline",
        location: { latitude: 6.5900, longitude: 3.3500 },
        driverName: "Sarah Connor",
        lastUpdated: new Date().toISOString()
    },
    {
        id: 5,
        vehicleNumber: "AMB-005",
        status: "available",
        location: { latitude: 6.4500, longitude: 3.4000 },
        driverName: "Kyle Reese",
        lastUpdated: new Date().toISOString()
    }
];

// Calculate distance using Haversine formula
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: number) {
    return deg * (Math.PI / 180);
}

export const getNearestAmbulance = (hospitalId: number): NearestAmbulanceResponse => {
    const hospital = MOCK_HOSPITALS.find(h => h.id === hospitalId);
    if (!hospital) throw new Error("Hospital not found");

    let nearestAmbulance: Ambulance | null = null;
    let minDistance = Infinity;

    MOCK_AMBULANCES.filter(a => a.status === 'available').forEach(ambulance => {
        const distance = getDistance(
            hospital.location.latitude,
            hospital.location.longitude,
            ambulance.location.latitude,
            ambulance.location.longitude
        );

        if (distance < minDistance) {
            minDistance = distance;
            nearestAmbulance = ambulance;
        }
    });

    if (!nearestAmbulance) throw new Error("No available ambulances");

    // Type narrowing/assertion (safe because we found it)
    const ambulance = nearestAmbulance as Ambulance;

    // Calculate ETA (assuming avg speed 40km/h)
    const etaMinutes = Math.round((minDistance / 40) * 60);

    return {
        hospital: {
            id: hospital.id,
            name: hospital.name
        },
        nearestAmbulance: {
            id: ambulance.id,
            vehicleNumber: ambulance.vehicleNumber,
            driverName: ambulance.driverName,
            status: ambulance.status,
            location: ambulance.location,
            distanceKm: Math.round(minDistance * 10) / 10,
            distanceMeters: Math.round(minDistance * 1000),
            estimatedArrivalMinutes: etaMinutes
        },
        fromCache: Math.random() < 0.3
    };
};
