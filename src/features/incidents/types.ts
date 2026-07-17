import { UserReference, GroupReference } from '@/src/types/servicenow';

export type IncidentState = 'New' | 'In Progress' | 'On Hold' | 'Resolved' | 'Closed';
export type Priority = '1 - Critical' | '2 - High' | '3 - Moderate' | '4 - Low';

export interface Incident {
  sys_id: string;
  number: string;
  short_description: string;
  description: string;
  caller_id: UserReference;
  incident_state: IncidentState;
  priority: Priority;
  category: string;
  assigned_to: UserReference | null;
  assignment_group: GroupReference | null;
  opened_at: string;
  sys_updated_on: string;
}
