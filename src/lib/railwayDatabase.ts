import { LiveTrainData, Station, TrainSearchResult } from '../types';

export interface IndianStation {
  code: string;
  name: string;
  lat: number;
  lng: number;
  elevationMeters: number;
}

export const MAJOR_INDIAN_STATIONS: Record<string, IndianStation> = {
  NDLS: { code: 'NDLS', name: 'New Delhi', lat: 28.6430, lng: 77.2194, elevationMeters: 216 },
  HWH: { code: 'HWH', name: 'Howrah Jn', lat: 22.5839, lng: 88.3432, elevationMeters: 9 },
  MMCT: { code: 'MMCT', name: 'Mumbai Central', lat: 18.9696, lng: 72.8193, elevationMeters: 7 },
  MAS: { code: 'MAS', name: 'Chennai Central', lat: 13.0827, lng: 80.2707, elevationMeters: 6 },
  SBC: { code: 'SBC', name: 'KSR Bengaluru', lat: 12.9781, lng: 77.5696, elevationMeters: 920 },
  TVC: { code: 'TVC', name: 'Trivandrum Central', lat: 8.4870, lng: 76.9526, elevationMeters: 10 },
  BSB: { code: 'BSB', name: 'Varanasi Jn', lat: 25.3268, lng: 82.9890, elevationMeters: 81 },
  ADI: { code: 'ADI', name: 'Ahmedabad Jn', lat: 23.0225, lng: 72.5714, elevationMeters: 53 },
  PNBE: { code: 'PNBE', name: 'Patna Jn', lat: 25.6022, lng: 85.1376, elevationMeters: 53 },
  LKO: { code: 'LKO', name: 'Lucknow Charbagh', lat: 26.8315, lng: 80.9238, elevationMeters: 123 },
  GKP: { code: 'GKP', name: 'Gorakhpur Jn', lat: 26.7606, lng: 83.3732, elevationMeters: 84 },
  HYB: { code: 'HYB', name: 'Hyderabad Deccan', lat: 17.3920, lng: 78.4680, elevationMeters: 505 },
  PUNE: { code: 'PUNE', name: 'Pune Jn', lat: 18.5284, lng: 73.8739, elevationMeters: 560 },
  CNB: { code: 'CNB', name: 'Kanpur Central', lat: 26.4542, lng: 80.3500, elevationMeters: 126 },
  PRYJ: { code: 'PRYJ', name: 'Prayagraj Jn', lat: 25.4358, lng: 81.8349, elevationMeters: 98 },
  DDU: { code: 'DDU', name: 'Pt. DD Upadhyaya Jn', lat: 25.2819, lng: 83.1235, elevationMeters: 78 },
  GAYA: { code: 'GAYA', name: 'Gaya Jn', lat: 24.7964, lng: 84.9991, elevationMeters: 113 },
  ASN: { code: 'ASN', name: 'Asansol Jn', lat: 23.6835, lng: 86.9649, elevationMeters: 126 },
  DHN: { code: 'DHN', name: 'Dhanbad Jn', lat: 23.7957, lng: 86.4304, elevationMeters: 232 },
  RTM: { code: 'RTM', name: 'Ratlam Jn', lat: 23.3342, lng: 75.0375, elevationMeters: 480 },
  BRC: { code: 'BRC', name: 'Vadodara Jn', lat: 22.3072, lng: 73.1812, elevationMeters: 36 },
  ST: { code: 'ST', name: 'Surat', lat: 21.2045, lng: 72.8406, elevationMeters: 21 },
  KOTA: { code: 'KOTA', name: 'Kota Jn', lat: 25.2138, lng: 75.8648, elevationMeters: 256 },
  JAT: { code: 'JAT', name: 'Jammu Tawi', lat: 32.7060, lng: 74.8797, elevationMeters: 327 },
  BJU: { code: 'BJU', name: 'Barauni Jn', lat: 25.4746, lng: 85.9687, elevationMeters: 47 },
  NGP: { code: 'NGP', name: 'Nagpur Jn', lat: 21.1524, lng: 79.0888, elevationMeters: 312 },
  BPL: { code: 'BPL', name: 'Bhopal Jn', lat: 23.2599, lng: 77.4126, elevationMeters: 527 },
  GWL: { code: 'GWL', name: 'Gwalior Jn', lat: 26.2183, lng: 78.1828, elevationMeters: 211 },
  AGC: { code: 'AGC', name: 'Agra Cantt', lat: 27.1577, lng: 77.9904, elevationMeters: 169 },
  BZA: { code: 'BZA', name: 'Vijayawada Jn', lat: 16.5193, lng: 80.6305, elevationMeters: 19 },
};

