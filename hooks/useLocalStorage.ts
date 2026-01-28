'use client';

import { useState, useEffect } from 'react';

/**
 * Storage error types
 */
export type StorageError =
  | 'unavailable'    // localStorage not available
  | 'quota_exceeded' // Storage quota exceeded
  | 'invalid_data'   // Data in storage is corrupted
  | 'write_failed'   // Failed to write to storage
  | 'read_failed';   // Failed to read from storage

/**
 * Enhanced custom hook for managing local storage persistence
 * @param key - The key to store data under in local storage
 * @param initialValue - The initial value if no data exists
 * @returns [storedValue, setValue, isLoaded, error] - Similar to useState with error state
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<StorageError | null>(null);

  // Check if localStorage is available
  const isStorageAvailable = () => {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  };

  // Load from local storage on mount
  useEffect(() => {
    if (!isStorageAvailable()) {
      setError('unavailable');
      setIsLoaded(true);
      return;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsedData = JSON.parse(item);
        // Basic validation - ensure it's an array for tasks
        if (Array.isArray(parsedData) || typeof parsedData === 'object') {
          setStoredValue(parsedData);
        } else {
          console.warn(`Invalid data structure in localStorage for key "${key}"`);
          setError('invalid_data');
        }
      }
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error);
      setError('read_failed');
    }
    setIsLoaded(true);
  }, [key]);

  // Update local storage when state changes
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);

      if (!isStorageAvailable()) {
        setError('unavailable');
        return;
      }

      window.localStorage.setItem(key, JSON.stringify(valueToStore));
      setError(null); // Clear any previous errors on successful write
    } catch (error: any) {
      console.error(`Error writing to localStorage key "${key}":`, error);

      // Handle specific error types
      if (error.name === 'QuotaExceededError' || error.code === 22) {
        setError('quota_exceeded');
      } else {
        setError('write_failed');
      }
    }
  };

  return [storedValue, setValue, isLoaded, error] as const;
}
