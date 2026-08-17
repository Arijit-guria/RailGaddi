'use client';

import { LiveTrainData } from '../../types';
import { Route, MapPin, Gauge, ShieldCheck, Flag } from 'lucide-react';

interface RouteSummaryCardProps {
  data: LiveTrainData;
}

export default function RouteSummaryCard({ data }: RouteSummaryCardProps) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Route className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Route Telemetry Summary</h3>
            <p className="text-xs text-gray-500">Corridor Overview & Metrics</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
          Indian Railways
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100">
          <div className="text-[11px] text-gray-400 font-medium">Total Distance</div>
          <div className="font-extrabold text-base text-gray-900 mt-0.5">{data.totalDistanceKm} km</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100">
          <div className="text-[11px] text-gray-400 font-medium">Total Stops</div>
          <div className="font-extrabold text-base text-gray-900 mt-0.5">{data.stations.length} Halts</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100">
          <div className="text-[11px] text-gray-400 font-medium">Recorded Speed</div>
          <div className="font-extrabold text-base text-blue-600 mt-0.5">{data.speedKmh} km/h</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100">
          <div className="text-[11px] text-gray-400 font-medium">Current Status</div>
          <div className={`font-extrabold text-xs mt-1 ${data.delayMinutes > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
            {data.delayMinutes > 0 ? `+${data.delayMinutes}m Delay` : 'On Time'}
          </div>
        </div>
      </div>
    </div>
  );
}
