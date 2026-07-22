  function VideoComponentSkeleton() {
  return (
    <div className="card bg-base-100 shadow animate-pulse">
      <figure className="relative px-4 pt-4">
        <div
          className="w-full rounded-xl bg-base-300"
          style={{ aspectRatio: "9/16" }}
        />
      </figure>

      <div className="card-body p-4 space-y-3">
        {/* Title */}
        <div className="h-6 w-3/4 rounded bg-base-300" />

        {/* Description */}
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-base-300" />
          <div className="h-4 w-5/6 rounded bg-base-300" />
        </div>
      </div>
    </div>
  );
}


export default function VideoGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <VideoComponentSkeleton key={index} />
      ))}
    </div>
  );
}