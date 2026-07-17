export interface CatalogCategory {
  sys_id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CatalogItem {
  sys_id: string;
  name: string;
  short_description: string;
  description: string;
  price: string;
  category: CatalogCategory;
  picture?: string;
}
