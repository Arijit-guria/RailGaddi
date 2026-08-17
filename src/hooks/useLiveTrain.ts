'use client';

import { useState, useEffect, useCallback } from 'react';
import { LiveTrainData } from '../types';

export function useLiveTrain(trainNumber: string) {
  const [data, setData] = useState<LiveTrainData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const fetchStatus = useCallback(async () => {
    if (!trainNumber) return;
    try {
      setIsLoading(true);
      // Call the Next.js server-side API route (keeps API keys server-side)
      const res = await fetch(`/api/train/${trainNumber}/live`, {
        cache: 'no-store',
      });

      if (!res.ok) {
        throw new Error(`API responded ${res.status}`);
      }

      const result: LiveTrainData = await res.json();
      setData(result);
      setIsError(false);
      setLastUpdated(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    } catch (err) {
      console.error('Failed to fetch train status:', err);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [trainNumber]);

  useEffect(() => {
    fetchStatus();

    // Auto-refresh every 30 seconds per PRD spec
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, [fetchStatus]);

  return {
    data,
    isLoading,
    isError,
    lastUpdated,
    refresh: fetchStatus,
  };
}
