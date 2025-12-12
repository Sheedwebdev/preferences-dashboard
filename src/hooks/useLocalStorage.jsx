import { useState, useEffect } from "react";

/**
 * useLocalStorage(key, initialValue)
 * - useState(initialValue) per requirement
 * - loads from localStorage on mount
 * - syncs to localStorage whenever value changes
 * - returns [value, setValue]
 */
  function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);

  // read from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        // parse safely
        const parsed = JSON.parse(raw);
        setValue(parsed);
      }
    } catch (err) {
      // If parse fails or access to localStorage is blocked, keep initialValue
      // You might want to console.warn in dev
      // console.warn(`useLocalStorage read error for key "${key}":`, err);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]); // run once on mount or if key changes

  // write to localStorage whenever value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // If storage fails (quota, private mode), ignore silently or log
      // console.warn(`useLocalStorage write error for key "${key}":`, err);
    }
  }, [key, value]);

  return [value, setValue];
}

 export default useLocalStorage;