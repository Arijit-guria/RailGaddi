import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'RailGaadi — Premium Train Journey Tracking & Analytics',
  description: 'Experience Indian Railways like never before. Live train tracking, interactive vector maps, weather intelligence, elevation profiles, and journey analytics.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  keywords: ['RailGaadi', 'Indian Railways', 'Live Train Status', 'Train Tracker', 'IRCTC Live', 'Railway Analytics'],
  authors: [{ name: 'RailGaadi Team' }],
  openGraph: {
    title: 'RailGaadi — Immersive Train Tracking & Journey Visualization',
    description: 'Live railway journey tracking with Apple Maps-inspired UI, 3D terrain, weather forecast, and real-time station analytics.',
    url: 'https://railgaadi.app',
    siteName: 'RailGaadi',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RailGaadi — Immersive Train Tracking',
    description: 'Live railway journey tracking with Apple Maps-inspired UI, 3D terrain, and weather intelligence.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0284c7',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="h-full flex flex-col bg-[#F5F5F7] text-[#1C1C1E] selection:bg-blue-500 selection:text-white">
        <header className="sticky top-0 z-50 glass-panel border-b border-black/5 px-4 lg:px-8 py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-white p-1 shadow-md shadow-blue-500/10 border border-gray-100 flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden">
              <img src="/icon.svg" alt="RailGaadi Icon" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl leading-none tracking-tight bg-gradient-to-r from-gray-900 via-gray-800 to-blue-700 bg-clip-text text-transparent">RailGaadi</span>
              <span className="text-[10px] font-semibold text-blue-600 tracking-wider uppercase mt-0.5">Live Travel Companion</span>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <a href="/" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-black/5 hover:bg-black/10 transition-colors">
              Home
            </a>
            <a href="/#trending" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
              Explore Routes
            </a>
          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>

        <footer className="py-6 px-4 text-center text-xs text-gray-500 border-t border-gray-200 bg-white/60">
          <p>© 2026 Arijit Guria • Powered by RailRadar, MapTiler, OpenWeather & Open-Elevation</p>
        </footer>
      </body>
    </html>
  );
}
