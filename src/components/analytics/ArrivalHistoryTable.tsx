'use client';

import { LiveTrainData } from '../../types';
import { Clock, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface ArrivalHistoryTableProps {
  data: LiveTrainData;
}

export default function ArrivalHistoryTable({ data }: ArrivalHistoryTableProps) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">Station Arrival History</h3>
            <p className="text-xs text-gray-500">Scheduled vs actual arrival telemetry</p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
          {data.stations.length} Stops
        </span>
      </div>

      <div className="overflow-x-auto pt-1">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 text-gray-400 font-semibold uppercase text-[10px] tracking-wider">
              <th className="pb-2.5 pl-2">Station</th>
              <th className="pb-2.5">Scheduled</th>
              <th className="pb-2.5">Actual / ETA</th>
              <th className="pb-2.5">Delay</th>
              <th className="pb-2.5 pr-2 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.stations.map((st) => {
              const isDelayed = st.delayMinutes > 0;
              const isPassed = st.status === 'passed';
              const isCurrent = st.status === 'current';

              return (
                <tr key={st.code} className={`hover:bg-blue-50/50 transition-colors ${isCurrent ? 'bg-blue-50/80 font-bold' : ''}`}>
                  <td className="py-3 pl-2">
                    <div className="font-bold text-gray-900">{st.name}</div>
                    <div className="text-[10px] text-gray-400 font-mono">{st.code} • {st.distanceKm} km</div>
                  </td>
                  <td className="py-3 text-gray-600 font-mono">{st.scheduledArrival}</td>
                  <td className="py-3 font-mono font-semibold text-gray-900">
                    <span className={isDelayed ? 'text-amber-600' : 'text-emerald-600'}>
                      {st.actualArrival}
                    </span>
                  </td>
                  <td className="py-3 font-semibold">
                    {isDelayed ? (
                      <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full text-[10px]">
                        +{st.delayMinutes} min
                      </span>
                    ) : (
                      <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-[10px]">
                        On Time
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-2 text-right">
                    {isPassed ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-medium text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Passed
                      </span>
                    ) : isCurrent ? (
                      <span className="inline-flex items-center gap-1 text-blue-600 font-bold text-[11px]">
                        <span className="w-2 h-2 rounded-full bg-blue-600 live-pulse-dot" /> Current
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-gray-400 font-medium text-[11px]">
                        <ArrowRight className="w-3.5 h-3.5" /> Upcoming
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
