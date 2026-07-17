import { CatalogCategory, CatalogItem } from '../types';

export interface ICatalogService {
  getCategories(): Promise<CatalogCategory[]>;
  getItems(categoryId?: string): Promise<CatalogItem[]>;
  getItem(sysId: string): Promise<CatalogItem>;
}
