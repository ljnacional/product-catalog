import { useCallback, useEffect, useState } from 'react';
import { X, ShoppingCart, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useImageGallery } from '../hooks/useImageGallery';
import {
  calculateDiscountedPrice,
  getProductImages,
  getProductTags,
  getReviewCount,
  isProductInStock,
} from '../utils/product.utils';
import { StarsDisplay } from './common/StarsDisplay';
import { StockBadge } from './common/StockBadge';
import { PriceDisplay } from './common/PriceDisplay';

/**
 * Image gallery component for modal
 */
function ImageGallery({ images, discountPercentage, inStock, productTitle }) {
  const {
    activeImageIndex,
    imageDirection,
    nextImage,
    prevImage,
    goToImage,
    hasMultipleImages,
  } = useImageGallery(images);

  return (
    <div className="flex flex-col border-b sm:border-b-0 sm:border-r border-subtle">
      {/* Main Image */}
      <div className="relative overflow-hidden aspect-square bg-deep-space">
        <AnimatePresence mode="wait" custom={imageDirection}>
          <motion.img
            key={`${activeImageIndex}`}
            custom={imageDirection}
            variants={{
              enter: (dir) => ({ x: dir * 40, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (dir) => ({ x: dir * -40, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.22, ease: 'easeOut' }}
            src={images[activeImageIndex]}
            alt={`${productTitle} view ${activeImageIndex + 1}`}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-mercury-blue text-white px-2.5 py-1 text-caption tracking-wider uppercase">
            -{Math.round(discountPercentage)}% OFF
          </div>
        )}

        {/* Out of Stock Overlay */}
        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-deep-space/60 backdrop-blur-sm">
            <span className="text-xs text-silver tracking-widest uppercase border border-subtle px-4 py-1.5">
              OUT OF STOCK
            </span>
          </div>
        )}

        {/* Navigation Arrows */}
        {hasMultipleImages && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center bg-midnight-slate/80 border border-subtle hover:bg-midnight-slate transition-fast"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center bg-midnight-slate/80 border border-subtle hover:bg-midnight-slate transition-fast"
              aria-label="Next image"
            >
              <ChevronRight className="w-3.5 h-3.5 text-white" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {hasMultipleImages && (
        <div className="flex border-t border-subtle overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => goToImage(i)}
              className="relative flex-1 min-w-[80px] aspect-square bg-deep-space overflow-hidden hover:opacity-80 transition-fast"
              aria-label={`View image ${i + 1}`}
              aria-pressed={activeImageIndex === i}
            >
              <img
                src={src}
                alt={`Thumbnail ${i + 1}`}
                className={`w-full h-full object-cover transition-fast ${
                  activeImageIndex === i ? 'opacity-100' : 'opacity-40'
                }`}
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-mercury-blue transition-fast ${
                  activeImageIndex === i ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Product details section for modal
 */
function ProductDetails({ product, onAddToCart, addedToCart }) {
  const handleAddToCart = useCallback(() => {
    if (isProductInStock(product) && !addedToCart) {
      onAddToCart(product.id);
    }
  }, [product, onAddToCart, addedToCart]);

  const inStock = isProductInStock(product);
  const tags = getProductTags(product);
  const reviewCount = getReviewCount(product);

  return (
    <div className="p-6 flex flex-col">
      {/* Meta */}
      <span className="mb-2 text-caption uppercase tracking-widest text-lead">
        {product.brand} · {product.category}
      </span>

      {/* Title */}
      <h2 className="mb-3 text-heading-lg font-display text-starlight leading-snug">
        {product.title}
      </h2>

      {/* Rating */}
      <div className="mb-4">
        <StarsDisplay rating={product.rating} reviewCount={reviewCount} />
      </div>

      {/* Description */}
      <p className="mb-5 text-xs text-silver leading-relaxed tracking-wide">
        {product.description}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {tags.map((tag) => (
            <span key={tag} className="text-caption text-lead bg-graphite px-2.5 py-1 tracking-wider">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Price */}
      <div className="mt-auto pt-5">
        <PriceDisplay
          price={product.price}
          discountPercentage={product.discountPercentage}
          large
        />
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={!inStock}
        className={`flex items-center justify-center gap-2 py-3.5 px-6 rounded-inputs text-sm tracking-wider transition-fast font-medium ${
          !inStock
            ? 'bg-graphite text-lead cursor-not-allowed border border-subtle opacity-50'
            : addedToCart
              ? 'bg-graphite text-silver border border-subtle'
              : 'bg-mercury-blue text-white hover:opacity-90'
        }`}
        aria-label={addedToCart ? 'Added to cart' : 'Add to cart'}
      >
        {addedToCart ? (
          <>
            <Check className="w-4 h-4" /> Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </>
        )}
      </button>
    </div>
  );
}

/**
 * Product detail modal with image gallery
 */
export function ProductDetailModal({ product, onAddToCart, onClose }) {
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (product) {
      setAddedToCart(false);
    }
  }, [product]);

  const handleAddToCart = useCallback(
    (id) => {
      setAddedToCart(true);
      onAddToCart(id);
      setTimeout(() => setAddedToCart(false), 2000);
    },
    [onAddToCart]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!product) return null;

  const images = getProductImages(product);
  const inStock = isProductInStock(product);

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-modal-backdrop bg-deep-space/90 backdrop-blur-md"
        onClick={onClose}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Close modal"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: 'spring', damping: 32, stiffness: 400 }}
        className="fixed inset-0 m-auto z-modal w-[calc(100%-2rem)] max-w-3xl h-fit max-h-[90vh] overflow-y-auto bg-midnight-slate border border-subtle"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 flex items-center justify-center w-8 h-8 transition-fast hover:bg-graphite border border-subtle bg-midnight-slate"
          aria-label="Close modal"
        >
          <X className="w-3.5 h-3.5 text-silver" />
        </button>

        {/* Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <ImageGallery
            images={images}
            discountPercentage={product.discountPercentage}
            inStock={inStock}
            productTitle={product.title}
          />
          <ProductDetails
            product={product}
            onAddToCart={handleAddToCart}
            addedToCart={addedToCart}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}