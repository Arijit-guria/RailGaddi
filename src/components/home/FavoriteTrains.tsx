'use client';

import { useTrainStore } from '../../store/useTrainStore';
import { Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { generateRealtimeTrainData } from '../../lib/railwayDatabase';

export default function FavoriteTrains() {
  const favorites = useTrainStore((state) => state.favorites);

  if (!favorites || favorites.length === 0) return null;

  // Resolve ANY favorited train number dynamically
  const favoriteDetails = favorites.map((num) => {
    const data = generateRealtimeTrainData(num);
    return {
      number: num,
      name: data.trainName,
      origin: data.origin,
      destination: data.destination,
      status: data.currentStatus,
    };
  });

  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">
          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>Pinned Journeys ({favorites.length})</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {favoriteDetails.map((train) => (
          <Link
            key={train.number}
            href={`/train/${train.number}`}
            className="bg-white p-5 rounded-2xl border border-gray-100 shadow-apple-sm hover:shadow-apple-md transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full pointer-events-none" />
            <div className="flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 live-pulse-dot" />
                  <span>{train.status}</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                  #{train.number} {train.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {train.origin} ➔ {train.destination}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
