import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { services } from '@/src/services/serviceRegistry';
import { Incident } from '../types';

export const useIncidents = () => {
  return useQuery({
    queryKey: ['incidents'],
    queryFn: () => services.incidentService.getAll(),
  });
};

export const useIncident = (sysId: string) => {
  return useQuery({
    queryKey: ['incidents', sysId],
    queryFn: () => services.incidentService.getById(sysId),
    enabled: !!sysId,
  });
};

export const useCreateIncident = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: Partial<Incident>) => services.incidentService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incidents'] });
    },
  });
};
