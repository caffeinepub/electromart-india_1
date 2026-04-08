import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Spec {
    key: string;
    value: string;
}
export interface ProductsPage {
    total: bigint;
    products: Array<Product>;
}
export interface Product {
    id: bigint;
    originalPrice: bigint;
    name: string;
    description: string;
    discountPercent: bigint;
    specs: Array<Spec>;
    imageUrl: string;
    category: string;
    badge?: string;
    price: bigint;
}
export interface Category {
    id: string;
    icon: string;
    name: string;
}
export interface backendInterface {
    getCategories(): Promise<Array<Category>>;
    getProduct(id: bigint): Promise<Product | null>;
    getProducts(page: bigint, pageSize: bigint, category: string | null): Promise<ProductsPage>;
}
