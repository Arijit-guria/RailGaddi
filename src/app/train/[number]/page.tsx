'use client';

import dynamic from 'next/dynamic';
import { useParams } from 'next/navigation';
import { useLiveTrain } from '../../../hooks/useLiveTrain';
import TrainCard from '../../../components/train/TrainCard';
import LiveStatusCard from '../../../components/train/LiveStatusCard';
import JourneyProgressBar from '../../../components/train/JourneyProgressBar';
import StationTimeline from '../../../components/train/StationTimeline';
import ElevationProfile from '../../../components/analytics/ElevationProfile';
import JourneyAnalyticsCard from '../../../components/analytics/JourneyAnalyticsCard';
import ArrivalHistoryTable from '../../../components/analytics/ArrivalHistoryTable';
import RouteSummaryCard from '../../../components/analytics/RouteSummaryCard';
import TravelCompanionPanel from '../../../components/companion/TravelCompanionPanel';
import { SkeletonCard } from '../../../components/ui/SkeletonCard';
import ErrorState from '../../../components/ui/ErrorState';

// SSR-disabled dynamic import for MapLibre map component
const JourneyMap = dynamic(() => import('../../../components/map/JourneyMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[400px] lg:min-h-[550px] rounded-3xl bg-gray-200 animate-pulse flex items-center justify-center text-gray-400 font-semibold">
      Loading Vector Map...
    </div>
  ),
});

export default function JourneyPage() {
  const params = useParams();
  const trainNumber = (params?.number as string) || '12301';

  const { data, isLoading, isError, lastUpdated, refresh } = useLiveTrain(trainNumber);

  if (isLoading && !data) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (isError || !data) {
    return <ErrorState trainNumber={trainNumber} onRetry={refresh} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Train Info Header Card */}
      <TrainCard data={data} lastUpdated={lastUpdated} onRefresh={refresh} />

      {/* Main Split Grid Layout: Map + Telemetry & Topography */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Vector Map, Terrain Elevation & Arrival Logs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Journey Vector Map (Clean card container without sticky overlap) */}
          <div className="h-[420px] lg:h-[540px] rounded-3xl overflow-hidden shadow-apple-md">
            <JourneyMap data={data} />
          </div>

          {/* Terrain Topography Elevation Profile */}
          <ElevationProfile data={data} />

          {/* Station Arrival History Table */}
          <ArrivalHistoryTable data={data} />
        </div>

        {/* Right Column: Telemetry Cards, Weather & Smart Companion (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <LiveStatusCard data={data} />
          <JourneyProgressBar data={data} />
          <TravelCompanionPanel data={data} />
          <JourneyAnalyticsCard data={data} />
          <RouteSummaryCard data={data} />
          <StationTimeline data={data} />
        </div>
      </div>
    </div>
  );
}
