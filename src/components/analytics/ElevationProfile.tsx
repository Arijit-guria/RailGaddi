'use client';

import { useEffect, useState } from 'react';
import { LiveTrainData } from '../../types';
import { Mountain, TrendingUp, TrendingDown, MapPin } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface ElevationProfileProps {
  data: LiveTrainData;
}

interface ElevPoint {
  name: string;
  station: string;
  elevation: number;
  distance: number;
  isCurrent?: boolean;
}

export default function ElevationProfile({ data }: ElevationProfileProps) {
  const [chartData, setChartData] = useState<ElevPoint[]>(() =>
    data.stations.map((st) => ({
      name: st.code,
      station: st.name,
      elevation: st.elevationMeters || 120,
      distance: st.distanceKm,
      isCurrent: st.status === 'current',
    }))
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchElevation() {
      try {
        const locations = data.stations
          .map((st) => `${st.lat},${st.lng}`)
          .join('|');

        const res = await fetch(`/api/elevation?locations=${encodeURIComponent(locations)}`);
        if (!res.ok) throw new Error('Elevation API error');

        const json = await res.json();

        if (json.results && json.results.length === data.stations.length) {
          const updated = data.stations.map((st, i) => {
            const apiElev = json.results[i]?.elevation;
            const finalElev = typeof apiElev === 'number' && apiElev >= 0 ? Math.round(apiElev) : st.elevationMeters || 120;
            return {
              name: st.code,
              station: st.name,
              elevation: finalElev,
              distance: st.distanceKm,
              isCurrent: st.status === 'current',
            };
          });
          setChartData(updated);
        }
      } catch (e) {
        console.warn("Elevation fetch fallback:", e);
      } finally {
        setIsLoading(false);
      }
    }

    fetchElevation();
  }, [data.stations]);

  const maxElevation = Math.max(...chartData.map((d) => d.elevation));
  const minElevation = Math.min(...chartData.map((d) => d.elevation));
  const currentStation = chartData.find((d) => d.isCurrent) || chartData[0];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-xl border border-gray-100 text-xs space-y-1">
          <div className="font-extrabold text-gray-900">{item.station} ({item.name})</div>
          <div className="text-purple-600 font-bold flex items-center gap-1">
            <Mountain className="w-3.5 h-3.5" />
            <span>{item.elevation} meters altitude</span>
          </div>
          <div className="text-gray-400 text-[10px]">{item.distance} km from route origin</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Mountain className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Route Topography & Elevation</h3>
            <p className="text-xs text-gray-500">
              {isLoading ? 'Loading topography...' : 'Live terrain profile via Open-Elevation API'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Peak: {maxElevation}m</span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>Min: {minElevation}m</span>
          </div>
        </div>
      </div>

      {/* Terrain Elevation Chart */}
      <div className={`h-48 w-full pt-2 transition-opacity ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 15, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="elevationGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9ca3af" />
            <YAxis tick={{ fontSize: 10 }} stroke="#9ca3af" unit="m" />
            <Tooltip content={<CustomTooltip />} />
            {currentStation && (
              <ReferenceLine
                x={currentStation.name}
                stroke="#2563eb"
                strokeDasharray="3 3"
                strokeWidth={2}
                label={{ value: '📍 Current', position: 'top', fontSize: 10, fill: '#2563eb', fontWeight: 'bold' }}
              />
            )}
            <Area
              type="monotone"
              dataKey="elevation"
              stroke="#8b5cf6"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#elevationGrad)"
              dot={{ fill: '#8b5cf6', strokeWidth: 0, r: 3 }}
              activeDot={{ r: 6, stroke: '#6d28d9', strokeWidth: 2, fill: '#ffffff' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Altitude Summary Footer */}
      <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
        <div>
          Current Station Altitude: <strong className="text-gray-900 font-bold">{currentStation.elevation}m</strong>
        </div>
        <div>
          Corridor Range: <strong className="text-purple-600 font-bold">{maxElevation - minElevation}m delta</strong>
        </div>
      </div>
    </div>
  );
}
