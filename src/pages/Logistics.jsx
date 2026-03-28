import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { ActivityRow } from '../components/Shared';

const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  shadowSize: [41, 41]
});

const vehicleIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [20, 32],
  iconAnchor: [10, 32],
  popupAnchor: [1, -30],
  className: 'hue-rotate-180'
});

export default function Logistics() {
  return (
    <div className="pt-24 px-8 pb-12 space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex items-center justify-between mb-6">
         <h2 className="font-syne text-2xl font-bold tracking-tight uppercase text-on-surface">Logistics & Tracking</h2>
         <div className="flex gap-2">
            <span className="font-spacemono text-xs bg-primary/20 text-primary border border-primary/40 px-3 py-1.5 rounded uppercase">2 Active Routes</span>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[550px]">
        {/* Map Component */}
        <div className="col-span-1 lg:col-span-2 glass-card rounded-xl overflow-hidden relative">
          <div className="absolute inset-0 pointer-events-none z-10 p-8 border-[20px] border-transparent border-t-[#2ff3ad]/5 border-l-[#2ff3ad]/5 flex flex-col justify-between">
            <div className="flex justify-between items-start pointer-events-auto">
              <div>
                <h3 className="font-syne text-lg font-bold tracking-tight uppercase mb-1">LIVE FLEET LOCATION</h3>
                <p className="font-spacemono text-[10px] text-primary">GPS TRANSPONDER ACTIVE</p>
              </div>
            </div>
          </div>
          
          <MapContainer 
              center={[51.508, -0.095]} 
              zoom={14} 
              style={{ height: '100%', width: '100%' }}
              zoomControl={false}
          >
              <TileLayer 
                attribution='&copy; OSM'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[51.505, -0.09]} icon={customIcon}>
                <Popup className="font-spacemono text-xs font-bold text-background">CANTEEN-04 (HUB)</Popup>
              </Marker>
              <Marker position={[51.515, -0.1]} icon={customIcon}>
                <Popup className="font-spacemono text-xs font-bold text-background">FOOD SHELTER ALPHA</Popup>
              </Marker>
              <Marker position={[51.51, -0.095]} icon={vehicleIcon}>
                <Popup className="font-spacemono text-xs font-bold text-background">TRUCK-02. EN ROUTE.</Popup>
              </Marker>
              <Polyline positions={[[51.505, -0.09], [51.51, -0.095], [51.515, -0.1]]} color="#2ff3ad" dashArray="5, 10" weight={3} />
          </MapContainer>
        </div>

        <div className="glass-card p-6 rounded-xl flex-1 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-syne text-base font-bold tracking-tight uppercase">ACTIVE DISPATCHES</h3>
          </div>
          <div className="space-y-6 flex-1 overflow-auto">
             <div className="p-4 rounded-lg bg-surface-container-high border border-outline-variant/30">
               <div className="flex justify-between mb-3 text-sm">
                 <span className="font-bold text-[#699cff]">TRUCK-02</span>
                 <span className="font-spacemono text-xs text-on-surface-variant">ETA: 14:40</span>
               </div>
               <p className="font-spacemono text-xs mb-1">To: Food Shelter Alpha</p>
               <p className="font-spacemono text-[10px] text-primary mb-3">Load: 50kg Mixed Surplus</p>
               <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                 <div className="h-full bg-[#699cff] shadow-[0_0_8px_rgba(105,156,255,0.4)] w-[65%]"></div>
               </div>
             </div>

             <div className="p-4 rounded-lg bg-surface-container-high border border-outline-variant/30 opacity-60 hover:opacity-100 transition-opacity">
               <div className="flex justify-between mb-3 text-sm">
                 <span className="font-bold text-tertiary">VAN-08</span>
                 <span className="font-spacemono text-xs text-on-surface-variant">ETA: 16:15</span>
               </div>
               <p className="font-spacemono text-xs mb-1">To: Grace Orphanage</p>
               <p className="font-spacemono text-[10px] text-tertiary mb-3">Load: 30kg Pastries/Bread</p>
               <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                 <div className="h-full bg-tertiary shadow-[0_0_8px_rgba(255,130,87,0.4)] w-[20%]"></div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
