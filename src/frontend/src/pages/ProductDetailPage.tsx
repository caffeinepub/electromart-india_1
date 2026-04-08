import { Layout } from "@/components/Layout";
import { SkeletonCard } from "@/components/SkeletonCard";
import { WhatsAppOrderDialog } from "@/components/WhatsAppOrderDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProduct, useProducts } from "@/hooks/use-products";
import type { Product } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Package,
  Phone,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";

/* ── Thumbnail images from Unsplash based on category ─────────────────── */
function getAngleImages(product: Product): string[] {
  const cats: Record<string, string[]> = {
    smartphones: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    ],
    laptops: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80",
    ],
    audio: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80",
    ],
    watches: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600&q=80",
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600&q=80",
    ],
    gaming: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&q=80",
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=600&q=80",
    ],
    home: [
      "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=600&q=80",
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
      "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=600&q=80",
    ],
  };
  const fallbacks = cats[product.category.toLowerCase()] ?? cats.smartphones;
  return [product.imageUrl, ...fallbacks.slice(0, 2)];
}

/* ── Feature bullets from description ─────────────────────────────────── */
function parseFeatures(description: string): string[] {
  const parts = description
    .split(/[.•|]/g)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.slice(0, 6);
}

/* ── Skeleton for loading state ────────────────────────────────────────── */
function ProductDetailSkeleton() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <Skeleton className="h-5 w-56 bg-muted/30 mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <Skeleton className="w-full aspect-square rounded-2xl bg-muted/30" />
          <div className="flex gap-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="w-20 h-20 rounded-xl bg-muted/20" />
            ))}
          </div>
        </div>
        <div className="space-y-5 pt-2">
          <Skeleton className="h-4 w-24 bg-muted/30" />
          <Skeleton className="h-8 w-3/4 bg-muted/30" />
          <Skeleton className="h-6 w-32 bg-muted/20" />
          <Skeleton className="h-24 w-full bg-muted/20 rounded-xl" />
          <Skeleton className="h-14 w-full bg-muted/20 rounded-xl" />
          <Skeleton className="h-12 w-full bg-muted/20 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

