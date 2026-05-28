/**
 * Loading skeleton placeholder
 * @param {Object} props - Component props
 * @param {number} props.count - Number of skeleton items
 * @param {number} props.cols - Number of grid columns
 */
export function LoadingSkeleton({ count = 9, cols = 3 }) {
  const gridColsClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3',
  }[cols] || 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3';

  return (
    <div className={`grid gap-px border border-subtle bg-opacity-20 ${gridColsClass}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-midnight-slate p-0 flex flex-col h-full animate-pulse"
        >
          <div className="w-full aspect-product bg-graphite" />
          <div className="p-5 flex flex-col gap-3">
            <div className="w-16 h-3 bg-graphite rounded-sm" />
            <div className="w-3/4 h-5 bg-graphite rounded-sm" />
            <div className="w-full h-10 bg-graphite rounded-sm" />
            <div className="w-24 h-6 bg-graphite rounded-sm mt-auto" />
          </div>
        </div>
      ))}
    </div>
  );
}