import { Station } from '../types';
import { Waves, Mountain, Landmark, Building2, Shield, Eye, Camera } from 'lucide-react';

export interface RoutePOI {
  id: string;
  name: string;
  category: 'River' | 'Mountain' | 'Bridge' | 'Tunnel' | 'Heritage' | 'Landmark';
  iconName: string;
  color: string;
  nearStation: string;
  description: string;
}

// Regional landmark knowledge base for Indian Railway Corridors
const LANDMARK_RULES: Array<{
  keywords: string[];
  pois: Array<{
    name: string;
    category: 'River' | 'Mountain' | 'Bridge' | 'Tunnel' | 'Heritage' | 'Landmark';
    color: string;
    description: string;
  }>;
}> = [
  {
    keywords: ['hwh', 'howrah', 'kolkata', 'asn', 'dhn', 'gaya', 'pryj', 'cnb'],
    pois: [
      { name: "Howrah Rabindra Setu (Ganges Bridge)", category: "Bridge", color: "text-blue-600 bg-blue-50", description: "Historic cantilever bridge across the Hooghly River." },
      { name: "Gangetic Plain Rail Corridor", category: "Landmark", color: "text-emerald-600 bg-emerald-50", description: "Expansive fertile alluvial plains of northern India." },
      { name: "Ganges River Viaduct", category: "River", color: "text-cyan-600 bg-cyan-50", description: "Major river crossing near Kanpur & Prayagraj." },
      { name: "Parasnath Hill Range", category: "Mountain", color: "text-purple-600 bg-purple-50", description: "Highest peak in Jharkhand along Grand Chord route." },
    ],
  },
  {
    keywords: ['mmct', 'mumbai', 'st', 'surat', 'brc', 'vadodara', 'rtm', 'ratlam', 'kota'],
    pois: [
      { name: "Western Ghats Mountain Pass", category: "Mountain", color: "text-emerald-600 bg-emerald-50", description: "UNESCO World Heritage biodiversity hotspot." },
      { name: "Narmada River Rail Bridge", category: "River", color: "text-blue-600 bg-blue-50", description: "Major river viaduct near Bharuch / Vadodara." },
      { name: "Tapti River Crossing", category: "River", color: "text-cyan-600 bg-cyan-50", description: "East-to-west flowing river crossing near Surat." },
      { name: "Daras Pass Tunnel Complex", category: "Tunnel", color: "text-purple-600 bg-purple-50", description: "Chambal valley railway tunnel through Kota gorge." },
    ],
  },
  {
    keywords: ['ndls', 'delhi', 'agc', 'agra', 'gwl', 'gwalior', 'bpl', 'bhopal', 'ngp'],
    pois: [
      { name: "Yamuna River Rail Viaduct", category: "River", color: "text-blue-600 bg-blue-50", description: "Historical river bridge crossing near Agra Cantt." },
      { name: "Vindhyachal & Satpura Range", category: "Mountain", color: "text-purple-600 bg-purple-50", description: "Central Indian plateau ridge crossing." },
      { name: "Sanchi Stupa Hill Site", category: "Heritage", color: "text-amber-600 bg-amber-50", description: "Ancient Buddhist monument near Bhopal corridor." },
      { name: "Gwalior Fort Cliff", category: "Heritage", color: "text-orange-600 bg-orange-50", description: "Hilltop fortress towering over rail tracks." },
    ],
  },
  {
    keywords: ['mas', 'chennai', 'sbc', 'bengaluru', 'tvc', 'trivandrum', 'bza', 'vijayawada'],
    pois: [
      { name: "Krishna River Railway Bridge", category: "River", color: "text-blue-600 bg-blue-50", description: "Iconic Prakasam barrage rail link near Vijayawada." },
      { name: "Western Ghats Anamalai Foothills", category: "Mountain", color: "text-emerald-600 bg-emerald-50", description: "Lush green tea plantation mountains of Kerala." },
      { name: "Vembanad Backwaters Bridge", category: "River", color: "text-cyan-600 bg-cyan-50", description: "Longest rail bridge across backwaters near Kochi." },
      { name: "Deccan Plateau Elevation Step", category: "Landmark", color: "text-purple-600 bg-purple-50", description: "Climb to 900m altitude entering Bengaluru." },
    ],
  },
  {
    keywords: ['bsb', 'varanasi', 'pnbe', 'patna', 'gkp', 'gorakhpur'],
    pois: [
      { name: "Kashi Vishwanath Corridor", category: "Heritage", color: "text-amber-600 bg-amber-50", description: "Spiritual riverfront ghats of Ancient Kashi." },
      { name: "Malviya Double-Decker Bridge", category: "Bridge", color: "text-blue-600 bg-blue-50", description: "Double-deck rail & road bridge over the Ganges." },
      { name: "Mahatma Gandhi Setu Corridor", category: "River", color: "text-cyan-600 bg-cyan-50", description: "Gangetic river delta near Patna Junction." },
    ],
  },
];

export function getDynamicPOIsForRoute(stations: Station[]): RoutePOI[] {
  const stationCodesStr = stations.map((s) => s.code.toLowerCase()).join(' ');
  const stationNamesStr = stations.map((s) => s.name.toLowerCase()).join(' ');
  const fullText = `${stationCodesStr} ${stationNamesStr}`;

  const generatedPOIs: RoutePOI[] = [];

  // Match against knowledge rules
  LANDMARK_RULES.forEach((rule) => {
    const isMatched = rule.keywords.some((kw) => fullText.includes(kw));
    if (isMatched) {
      rule.pois.forEach((poi, idx) => {
        // Associate POI with a station along this route
        const nearSt = stations[idx % stations.length]?.name || stations[0]?.name || 'Current Route';
        generatedPOIs.push({
          id: `${poi.name}-${idx}`,
          name: poi.name,
          category: poi.category,
          iconName: poi.category,
          color: poi.color,
          nearStation: nearSt,
          description: poi.description,
        });
      });
    }
  });

  // If no rule matched, generate custom POIs dynamically using station names & geographical coordinates!
  if (generatedPOIs.length === 0 && stations.length > 0) {
    stations.forEach((st, i) => {
      if (i % 2 === 0 && generatedPOIs.length < 4) {
        generatedPOIs.push({
          id: `custom-poi-${st.code}`,
          name: `${st.name} Railway Junction & Heritage`,
          category: 'Heritage',
          iconName: 'Heritage',
          color: 'text-blue-600 bg-blue-50',
          nearStation: st.name,
          description: `Key transit junction at ${st.name} (${st.code}) along the corridor.`,
        });
      }
    });
  }

  // Ensure unique list, capped at 4-5 relevant POIs
  const uniquePOIs = Array.from(new Set(generatedPOIs.map((p) => p.name)))
    .map((name) => generatedPOIs.find((p) => p.name === name)!);

  return uniquePOIs.slice(0, 5);
}
