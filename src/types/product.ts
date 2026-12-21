export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: string;
  gender: string;
  style: string;
  image: string;
  ratio: string;
  popularity: number;
  storeUrl: string;
  description: string;
}
export interface ProductFilters {
  q?: string | undefined;
  category?: string | undefined;
  gender?: string | undefined;
  brand?: string | undefined;
  max?: number | undefined;
  sort?: string | undefined;
  saved?: boolean | undefined;
}
