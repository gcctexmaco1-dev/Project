import { IIncidentService } from './incidentService';
import { Incident } from '../types';
import { apiClient } from '@/src/services/api/client';
import { SNResponse } from '@/src/types/servicenow';

export class SNIncidentService implements IIncidentService {
  async getAll(): Promise<Incident[]> {
    const response = await apiClient.get<SNResponse<Incident[]>>('/now/table/incident');
    return response.data.result;
  }

  async getById(sysId: string): Promise<Incident> {
    const response = await apiClient.get<SNResponse<Incident>>(`/now/table/incident/${sysId}`);
    return response.data.result;
  }

  async create(data: Partial<Incident>): Promise<Incident> {
    const response = await apiClient.post<SNResponse<Incident>>('/now/table/incident', data);
    return response.data.result;
  }
}
