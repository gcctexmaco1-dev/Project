import { ICatalogService } from './catalogService';
import { CatalogCategory, CatalogItem } from '../types';
import { mockCategories, mockCatalogItems } from '@/src/mocks/data/catalogItems';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class MockCatalogService implements ICatalogService {
  async getCategories(): Promise<CatalogCategory[]> {
    await delay(120);
    return mockCategories;
  }

  async getItems(categoryId?: string): Promise<CatalogItem[]> {
    await delay(150);
    if (categoryId) {
      return mockCatalogItems.filter((item) => item.category.sys_id === categoryId);
    }
    return mockCatalogItems;
  }

  async getItem(sysId: string): Promise<CatalogItem> {
    await delay(120);
    const item = mockCatalogItems.find((i) => i.sys_id === sysId);
    if (!item) throw new Error('Catalog item not found');
    return item;
  }
}
