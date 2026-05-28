import { useCallback, useMemo, useState } from 'react';
import { X, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Expandable filter section with animation
 */
function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-subtle py-5">
      <button
        className="flex items-center justify-between w-full mb-5 text-silver text-xs tracking-widest uppercase hover:text-starlight transition-fast"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {title}
        {open ? (
          <ChevronUp className="w-3 h-3 opacity-50" />
        ) : (
          <ChevronDown className="w-3 h-3 opacity-50" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Checkbox filter option
 */
function CheckboxOption({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between cursor-pointer py-2.5 transition-fast text-left border-b border-subtle border-opacity-15 last:border-0 group">
      <span
        className={`text-sm transition-fast ${
          checked ? 'text-starlight' : 'text-silver'
        }`}
      >
        {label}
      </span>
      <div
        className={`relative w-4 h-4 border-2 rounded transition-fast flex items-center justify-center ${
          checked
            ? 'border-mercury-blue bg-mercury-blue'
            : 'border-lead'
        }`}
      >
        {checked && (
          <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth={4}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
          aria-label={`Filter by ${label}`}
        />
      </div>
    </label>
  );
}

/**
 * Toggle switch filter option
 */
function ToggleOption({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between cursor-pointer py-2">
      <span className="text-sm text-silver">{label}</span>
      <div
        className={`relative w-10 h-5 rounded-full transition-fast border-2 ${
          checked
            ? 'bg-mercury-blue border-mercury-blue'
            : 'bg-graphite border-lead'
        }`}
        role="switch"
        aria-checked={checked}
        aria-label={`Toggle ${label}`}
      >
        <div
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-starlight transition-fast ${
            checked ? 'left-[18px]' : 'left-[2px]'
          }`}
        />
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
    </label>
  );
}

/**
 * Sidebar content component (reused for desktop and mobile)
 */
function SidebarContent({
  filters,
  onFilterChange,
  onClose,
  resultCount,
  availableBrands,
}) {
  const handleFilterChange = useCallback(
    (key, value) => {
      onFilterChange({ ...filters, [key]: value });
    },
    [filters, onFilterChange]
  );

  const handleReset = useCallback(() => {
    onFilterChange({
      brand: 'All',
      inStockOnly: false,
      discountOnly: false,
    });
  }, [onFilterChange]);

  return (
    <div className="h-full flex flex-col bg-midnight-slate">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-subtle">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="w-3.5 h-3.5 text-mercury-blue" />
          <span className="text-xs text-starlight font-medium">Filters</span>
          <span className="px-2 py-0.5 text-caption text-silver border border-subtle rounded-full">
            {resultCount}
          </span>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1 hover:opacity-60 transition-fast"
          aria-label="Close filters"
        >
          <X className="w-4 h-4 text-silver" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-5">
        {/* Brand Filter */}
        <FilterSection title="Brand" defaultOpen>
          <div className="flex flex-col gap-0">
            {availableBrands.map((brand) => (
              <CheckboxOption
                key={brand}
                label={brand}
                checked={filters.brand === brand}
                onChange={() => handleFilterChange('brand', brand)}
              />
            ))}
          </div>
        </FilterSection>

        {/* Availability Filter */}
        <FilterSection title="Availability" defaultOpen>
          <div className="flex flex-col gap-3">
            <ToggleOption
              label="In Stock Only"
              checked={filters.inStockOnly}
              onChange={(e) => handleFilterChange('inStockOnly', e.target.checked)}
            />
            <ToggleOption
              label="On Sale"
              checked={filters.discountOnly}
              onChange={(e) => handleFilterChange('discountOnly', e.target.checked)}
            />
          </div>
        </FilterSection>
      </div>

      {/* Footer */}
      <div className="px-6 py-5 border-t border-subtle">
        <button
          onClick={handleReset}
          className="w-full py-2.5 transition-fast hover:bg-graphite text-silver text-xs tracking-wider border border-subtle rounded-inputs"
          aria-label="Reset all filters"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}

/**
 * Product filters sidebar with responsive design
 */
export function ProductFilters({
  filters,
  onFilterChange,
  isOpen,
  onClose,
  resultCount,
  availableBrands,
}) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-52 shrink-0 overflow-hidden sticky top-24 max-h-[calc(100vh-12rem)] border border-subtle bg-midnight-slate">
        <SidebarContent
          filters={filters}
          onFilterChange={onFilterChange}
          onClose={onClose}
          resultCount={resultCount}
          availableBrands={availableBrands}
        />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-modal-backdrop lg:hidden"
              onClick={onClose}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-14 bottom-0 w-72 z-modal lg:hidden overflow-hidden bg-midnight-slate"
            >
              <SidebarContent
                filters={filters}
                onFilterChange={onFilterChange}
                onClose={onClose}
                resultCount={resultCount}
                availableBrands={availableBrands}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}