/* ── Related Products ──────────────────────────────────────────────────── */
function RelatedProducts({
  currentId,
  category,
}: {
  currentId: bigint;
  category: string;
}) {
  const { data } = useProducts(0, 8, category);
  const related =
    data?.products.filter((p) => p.id !== currentId).slice(0, 4) ?? [];

  if (related.length === 0) return null;

  return (
    <section className="mt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-display text-2xl font-bold text-foreground mb-8">
          You May Also Like
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {related.map((product, i) => (
            <motion.div
              key={product.id.toString()}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Link
                to="/product/$id"
                params={{ id: product.id.toString() }}
                data-ocid="related-product-card"
                className="group block rounded-2xl overflow-hidden border border-white/5 glass-dark product-card-hover"
              >
                <div className="relative overflow-hidden bg-muted/10 aspect-square">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-2 left-2 text-xs font-body font-semibold px-2 py-0.5 rounded-full gradient-primary text-white">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-xs font-body text-muted-foreground mb-1 capitalize">
                    {product.category}
                  </p>
                  <p className="text-sm font-display font-semibold text-foreground line-clamp-2 leading-tight mb-2">
                    {product.name}
                  </p>
                  <p className="text-base font-display font-bold gradient-text">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Main Page ─────────────────────────────────────────────────────────── */
export default function ProductDetailPage() {
  const { id } = useParams({ from: "/product/$id" });
  const productId = id ? BigInt(id) : null;
  const { data: product, isLoading } = useProduct(productId);
  const [activeImg, setActiveImg] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (isLoading) {
    return (
      <Layout>
        <ProductDetailSkeleton />
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div
          data-ocid="product-not-found"
          className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 pt-20"
        >
          <div className="w-24 h-24 rounded-full bg-muted/20 flex items-center justify-center mb-2">
            <Package className="w-10 h-10 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Product Not Found
          </h1>
          <p className="text-sm font-body text-muted-foreground max-w-xs text-center">
            The product you're looking for doesn't exist or may have been
            removed.
          </p>
          <Link to="/" search={{}}>
            <Button
              data-ocid="not-found-back-btn"
              className="gradient-primary text-white font-display font-semibold"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Store
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const images = getAngleImages(product);
  const features = parseFeatures(product.description);
  const discountPct = Number(product.discountPercent);
  const price = Number(product.price);
  const originalPrice = Number(product.originalPrice);

  return (
    <Layout>
      <div className="pt-28 pb-8 px-6 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav
          data-ocid="breadcrumb"
          className="flex items-center gap-1.5 text-sm font-body text-muted-foreground mb-8"
        >
          <Link
            to="/"
            search={{}}
            className="hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to="/"
            search={{ category: product.category }}
            className="hover:text-foreground transition-colors capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-foreground line-clamp-1 max-w-xs">
            {product.name}
          </span>
        </nav>

        {/* Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          {/* ── LEFT: Image Gallery ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col gap-4"
          >
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl glass-dark border border-white/5 aspect-square group">
              <motion.img
                key={activeImg}
                src={images[activeImg]}
                alt={product.name}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-smooth duration-700"
              />
              {/* Discount badge */}
              {discountPct > 0 && (
                <div className="absolute top-4 left-4">
                  <span className="font-display font-bold text-sm px-3 py-1 rounded-full bg-rose-500/90 text-white shadow-lg">
                    -{discountPct}% OFF
                  </span>
                </div>
              )}
              {/* Glow overlay on hover */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-primary/10 to-transparent" />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    aria-label={`View image ${i + 1}`}
                    data-ocid={`thumbnail-${i}`}
                    className={`relative overflow-hidden rounded-xl aspect-square w-20 flex-shrink-0 border-2 transition-smooth ${
                      activeImg === i
                        ? "border-primary shadow-glow scale-105"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} angle ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* ── RIGHT: Product Info ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.1,
            }}
            className="flex flex-col gap-5"
          >
            {/* Category + Badge */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="outline"
                className="font-body text-xs capitalize border-primary/30 text-primary"
              >
                {product.category}
              </Badge>
              {product.badge && (
                <Badge className="font-body text-xs gradient-primary text-white border-0">
                  {product.badge}
                </Badge>
              )}
              {/* Rating stars decoration */}
              <span className="flex items-center gap-0.5 ml-auto">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-3.5 h-3.5 ${s <= 4 ? "text-amber-400 fill-amber-400" : "text-muted-foreground"}`}
                  />
                ))}
                <span className="text-xs font-body text-muted-foreground ml-1">
                  4.5
                </span>
              </span>
            </div>

            {/* Name */}
            <h1
              data-ocid="product-name"
              className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold text-foreground leading-tight"
            >
              {product.name}
            </h1>

            {/* Price */}
            <div
              data-ocid="product-price"
              className="flex items-baseline gap-3 flex-wrap"
            >
              <span className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                ₹{price.toLocaleString("en-IN")}
              </span>
              {originalPrice > price && (
                <>
                  <span className="font-body text-lg text-muted-foreground line-through">
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>
                  {discountPct > 0 && (
                    <span className="font-display text-sm font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30">
                      Save {discountPct}%
                    </span>
                  )}
                </>
              )}
            </div>

            {/* Delivery note */}
            <div
              data-ocid="delivery-note"
              className="flex items-center gap-2.5 p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20"
            >
              <Truck className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <p className="text-sm font-body text-amber-300">
                Delivery charges applicable. Estimated delivery 4-7 days.
              </p>
            </div>

            {/* Features */}
            {features.length > 0 && (
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                  Key Features
                </h3>
                <ul data-ocid="features-list" className="space-y-2">
                  {features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm font-body text-muted-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {/* WhatsApp Order Button */}
              <button
                type="button"
                data-ocid="whatsapp-order-btn"
                onClick={() => setDialogOpen(true)}
                className="flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-display font-bold text-base text-white transition-smooth shadow-lg hover:shadow-glow active:scale-95"
                style={{
                  background:
                    "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
                }}
              >
                <SiWhatsapp className="w-5 h-5" />
                Order on WhatsApp
              </button>

              {/* Call to Order */}
              <a
                href="tel:+919568149538"
                data-ocid="call-order-btn"
                className="sm:w-auto flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl font-display font-semibold text-sm text-foreground glass-dark border border-white/10 hover:border-primary/40 hover:bg-primary/5 transition-smooth"
              >
                <Phone className="w-4 h-4 text-primary" />
                Call to Order
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-4 flex-wrap pt-1">
              {[
                { icon: ShieldCheck, label: "Genuine Product" },
                { icon: Star, label: "Best Price" },
                { icon: Truck, label: "Tracked Delivery" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 text-xs font-body text-muted-foreground"
                >
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Specs Table ────────────────────────────────────────── */}
        {product.specs.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            data-ocid="specs-section"
            className="mt-16"
          >
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              Specifications
            </h2>
            <div className="rounded-2xl overflow-hidden border border-white/5 glass-dark">
              <table className="w-full">
                <tbody>
                  {product.specs.map((spec, i) => (
                    <tr
                      key={spec.key}
                      className={`flex sm:table-row border-b border-white/5 last:border-0 ${
                        i % 2 === 0 ? "bg-white/[0.02]" : ""
                      }`}
                    >
                      <td className="py-3.5 px-5 text-sm font-display font-semibold text-muted-foreground w-2/5 min-w-[140px]">
                        {spec.key}
                      </td>
                      <td className="py-3.5 px-5 text-sm font-body text-foreground">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>
        )}
      </div>

      {/* Related Products */}
      <RelatedProducts currentId={product.id} category={product.category} />

      {/* WhatsApp Order Dialog */}
      <WhatsAppOrderDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        productName={product.name}
      />
    </Layout>
  );
}
