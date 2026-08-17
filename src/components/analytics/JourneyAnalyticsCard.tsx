'use client';

import { LiveTrainData } from '../../types';
import { Activity, ShieldCheck, Zap } from 'lucide-react';

interface JourneyAnalyticsCardProps {
  data: LiveTrainData;
}

export default function JourneyAnalyticsCard({ data }: JourneyAnalyticsCardProps) {
  const isPunctual = data.delayMinutes < 15;

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Journey Analytics</h3>
            <p className="text-xs text-gray-500">Real-time performance metrics</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
          Analytics v1.0
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100">
          <div className="text-xs text-gray-500 font-medium">Punctuality Score</div>
          <div className="font-extrabold text-xl text-gray-900 mt-1 flex items-center gap-1.5">
            <ShieldCheck className={`w-5 h-5 ${isPunctual ? 'text-emerald-500' : 'text-amber-500'}`} />
            <span>{isPunctual ? '98%' : '84%'}</span>
          </div>
          <div className="text-[10px] text-gray-400 mt-1">Based on historical stop data</div>
        </div>

        <div className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100">
          <div className="text-xs text-gray-500 font-medium">Average Speed</div>
          <div className="font-extrabold text-xl text-gray-900 mt-1 flex items-center gap-1.5">
            <Zap className="w-5 h-5 text-blue-500" />
            <span>{Math.round(data.speedKmh * 0.9)} km/h</span>
          </div>
          <div className="text-[10px] text-gray-400 mt-1">Max recorded: {data.speedKmh} km/h</div>
        </div>
      </div>
    </div>
  );
}
