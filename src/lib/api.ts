import type { WeatherModel, WeatherResponse } from '@/types/weather';

// Base URL for OpenWeatherMap API
const API_BASE = 'https://api.openweathermap.org/data/2.5/weather';
// API key from .env (must start with VITE_ for Vite to expose it)
const API_KEY = import.meta.env.VITE_OWM_API_KEY as string | undefined;

/**
 * Custom error type for weather API failures.
 * Includes optional HTTP status code for better error handling.
 */
export class WeatherApiError extends Error {
  constructor(
    msg: string,
    public status?: number,
  ) {
    super(msg);
  }
}

/**
 * Fetch current weather for a given city using OpenWeatherMap API.
 *
 * @param city - City name to fetch weather for.
 * @param signal - Optional AbortSignal for cancelling requests.
 * @returns WeatherModel - normalized weather data for UI consumption.
 * @throws WeatherApiError - if API key is missing or request fails.
 */
export async function fetchWeather(city: string, signal?: AbortSignal): Promise<WeatherModel> {
  // Validate API key presence
  if (!API_KEY) {
    throw new WeatherApiError('Missing VITE_OWM_API_KEY');
  }

  // Build query params for the request
  const params = new URLSearchParams({
    q: city,
    appid: API_KEY,
    units: 'metric', // return temperatures in Celsius
    lang: 'en', // description language
  });

  // Perform fetch with signal included inside RequestInit
  const res = await fetch(`${API_BASE}?${params.toString()}`, { signal } as RequestInit);

  // Handle HTTP errors
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new WeatherApiError(
      `Failed to fetch: ${res.status} ${res.statusText} ${text}`,
      res.status,
    );
  }

  // Parse JSON and normalize response
  const data = (await res.json()) as WeatherResponse;
  return {
    city: data.name,
    tempC: data.main.temp,
    desc: data.weather[0]?.description ?? '—',
    minC: data.main.temp_min,
    maxC: data.main.temp_max,
    wind: data.wind.speed,
  };
}
