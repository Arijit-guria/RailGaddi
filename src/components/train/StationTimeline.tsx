'use client';

import { LiveTrainData } from '../../types';
import { CheckCircle2, MapPin, Clock } from 'lucide-react';

interface StationTimelineProps {
  data: LiveTrainData;
}

export default function StationTimeline({ data }: StationTimelineProps) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-100">
        <div>
          <h2 className="font-bold text-gray-900 text-base">Route Timeline & Schedule</h2>
          <p className="text-xs text-gray-500">{data.stations.length} intermediate stops</p>
        </div>
        <div className="text-xs font-semibold text-gray-400">
          Distance (km)
        </div>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-gray-200">
        {data.stations.map((st) => {
          const isPassed = st.status === 'passed';
          const isCurrent = st.status === 'current';
          const isDelayed = st.delayMinutes > 0;

          return (
            <div key={st.code} className="relative flex items-center justify-between group">
              {/* Status Dot / Icon */}
              <div className="absolute -left-6 top-0.5 flex items-center justify-center">
                {isPassed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 bg-white rounded-full" />
                ) : isCurrent ? (
                  <div className="w-5 h-5 rounded-full bg-blue-600 border-4 border-white shadow live-pulse-dot flex items-center justify-center text-[8px] text-white font-bold">
                    ●
                  </div>
                ) : (
                  <div className="w-4 h-4 rounded-full bg-gray-300 border-2 border-white" />
                )}
              </div>

              {/* Station Info */}
              <div className="pl-2">
                <div className="flex items-center gap-2">
                  <span className={`font-bold text-sm ${isCurrent ? 'text-blue-600 font-extrabold text-base' : 'text-gray-900'}`}>
                    {st.name} ({st.code})
                  </span>
                  {isCurrent && (
                    <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                      Current Stop
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                  <span>Sch: {st.scheduledArrival}</span>
                  <span>Act: <strong className={isDelayed ? 'text-amber-600' : 'text-emerald-600'}>{st.actualArrival}</strong></span>
                  {isDelayed && (
                    <span className="text-[10px] font-semibold text-amber-600">
                      +{st.delayMinutes}m
                    </span>
                  )}
                </div>
              </div>

              {/* Distance */}
              <div className="text-xs font-mono text-gray-400 font-semibold">
                {st.distanceKm} km
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
