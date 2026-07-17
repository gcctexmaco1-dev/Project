import { ICatalogService } from './catalogService';
import { CatalogCategory, CatalogItem } from '../types';
import { apiClient } from '@/src/services/api/client';
import { SNResponse } from '@/src/types/servicenow';

export class SNCatalogService implements ICatalogService {
  async getCategories(): Promise<CatalogCategory[]> {
    const response = await apiClient.get<SNResponse<CatalogCategory[]>>('/sn_sc/servicecatalog/categories');
    return response.data.result;
  }

  async getItems(categoryId?: string): Promise<CatalogItem[]> {
    const endpoint = categoryId 
      ? `/sn_sc/servicecatalog/items?sysparm_category=${categoryId}`
      : '/sn_sc/servicecatalog/items';
    const response = await apiClient.get<SNResponse<CatalogItem[]>>(endpoint);
    return response.data.result;
  }

  async getItem(sysId: string): Promise<CatalogItem> {
    const response = await apiClient.get<SNResponse<CatalogItem>>(`/sn_sc/servicecatalog/items/${sysId}`);
    return response.data.result;
  }
}
