import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Clock, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';

interface Shipment {
  id: number;
  shipmentId: string;
  orderNumber: string;
  route: string;
  currentLocation: string;
  latitude: number;
  longitude: number;
  eta: string;
  deliveryStatus: string;
  delayRisk: string;
}

// Custom Marker Creators using DivIcon (Zero PNG asset dependencies)
const createMarkerIcon = (colorClass: string, glowColor: string) => {
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `
      <div class="relative flex items-center justify-center w-6 h-6">
        <div class="absolute inset-0 rounded-full ${glowColor} opacity-50 animate-ping"></div>
        <div class="w-3 h-3 rounded-full ${colorClass} border border-white/60 shadow-lg"></div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const iconMap: Record<string, L.DivIcon> = {
  DELIVERED: createMarkerIcon('bg-emerald-500', 'bg-emerald-500'),
  IN_TRANSIT: createMarkerIcon('bg-cyan-500', 'bg-cyan-500'),
  PROCESSING: createMarkerIcon('bg-indigo-500', 'bg-indigo-500'),
  DELAYED: createMarkerIcon('bg-amber-500', 'bg-amber-500'),
};

const defaultIcon = createMarkerIcon('bg-slate-400', 'bg-slate-400');

export const ShipmentTracking: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeShipment, setActiveShipment] = useState<Shipment | null>(null);

  useEffect(() => {
    const loadShipments = async () => {
      try {
        const data = await api.getShipments();
        setShipments(data);
        if (data.length > 0) {
          setActiveShipment(data[2]); // Default select Nellore active transit one
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadShipments();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="border-4 border-indigo-500/20 border-t-indigo-500 w-12 h-12 rounded-full animate-spin" />
      </div>
    );
  }

  // Predefined route paths coordinates to draw polylines for active shipments
  const routesGeometries: Record<string, [number, number][]> = {
    "SH-1003": [
      [13.0827, 80.2707], // Chennai
      [14.4426, 79.9865], // Nellore
      [17.3850, 78.4867]  // Hyderabad
    ],
    "SH-1005": [
      [8.8136, 78.1360],  // Tuticorin
      [9.9252, 78.1198],  // Madurai
      [11.6643, 78.1460], // Salem
      [12.9716, 77.5946]  // Bengaluru
    ],
    "SH-1006": [
      [11.0168, 76.9558], // Coimbatore
      [10.7867, 76.6548], // Palakkad
      [9.9312, 76.2673]   // Kochi
    ]
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'HIGH': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'MEDIUM': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-100 to-cyan-200 bg-clip-text text-transparent">
          Live Shipment Tracking
        </h2>
        <p className="text-sm text-slate-400">Supervise active cargo routes, live telemetry, and transit risk profiles</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Shipment Lists */}
        <div className="glass-panel rounded-2xl p-4 space-y-4 flex flex-col max-h-[600px]">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400" />
            Active Fleet Logs
          </h3>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {shipments.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveShipment(s)}
                className={`w-full p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  activeShipment?.shipmentId === s.shipmentId
                    ? 'bg-indigo-600/10 border-indigo-500/50 shadow-md shadow-indigo-500/5'
                    : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700/60'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="text-xs font-bold text-white tracking-wider">{s.shipmentId}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold tracking-wider ${
                    s.deliveryStatus === 'DELIVERED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                  }`}>
                    {s.deliveryStatus}
                  </span>
                </div>
                
                <div className="mt-2 text-xs font-semibold text-slate-300">
                  Route: <span className="text-slate-400 font-medium">{s.route}</span>
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-300">
                  Location: <span className="text-indigo-300 font-medium">{s.currentLocation}</span>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/50 flex justify-between items-center text-[10px] font-semibold text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    ETA: {s.eta}
                  </div>
                  <div className={`px-2 py-0.5 rounded border ${getRiskColor(s.delayRisk)}`}>
                    {s.delayRisk} Risk
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Map & Selected Info */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Map Card */}
          <div className="glass-panel rounded-2xl overflow-hidden p-2 h-[420px] relative">
            <MapContainer
              center={[13.0827, 80.2707]} // Center at Chennai
              zoom={6}
              className="w-full h-full"
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
              />

              {/* Draw polyline paths for selected active shipment */}
              {activeShipment && routesGeometries[activeShipment.shipmentId] && (
                <>
                  <Polyline
                    positions={routesGeometries[activeShipment.shipmentId]}
                    color="#6366f1"
                    weight={3}
                    dashArray="6, 6"
                  />
                  {routesGeometries[activeShipment.shipmentId].map((coords, idx) => (
                    <CircleMarker
                      key={idx}
                      center={coords}
                      radius={4}
                      fillColor="#06b6d4"
                      color="#fff"
                      weight={1}
                    />
                  ))}
                </>
              )}

              {/* Render markers for all shipments */}
              {shipments.map((s) => (
                <Marker
                  key={s.id}
                  position={[s.latitude, s.longitude]}
                  icon={iconMap[s.deliveryStatus] || defaultIcon}
                >
                  <Popup>
                    <div className="text-slate-950 p-1 text-xs">
                      <div className="font-bold border-b pb-1 mb-1">{s.shipmentId} ({s.orderNumber})</div>
                      <div><strong>Location:</strong> {s.currentLocation}</div>
                      <div><strong>Status:</strong> {s.deliveryStatus}</div>
                      <div><strong>Risk Level:</strong> {s.delayRisk}</div>
                      <div><strong>ETA:</strong> {s.eta}</div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Selected Shipment Details Panel */}
          {activeShipment && (
            <div className="glass-panel rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl" />
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-indigo-400" />
                    <h4 className="text-lg font-bold text-white">Telemetry Manifest: {activeShipment.shipmentId}</h4>
                  </div>
                  <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Order Manifest Association: {activeShipment.orderNumber}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    ETA: {activeShipment.eta}
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    Coords: {activeShipment.latitude.toFixed(4)}, {activeShipment.longitude.toFixed(4)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5 pt-4 border-t border-slate-800/80 text-xs">
                <div>
                  <span className="text-slate-400 block mb-0.5">Route Coordinates</span>
                  <span className="font-bold text-slate-200">{activeShipment.route}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Current Location Node</span>
                  <span className="font-bold text-slate-200">{activeShipment.currentLocation}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Status Manifest</span>
                  <span className="font-bold text-slate-200">{activeShipment.deliveryStatus}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Security Threat Alert</span>
                  <span className="font-bold text-slate-200 uppercase">{activeShipment.delayRisk}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
