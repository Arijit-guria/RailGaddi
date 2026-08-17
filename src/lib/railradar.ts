import { LiveTrainData, Station, TrainSearchResult } from '../types';
import { generateRealtimeTrainData, MAJOR_INDIAN_STATIONS, calculateDistanceKm } from './railwayDatabase';
import { POPULAR_TRAINS } from './mockData';

const BASE_URL = 'https://api.railradar.in/v1';

function getApiKey(): string | undefined {
  return process.env.RAILRADAR_API_KEY || process.env.NEXT_PUBLIC_RAILRADAR_API_KEY;
}

function apiHeaders(): Record<string, string> {
  const key = getApiKey();
  return key ? { 'x-api-key': key } : {};
}

// ─── Search ──────────────────────────────────────────────────────────────────

export async function searchTrains(query: string): Promise<TrainSearchResult[]> {
  if (!query || query.trim().length === 0) return POPULAR_TRAINS;
  const cleanQuery = query.toLowerCase().trim();

  // RailRadar only supports search by 5-digit train number
  if (/^\d{5}$/.test(cleanQuery)) {
    const apiKey = getApiKey();
    if (apiKey && apiKey !== 'demo') {
      try {
        const res = await fetch(`${BASE_URL}/trains/${cleanQuery}`, {
          headers: apiHeaders(),
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.train) {
            const t = json.data.train;
            return [{
              number: t.number,
              name: t.name,
              origin: `${t.source.name} (${t.source.code})`,
              destination: `${t.destination.name} (${t.destination.code})`,
              runsOn: t.runDays || ['Daily'],
            }];
          }
        }
      } catch (e) {
        console.warn('RailRadar search API error:', e);
      }
    }
  }

  // Local fallback filter for name/partial searches
  const allTrains = POPULAR_TRAINS;
  const matches = allTrains.filter(
    (t) =>
      t.number.includes(cleanQuery) ||
      t.name.toLowerCase().includes(cleanQuery) ||
      t.origin.toLowerCase().includes(cleanQuery) ||
      t.destination.toLowerCase().includes(cleanQuery)
  );

  if (matches.length > 0) return matches;

  // For any numeric input, generate a dynamic result
  if (/^\d{3,5}$/.test(cleanQuery)) {
    const dynamicData = generateRealtimeTrainData(cleanQuery);
    return [{
      number: cleanQuery,
      name: dynamicData.trainName,
      origin: dynamicData.origin,
      destination: dynamicData.destination,
      runsOn: ['Daily'],
    }];
  }

  return [];
}

// ─── Live Status ─────────────────────────────────────────────────────────────

interface RailRadarStop {
  sequence: number;
  station: { code: string; name: string; lat: number; lng: number };
  isHalt: boolean;
  platform?: string;
  speedToNextStationKmph?: number;
  arrival: string;
  arrivalDay: number;
  departure?: string;
  departureDay?: number;
  distance: number;
  actualArrival?: string;
  actualDeparture?: string;
  delayMins?: number;
}

