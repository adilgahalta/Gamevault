"use client";

export function CardSkeleton() {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-md border border-border h-full flex flex-col animate-pulse">
      {/* Cover Image Skeleton */}
      <div className="w-full aspect-3/4 bg-muted" />

      {/* Content Skeleton */}
      <div className="flex-1 p-4 flex flex-col gap-3">
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-3 bg-muted rounded w-1/2" />
        </div>

        <div className="flex gap-2">
          <div className="h-5 bg-muted rounded px-2 w-16" />
          <div className="h-5 bg-muted rounded px-2 w-16" />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="h-4 bg-muted rounded w-20" />
          <div className="h-4 bg-muted rounded w-12" />
        </div>
      </div>
    </div>
  );
}

export function GameDetailSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Back Button Skeleton */}
      <div className="h-5 bg-muted rounded w-20" />

      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Cover Image */}
        <div className="space-y-4">
          <div className="aspect-3/4 bg-muted rounded-lg" />
          <div className="h-10 bg-muted rounded" />
        </div>

        {/* Details */}
        <div className="md:col-span-2 space-y-6">
          {/* Title */}
          <div className="space-y-3">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-5 bg-muted rounded w-1/2" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-lg p-4"
              >
                <div className="h-3 bg-muted rounded w-12 mb-2" />
                <div className="h-6 bg-muted rounded w-20" />
              </div>
            ))}
          </div>

          {/* Genres, Platforms, Tags */}
          {[...Array(3)].map((_, i) => (
            <div key={i}>
              <div className="h-4 bg-muted rounded w-16 mb-2" />
              <div className="flex gap-2 flex-wrap">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="h-6 bg-muted rounded w-20" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="bg-card border border-border rounded-lg p-8 space-y-3">
        <div className="h-6 bg-muted rounded w-20" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-4 bg-muted rounded w-full" />
        ))}
      </div>

      {/* Screenshots Gallery */}
      <div className="space-y-6">
        <div className="h-6 bg-muted rounded w-32" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="aspect-video bg-muted rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function GamesGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(count)].map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function FiltersSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6 animate-pulse">
      {/* Search */}
      <div>
        <div className="h-4 bg-muted rounded w-24 mb-2" />
        <div className="h-10 bg-muted rounded w-full" />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <div className="h-4 bg-muted rounded w-20 mb-3" />
            <div className="flex gap-2 flex-wrap">
              {[...Array(3)].map((_, j) => (
                <div key={j} className="h-6 bg-muted rounded w-16" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
