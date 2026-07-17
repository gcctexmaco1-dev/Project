import { Incident, IncidentState, Priority } from '@/src/features/incidents/types';

const descriptions = [
  'Unable to connect to the corporate VPN',
  'Request for a replacement laptop charger',
  'Email client stops syncing new messages',
  'Need access to the project workspace',
  'External monitor intermittently flickers',
];

const callers = ['Aarav Sharma', 'Maya Patel', 'Rohan Gupta', 'Priya Singh', 'Kabir Mehta'];
const groups = ['IT Support', 'Network Admin', 'Database Admin'];
const states: IncidentState[] = ['New', 'In Progress', 'On Hold', 'Resolved', 'Closed'];
const priorities: Priority[] = ['1 - Critical', '2 - High', '3 - Moderate', '4 - Low'];
const categories = ['Hardware', 'Software', 'Network', 'Database'];

const isoDaysAgo = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();

// Keep mock data deterministic and lightweight. Importing Faker here added several
// megabytes to the web bundle even though it is only needed for sample records.
export const mockIncidents: Incident[] = Array.from({ length: 20 }, (_, index) => {
  const caller = callers[index % callers.length];
  const isAssigned = index % 3 !== 0;

  return {
    sys_id: `mock-incident-${index + 1}`,
    number: `INC${String(1000000 + index)}`,
    short_description: descriptions[index % descriptions.length],
    description: `${descriptions[index % descriptions.length]}. Please investigate and provide an update.`,
    caller_id: { sys_id: `mock-caller-${index % callers.length}`, name: caller },
    incident_state: states[index % states.length],
    priority: priorities[index % priorities.length],
    category: categories[index % categories.length],
    assigned_to: isAssigned ? { sys_id: `mock-agent-${index % 4}`, name: `Support Agent ${(index % 4) + 1}` } : null,
    assignment_group: { sys_id: `mock-group-${index % groups.length}`, name: groups[index % groups.length] },
    opened_at: isoDaysAgo((index % 10) + 1),
    sys_updated_on: isoDaysAgo(index % 3),
  };
});
