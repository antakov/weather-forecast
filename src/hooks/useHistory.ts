import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { type HistoryItem, loadHistory, saveHistory } from '@/lib/storage';

/**
 * React hook for managing a search history list with undo support.
 *
 * Features:
 * - Persists history in local storage via `loadHistory` / `saveHistory`.
 * - Adds a new city to the history (deduplicates and caps length).
 * - Removes items and allows undoing the last removal.
 *
 * @param {number} [max=10] - Maximum number of history items to keep.
 * @returns {object} Hook state and actions
 * @returns {HistoryItem[]} return.items - The current history list
 * @returns {(city: string) => void} return.add - Add a city to history
 * @returns {(id: string) => void} return.remove - Remove a city by id
 * @returns {() => void} return.undo - Restore the last removed city, if available
 */
export function useHistory(max = 10) {
  // State: list of history items
  const [items, setItems] = useState<HistoryItem[]>([]);
  // Ref to store the last deleted item for undo functionality
  const undoStack = useRef<HistoryItem | null>(null);

  // Load history from storage on mount
  useEffect(() => {
    setItems(loadHistory());
  }, []);

  // Persist history whenever it changes
  useEffect(() => {
    saveHistory(items);
  }, [items]);

  // Add a new city to history, ensuring no duplicates and max length
  const add = useCallback(
    (city: string) => {
      setItems((prev) => {
        // Remove existing entry for this city (case-insensitive)
        const withoutDup = prev.filter((i) => i.city.toLowerCase() !== city.toLowerCase());
        // Create new item and prepend
        const next: HistoryItem[] = [
          { id: crypto.randomUUID(), city, ts: Date.now() },
          ...withoutDup,
        ];
        // Keep only up to `max` items
        return next.slice(0, max);
      });
    },
    [max],
  );

  // Remove item by id and keep it in undo stack
  const remove = useCallback((id: string) => {
    setItems((prev) => {
      undoStack.current = prev.find((i) => i.id === id) || null; // keep last deleted
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  // Undo the last removal by restoring the stored item
  const undo = useCallback(() => {
    const item = undoStack.current;
    if (!item) return; // nothing to undo
    undoStack.current = null;

    setItems((prev) =>
      [item, ...prev.filter((i) => i.city.toLowerCase() !== item.city.toLowerCase())].slice(0, max),
    );
  }, [max]);

  // Memoize returned API to avoid unnecessary re-renders
  return useMemo(() => ({ items, add, remove, undo }), [items, add, remove, undo]);
}
