import { getStockLevel, getStockStatusText, getStockLevelColor } from '../../utils/product.utils';

/**
 * Display product stock status
 * @param {Object} props - Component props
 * @param {number} props.stock - Stock quantity
 * @param {boolean} props.showCount - Show stock count if low
 * @param {boolean} props.compact - Compact layout
 */
export function StockBadge({
  stock = 0,
  showCount = true,
  compact = false,
}) {
  const level = getStockLevel(stock);
  const statusText = getStockStatusText(stock);
  const colorClass = getStockLevelColor(level);

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${colorClass}`} />
        <span className="text-xs text-lead">{statusText}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 border-t border-subtle pt-3">
      <div className={`w-1.5 h-1.5 rounded-full ${colorClass}`} />
      <span className="text-xs text-lead tracking-wide">{statusText}</span>
    </div>
  );
}