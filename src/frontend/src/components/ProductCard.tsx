import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

const BADGE_STYLES: Record<string, string> = {
  New: "bg-blue-500/15 text-blue-400 border-blue-500/25",
  "Best Seller": "bg-amber-500/15 text-amber-400 border-amber-500/25",
  "Hot Deal": "bg-rose-500/15 text-rose-400 border-rose-500/25",
  Trending: "bg-violet-500/15 text-violet-400 border-violet-500/25",
};

function getBadgeStyle(badge: string): string {
  return BADGE_STYLES[badge] ?? "bg-primary/15 text-primary border-primary/25";
}

export function ProductCard({ product, onOrder }: ProductCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleOrderClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onOrder(product);
  };

  const badge =
    product.badge && product.badge.length > 0 ? product.badge[0] : null;
  const primarySpec = product.specs[0];
  const priceNum = Number(product.price);
  const origNum = Number(product.originalPrice);
  const discNum = Number(product.discountPercent);

  return (
    <Link
      to="/product/$id"
      params={{ id: String(product.id) }}
      ref={cardRef}
      data-ocid={`product-card-${product.id}`}
      className={cn(
        "group relative rounded-2xl overflow-hidden product-card-hover block",
        "glass-dark border border-white/8 hover:border-primary/30",
        "transition-all duration-500",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
      )}
      style={{ transitionDelay: "0ms" }}
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-white/3 to-white/1">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        {badge && (
          <div className="absolute top-3 left-3">
            <span
              className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-body font-semibold border",
                getBadgeStyle(badge),
              )}
            >
              {badge}
            </span>
          </div>
        )}

        {/* Discount badge */}
        {discNum > 0 && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-display font-bold bg-rose-500 text-white">
              -{discNum}%
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        {/* Category tag */}
        <span className="text-xs font-body font-medium text-primary/80 uppercase tracking-wider">
          {product.category}
        </span>

        {/* Product name */}
        <h3 className="font-display font-semibold text-sm leading-snug text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {product.name}
        </h3>

        {/* Key spec */}
        {primarySpec && (
          <p className="text-xs font-body text-muted-foreground truncate">
            {primarySpec.key}: {primarySpec.value}
          </p>
        )}

        {/* Price row */}
        <div className="flex items-center justify-between pt-2 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-display font-bold text-base text-foreground">
              ₹{priceNum.toLocaleString("en-IN")}
            </span>
            {origNum > priceNum && (
              <span className="text-xs font-body text-muted-foreground line-through">
                ₹{origNum.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleOrderClick}
            aria-label={`Order ${product.name} on WhatsApp`}
            data-ocid={`product-order-${product.id}`}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/25 text-[#25D366] text-xs font-body font-semibold hover:bg-[#25D366] hover:text-white transition-smooth active:scale-95"
          >
            <SiWhatsapp className="w-3.5 h-3.5" />
            Order
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
