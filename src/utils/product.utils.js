/**
 * Calculate the discounted price based on discount percentage
 * @param {number} price - Original price
 * @param {number} discountPercentage - Discount percentage (0-100)
 * @returns {string} Discounted price formatted to 2 decimal places
 */
export const calculateDiscountedPrice = (price, discountPercentage) => {
  if (!price || !discountPercentage) return price?.toFixed(2) || '0.00';
  return (price * (1 - discountPercentage / 100)).toFixed(2);
};

/**
 * Calculate savings amount
 * @param {number} originalPrice - Original price
 * @param {number} discountedPrice - Discounted price
 * @returns {string} Savings formatted to 2 decimal places
 */
export const calculateSavings = (originalPrice, discountedPrice) => {
  return (originalPrice - discountedPrice).toFixed(2);
};

/**
 * Determine stock level based on quantity
 * @param {number} stock - Current stock quantity
 * @returns {string} Stock level: 'high', 'mid', 'low', or 'none'
 */
export const getStockLevel = (stock) => {
  if (stock > 50) return 'high';
  if (stock > 20) return 'mid';
  if (stock > 0) return 'low';
  return 'none';
};

/**
 * Get stock status text
 * @param {number} stock - Current stock quantity
 * @returns {string} Human-readable stock status
 */
export const getStockStatusText = (stock) => {
  if (stock > 50) return 'In stock';
  if (stock > 20) return 'In stock';
  if (stock > 0) return `Only ${stock} left`;
  return 'Out of stock';
};

/**
 * Get review count from product
 * @param {Object} product - Product object
 * @returns {number} Number of reviews
 */
export const getReviewCount = (product) => {
  return product?.reviews?.length || 0;
};

/**
 * Get product images with fallback
 * @param {Object} product - Product object
 * @returns {string[]} Array of image URLs
 */
export const getProductImages = (product) => {
  return product?.images || [product?.thumbnail] || [];
};

/**
 * Get product tags with limit
 * @param {Object} product - Product object
 * @param {number} limit - Maximum tags to return
 * @returns {string[]} Array of tags
 */
export const getProductTags = (product, limit = 3) => {
  return (product?.tags || []).slice(0, limit);
};

/**
 * Check if product is in stock
 * @param {Object} product - Product object
 * @returns {boolean} True if in stock
 */
export const isProductInStock = (product) => {
  return product?.stock > 0;
};

/**
 * Check if product has discount
 * @param {Object} product - Product object
 * @returns {boolean} True if has discount
 */
export const hasDiscount = (product) => {
  return product?.discountPercentage > 0;
};

/**
 * Normalize product data with defaults
 * @param {Object} product - Raw product object
 * @returns {Object} Normalized product with safe defaults
 */
export const normalizeProduct = (product) => {
  return {
    ...product,
    stock: product?.stock || 0,
    price: product?.price || 0,
    discountPercentage: product?.discountPercentage || 0,
    rating: product?.rating || 0,
    reviews: product?.reviews || [],
    tags: product?.tags || [],
    images: getProductImages(product),
  };
};

/**
 * Get stock level color
 * @param {string} level - Stock level ('high', 'mid', 'low', 'none')
 * @returns {string} Color class name
 */
export const getStockLevelColor = (level) => {
  const colors = {
    high: 'bg-starlight',
    mid: 'bg-silver',
    low: 'bg-lead',
    none: 'bg-graphite',
  };
  return colors[level] || 'bg-graphite';
};