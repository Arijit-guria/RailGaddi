'use client';

import { useState } from 'react';
import { LiveTrainData, Station } from '../../types';
import { useWeather } from '../../hooks/useWeather';
import { CloudRain, Wind, Droplets, Sun, Cloud, CloudSnow, Zap, MapPin, ArrowRight, ArrowLeft, Flag } from 'lucide-react';

interface MultiStationWeatherWidgetProps {
  data: LiveTrainData;
}

function WeatherIcon({ condition }: { condition: string }) {
  const cond = condition.toLowerCase();
  if (cond.includes('rain') || cond.includes('drizzle')) return <CloudRain className="w-7 h-7 text-blue-200" />;
  if (cond.includes('snow')) return <CloudSnow className="w-7 h-7 text-blue-100" />;
  if (cond.includes('thunder') || cond.includes('storm')) return <Zap className="w-7 h-7 text-amber-300" />;
  if (cond.includes('cloud')) return <Cloud className="w-7 h-7 text-gray-200" />;
  return <Sun className="w-7 h-7 text-amber-300 animate-pulse" />;
}

export default function MultiStationWeatherWidget({ data }: MultiStationWeatherWidgetProps) {
  const [activeTab, setActiveTab] = useState<'current' | 'next' | 'previous' | 'destination'>('current');

  const selectedStation: Station =
    activeTab === 'previous'
      ? data.previousStation
      : activeTab === 'next'
      ? data.nextStation
      : activeTab === 'destination'
      ? data.stations[data.stations.length - 1]
      : data.currentStation;

  const { weather, loading } = useWeather(selectedStation.lat, selectedStation.lng);

  const getTabLabel = (type: 'current' | 'next' | 'previous' | 'destination') => {
    switch (type) {
      case 'current':
        return { label: 'Current Location', icon: MapPin, color: 'bg-blue-600 text-white shadow' };
      case 'next':
        return { label: 'Next Stop', icon: ArrowRight, color: 'bg-gray-100 text-gray-700 hover:bg-gray-200' };
      case 'previous':
        return { label: 'Previous Stop', icon: ArrowLeft, color: 'bg-gray-100 text-gray-700 hover:bg-gray-200' };
      case 'destination':
        return { label: 'Destination', icon: Flag, color: 'bg-gray-100 text-gray-700 hover:bg-gray-200' };
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 text-white shadow-apple-md relative overflow-hidden space-y-4">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none -translate-y-12 translate-x-12" />

      {/* Header & Station Selector Tabs */}
      <div className="flex flex-col gap-3 relative z-10">
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-bold text-blue-200 uppercase tracking-wider">
            Live Weather Intelligence • OpenWeather API
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur">
            Real-Time
          </span>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-black/20 rounded-2xl backdrop-blur-md text-xs font-semibold">
          {(['current', 'next', 'previous', 'destination'] as const).map((type) => {
            const isActive = activeTab === type;
            const tabInfo = getTabLabel(type);
            const Icon = tabInfo.icon;
            let stationName = '';

            if (type === 'current') stationName = data.currentStation.code;
            else if (type === 'next') stationName = data.nextStation.code;
            else if (type === 'previous') stationName = data.previousStation.code;
            else stationName = data.stations[data.stations.length - 1].code;

            return (
              <button
                key={type}
                onClick={() => setActiveTab(type)}
                className={`py-1.5 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-all text-xs ${
                  isActive
                    ? 'bg-white text-blue-900 shadow-md font-bold'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="truncate">{stationName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Station Display */}
      <div className="flex items-center justify-between relative z-10 pt-1">
        <div>
          <div className="text-xs font-semibold text-blue-200 uppercase tracking-wide">
            {activeTab === 'current'
              ? 'Current Location'
              : activeTab === 'next'
              ? 'Next Station Stop'
              : activeTab === 'previous'
              ? 'Previous Station Passed'
              : 'Destination Station'}
          </div>
          <div className="font-extrabold text-xl leading-tight mt-0.5">
            {selectedStation.name} ({selectedStation.code})
          </div>
          <div className="text-xs text-blue-200 mt-0.5">
            Sch: {selectedStation.scheduledArrival} | Act: <strong className="text-white">{selectedStation.actualArrival}</strong>
          </div>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center shrink-0">
          {loading ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <WeatherIcon condition={weather?.condition || 'Clear'} />
          )}
        </div>
      </div>

      {/* Main Temperature & Weather Card */}
      {loading || !weather ? (
        <div className="h-16 bg-white/10 rounded-2xl animate-pulse" />
      ) : (
        <div className="flex items-baseline gap-4 relative z-10">
          <span className="text-5xl sm:text-6xl font-black tracking-tight">{weather.tempC}°C</span>
          <div>
            <div className="text-base font-bold text-blue-100">{weather.condition}</div>
            {weather.description && (
              <div className="text-xs text-blue-200 capitalize">{weather.description}</div>
            )}
            {weather.feelsLikeC !== undefined && (
              <div className="text-xs text-blue-300">Feels like {weather.feelsLikeC}°C</div>
            )}
          </div>
        </div>
      )}

      {/* Telemetry Details Strip */}
      <div className="grid grid-cols-3 gap-2 relative z-10 pt-2">
        <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-blue-200 text-[10px] mb-0.5">
            <Droplets className="w-3 h-3" />
            <span>Humidity</span>
          </div>
          <div className="font-bold text-sm">{weather?.humidityPercent || 60}%</div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-blue-200 text-[10px] mb-0.5">
            <Wind className="w-3 h-3" />
            <span>Wind</span>
          </div>
          <div className="font-bold text-sm">{weather?.windKm || 12} km/h</div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-blue-200 text-[10px] mb-0.5">
            <CloudRain className="w-3 h-3" />
            <span>Rain</span>
          </div>
          <div className="font-bold text-sm">{(weather?.rainForecastMm || 0).toFixed(1)} mm</div>
        </div>
      </div>
    </div>
  );
}
