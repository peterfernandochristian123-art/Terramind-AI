import { SkeletonCard } from "@/components/ui/LoadingState";

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-white/8" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <div className="grid gap-6 lg:grid-cols-12">
        <SkeletonCard className="h-64 lg:col-span-7" />
        <SkeletonCard className="h-64 lg:col-span-5" />
      </div>
    </div>
  );
}
