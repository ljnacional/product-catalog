import { useState, useEffect, useCallback, useMemo } from 'react';
import { Search, SlidersHorizontal, Grid3X3, LayoutList, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { getSmartphones } from '../services/api';
import { filterBySearch } from '../hooks/useSearch';
import { useDebounce } from '../hooks/useDebounce';
import { usePagination } from '../hooks/usePagination';
import { useProductFilters } from '../hooks/useProductFilters';
import { Navbar } from '../components/Navbar';
import { ProductFilters } from '../components/ProductFilters';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { LoadingSkeleton } from '../components/LoadingSkeleton';

const PAGE_SIZE = 9;

/**
 * Products page with filtering, search, and pagination
 */
export default function ProductsPage() {
  // Data loading state
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // UI state
  const [gridCols, setGridCols] = useState(3);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cart, setCart] = useState([]);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const isSearching = searchQuery !== debouncedSearchQuery;

  // Filter state
  const {
    filters,
    updateFilters,
    resetFilters,
    availableBrands,
  } = useProductFilters(products);

  // Fetch products
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getSmartphones();
        setProducts(data.products || []);
      } catch (err) {
        setError(err.message || 'Failed to load products. Please try again.');
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Filter and search products
  const filteredProducts = useMemo(() => {
    let result = products;

    // Apply search filter
    if (debouncedSearchQuery) {
      result = filterBySearch(result, debouncedSearchQuery, ['title', 'brand']);
    }

    // Apply brand filter
    if (filters.brand !== 'All') {
      result = result.filter((p) => p.brand === filters.brand);
    }

    // Apply availability filters
    if (filters.inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    if (filters.discountOnly) {
      result = result.filter((p) => p.discountPercentage > 0);
    }

    return result;
  }, [products, debouncedSearchQuery, filters]);

  // Pagination
  const {
    currentPage,
    totalPages,
    goToPage,
    startIndex,
    endIndex,
  } = usePagination(filteredProducts.length, PAGE_SIZE);

  const paginatedProducts = useMemo(
    () => filteredProducts.slice(startIndex, endIndex),
    [filteredProducts, startIndex, endIndex]
  );

  // Event handlers
  const handleAddToCart = useCallback((id) => {
    setCart((prev) => [...prev, id]);
  }, []);

  const handleFilterChange = useCallback(
    (newFilters) => {
      updateFilters(newFilters);
      goToPage(1);
    },
    [updateFilters, goToPage]
  );

  const handleSearchChange = useCallback((query) => {
    setSearchQuery(query);
    goToPage(1);
  }, [goToPage]);

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    goToPage(1);
  }, [goToPage]);

  const handleResetFilters = useCallback(() => {
    resetFilters();
    handleClearSearch();
    goToPage(1);
  }, [resetFilters, handleClearSearch, goToPage]);

  const handlePageChange = useCallback(
    (page) => {
      goToPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [goToPage]
  );

  // Render
  return (
    <div className="min-h-screen bg-deep-space">
      <Navbar />

      <ProductDetailModal
        product={quickViewProduct}
        onAddToCart={handleAddToCart}
        onClose={() => setQuickViewProduct(null)}
      />

      <div className="max-w-[1200px] mx-auto px-6 pt-28 pb-20">
        <div className="flex gap-10">
          {/* Sidebar Filters */}
          <ProductFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            resultCount={filteredProducts.length}
            availableBrands={availableBrands}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search Bar */}
            <div className="mb-5 flex items-center bg-midnight-slate border border-subtle rounded-inputs px-6 py-2.5 focus-within:border-mercury-blue transition-fast">
              <Search className="w-4 h-4 text-lead shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search smartphones, brands…"
                className="input-base ml-3"
                aria-label="Search products"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="shrink-0 ml-2 hover:opacity-70 transition-fast"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4 text-lead" />
                </button>
              )}
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-2 text-xs text-silver border border-subtle px-4 py-1.5 rounded-inputs hover:bg-graphite transition-fast"
                  aria-label="Open filters"
                >
                  <SlidersHorizontal className="w-3 h-3" /> Filters
                </button>
                <span className="text-xs text-lead tracking-wide">
                  <span className="text-silver font-medium">{filteredProducts.length}</span> products
                </span>
              </div>

              {/* Grid View Toggle */}
              <div className="flex items-center gap-1">
                {[
                  { cols: 3, Icon: Grid3X3, label: '3-column grid' },
                  { cols: 2, Icon: LayoutList, label: '2-column grid' },
                ].map(({ cols, Icon, label }) => (
                  <button
                    key={cols}
                    onClick={() => setGridCols(cols)}
                    className={`w-8 h-8 flex items-center justify-center transition-fast rounded-sm ${
                      gridCols === cols
                        ? 'text-starlight bg-graphite'
                        : 'text-lead bg-transparent hover:text-starlight'
                    }`}
                    aria-label={label}
                    aria-pressed={gridCols === cols}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            {error && (
              <div className="p-4 bg-red-900/20 border border-red-500/50 text-red-200 rounded mb-5">
                <p className="font-medium">Failed to load products</p>
                <p className="text-sm">{error}</p>
              </div>
            )}

            {loading || isSearching ? (
              <LoadingSkeleton count={gridCols === 3 ? 6 : 4} cols={gridCols} />
            ) : error ? null : paginatedProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-24 border border-subtle"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-4 bg-graphite border border-subtle">
                  <SlidersHorizontal className="w-5 h-5 text-lead" />
                </div>
                <h3 className="mb-1.5 text-lg font-display text-starlight">
                  No products found
                </h3>
                <p className="mb-5 text-xs text-lead">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={handleResetFilters}
                  className="btn-primary"
                  aria-label="Clear all filters"
                >
                  Clear All Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${gridCols}-${currentPage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`grid gap-px border border-subtle bg-opacity-20 ${
                  gridCols === 3
                    ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {paginatedProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                    onAddToCart={handleAddToCart}
                    index={index}
                  />
                ))}
              </motion.div>
            )}

            {/* Pagination */}
            {!loading && !error && totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-10">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`w-8 h-8 flex items-center justify-center rounded-sm border transition-fast ${
                    currentPage === 1
                      ? 'border-subtle text-lead/40 cursor-not-allowed'
                      : 'border-subtle text-silver hover:bg-graphite'
                  }`}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }).map((_, i) => {
                  const page = i + 1;
                  const isNear =
                    Math.abs(page - currentPage) <= 1 ||
                    page === 1 ||
                    page === totalPages;
                  const isEllipsis =
                    !isNear && (page === 2 || page === totalPages - 1);

                  if (!isNear && !isEllipsis) return null;
                  if (isEllipsis) {
                    return (
                      <span
                        key={page}
                        className="w-8 text-center text-lead text-sm"
                      >
                        …
                      </span>
                    );
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-8 h-8 rounded-sm text-sm transition-fast ${
                        currentPage === page
                          ? 'bg-mercury-blue text-white'
                          : 'border border-subtle text-silver hover:bg-graphite'
                      }`}
                      aria-label={`Go to page ${page}`}
                      aria-current={currentPage === page ? 'page' : undefined}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`w-8 h-8 flex items-center justify-center rounded-sm border transition-fast ${
                    currentPage === totalPages
                      ? 'border-subtle text-lead/40 cursor-not-allowed'
                      : 'border-subtle text-silver hover:bg-graphite'
                  }`}
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-subtle">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex items-center justify-center">
          <p className="text-caption text-lead tracking-wide">
            © 2026 Products Catalog
          </p>
        </div>
      </footer>
    </div>
  );
}