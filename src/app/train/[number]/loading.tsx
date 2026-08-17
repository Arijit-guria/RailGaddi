import { SkeletonCard } from '../../../components/ui/SkeletonCard';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <SkeletonCard />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-[500px] bg-gray-200 rounded-3xl animate-pulse" />
        <div className="lg:col-span-5 space-y-4">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  );
}