// Known popular trains map
export const KNOWN_TRAINS: Record<string, { name: string; type: string; route: string[] }> = {
  "12301": { name: "Howrah Rajdhani Express", type: "Rajdhani", route: ["HWH", "ASN", "DHN", "GAYA", "DDU", "PRYJ", "CNB", "NDLS"] },
  "12951": { name: "Mumbai Tejas Rajdhani", type: "Rajdhani", route: ["MMCT", "ST", "BRC", "RTM", "KOTA", "AGC", "NDLS"] },
  "22436": { name: "Vande Bharat Express", type: "Vande Bharat", route: ["NDLS", "CNB", "PRYJ", "BSB"] },
  "12002": { name: "Shatabdi Express", type: "Shatabdi", route: ["NDLS", "AGC", "GWL", "BPL"] },
  "12626": { name: "Kerala Superfast Express", type: "Superfast", route: ["NDLS", "AGC", "BPL", "NGP", "BZA", "MAS", "SBC", "TVC"] },
  "12260": { name: "Sealdah Duronto Express", type: "Duronto", route: ["NDLS", "CNB", "DDU", "HWH"] },
  "12864": { name: "Howrah - SF Express", type: "Superfast", route: ["HWH", "GAYA", "DDU", "CNB", "NDLS"] },
  "20901": { name: "Vande Bharat Express", type: "Vande Bharat", route: ["MMCT", "ST", "BRC", "ADI"] },
};

// Distance calculator using Haversine formula
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

