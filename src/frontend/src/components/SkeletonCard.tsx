import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/5 glass-dark">
      <Skeleton className="w-full aspect-square bg-muted/30" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-3 w-16 rounded bg-muted/30" />
        <Skeleton className="h-4 w-full rounded bg-muted/30" />
        <Skeleton className="h-3 w-3/4 rounded bg-muted/20" />
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-5 w-20 rounded bg-muted/30" />
          <Skeleton className="h-8 w-24 rounded-lg bg-muted/20" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export default SkeletonCard;
