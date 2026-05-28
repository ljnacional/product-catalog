import { Star } from 'lucide-react';

/**
 * Display product rating as stars with review count
 * @param {Object} props - Component props
 * @param {number} props.rating - Rating value (0-5)
 * @param {number} props.reviewCount - Number of reviews
 * @param {boolean} props.showCount - Show review count
 * @param {boolean} props.compact - Compact layout
 */
export function StarsDisplay({
  rating = 0,
  reviewCount = 0,
  showCount = true,
  compact = false,
}) {
  const stars = Array.from({ length: 5 }).map((_, i) => {
    const isFilled = i < Math.floor(rating);
    const isPartial = i < rating && !isFilled;

    return (
      <Star
        key={i}
        className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'}`}
        style={{
          fill: isFilled ? 'var(--color-starlight)' : isPartial ? 'var(--color-starlight)' : 'transparent',
          fillOpacity: isPartial ? 0.5 : 1,
          color: isFilled || isPartial ? 'var(--color-starlight)' : 'var(--color-lead)',
        }}
      />
    );
  });

  return (
    <div className={`flex items-center gap-${compact ? '1' : '2'}`}>
      <div className="flex gap-0.5">{stars}</div>
      {!compact && (
        <>
          <span className="text-xs text-starlight">{rating.toFixed(1)}</span>
          {showCount && (
            <span className="text-xs text-lead">({reviewCount})</span>
          )}
        </>
      )}
    </div>
  );
}