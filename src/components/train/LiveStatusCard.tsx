'use client';

import { LiveTrainData } from '../../types';
import { Navigation, Clock, Gauge, ArrowRight } from 'lucide-react';

interface LiveStatusCardProps {
  data: LiveTrainData;
}

export default function LiveStatusCard({ data }: LiveStatusCardProps) {
  const isDelayed = data.delayMinutes > 0;

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md space-y-6">
      {/* Current Running Status Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 block live-pulse-dot" />
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Live Status</div>
            <div className="font-bold text-gray-900 text-base sm:text-lg">{data.currentStatus}</div>
          </div>
        </div>

        <div
          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
            isDelayed
              ? 'bg-amber-50 text-amber-700 border border-amber-200'
              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          {isDelayed ? `Delayed ${data.delayMinutes} min` : 'On Time'}
        </div>
      </div>

      {/* Tri-Station Status Grid (Previous -> Current -> Next) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Previous */}
        <div className="p-3.5 rounded-2xl bg-gray-50/70 border border-gray-100">
          <div className="text-[11px] font-semibold text-gray-400 uppercase">Previous Stop</div>
          <div className="font-bold text-gray-800 text-sm mt-0.5">{data.previousStation.name}</div>
          <div className="text-xs text-gray-500 mt-1">
            Dep: {data.previousStation.actualDeparture}
          </div>
        </div>

        {/* Current */}
        <div className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-100 relative">
          <div className="text-[11px] font-bold text-blue-600 uppercase flex items-center justify-between">
            <span>Current Location</span>
            <Navigation className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
          </div>
          <div className="font-extrabold text-blue-950 text-base mt-0.5">{data.currentStation.name}</div>
          <div className="text-xs text-blue-700 font-medium mt-1">
            Speed: {data.speedKmh} km/h
          </div>
        </div>

        {/* Next */}
        <div className="p-3.5 rounded-2xl bg-gray-50/70 border border-gray-100">
          <div className="text-[11px] font-semibold text-gray-400 uppercase">Next Stop</div>
          <div className="font-bold text-gray-800 text-sm mt-0.5">{data.nextStation.name}</div>
          <div className="text-xs text-gray-500 mt-1 flex items-center justify-between">
            <span>ETA: {data.nextStation.actualArrival}</span>
            <ArrowRight className="w-3 h-3 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Telemetry Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-center">
        <div className="p-3 rounded-2xl bg-gray-50">
          <div className="text-xs text-gray-400 font-medium">Distance Covered</div>
          <div className="font-bold text-gray-900 text-lg">{data.coveredDistanceKm} km</div>
        </div>

        <div className="p-3 rounded-2xl bg-gray-50">
          <div className="text-xs text-gray-400 font-medium">Distance Remaining</div>
          <div className="font-bold text-gray-900 text-lg">{data.remainingDistanceKm} km</div>
        </div>

        <div className="p-3 rounded-2xl bg-gray-50 col-span-2 sm:col-span-1">
          <div className="text-xs text-gray-400 font-medium">Current Speed</div>
          <div className="font-bold text-blue-600 text-lg flex items-center justify-center gap-1">
            <Gauge className="w-4 h-4" />
            <span>{data.speedKmh} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}
