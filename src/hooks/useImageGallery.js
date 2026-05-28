import { useState, useCallback, useEffect } from 'react';

/**
 * Manage image gallery state and navigation
 * @param {Array} images - Array of image URLs
 * @returns {Object} Gallery state and handlers
 */
export function useImageGallery(images = []) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageDirection, setImageDirection] = useState(1);

  // Reset active image when images array changes
  useEffect(() => {
    setActiveImageIndex(0);
    setImageDirection(1);
  }, [images]);

  const goToImage = useCallback((index) => {
    const newIndex = Math.max(0, Math.min(index, images.length - 1));
    setImageDirection(newIndex > activeImageIndex ? 1 : -1);
    setActiveImageIndex(newIndex);
  }, [activeImageIndex, images.length]);

  const nextImage = useCallback(() => {
    const newIndex = (activeImageIndex + 1) % images.length;
    setImageDirection(1);
    setActiveImageIndex(newIndex);
  }, [activeImageIndex, images.length]);

  const prevImage = useCallback(() => {
    const newIndex = (activeImageIndex - 1 + images.length) % images.length;
    setImageDirection(-1);
    setActiveImageIndex(newIndex);
  }, [activeImageIndex, images.length]);

  return {
    activeImageIndex,
    imageDirection,
    currentImage: images[activeImageIndex],
    totalImages: images.length,
    hasMultipleImages: images.length > 1,
    goToImage,
    nextImage,
    prevImage,
  };
}