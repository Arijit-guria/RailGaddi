'use client';

import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { LiveTrainData, Station } from '../../types';
import { Layers, Navigation2, ZoomIn, ZoomOut, Compass } from 'lucide-react';

interface JourneyMapProps {
  data: LiveTrainData;
}

export default function JourneyMap({ data }: JourneyMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const trainMarkerRef = useRef<maplibregl.Marker | null>(null);

  const [mapStyle, setMapStyle] = useState<'light' | 'dark' | 'satellite'>('light');
  const [followTrain, setFollowTrain] = useState<boolean>(true);

  const getStyleUrl = (style: 'light' | 'dark' | 'satellite') => {
    const key = process.env.NEXT_PUBLIC_MAPTILER_API_KEY || 'demo';
    if (style === 'dark') {
      return `https://api.maptiler.com/maps/dataviz-dark/style.json?key=${key}`;
    }
    if (style === 'satellite') {
      return `https://api.maptiler.com/maps/hybrid/style.json?key=${key}`;
    }
    return `https://api.maptiler.com/maps/dataviz-light/style.json?key=${key}`;
  };

  // Initialize MapLibre
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: getStyleUrl(mapStyle),
      center: data.coordinates,
      zoom: 7,
      pitch: 35,
    });

    mapRef.current = map;

    map.on('load', () => {
      // Station Markers
      data.stations.forEach((st: Station) => {
        const el = document.createElement('div');
        const isCurrent = st.status === 'current';
        const isPassed = st.status === 'passed';

        el.className = `w-4 h-4 rounded-full border-2 border-white shadow-md cursor-pointer transition-transform hover:scale-125 ${
          isCurrent ? 'bg-blue-600 ring-4 ring-blue-300' : isPassed ? 'bg-emerald-500' : 'bg-gray-400'
        }`;

        const popup = new maplibregl.Popup({ offset: 14 }).setHTML(`
          <div style="font-family: system-ui, sans-serif;">
            <strong style="font-size: 13px; color: #111;">${st.name} (${st.code})</strong>
            <div style="font-size: 11px; color: #666; margin-top: 2px;">
              Sch: ${st.scheduledArrival} | Act: <strong>${st.actualArrival}</strong>
            </div>
            ${st.delayMinutes > 0 ? `<div style="font-size: 10px; color: #d97706; font-weight: bold;">+${st.delayMinutes} min delay</div>` : ''}
          </div>
        `);

        new maplibregl.Marker({ element: el })
          .setLngLat([st.lng, st.lat])
          .setPopup(popup)
          .addTo(map);
      });

      // Updated Vector Train Marker using /train-marker.svg
      const trainEl = document.createElement('div');
      trainEl.className = 'w-11 h-11 relative cursor-pointer group transition-transform hover:scale-110 drop-shadow-2xl';
      trainEl.innerHTML = `
        <div class="w-11 h-11 rounded-full bg-white p-1 border-2 border-blue-600 shadow-2xl flex items-center justify-center live-pulse-dot">
          <img src="/train-marker.svg" alt="Train" class="w-full h-full object-contain" />
        </div>
      `;

      const trainPopup = new maplibregl.Popup({ offset: 18 }).setHTML(`
        <div style="font-family: system-ui, sans-serif; min-width: 140px;">
          <div style="font-size: 10px; color: #2563eb; font-weight: bold; text-transform: uppercase;">Live Position</div>
          <strong style="font-size: 14px; color: #0f172a;">${data.trainName}</strong>
          <div style="font-size: 11px; color: #475569; margin-top: 2px;">Speed: <strong>${data.speedKmh} km/h</strong></div>
          <div style="font-size: 11px; color: #059669; font-weight: bold; margin-top: 2px;">${data.currentStatus}</div>
        </div>
      `);

      trainMarkerRef.current = new maplibregl.Marker({ element: trainEl })
        .setLngLat(data.coordinates)
        .setPopup(trainPopup)
        .addTo(map);

      // Route Line GeoJSON Source
      const routeCoordinates = data.stations.map((st) => [st.lng, st.lat]);

      map.addSource('route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: routeCoordinates,
          },
        },
      });

      // Route Line Layer
      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': '#0284c7',
          'line-width': 5,
          'line-opacity': 0.85,
        },
      });
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update map style
  const changeStyle = (style: 'light' | 'dark' | 'satellite') => {
    setMapStyle(style);
    if (mapRef.current) {
      mapRef.current.setStyle(getStyleUrl(style));
    }
  };

  // Center on train if follow option enabled
  useEffect(() => {
    if (mapRef.current && trainMarkerRef.current) {
      trainMarkerRef.current.setLngLat(data.coordinates);
      if (followTrain) {
        mapRef.current.easeTo({
          center: data.coordinates,
          duration: 1000,
        });
      }
    }
  }, [data.coordinates, followTrain]);

  return (
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[540px] rounded-3xl overflow-hidden border border-gray-200/80 shadow-apple-md">
      {/* Map Container */}
      <div ref={mapContainer} className="w-full h-full absolute inset-0" />

      {/* Floating Control Bar Overlay */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        {/* Style Selector */}
        <div className="glass-panel rounded-2xl p-1.5 flex items-center gap-1 shadow-lg">
          <button
            onClick={() => changeStyle('light')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              mapStyle === 'light' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 hover:bg-black/5'
            }`}
          >
            Light
          </button>
          <button
            onClick={() => changeStyle('dark')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              mapStyle === 'dark' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 hover:bg-black/5'
            }`}
          >
            Dark Vector
          </button>
          <button
            onClick={() => changeStyle('satellite')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              mapStyle === 'satellite' ? 'bg-blue-600 text-white shadow' : 'text-gray-700 hover:bg-black/5'
            }`}
          >
            Satellite
          </button>
        </div>

        {/* Camera Follow Toggle */}
        <button
          onClick={() => setFollowTrain(!followTrain)}
          className={`glass-panel p-2.5 rounded-2xl shadow-lg text-xs font-bold flex items-center gap-2 transition-all ${
            followTrain ? 'text-blue-600 bg-blue-50/90' : 'text-gray-600'
          }`}
        >
          <Navigation2 className={`w-4 h-4 ${followTrain ? 'animate-pulse' : ''}`} />
          <span>{followTrain ? 'Camera Follow: ON' : 'Camera Follow: OFF'}</span>
        </button>
      </div>

      {/* Map Zoom Controls */}
      <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-1.5 glass-panel p-1 rounded-2xl shadow-lg">
        <button
          onClick={() => mapRef.current?.zoomIn()}
          className="p-2 hover:bg-black/5 rounded-xl text-gray-700 transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => mapRef.current?.zoomOut()}
          className="p-2 hover:bg-black/5 rounded-xl text-gray-700 transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
      </div>

      {/* Map Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-10 glass-panel px-3.5 py-2 rounded-2xl shadow-lg text-[11px] font-semibold text-gray-700 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <img src="/train-marker.svg" alt="Train" className="w-4 h-4 object-contain" />
          <span>Live Train Marker</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>Passed Station</span>
        </div>
      </div>
    </div>
  );
}
