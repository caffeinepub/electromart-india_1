import { cn } from "@/lib/utils";
import type { Category, CategoryFilter as CategoryFilterType } from "@/types";
import { useRef } from "react";

interface CategoryFilterProps {
  categories: Category[];
  selected: CategoryFilterType;
  onSelect: (id: CategoryFilterType) => void;
}

export function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const allCategory: Category = { id: "all", name: "All Products", icon: "🛒" };
  const allCategories = [allCategory, ...categories];

  return (
    <div className="relative" data-ocid="category-filter">
      {/* Fade gradient on right edge */}
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        ref={scrollRef}
        className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {allCategories.map((cat) => {
          const isActive =
            cat.id === "all" ? selected === null : selected === cat.id;

          return (
            <button
              type="button"
              key={cat.id}
              onClick={() => onSelect(cat.id === "all" ? null : cat.id)}
              data-ocid={`cat-${cat.id}`}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap",
                "font-body font-medium text-sm transition-smooth shrink-0",
                isActive
                  ? "gradient-primary text-white shadow-glow scale-105"
                  : "glass-dark border border-white/8 text-muted-foreground hover:text-foreground hover:border-white/20 hover:bg-white/5",
              )}
              aria-pressed={isActive}
            >
              <span className="text-base leading-none">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryFilter;
