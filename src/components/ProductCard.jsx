import { useCallback, useState, useMemo } from 'react';
import { ShoppingCart, Check, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  calculateDiscountedPrice,
  getStockLevel,
  getProductImages,
  getProductTags,
  getReviewCount,
} from '../utils/product.utils';
import { StarsDisplay } from './common/StarsDisplay';
import { StockBadge } from './common/StockBadge';
import { PriceDisplay } from './common/PriceDisplay';

/**
 * Product card displayed in grid
 */
export function ProductCard({ product, onQuickView, onAddToCart, index }) {
  const [addedToCart, setAddedToCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Memoize computed values
  const inStock = useMemo(() => product.stock > 0, [product.stock]);
  const stockLevel = useMemo(() => getStockLevel(product.stock), [product.stock]);
  const discountedPrice = useMemo(
    () => calculateDiscountedPrice(product.price, product.discountPercentage),
    [product.price, product.discountPercentage]
  );
  const reviewCount = useMemo(() => getReviewCount(product), [product.reviews]);
  const tags = useMemo(() => getProductTags(product, 3), [product.tags]);
  const images = useMemo(() => getProductImages(product), [product.images, product.thumbnail]);

  const handleAddToCart = useCallback(
    (e) => {
      e.stopPropagation();
      if (!inStock || addedToCart) return;
      setAddedToCart(true);
      onAddToCart(product.id);
      setTimeout(() => setAddedToCart(false), 2000);
    },
    [inStock, addedToCart, onAddToCart, product.id]
  );

  const handleQuickView = useCallback(
    (e) => {
      e.stopPropagation();
      onQuickView(product);
    },
    [onQuickView, product]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.32 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden cursor-pointer transition-fast ${
        hovered ? 'bg-graphite' : 'bg-midnight-slate'
      }`}
      role="article"
      aria-label={product.title}
    >
      {/* Image Section */}
      <div
        className="relative overflow-hidden aspect-product bg-deep-space"
        onClick={handleQuickView}
      >
        {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-graphite" />}
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-fast ${
            hovered ? 'scale-104' : 'scale-100'
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Hover Overlay */}
        <div
          className="absolute inset-0 transition-base pointer-events-none"
          style={{
            background: 'rgba(23,23,33, var(--opacity-overlay-light))',
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Discount Badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute top-3 left-3 z-10">
            <span className="text-caption tracking-wide uppercase text-pure-white bg-mercury-blue px-2 py-0.5">
              -{Math.round(product.discountPercentage)}%
            </span>
          </div>
        )}

        {/* Quick View Button */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none"
          style={{ opacity: hovered ? 1 : 0, transition: 'opacity var(--transition-fast)' }}
        >
          <button
            onClick={handleQuickView}
            className="flex items-center gap-2 pointer-events-auto transition-fast hover:bg-graphite text-xs tracking-wide uppercase text-starlight bg-midnight-slate border border-subtle px-5 py-2.5 rounded-inputs"
            aria-label="Quick view product"
          >
            <Eye className="w-3 h-3" /> View
          </button>
        </div>

        {/* Out of Stock Overlay */}
        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-deep-space/65 backdrop-blur-sm">
            <span className="text-xs text-silver uppercase tracking-wide border border-subtle px-4 py-1.5">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Brand and Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-caption uppercase tracking-widest text-lead">
            {product.brand}
          </span>
          <StarsDisplay rating={product.rating} reviewCount={reviewCount} compact />
        </div>

        {/* Title */}
        <h3 className="mb-1.5 truncate text-heading font-display text-starlight">
          {product.title}
        </h3>

        {/* Description */}
        <p className="mb-1.5 truncate-lines-2 text-xs text-lead leading-relaxed">
          {product.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-1.5">
          {tags.map((tag) => (
            <span key={tag} className="text-caption text-lead bg-graphite px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>

        {/* Stock Status */}
        <StockBadge stock={product.stock} />

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between mt-4">
          <PriceDisplay
            price={product.price}
            discountPercentage={product.discountPercentage}
            compact
          />

          <AnimatePresence mode="wait">
            <motion.button
              key={addedToCart ? 'added' : 'add'}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={handleAddToCart}
              disabled={!inStock}
              className={`flex items-center gap-1.5 transition-fast text-xs tracking-wide uppercase px-5 py-2 rounded-inputs border ${
                !inStock
                  ? 'bg-graphite text-lead border-subtle cursor-not-allowed opacity-50'
                  : addedToCart
                    ? 'bg-graphite text-silver border-subtle'
                    : 'bg-mercury-blue text-white border-mercury-blue hover:opacity-90'
              }`}
              aria-label={addedToCart ? 'Added to cart' : 'Add to cart'}
            >
              {addedToCart ? (
                <>
                  <Check className="w-3 h-3" /> Added
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3 h-3" /> Add
                </>
              )}
            </motion.button>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}