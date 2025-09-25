import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchWeather } from '@/lib/api';
import type { WeatherModel } from '@/types/weather';

/**
 * React hook for fetching and managing weather data by city name.
 *
 * Features:
 * - Manages `loading`, `error`, and `data` state.
 * - Cancels in-flight requests automatically if a new one starts.
 * - Cleans up pending requests when the component unmounts.
 *
 * @returns {object} Hook state and actions
 * @returns {WeatherModel | null} return.data - Weather data for the selected city, or null if not loaded
 * @returns {boolean} return.loading - True while a request is in progress
 * @returns {string | null} return.error - Error message if the request fails
 * @returns {(city: string) => Promise<void>} return.get - Function to fetch weather by city name
 */
export function useWeather() {
  // State: weather data, loading flag, and error message
  const [data, setData] = useState<WeatherModel | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Store AbortController to cancel in-flight requests
  const controller = useRef<AbortController | null>(null);

  // Fetch weather data by city name
  const get = useCallback(async (city: string) => {
    // Cancel the previous request if still pending
    controller.current?.abort();

    // Create a new AbortController for the current request
    const ac = new AbortController();
    controller.current = ac;

    setLoading(true);
    setError(null);

    try {
      // Call API and update state
      const res = await fetchWeather(city, ac.signal);
      setData(res);
    } catch (err: unknown) {
      // Handle errors, including aborted requests
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Unknown error');
      }
      setData(null);
    } finally {
      // Always clear the loading flag
      setLoading(false);
    }
  }, []);

  // Cleanup: cancel request when the hook is unmounted
  useEffect(() => {
    return () => controller.current?.abort();
  }, []);

  // Expose hook API
  return { data, loading, error, get };
}
