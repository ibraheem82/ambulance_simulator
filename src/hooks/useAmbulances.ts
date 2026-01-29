import { useQuery } from '@tanstack/react-query';
import { ambulanceService } from '../api/ambulance.service';

export const useAmbulances = () => {
    return useQuery({
        queryKey: ['ambulances'],
        queryFn: ambulanceService.getAll,
        refetchInterval: 30000, // Poll every 30 seconds
    });
};
