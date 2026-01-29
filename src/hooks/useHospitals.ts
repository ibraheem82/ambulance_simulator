import { useQuery } from '@tanstack/react-query';
import { hospitalService } from '../api/hospital.service';
 
export const useHospitals = () => {
    return useQuery({
        queryKey: ['hospitals'],
        queryFn: hospitalService.getAll,
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
    });
};
