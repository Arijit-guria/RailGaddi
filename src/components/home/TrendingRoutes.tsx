import Link from 'next/link';
import { Compass, ArrowUpRight } from 'lucide-react';

const TRENDING = [
  {
    trainNumber: '12301',
    title: 'Howrah - New Delhi Rajdhani Route',
    desc: 'Traverse the Eastern Corridor through Gangetic Plains via Prayagraj & Kanpur.',
    gradient: 'from-blue-600 to-indigo-700',
    tag: 'Popular Corridor',
  },
  {
    trainNumber: '12951',
    title: 'Mumbai - Delhi Western Corridor',
    desc: 'Speed along the Western Ghats and Malwa Plateau via Surat & Vadodara.',
    gradient: 'from-purple-600 to-pink-600',
    tag: 'High Speed',
  },
  {
    trainNumber: '22436',
    title: 'New Delhi - Varanasi Vande Bharat',
    desc: 'Experience semi-high speed transit to spiritual capital of India.',
    gradient: 'from-emerald-600 to-teal-700',
    tag: 'Premium Express',
  },
  {
    trainNumber: '12626',
    title: 'Kerala Superfast Express',
    desc: 'Grand cross-country corridor connecting New Delhi to Trivandrum Central.',
    gradient: 'from-amber-600 to-orange-700',
    tag: 'Long Distance',
  },
  {
    trainNumber: '12002',
    title: 'New Delhi - Bhopal Shatabdi',
    desc: 'Rapid day-express crossing Agra, Gwalior and Central India.',
    gradient: 'from-cyan-600 to-blue-700',
    tag: 'Day Express',
  },
  {
    trainNumber: '12260',
    title: 'Sealdah - Delhi Duronto',
    desc: 'Non-stop point-to-point express telemetry across Eastern India.',
    gradient: 'from-indigo-600 to-violet-800',
    tag: 'Non-stop Duronto',
  },
];

export default function TrendingRoutes() {
  return (
    <div className="w-full max-w-4xl mx-auto mt-12 mb-16" id="trending">
      <div className="flex items-center gap-2 mb-4 px-1 text-sm font-semibold text-gray-500 uppercase tracking-wider">
        <Compass className="w-4 h-4 text-indigo-500" />
        <span>Featured Scenic & High-Speed Routes</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {TRENDING.map((item) => (
          <Link
            key={item.trainNumber}
            href={`/train/${item.trainNumber}`}
            className="group relative rounded-3xl overflow-hidden shadow-apple-md hover:shadow-2xl hover:-translate-y-1 transition-all p-6 flex flex-col justify-between text-white min-h-[220px]"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-90 group-hover:scale-105 transition-transform duration-500`} />
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-medium text-white mb-3">
                {item.tag}
              </div>
              <h3 className="font-bold text-lg leading-tight mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-white/80 line-clamp-3">
                {item.desc}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between mt-4 pt-3 border-t border-white/20">
              <span className="text-xs font-bold uppercase tracking-wider">Track Train #{item.trainNumber}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
