import { useQuery } from '@tanstack/react-query';
import { services } from '@/src/services/serviceRegistry';

export const useCatalogItems = (categoryId?: string) => {
  return useQuery({
    queryKey: ['catalog', 'items', categoryId],
    queryFn: () => services.catalogService.getItems(categoryId),
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['catalog', 'categories'],
    queryFn: () => services.catalogService.getCategories(),
  });
};
