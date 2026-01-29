export interface Location {
  latitude: number;
  longitude: number;
}

export interface Hospital {
  id: number;
  name: string;
  address: string;
  phone: string | null;
  capacity: number;
  location: Location;
  isActive: boolean;
}

export interface Ambulance {
  id: number;
  vehicleNumber: string;
  driverName: string | null;
  status: 'available' | 'dispatched' | 'offline';
  location: Location;
  lastUpdated: string; // ISO 8601
}

export interface NearestAmbulanceResponse {
  hospital: {
    id: number;
    name: string;
  };
  nearestAmbulance: {
    id: number;
    vehicleNumber: string;
    driverName: string | null;
    status: string;
    location: Location;
    distanceKm: number;
    distanceMeters: number;
    estimatedArrivalMinutes: number;
  };
  fromCache: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  code: string;
  message: string;
  statusCode: number;
}
