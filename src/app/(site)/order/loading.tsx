import { Skeleton } from "@/components/ui/Skeleton";
import { Spinner } from "@/components/ui/Spinner";

export default function OrderLoading() {
  return (
    <div className="container-px pb-20 pt-10">
      <div className="max-w-2xl">
        <Skeleton className="h-9 w-56" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, g) => (
            <div key={g} className="space-y-3">
              <Skeleton className="h-5 w-32" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4"
                  >
                    <Skeleton className="h-14 w-14 rounded-xl" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-3 w-3/4" />
                    </div>
                    <Skeleton className="h-8 w-20 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <Skeleton className="h-5 w-32" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-xl" />
            ))}
          </div>
          <Skeleton className="mt-4 h-12 w-full rounded-full" />
        </div>
      </div>
      <div className="mt-8 flex items-center justify-center gap-3">
        <Spinner size={20} className="text-brand" />
        <span className="text-sm text-muted">Preparing your order sheet…</span>
      </div>
    </div>
  );
}
