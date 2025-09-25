import { renderHook, act, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useWeather } from '@/hooks/useWeather';
import * as api from '@/lib/api';
import type { WeatherModel } from '@/types/weather';

describe('useWeather', () => {
  const mockData: WeatherModel = {
    city: 'Kyiv',
    tempC: 10,
    desc: 'cloudy',
    minC: 5,
    maxC: 12,
    wind: 3,
  };

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches weather successfully', async () => {
    // mock api
    vi.spyOn(api, 'fetchWeather').mockResolvedValue(mockData);

    const { result } = renderHook(() => useWeather());

    // trigger request
    act(() => {
      result.current.get('Kyiv');
    });

    // loading should be true immediately
    expect(result.current.loading).toBe(true);

    // wait for async update
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.data).toEqual(mockData);
      expect(result.current.error).toBeNull();
    });
  });

  it('handles error from fetchWeather', async () => {
    vi.spyOn(api, 'fetchWeather').mockRejectedValue(new Error('API failed'));

    const { result } = renderHook(() => useWeather());

    act(() => {
      result.current.get('InvalidCity');
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.data).toBeNull();
      expect(result.current.error).toBe('API failed');
    });
  });

  it('aborts previous request when a new one starts', async () => {
    const abortSpy = vi.fn();
    // simulate fetchWeather supporting AbortSignal
    vi.spyOn(api, 'fetchWeather').mockImplementation((_city, signal) => {
      signal?.addEventListener('abort', abortSpy);
      return new Promise<WeatherModel>((resolve) => setTimeout(() => resolve(mockData), 50));
    });

    const { result } = renderHook(() => useWeather());

    // fire first request
    act(() => {
      result.current.get('Kyiv');
    });

    // fire second request (should abort first)
    act(() => {
      result.current.get('London');
    });

    await waitFor(() => {
      expect(abortSpy).toHaveBeenCalled(); // first request aborted
    });
  });
});
