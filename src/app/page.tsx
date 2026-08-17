import HeroSearch from '../components/search/HeroSearch';
import RecentSearches from '../components/home/RecentSearches';
import FavoriteTrains from '../components/home/FavoriteTrains';
import TrendingRoutes from '../components/home/TrendingRoutes';
import { Sparkles, MapPin, Gauge, Mountain, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center px-4 sm:px-6 lg:px-8">

      {/* === Hero Section === */}
      <div className="w-full max-w-4xl text-center pt-16 pb-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Real-Time Indian Railways Intelligence & Immersive Maps</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]">
          Track any train,{' '}
          <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600 bg-clip-text text-transparent">
            anywhere in India.
          </span>
        </h1>

        <p className="text-base sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Enter any 5-digit train number or name. Get live position, delay telemetry, weather, elevation profile, and an immersive vector map — instantly.
        </p>

        <div className="pt-2">
          <HeroSearch />
        </div>

        <p className="text-xs text-gray-400">
          Try: <a href="/train/12301" className="text-blue-600 font-semibold hover:underline">12301 Rajdhani</a>
          {' · '}
          <a href="/train/12951" className="text-blue-600 font-semibold hover:underline">12951 Tejas Rajdhani</a>
          {' · '}
          <a href="/train/22436" className="text-blue-600 font-semibold hover:underline">22436 Vande Bharat</a>
          {' · '}
          <a href="/train/12626" className="text-blue-600 font-semibold hover:underline">12626 Kerala Express</a>
        </p>
      </div>

      {/* === Feature Highlights === */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-4xl mb-12">
        {[
          { icon: MapPin, color: 'blue', label: 'Vector Maps', sub: 'Full-screen & animated' },
          { icon: Gauge, color: 'emerald', label: 'Live Status', sub: '30s auto-refresh SLA' },
          { icon: Mountain, color: 'purple', label: 'Terrain + Weather', sub: 'Elevation & rain info' },
          { icon: ShieldCheck, color: 'amber', label: 'Apple Maps UI', sub: 'Premium white aesthetic' },
        ].map(({ icon: Icon, color, label, sub }) => (
          <div key={label} className="glass-panel p-4 rounded-2xl flex items-center gap-3 border border-white/80 shadow-apple-sm">
            <div className={`w-10 h-10 rounded-xl bg-${color}-50 text-${color}-600 flex items-center justify-center shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-gray-900">{label}</div>
              <div className="text-xs text-gray-500">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* === Recent Searches === */}
      <RecentSearches />

      {/* === Favorite Trains === */}
      <FavoriteTrains />

      {/* === Trending Routes === */}
      <TrendingRoutes />

    </div>
  );
}
