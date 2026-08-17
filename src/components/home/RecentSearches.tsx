'use client';

import { useTrainStore } from '../../store/useTrainStore';
import { Clock, Train } from 'lucide-react';
import Link from 'next/link';

export default function RecentSearches() {
  const recentSearches = useTrainStore((state) => state.recentSearches);

  if (!recentSearches || recentSearches.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="flex items-center gap-2 mb-3 px-1 text-sm font-semibold text-gray-500 uppercase tracking-wider">
        <Clock className="w-4 h-4 text-blue-500" />
        <span>Recent Searches</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {recentSearches.map((train) => (
          <Link
            key={train.number}
            href={`/train/${train.number}`}
            className="glass-panel p-4 rounded-2xl hover:shadow-apple-md hover:-translate-y-0.5 transition-all flex items-center justify-between group border border-white/80"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center font-bold text-xs group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Train className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition-colors">
                  {train.number} - {train.name}
                </div>
                <div className="text-xs text-gray-500">
                  {train.origin} ➔ {train.destination}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
