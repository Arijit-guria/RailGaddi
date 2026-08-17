'use client';

import { LiveTrainData } from '../../types';

interface JourneyProgressBarProps {
  data: LiveTrainData;
}

export default function JourneyProgressBar({ data }: JourneyProgressBarProps) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-gray-900 text-sm">Journey Progress</h2>
          <p className="text-xs text-gray-500">{data.coveredDistanceKm} km of {data.totalDistanceKm} km completed</p>
        </div>
        <div className="text-xl font-black text-blue-600">
          {data.progressPercent.toFixed(1)}%
        </div>
      </div>

      {/* Progress Track */}
      <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-600 to-emerald-500 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${data.progressPercent}%` }}
        />
      </div>

      {/* Origin & Destination Labels */}
      <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
        <div>
          <span className="text-gray-400 font-normal">Origin: </span>
          {data.originCode}
        </div>
        <div>
          <span className="text-gray-400 font-normal">Destination: </span>
          {data.destinationCode}
        </div>
      </div>
    </div>
  );
}
