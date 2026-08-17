export function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md animate-pulse space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-4 bg-gray-200 rounded w-1/3" />
        <div className="h-4 bg-gray-200 rounded w-16" />
      </div>
      <div className="h-7 bg-gray-200 rounded w-2/3" />
      <div className="h-12 bg-gray-100 rounded-2xl w-full" />
      <div className="grid grid-cols-3 gap-3 pt-2">
        <div className="h-14 bg-gray-100 rounded-2xl" />
        <div className="h-14 bg-gray-100 rounded-2xl" />
        <div className="h-14 bg-gray-100 rounded-2xl" />
      </div>
    </div>
  );
}
