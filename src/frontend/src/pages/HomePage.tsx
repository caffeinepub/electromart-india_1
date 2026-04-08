import { CategoryFilter } from "@/components/CategoryFilter";
import { HeroBanner } from "@/components/HeroBanner";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { SkeletonGrid } from "@/components/SkeletonCard";
import { TrustSection } from "@/components/TrustSection";
import { WhatsAppOrderDialog } from "@/components/WhatsAppOrderDialog";
import { Button } from "@/components/ui/button";
import { useCategories, useProducts } from "@/hooks/use-products";
import type { CategoryFilter as CategoryFilterType, Product } from "@/types";
import { useSearch } from "@tanstack/react-router";
import { ChevronDown, Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const PAGE_SIZE = 12;

export default function HomePage() {
  const { category: searchCategory } = useSearch({ from: "/" });
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>(
    searchCategory ?? null,
  );
  const [page, setPage] = useState(0);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const [autoLoadEnabled, setAutoLoadEnabled] = useState(true);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Sync category from URL search params
  useEffect(() => {
    setSelectedCategory(searchCategory ?? null);
  }, [searchCategory]);

  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const {
    data: productsPage,
    isLoading: productsLoading,
    isFetching,
  } = useProducts(page, PAGE_SIZE, selectedCategory);

  // Accumulate products on page change
  useEffect(() => {
    if (!productsPage) return;
    if (page === 0) {
      setAllProducts(productsPage.products);
    } else {
      setAllProducts((prev) => {
        const existingIds = new Set(prev.map((p) => String(p.id)));
        const newOnes = productsPage.products.filter(
          (p) => !existingIds.has(String(p.id)),
        );
        return [...prev, ...newOnes];
      });
    }
  }, [productsPage, page]);

  // Reset when category changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally reset on category change
  useEffect(() => {
    setPage(0);
    setAllProducts([]);
    setAutoLoadEnabled(true);
  }, [selectedCategory]);

  // Infinite scroll via IntersectionObserver
  const handleLoadMore = useCallback(() => {
    if (isFetching || productsLoading) return;
    const total = productsPage ? Number(productsPage.total) : 0;
    if (allProducts.length >= total) return;
    setPage((p) => p + 1);
  }, [isFetching, productsLoading, productsPage, allProducts.length]);

  useEffect(() => {
    if (!autoLoadEnabled) return;
    const el = loadMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          handleLoadMore();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [autoLoadEnabled, handleLoadMore]);

  const handleOrder = (product: Product) => {
    setOrderProduct(product);
    setOrderDialogOpen(true);
  };

  const total = productsPage ? Number(productsPage.total) : 0;
  const hasMore = allProducts.length < total;
  const isInitialLoad =
    productsLoading && page === 0 && allProducts.length === 0;

  return (
    <Layout>
      {/* Hero Banner */}
      <HeroBanner />

      {/* Main content */}
      <div
        id="products"
        className="max-w-7xl mx-auto px-6 lg:px-12 py-14 space-y-10"
      >
        {/* Section heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-body font-semibold uppercase tracking-widest text-primary mb-2">
              Our Collection
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">
              Premium Electronics
            </h2>
          </div>
          {total > 0 && (
            <p className="font-body text-sm text-muted-foreground">
              Showing{" "}
              <span className="text-foreground font-medium">
                {allProducts.length}
              </span>{" "}
              of <span className="text-foreground font-medium">{total}</span>{" "}
              products
            </p>
          )}
        </div>

        {/* Category filter */}
        {!catsLoading && (
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        )}

        {/* Product grid */}
        {isInitialLoad ? (
          <SkeletonGrid count={12} />
        ) : (
          <>
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
              data-ocid="product-grid"
            >
              {allProducts.map((product) => (
                <ProductCard
                  key={String(product.id)}
                  product={product}
                  onOrder={handleOrder}
                />
              ))}
            </div>

            {/* Loading more indicator */}
            {isFetching && page > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mt-1">
                <SkeletonGrid count={4} />
              </div>
            )}

            {/* Auto-load trigger + Load More button */}
            <div
              ref={loadMoreRef}
              className="flex flex-col items-center gap-4 pt-4"
              data-ocid="load-more-trigger"
            >
              {hasMore && !isFetching && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setAutoLoadEnabled(false);
                    handleLoadMore();
                  }}
                  data-ocid="load-more-btn"
                  className="glass-dark border-white/15 text-foreground hover:bg-white/5 hover:border-white/30 font-display font-semibold px-10 py-4 rounded-2xl gradient-border transition-smooth group"
                >
                  {isFetching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
                      Load More Products
                    </>
                  )}
                </Button>
              )}
              {!hasMore && allProducts.length > 0 && (
                <p className="font-body text-sm text-muted-foreground">
                  You've seen all {total} products ✓
                </p>
              )}
            </div>
          </>
        )}
      </div>

      {/* Trust pillars */}
      <TrustSection />

      {/* WhatsApp order dialog */}
      <WhatsAppOrderDialog
        open={orderDialogOpen}
        onClose={() => setOrderDialogOpen(false)}
        productName={orderProduct?.name}
      />
    </Layout>
  );
}
