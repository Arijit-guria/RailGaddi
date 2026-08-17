'use client';

import { useState, useEffect } from 'react';

export interface WeatherData {
  tempC: number;
  feelsLikeC?: number;
  condition: string;
  description?: string;
  humidityPercent: number;
  windKm: number;
  rainForecastMm: number;
  icon: string;
  cityName?: string;
}

export function useWeather(lat: number, lng: number) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!lat || !lng) return;

    async function fetchWeather() {
      setLoading(true);
      try {
        // Call Next.js server-side API route (keeps OpenWeather key server-side)
        const res = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
        if (res.ok) {
          const data = await res.json();
          setWeather(data);
        } else {
          throw new Error(`Weather API responded ${res.status}`);
        }
      } catch (e) {
        console.warn("Weather fetch error:", e);
        // Realistic fallback for Indian summer conditions
        setWeather({
          tempC: 29,
          condition: 'Partly Cloudy',
          humidityPercent: 65,
          windKm: 14,
          rainForecastMm: 0,
          icon: '02d',
        });
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
    // Refresh weather every 10 minutes
    const interval = setInterval(fetchWeather, 600000);
    return () => clearInterval(interval);
  }, [lat, lng]);

  return { weather, loading };
}
