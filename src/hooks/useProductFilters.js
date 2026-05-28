import { useState, useCallback, useMemo } from 'react';

const DEFAULT_FILTERS = {
  brand: 'All',
  inStockOnly: false,
  discountOnly: false,
};

/**
 * Manage product filtering state and operations
 * @param {Array} products - Array of product objects
 * @param {Object} initialFilters - Initial filter state
 * @returns {Object} Filters state and handlers
 */
export function useProductFilters(products = [], initialFilters = DEFAULT_FILTERS) {
  const [filters, setFilters] = useState(initialFilters);

  const updateFilter = useCallback((filterKey, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: value,
    }));
  }, []);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const availableBrands = useMemo(() => {
    const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];
    return ['All', ...brands.sort()];
  }, [products]);

  return {
    filters,
    updateFilter,
    updateFilters,
    resetFilters,
    availableBrands,
  };
}