function parseRailRadarLive(apiData: any): LiveTrainData | null {
  try {
    const d = apiData.data;
    if (!d || !d.trainNumber) return null;

    const trainNumber = d.trainNumber;
    const trainName = d.trainName;
    const status = d.status; // "running", "not-started", "reached", etc.
    const lastUpdatedAt = d.lastUpdatedAt;

    const train = d.train;
    const origin = train?.source?.name || 'Origin';
    const destination = train?.destination?.name || 'Destination';
    const originCode = train?.source?.code || '???';
    const destinationCode = train?.destination?.code || '???';

    // Parse schedule stops — only include halts (major stations) for clean UI
    const allStops: RailRadarStop[] = d.schedule || [];
    const haltStops = allStops.filter((s: RailRadarStop) => s.isHalt);

    // Use current position from API if available
    const currentPosition = d.currentPosition; // {lat, lng} if running
    const currentStationInfo = d.currentStation; // {code, name} — last reported station

    // Determine which stations are passed / current / upcoming
    let currentStopIdx = 0;
    if (currentStationInfo?.code) {
      const idx = haltStops.findIndex((s: RailRadarStop) => s.station.code === currentStationInfo.code);
      if (idx >= 0) currentStopIdx = idx;
    }

    // If train is not-started, mark first station as current
    if (status === 'not-started') currentStopIdx = 0;
    // If train reached destination, mark last station as current
    if (status === 'reached') currentStopIdx = haltStops.length - 1;

    const totalDistanceKm = haltStops.length > 0
      ? haltStops[haltStops.length - 1].distance - haltStops[0].distance
      : 0;

    const baseDistance = haltStops.length > 0 ? haltStops[0].distance : 0;

    const stations: Station[] = haltStops.map((stop: RailRadarStop, idx: number) => {
      const isPassed = idx < currentStopIdx;
      const isCurrent = idx === currentStopIdx;
      const delay = stop.delayMins || 0;

      return {
        code: stop.station.code,
        name: stop.station.name,
        scheduledArrival: stop.arrival || '--',
        scheduledDeparture: stop.departure || stop.arrival || '--',
        actualArrival: stop.actualArrival || stop.arrival || '--',
        actualDeparture: stop.actualDeparture || stop.departure || stop.arrival || '--',
        delayMinutes: delay,
        distanceKm: stop.distance - baseDistance,
        status: isPassed ? 'passed' : isCurrent ? 'current' : 'upcoming',
        lat: stop.station.lat,
        lng: stop.station.lng,
        elevationMeters: 0, // Will be fetched by elevation API
      };
    });

    if (stations.length === 0) return null;

    const currentStation = stations[currentStopIdx] || stations[0];
    const prevIdx = Math.max(0, currentStopIdx - 1);
    const nextIdx = Math.min(stations.length - 1, currentStopIdx + 1);
    const previousStation = stations[prevIdx];
    const nextStation = stations[nextIdx];

    const coveredDistanceKm = currentStation.distanceKm;
    const remainingDistanceKm = Math.max(0, totalDistanceKm - coveredDistanceKm);
    const progressPercent = totalDistanceKm > 0
      ? Math.min(100, Math.max(0, (coveredDistanceKm / totalDistanceKm) * 100))
      : 0;

    // Determine current coordinates
    let coordinates: [number, number];
    if (currentPosition?.lng && currentPosition?.lat) {
      coordinates = [currentPosition.lng, currentPosition.lat];
    } else {
      coordinates = [currentStation.lng, currentStation.lat];
    }

    const delayMinutes = currentStation.delayMinutes || 0;
    const speed = haltStops[currentStopIdx]?.speedToNextStationKmph || 80;

    let statusText: string;
    if (status === 'not-started') {
      statusText = `Not yet started • Departing ${origin}`;
    } else if (status === 'reached') {
      statusText = `Journey complete • Arrived at ${destination}`;
    } else if (delayMinutes > 0) {
      statusText = `Delayed by ${delayMinutes} mins • Near ${currentStation.name}`;
    } else {
      statusText = `Running on time • At ${currentStation.name}`;
    }

    return {
      trainNumber,
      trainName,
      origin,
      destination,
      originCode,
      destinationCode,
      totalDistanceKm,
      coveredDistanceKm,
      remainingDistanceKm,
      progressPercent,
      currentStatus: statusText,
      delayMinutes,
      speedKmh: Math.round(speed),
      lastUpdated: lastUpdatedAt || 'Just now',
      coordinates,
      currentStation,
      previousStation,
      nextStation,
      stations,
    };
  } catch (err) {
    console.error('Error parsing RailRadar response:', err);
    return null;
  }
}

export async function getLiveTrainStatus(trainNumber: string): Promise<LiveTrainData> {
  const cleanNumber = trainNumber.trim();
  const apiKey = getApiKey();

  // Always try RailRadar API first for real live data
  if (apiKey && apiKey !== 'demo') {
    try {
      console.log(`[RailRadar] Fetching live status for train ${cleanNumber}...`);
      const res = await fetch(`${BASE_URL}/trains/${cleanNumber}/live`, {
        headers: apiHeaders(),
        cache: 'no-store',
      });

      if (res.ok) {
        const json = await res.json();
        console.log(`[RailRadar] Response status: ${json.success}, train status: ${json.data?.status}`);

        if (json.success) {
          const parsed = parseRailRadarLive(json);
          if (parsed && parsed.stations.length > 0) {
            console.log(`[RailRadar] ✓ Successfully parsed ${parsed.stations.length} stations for ${parsed.trainName}`);
            return parsed;
          }
        }
      } else {
        console.warn(`[RailRadar] API responded ${res.status} for train ${cleanNumber}`);
      }
    } catch (e) {
      console.warn('[RailRadar] Network error:', e);
    }
  }

  // Fallback: dynamic real-time generator
  console.log(`[RailRadar] Using dynamic generator fallback for train ${cleanNumber}`);
  return generateRealtimeTrainData(cleanNumber);
}
