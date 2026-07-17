import { CatalogCategory, CatalogItem } from '@/src/features/catalog/types';

export const mockCategories: CatalogCategory[] = [
  { sys_id: 'cat_hardware', title: 'Hardware', description: 'Request new hardware', icon: 'laptop' },
  { sys_id: 'cat_software', title: 'Software', description: 'Request software licenses', icon: 'microsoft-windows' },
  { sys_id: 'cat_services', title: 'Services', description: 'IT services and support', icon: 'account-wrench' },
];

export const mockCatalogItems: CatalogItem[] = [
  { sys_id: 'item_1', name: 'Developer Laptop (MacBook Pro)', short_description: 'Standard issue developer laptop', description: 'Apple MacBook Pro 16-inch with M3 Max chip.', price: '$2,499', category: mockCategories[0] },
  { sys_id: 'item_2', name: 'External Monitor', short_description: '27" 4K Monitor', description: 'High-resolution external monitor.', price: '$350', category: mockCategories[0] },
  { sys_id: 'item_3', name: 'Adobe Creative Cloud', short_description: 'Annual license', description: 'Full suite of Adobe creative tools.', price: '$600', category: mockCategories[1] },
  { sys_id: 'item_4', name: 'VPN Access', short_description: 'Request VPN access', description: 'Access company intranet remotely.', price: '$0', category: mockCategories[2] },
];
