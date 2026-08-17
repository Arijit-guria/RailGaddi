'use client';

import { useWeather } from '../../hooks/useWeather';
import { CloudRain, Wind, Droplets, Sun, Cloud, CloudSnow, Zap } from 'lucide-react';

interface WeatherWidgetProps {
  lat: number;
  lng: number;
  locationName: string;
}

function WeatherIcon({ icon, condition }: { icon: string; condition: string }) {
  const cond = condition.toLowerCase();
  if (cond.includes('rain') || cond.includes('drizzle')) return <CloudRain className="w-6 h-6 text-blue-200" />;
  if (cond.includes('snow')) return <CloudSnow className="w-6 h-6 text-blue-100" />;
  if (cond.includes('thunder') || cond.includes('storm')) return <Zap className="w-6 h-6 text-yellow-200" />;
  if (cond.includes('cloud')) return <Cloud className="w-6 h-6 text-gray-200" />;
  return <Sun className="w-6 h-6 text-amber-300" />;
}

export default function WeatherWidget({ lat, lng, locationName }: WeatherWidgetProps) {
  const { weather, loading } = useWeather(lat, lng);

  if (loading || !weather) {
    return (
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 animate-pulse min-h-[180px]">
        <div className="h-4 bg-white/20 rounded w-1/2 mb-3" />
        <div className="h-10 bg-white/20 rounded w-1/3 mb-4" />
        <div className="grid grid-cols-3 gap-2">
          {[1,2,3].map(i => <div key={i} className="h-12 bg-white/10 rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 text-white shadow-apple-md relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none -translate-y-10 translate-x-10" />

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div>
          <div className="text-[11px] font-semibold text-blue-200 uppercase tracking-wider">
            Live Weather · OpenWeather API
          </div>
          <div className="font-bold text-base leading-tight mt-0.5 truncate max-w-[180px]">
            {weather.cityName || locationName}
          </div>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center shrink-0">
          <WeatherIcon icon={weather.icon} condition={weather.condition} />
        </div>
      </div>

      <div className="flex items-baseline gap-3 mb-5 relative z-10">
        <span className="text-5xl font-black tracking-tight">{weather.tempC}°C</span>
        <div>
          <div className="text-sm font-semibold text-blue-100">{weather.condition}</div>
          {weather.description && (
            <div className="text-xs text-blue-300 capitalize">{weather.description}</div>
          )}
          {weather.feelsLikeC !== undefined && (
            <div className="text-xs text-blue-300">Feels {weather.feelsLikeC}°C</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 relative z-10 pt-3 border-t border-white/20">
        <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-blue-200 text-[10px] mb-1">
            <Droplets className="w-3 h-3" />
            <span>Humidity</span>
          </div>
          <div className="font-bold text-sm">{weather.humidityPercent}%</div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-blue-200 text-[10px] mb-1">
            <Wind className="w-3 h-3" />
            <span>Wind</span>
          </div>
          <div className="font-bold text-sm">{weather.windKm} km/h</div>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-xl p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 text-blue-200 text-[10px] mb-1">
            <CloudRain className="w-3 h-3" />
            <span>Rain</span>
          </div>
          <div className="font-bold text-sm">{weather.rainForecastMm.toFixed(1)} mm</div>
        </div>
      </div>
    </div>
  );
}