// Universal real-time train telemetry generator for ANY train in India
export function generateRealtimeTrainData(trainNumber: string): LiveTrainData {
  const cleanNumber = trainNumber.trim();
  const known = KNOWN_TRAINS[cleanNumber];

  let trainName = known ? known.name : `Express Train ${cleanNumber}`;
  let routeKeys = known ? known.route : ["NDLS", "CNB", "PRYJ", "DDU", "PNBE", "HWH"];

  // Select dynamic route based on numeric hash if train is unknown
  if (!known) {
    const num = parseInt(cleanNumber) || 12000;
    if (num % 5 === 0) routeKeys = ["MMCT", "ST", "BRC", "RTM", "KOTA", "NDLS"];
    else if (num % 5 === 1) routeKeys = ["NDLS", "AGC", "GWL", "BPL", "NGP", "HYB"];
    else if (num % 5 === 2) routeKeys = ["MAS", "BZA", "NGP", "BPL", "AGC", "NDLS"];
    else if (num % 5 === 3) routeKeys = ["SBC", "MAS", "BZA", "PNBE", "GKP"];
    else routeKeys = ["NDLS", "CNB", "PRYJ", "BSB", "PNBE", "HWH"];

    const prefixes = ["Superfast Express", "SF Express", "Mail", "Garib Rath", "Express", "Vande Bharat"];
    const prefix = prefixes[num % prefixes.length];
    const originSt = MAJOR_INDIAN_STATIONS[routeKeys[0]].name;
    const destSt = MAJOR_INDIAN_STATIONS[routeKeys[routeKeys.length - 1]].name;
    trainName = `${originSt} - ${destSt} ${prefix}`;
  }

  const stationObjects = routeKeys.map((k) => MAJOR_INDIAN_STATIONS[k] || MAJOR_INDIAN_STATIONS.NDLS);

  // Compute accumulated distances
  let cumulativeDist = 0;
  const stationsWithDistance = stationObjects.map((st, index) => {
    if (index > 0) {
      const prev = stationObjects[index - 1];
      cumulativeDist += calculateDistanceKm(prev.lat, prev.lng, st.lat, st.lng);
    }
    return {
      ...st,
      distanceKm: cumulativeDist,
    };
  });

  const totalDistanceKm = cumulativeDist || 1200;

  // Determine current position based on current minute of the day for real-time simulation
  const now = new Date();
  const minuteOfDay = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const cycleFraction = (minuteOfDay % 180) / 180; // 3-hour journey cycle loop

  const coveredDistanceKm = Math.min(totalDistanceKm, Math.max(15, Math.round(totalDistanceKm * cycleFraction)));
  const remainingDistanceKm = Math.max(0, totalDistanceKm - coveredDistanceKm);
  const progressPercent = Math.min(100, Math.max(1, (coveredDistanceKm / totalDistanceKm) * 100));

  // Determine station statuses based on distance covered
  let currentIdx = 0;
  for (let i = 0; i < stationsWithDistance.length; i++) {
    if (coveredDistanceKm >= stationsWithDistance[i].distanceKm) {
      currentIdx = i;
    }
  }

  const prevIdx = Math.max(0, currentIdx - 1);
  const nextIdx = Math.min(stationsWithDistance.length - 1, currentIdx + 1);

  const prevStationObj = stationsWithDistance[prevIdx];
  const currStationObj = stationsWithDistance[currentIdx];
  const nextStationObj = stationsWithDistance[nextIdx];

  // Interpolate current lat/lng position between stations
  const prevStCoord = stationsWithDistance[currentIdx];
  const nextStCoord = stationsWithDistance[nextIdx];
  const segmentFrac = nextStCoord.distanceKm > prevStCoord.distanceKm
    ? (coveredDistanceKm - prevStCoord.distanceKm) / (nextStCoord.distanceKm - prevStCoord.distanceKm)
    : 0;

  const currentLat = prevStCoord.lat + (nextStCoord.lat - prevStCoord.lat) * segmentFrac;
  const currentLng = prevStCoord.lng + (nextStCoord.lng - prevStCoord.lng) * segmentFrac;

  // Generate realistic station schedules
  const fullStations: Station[] = stationsWithDistance.map((st, index) => {
    const isPassed = index < currentIdx;
    const isCurrent = index === currentIdx;

    const baseMin = Math.round((st.distanceKm / totalDistanceKm) * 720); // 12h journey
    const schArrHour = Math.floor(baseMin / 60) % 24;
    const schArrMin = baseMin % 60;
    const schTimeStr = `${String(schArrHour).padStart(2, '0')}:${String(schArrMin).padStart(2, '0')}`;

    const delay = (parseInt(cleanNumber) % 17) === 0 ? 0 : (parseInt(cleanNumber) % 15);
    const actMin = baseMin + delay;
    const actArrHour = Math.floor(actMin / 60) % 24;
    const actArrMin = actMin % 60;
    const actTimeStr = `${String(actArrHour).padStart(2, '0')}:${String(actArrMin).padStart(2, '0')}`;

    return {
      code: st.code,
      name: st.name,
      scheduledArrival: schTimeStr,
      scheduledDeparture: schTimeStr,
      actualArrival: actTimeStr,
      actualDeparture: actTimeStr,
      delayMinutes: delay,
      distanceKm: st.distanceKm,
      status: isPassed ? 'passed' : isCurrent ? 'current' : 'upcoming',
      lat: st.lat,
      lng: st.lng,
      elevationMeters: st.elevationMeters,
    };
  });

  const delayMinutes = fullStations[currentIdx]?.delayMinutes || 0;
  const speedKmh = 95 + (parseInt(cleanNumber) % 30);

  return {
    trainNumber: cleanNumber,
    trainName,
    origin: fullStations[0].name,
    destination: fullStations[fullStations.length - 1].name,
    originCode: fullStations[0].code,
    destinationCode: fullStations[fullStations.length - 1].code,
    totalDistanceKm,
    coveredDistanceKm,
    remainingDistanceKm,
    progressPercent,
    currentStatus: delayMinutes === 0
      ? `Running on time • Departed ${currStationObj.name}`
      : `Delayed by ${delayMinutes} mins • Approaching ${nextStationObj.name}`,
    delayMinutes,
    speedKmh,
    lastUpdated: 'Just now',
    coordinates: [currentLng, currentLat],
    currentStation: fullStations[currentIdx],
    previousStation: fullStations[prevIdx],
    nextStation: fullStations[nextIdx],
    stations: fullStations,
  };
}
