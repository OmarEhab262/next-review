export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-12 animate-pulse">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Image Skeleton */}
        <div className="h-64 bg-gray-200 flex items-center justify-center">
          <div className="w-16 h-16 bg-gray-300 rounded-full"></div>
        </div>

        {/* Content Skeleton */}
        <div className="p-8">
          {/* Title Skeleton */}
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>

          {/* Description Skeleton */}
          <div className="space-y-3 mb-6">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>

          {/* Buttons & Price Skeleton */}
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="h-10 w-28 bg-gray-200 rounded-lg"></div>
              <div className="h-10 w-24 bg-gray-200 rounded-lg"></div>
            </div>
            <div className="h-8 w-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
