import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Category, Product, ProductsPage } from "../types";

export function useProducts(
  page: number,
  pageSize: number,
  category: string | null,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ProductsPage>({
    queryKey: ["products", page, pageSize, category],
    queryFn: async () => {
      if (!actor) return { products: [], total: BigInt(0) };
      return actor.getProducts(
        BigInt(page),
        BigInt(pageSize),
        category,
      ) as Promise<ProductsPage>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getProduct(id) as Promise<Product | null>;
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories() as Promise<Category[]>;
    },
    enabled: !!actor && !isFetching,
  });
}
