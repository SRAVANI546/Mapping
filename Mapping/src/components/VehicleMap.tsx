import { useEffect, useRef } from 'react';
import L, { Map as LeafletMap, Marker as LeafletMarker, Polyline as LeafletPolyline } from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface RoutePoint {
  latitude: number;
  longitude: number;
  timestamp: string;
}

interface VehicleMapProps {
  routeData: RoutePoint[];
  currentIndex: number;
  isPlaying: boolean;
}

const VehicleMap = ({ routeData, currentIndex, isPlaying }: VehicleMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerRef = useRef<LeafletMarker | null>(null);
  const polylineRef = useRef<LeafletPolyline | null>(null);

  // Create a glowing circular div icon for the vehicle
  const vehicleIcon = L.divIcon({
    className: 'custom-vehicle-marker',
    html: `
      <div style="
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background-color: hsl(199 89% 48%);
        border: 3px solid hsl(210 40% 98%);
        box-shadow: 0 0 20px hsl(199 89% 48% / 0.6);
        animation: pulse-glow 2s ease-in-out infinite;
      "></div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

  // Initialize map once when route data is ready
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current || routeData.length === 0) return;

    const startLatLng: [number, number] = [routeData[0].latitude, routeData[0].longitude];

    const map = L.map(mapContainerRef.current, {
      center: startLatLng,
      zoom: 15,
      zoomControl: true,
    });
    mapRef.current = map;

    // Dark-ish OSM tiles then post-process for our dark theme
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    // Marker
    markerRef.current = L.marker(startLatLng, { icon: vehicleIcon }).addTo(map);

    // Route polyline (start with first point)
    polylineRef.current = L.polyline([startLatLng], {
      color: 'hsl(199 89% 48%)',
      weight: 4,
      opacity: 0.9,
    }).addTo(map);

    // Glow effect polyline underneath
    L.polyline([startLatLng], {
      color: 'hsl(199 89% 48%)',
      weight: 8,
      opacity: 0.3,
    }).addTo(map);

    // Fit map to full route bounds initially
    const bounds = L.latLngBounds(routeData.map(p => [p.latitude, p.longitude] as [number, number]));
    map.fitBounds(bounds.pad(0.2));

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      polylineRef.current = null;
    };
  }, [routeData]);

  // Update marker and polyline as index changes
  useEffect(() => {
    if (!mapRef.current || !markerRef.current || !polylineRef.current) return;
    if (currentIndex < 0 || currentIndex >= routeData.length) return;

    const point = routeData[currentIndex];
    const latLng: [number, number] = [point.latitude, point.longitude];

    // Move marker
    markerRef.current.setLatLng(latLng);

    // Extend main polyline
    const existing = polylineRef.current.getLatLngs() as L.LatLng[];
    const last = existing[existing.length - 1];
    if (!last || last.lat !== latLng[0] || last.lng !== latLng[1]) {
      polylineRef.current.addLatLng(latLng);
    }

    // Follow marker while playing
    if (isPlaying) {
      mapRef.current.panTo(latLng, { animate: true, duration: 1 });
    }
  }, [currentIndex, routeData, isPlaying]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="absolute inset-0 rounded-lg" />

      <style>{`
        .custom-vehicle-marker { background: transparent; border: none; }
        .leaflet-container { background: hsl(220 15% 12%); }
        @keyframes pulse-glow { 0%,100%{ box-shadow:0 0 20px hsl(199 89% 48% / 0.6);} 50%{ box-shadow:0 0 30px hsl(199 89% 48% / 0.9);} }
      `}</style>
    </div>
  );
};

export default VehicleMap;
