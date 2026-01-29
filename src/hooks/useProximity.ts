import { useQuery } from '@tanstack/react-query';
import { hospitalService } from '../api/hospital.service';

export const useProximity = (hospitalId: number | null) => {
    return useQuery({
        queryKey: ['proximity', hospitalId],
        queryFn: () => hospitalService.findNearestAmbulance(hospitalId!),
        enabled: !!hospitalId, // Only execute if hospitalId is present
    });
};
