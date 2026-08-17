'use client';

import { LiveTrainData } from '../../types';
import { useTrainStore } from '../../store/useTrainStore';
import { Star, Share2, RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface TrainCardProps {
  data: LiveTrainData;
  lastUpdated: string;
  onRefresh: () => void;
}

export default function TrainCard({ data, lastUpdated, onRefresh }: TrainCardProps) {
  const favorites = useTrainStore((state) => state.favorites);
  const toggleFavorite = useTrainStore((state) => state.toggleFavorite);
  const [copied, setCopied] = useState(false);

  const isFavorite = favorites.includes(data.trainNumber);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Live Status: ${data.trainNumber} ${data.trainName}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-xs">
              #{data.trainNumber}
            </span>
            <span className="text-xs text-gray-500 font-medium">Updated {lastUpdated || 'just now'}</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
            {data.trainName}
          </h1>

          <p className="text-sm font-medium text-gray-500 mt-0.5">
            {data.origin} ({data.originCode}) ➔ {data.destination} ({data.destinationCode})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            title="Refresh Status"
            className="p-2.5 rounded-2xl bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={() => toggleFavorite(data.trainNumber)}
            title={isFavorite ? "Remove from Favorites" : "Pin to Favorites"}
            className={`p-2.5 rounded-2xl transition-colors ${
              isFavorite ? 'bg-amber-50 text-amber-500' : 'bg-gray-50 text-gray-400 hover:text-amber-500'
            }`}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-500' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            title="Share Journey Link"
            className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors relative"
          >
            <Share2 className="w-4 h-4" />
            {copied && (
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-0.5 rounded shadow">
                Copied!
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
