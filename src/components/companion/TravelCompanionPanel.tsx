'use client';

import { LiveTrainData } from '../../types';
import MultiStationWeatherWidget from '../weather/MultiStationWeatherWidget';
import { getDynamicPOIsForRoute, RoutePOI } from '../../lib/poiEngine';
import { Compass, Landmark, Waves, Mountain, ShieldAlert, Building2 } from 'lucide-react';

interface TravelCompanionPanelProps {
  data: LiveTrainData;
}

export default function TravelCompanionPanel({ data }: TravelCompanionPanelProps) {
  // Dynamically compute POIs for THIS SPECIFIC TRAIN ROUTE!
  const pointsOfInterest = getDynamicPOIsForRoute(data.stations);

  const getCategoryIcon = (category: RoutePOI['category']) => {
    switch (category) {
      case 'River':
        return Waves;
      case 'Mountain':
        return Mountain;
      case 'Heritage':
        return Landmark;
      case 'Bridge':
        return Waves;
      case 'Tunnel':
        return Mountain;
      default:
        return Building2;
    }
  };

  return (
    <div className="space-y-6">
      {/* Multi-Station Weather System (Current, Previous, Next, Destination) */}
      <MultiStationWeatherWidget data={data} />

      {/* Smart Travel Companion Points of Interest */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-apple-md space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Smart Travel Companion</h3>
              <p className="text-xs text-gray-500">Route POIs, Rivers, Tunnels & Landmarks</p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
            {pointsOfInterest.length} POIs Found
          </span>
        </div>

        <div className="space-y-3 pt-1">
          {pointsOfInterest.map((poi) => {
            const Icon = getCategoryIcon(poi.category);
            return (
              <div
                key={poi.id}
                className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-1 hover:bg-gray-100/60 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${poi.color} shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-xs text-gray-900">{poi.name}</div>
                      <div className="text-[10px] text-gray-400 font-medium">
                        Near {poi.nearStation} • {poi.category}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-blue-600 px-2 py-0.5 bg-blue-50 rounded-full shrink-0">
                    On Route
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 pl-10 leading-snug">
                  {poi.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
