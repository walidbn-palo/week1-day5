import { useState, useEffect } from 'react';

/**
 * Custom hook that debounces a value by delaying its update.
 * Useful for optimizing expensive operations like API calls or filtering.
 * 
 * @param {*} value - The value to debounce
 * @param {number} [delay=300] - The delay in milliseconds before updating the debounced value
 * @returns {*} The debounced value
 */
export const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};
