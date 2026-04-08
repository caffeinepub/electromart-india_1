export interface Spec {
  key: string;
  value: string;
}

export interface Product {
  id: bigint;
  name: string;
  description: string;
  price: bigint;
  originalPrice: bigint;
  discountPercent: bigint;
  category: string;
  imageUrl: string;
  specs: Spec[];
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface ProductsPage {
  products: Product[];
  total: bigint;
}

export type CategoryFilter = string | null;
