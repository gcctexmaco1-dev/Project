import { Incident } from '../types';

export interface IIncidentService {
  getAll(): Promise<Incident[]>;
  getById(sysId: string): Promise<Incident>;
  create(data: Partial<Incident>): Promise<Incident>;
}
