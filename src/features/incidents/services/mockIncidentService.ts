import { IIncidentService } from './incidentService';
import { Incident } from '../types';
import { mockIncidents } from '@/src/mocks/data/incidents';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class MockIncidentService implements IIncidentService {
  async getAll(): Promise<Incident[]> {
    await delay(150);
    return mockIncidents;
  }

  async getById(sysId: string): Promise<Incident> {
    await delay(120);
    const incident = mockIncidents.find((inc) => inc.sys_id === sysId);
    if (!incident) throw new Error('Incident not found');
    return incident;
  }

  async create(data: Partial<Incident>): Promise<Incident> {
    await delay(200);
    const newIncident: Incident = {
      sys_id: Math.random().toString(36).substring(7),
      number: `INC${Math.floor(Math.random() * 9000000) + 1000000}`,
      short_description: data.short_description || 'New Incident',
      description: data.description || '',
      caller_id: data.caller_id || { sys_id: '123', name: 'Current User' },
      incident_state: 'New',
      priority: data.priority || '4 - Low',
      category: data.category || 'Software',
      assigned_to: null,
      assignment_group: null,
      opened_at: new Date().toISOString(),
      sys_updated_on: new Date().toISOString(),
    };
    mockIncidents.unshift(newIncident);
    return newIncident;
  }
}
