'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Train, ArrowRight } from 'lucide-react';
import { POPULAR_TRAINS } from '../../lib/mockData';
import { TrainSearchResult } from '../../types';
import { useTrainStore } from '../../store/useTrainStore';

export default function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<TrainSearchResult[]>(POPULAR_TRAINS);
  const [isSearching, setIsSearching] = useState(false);

  const addRecentSearch = useTrainStore((state) => state.addRecentSearch);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced search fetching for ANY train in India
  useEffect(() => {
    if (!query.trim()) {
      setResults(POPULAR_TRAINS);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const json = await res.json();
        setResults(json.results || []);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside to close suggestion dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectTrain = (train: TrainSearchResult) => {
    addRecentSearch(train);
    setIsOpen(false);
    router.push(`/train/${train.number}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQ = query.trim();
    if (!cleanQ) return;

    const match = results[0] || {
      number: cleanQ,
      name: `Train ${cleanQ}`,
      origin: "Indian Railways Network",
      destination: "Destination Station",
      runsOn: ["Daily"]
    };
    handleSelectTrain(match);
  };

  return (
    <div className="relative max-w-2xl w-full mx-auto" ref={containerRef}>
      <form onSubmit={handleSubmit} className="relative z-20">
        <div className="relative flex items-center shadow-apple-lg rounded-2xl bg-white/95 backdrop-blur-xl border border-gray-200/80 p-2 transition-all focus-within:ring-2 focus-within:ring-blue-500/50">
          <div className="pl-4 pr-2 text-gray-400">
            <Search className={`w-5 h-5 ${isSearching ? 'animate-spin text-blue-500' : ''}`} />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search ANY train in India (e.g. 12626, 12951, Vande Bharat)..."
            className="w-full bg-transparent text-base sm:text-lg font-medium text-gray-900 placeholder-gray-400 focus:outline-none py-3"
          />
          <button
            type="submit"
            className="flex items-center gap-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-5 py-3 rounded-xl hover:opacity-95 transition-all shadow-md shadow-blue-500/20 active:scale-95 text-sm sm:text-base shrink-0"
          >
            <span>Track Live</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Auto-complete Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-gray-200/80 p-3 z-30 max-h-96 overflow-y-auto divide-y divide-gray-100">
          <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>{query.trim() ? 'Search Results' : 'Popular Trains in India'}</span>
            {isSearching && <span className="text-blue-600 animate-pulse">Searching...</span>}
          </div>

          {results.length === 0 ? (
            <div className="p-4 text-center text-sm text-gray-500">
              No train found matching "{query}". Click <span className="font-semibold text-blue-600">Track Live</span> to generate real-time telemetry for train #{query}.
            </div>
          ) : (
            results.map((train) => (
              <button
                key={train.number}
                type="button"
                onClick={() => handleSelectTrain(train)}
                className="w-full text-left p-3 hover:bg-blue-50/80 rounded-xl transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-blue-600 flex items-center justify-center font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                    <Train className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">#{train.number}</span>
                      <span className="text-sm font-semibold text-gray-800">{train.name}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {train.origin} ➔ {train.destination}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-blue-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  Track Live →
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
