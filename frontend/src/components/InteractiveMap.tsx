import { useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface MapMarkerItem {
  id: string;
  latitude: number;
  longitude: number;
  title: string;
  subtitle?: string;
  landId?: string;
  href?: string;
}

interface InteractiveMapProps {
  markers: MapMarkerItem[];
  heightClass?: string;
  focusedId?: string | null;
  emptyMessage?: string;
}

const DEFAULT_CENTER: [number, number] = [0.507068, 101.447779]; // Riau / Sumatra Indonesia

function createEmeraldPin(isFocused: boolean): L.DivIcon {
  const size = isFocused ? 36 : 30;
  const fill = isFocused ? '#064e3b' : '#065f46';
  const stroke = isFocused ? '#fbbf24' : '#ffffff';

  return L.divIcon({
    className: 'benihnusa-map-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
    html: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 4px rgba(0,0,0,0.28))">
      <path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 6.8 11.45 7.1 11.72a1.34 1.34 0 0 0 1.8 0C13.2 21.45 20 15.25 20 10c0-4.42-3.58-8-8-8Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
      <circle cx="12" cy="10" r="3" fill="#ffffff"/>
    </svg>`,
  });
}

function buildPopupElement(
  item: MapMarkerItem,
  landLabel: string,
  viewPassportLabel: string
): HTMLElement {
  const container = document.createElement('div');
  container.className = 'text-xs leading-snug space-y-1 min-w-[160px]';

  const titleEl = document.createElement('p');
  titleEl.className = 'font-mono font-bold text-slate-900 text-xs m-0';
  titleEl.textContent = item.title;
  container.appendChild(titleEl);

  if (item.subtitle) {
    const subEl = document.createElement('p');
    subEl.className = 'text-slate-600 m-0';
    subEl.textContent = item.subtitle;
    container.appendChild(subEl);
  }

  if (item.landId) {
    const landEl = document.createElement('p');
    landEl.className = 'text-emerald-900 font-medium m-0';
    landEl.textContent = `${landLabel}: ${item.landId}`;
    container.appendChild(landEl);
  }

  const coordEl = document.createElement('p');
  coordEl.className = 'font-mono text-[11px] text-slate-500 m-0';
  coordEl.textContent = `${item.latitude.toFixed(6)}, ${item.longitude.toFixed(6)}`;
  container.appendChild(coordEl);

  if (item.href) {
    const linkEl = document.createElement('a');
    linkEl.href = item.href;
    linkEl.className =
      'inline-block mt-1 font-semibold text-emerald-800 hover:underline';
    linkEl.textContent = viewPassportLabel;
    container.appendChild(linkEl);
  }

  return container;
}

export function InteractiveMap({
  markers,
  heightClass = 'h-80',
  focusedId = null,
  emptyMessage,
}: InteractiveMapProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Record<string, L.Marker>>({});
  const resolvedEmptyMessage = emptyMessage ?? t.map.emptyDefault;

  const validMarkers = useMemo(
    () =>
      markers.filter(
        (m) =>
          Number.isFinite(m.latitude) &&
          Number.isFinite(m.longitude) &&
          m.latitude >= -90 &&
          m.latitude <= 90 &&
          m.longitude >= -180 &&
          m.longitude <= 180
      ),
    [markers]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: DEFAULT_CENTER,
      zoom: 6,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const layer = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerRef.current = layer;

    // Ensure tiles size correctly after layout/tab switches
    const timer = window.setTimeout(() => map.invalidateSize(), 120);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      markerMapRef.current = {};
    };
  }, []);

  // Sync markers and map bounds
  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    markerMapRef.current = {};

    if (validMarkers.length === 0) {
      map.setView(DEFAULT_CENTER, 6);
      return;
    }

    const bounds: [number, number][] = [];
    for (const item of validMarkers) {
      const marker = L.marker([item.latitude, item.longitude], {
        icon: createEmeraldPin(item.id === focusedId),
      });
      marker.bindPopup(buildPopupElement(item, t.map.landLabel, t.map.viewPassport));
      marker.addTo(layer);
      markerMapRef.current[item.id] = marker;
      bounds.push([item.latitude, item.longitude]);
    }

    if (validMarkers.length === 1) {
      map.setView(bounds[0], 15);
    } else {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
    }

    window.setTimeout(() => map.invalidateSize(), 100);
  }, [validMarkers, focusedId, t.map.landLabel, t.map.viewPassport]);

  // Fly to focused marker and open its popup
  useEffect(() => {
    if (!focusedId || !mapRef.current) return;
    const target = markerMapRef.current[focusedId];
    if (!target) return;
    mapRef.current.flyTo(target.getLatLng(), Math.max(mapRef.current.getZoom(), 14), {
      duration: 0.5,
    });
    target.openPopup();
  }, [focusedId]);

  if (validMarkers.length === 0) {
    return (
      <div
        className={`${heightClass} w-full rounded-xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center p-6 text-center`}
      >
        <MapPin className="w-7 h-7 text-slate-300 mb-2" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-slate-500 max-w-sm">{resolvedEmptyMessage}</p>
      </div>
    );
  }

  return (
    <div
      className={`relative ${heightClass} w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 z-0`}
    >
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
