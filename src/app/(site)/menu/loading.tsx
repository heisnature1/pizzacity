import { MenuGridSkeleton, Skeleton } from "@/components/ui/Skeleton";
import { Spinner } from "@/components/ui/Spinner";

export default function MenuLoading() {
  return (
    <div className="container-px pt-10">
      <div className="max-w-2xl">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="mt-3 h-4 w-80 max-w-full" />
      </div>
      <div className="mt-7 flex flex-wrap gap-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-20 rounded-full" />
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-3 py-2">
        <Spinner size={20} className="text-brand" />
        <span className="text-sm text-muted">Loading the menu…</span>
      </div>
      <div className="mt-6">
        <MenuGridSkeleton count={8} />
      </div>
    </div>
  );
}
