import { useState, useEffect } from 'react';

/**
 * Debounce a value with a specified delay
 * Useful for search inputs, filter updates, etc.
 * @param {*} value - The value to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {*} The debounced value
 * @example
 * const debouncedSearch = useDebounce(searchTerm, 300);
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Track whether a value is currently being debounced
 * Useful for showing loading states during debounce
 * @param {*} value - The value to debounce
 * @param {*} debouncedValue - The debounced value from useDebounce
 * @returns {boolean} True if currently debouncing (value !== debouncedValue)
 */
export function useIsDebouncing(value, debouncedValue) {
  return value !== debouncedValue;
}