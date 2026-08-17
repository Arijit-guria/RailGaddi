import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

interface ErrorStateProps {
  trainNumber?: string;
  onRetry?: () => void;
}

export default function ErrorState({ trainNumber, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-apple-md text-center max-w-md mx-auto space-y-4 my-12">
      <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto">
        <AlertCircle className="w-6 h-6" />
      </div>

      <h2 className="text-xl font-bold text-gray-900">
        No Live Journey Found
      </h2>

      <p className="text-sm text-gray-500">
        We couldn't retrieve real-time telemetry for train {trainNumber ? `#${trainNumber}` : ''}. The train may be non-operational today, cancelled, or the RailRadar system is calibrating data.
      </p>

      <div className="flex items-center justify-center gap-3 pt-2">
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
        )}

        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm hover:bg-gray-200 transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
