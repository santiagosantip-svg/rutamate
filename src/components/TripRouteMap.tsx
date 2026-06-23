import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Car } from 'lucide-react';
import {
  fetchDrivingRoute,
  getPointAtProgress,
  LatLngTuple,
} from '../services/routeService';

interface TripRouteMapProps {
  originLat: number;
  originLng: number;
  destinationLat: number;
  destinationLng: number;
  height?: string;
  showLiveBadge?: boolean;
  progress?: number;
  className?: string;
}

function FitBounds({ bounds }: { bounds: L.LatLngBoundsExpression }) {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(bounds, { padding: [24, 24] });
  }, [map, bounds]);

  return null;
}

function createPinIcon(color: string, label: string) {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:28px;height:28px;border-radius:50%;
      background:${color};border:2px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.25);
      display:flex;align-items:center;justify-content:center;
      color:white;font-size:11px;font-weight:700;
    ">${label}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function createCarIcon() {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:32px;height:32px;border-radius:50%;
      background:#0078D4;border:2px solid white;
      box-shadow:0 2px 8px rgba(0,0,0,0.3);
      display:flex;align-items:center;justify-content:center;
    ">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

export default function TripRouteMap({
  originLat,
  originLng,
  destinationLat,
  destinationLng,
  height = '176px',
  showLiveBadge = false,
  progress,
  className = '',
}: TripRouteMapProps) {
  const [route, setRoute] = useState<LatLngTuple[]>([]);
  const [loading, setLoading] = useState(true);

  const origin = useMemo(() => ({ lat: originLat, lng: originLng }), [originLat, originLng]);
  const destination = useMemo(
    () => ({ lat: destinationLat, lng: destinationLng }),
    [destinationLat, destinationLng],
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchDrivingRoute(origin, destination).then((coords) => {
      if (!cancelled) {
        setRoute(coords);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [origin, destination]);

  const bounds = useMemo(
    () => L.latLngBounds([
      [originLat, originLng],
      [destinationLat, destinationLng],
      ...route,
    ]),
    [originLat, originLng, destinationLat, destinationLng, route],
  );

  const carPosition =
    progress !== undefined && route.length > 0
      ? getPointAtProgress(route, progress)
      : null;

  const center: LatLngTuple = [
    (originLat + destinationLat) / 2,
    (originLng + destinationLng) / 2,
  ];

  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ height }}>
      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100 animate-pulse">
          <span className="text-[10px] font-bold text-neutral-500">Cargando ruta...</span>
        </div>
      )}

      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={false}
        dragging={false}
        zoomControl={false}
        attributionControl={false}
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {!loading && route.length > 0 && <FitBounds bounds={bounds} />}
        {route.length > 0 && (
          <Polyline
            positions={route}
            pathOptions={{ color: '#0078D4', weight: 5, opacity: 0.9 }}
          />
        )}
        <Marker
          position={[originLat, originLng]}
          icon={createPinIcon('#16A34A', 'A')}
        />
        <Marker
          position={[destinationLat, destinationLng]}
          icon={createPinIcon('#DC2626', 'B')}
        />
        {carPosition && (
          <Marker position={carPosition} icon={createCarIcon()} />
        )}
      </MapContainer>

      {showLiveBadge && (
        <div className="absolute top-3 left-3 z-[1000] bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-1.5 border border-slate-100 pointer-events-none">
          <span className="w-2.5 h-2.5 bg-secondary rounded-full animate-ping"></span>
          <span className="text-[10px] font-extrabold text-neutral-900">En tiempo real</span>
        </div>
      )}

      {progress !== undefined && !loading && (
        <div className="absolute bottom-2 right-2 z-[1000] bg-primary text-white p-1.5 rounded-full shadow-lg border-2 border-white pointer-events-none">
          <Car className="w-3.5 h-3.5" />
        </div>
      )}
    </div>
  );
}
