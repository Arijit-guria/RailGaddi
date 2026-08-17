export interface Station {
  code: string;
  name: string;
  scheduledArrival: string;
  scheduledDeparture: string;
  actualArrival: string;
  actualDeparture: string;
  delayMinutes: number;
  distanceKm: number;
  status: 'passed' | 'current' | 'upcoming';
  lat: number;
  lng: number;
  elevationMeters?: number;
}

export interface LiveTrainData {
  trainNumber: string;
  trainName: string;
  origin: string;
  destination: string;
  originCode: string;
  destinationCode: string;
  totalDistanceKm: number;
  coveredDistanceKm: number;
  remainingDistanceKm: number;
  progressPercent: number;
  currentStatus: string;
  delayMinutes: number;
  currentStation: Station;
  previousStation: Station;
  nextStation: Station;
  lastUpdated: string;
  speedKmh: number;
  coordinates: [number, number]; // [lng, lat]
  stations: Station[];
}

export interface TrainSearchResult {
  number: string;
  name: string;
  origin: string;
  destination: string;
  runsOn: string[];
}
