import { useState, useCallback } from 'react';
import { useDebounce } from './useDebounce';

/**
 * Manage search state with debouncing
 * @param {number} debounceDelay - Debounce delay in ms
 * @returns {Object} Search state and handlers
 */
export function useSearch(debounceDelay = 300) {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, debounceDelay);

  const isSearching = searchQuery !== debouncedQuery;

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    debouncedQuery,
    isSearching,
    clearSearch,
  };
}

/**
 * Filter items by search query
 * @param {Array} items - Items to search through
 * @param {string} query - Search query
 * @param {Array} searchFields - Fields to search in each item
 * @returns {Array} Filtered items
 */
export function filterBySearch(items, query, searchFields = ['title', 'brand']) {
  if (!query) return items;

  const lowerQuery = query.toLowerCase();
  return items.filter((item) =>
    searchFields.some((field) =>
      (item[field] || '')
        .toString()
        .toLowerCase()
        .includes(lowerQuery)
    )
  );
}