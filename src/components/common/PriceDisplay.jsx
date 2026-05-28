import { calculateDiscountedPrice, calculateSavings } from '../../utils/product.utils';

/**
 * Display product price with discount
 * @param {Object} props - Component props
 * @param {number} props.price - Original price
 * @param {number} props.discountPercentage - Discount percentage
 * @param {boolean} props.large - Large display variant
 * @param {boolean} props.compact - Compact layout
 */
export function PriceDisplay({
  price = 0,
  discountPercentage = 0,
  large = false,
  compact = false,
}) {
  const hasDiscount = discountPercentage > 0;
  const discountedPrice = calculateDiscountedPrice(price, discountPercentage);
  const savings = hasDiscount ? calculateSavings(price, discountedPrice) : 0;

  if (compact) {
    return (
      <div className="flex items-baseline gap-2">
        <span className={`${large ? 'text-display' : 'text-heading'} font-display text-starlight`}>
          ${discountedPrice}
        </span>
        {hasDiscount && (
          <span className="text-xs text-lead line-through">
            ${price.toFixed(2)}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-baseline gap-2.5 mb-4">
      <span className={`${large ? 'text-display' : 'text-heading'} font-display text-starlight`}>
        ${discountedPrice}
      </span>
      {hasDiscount && (
        <>
          <span className="text-sm text-lead line-through">
            ${price.toFixed(2)}
          </span>
          <span className="text-xs text-silver">
            Save ${savings}
          </span>
        </>
      )}
    </div>
  );
}