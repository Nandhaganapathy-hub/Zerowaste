import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { StatCard, DishSurplus, ActivityRow } from '../components/Shared';

const chartData = [
  { name: 'MON', predicted: 40, actual: 85 },
  { name: 'TUE', predicted: 50, actual: 100 },
  { name: 'WED', predicted: 40, actual: 70 },
  { name: 'THU', predicted: 45, actual: 95 },
  { name: 'FRI', predicted: 60, actual: 110 },
  { name: 'SAT', predicted: 70, actual: 40 },
  { name: 'SUN', predicted: 80, actual: 20 },
];

const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  shadowSize: [41, 41]
});

export default function Dashboard() {
  return (
    <div className="pt-24 px-8 pb-12 space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Footfall" value="1,250" subtitle="+12% VS PREV. CYCLE" icon="groups" colorClass="bg-secondary" textColor="text-secondary" iconColor="text-secondary/50" subIcon="trending_up" subColor="text-secondary-dim" />
        <StatCard title="Surplus" value="130" unit="kg" subtitle="8% ABOVE PREDICTION" icon="rebase_edit" colorClass="bg-tertiary" textColor="text-tertiary" iconColor="text-tertiary/50" subIcon="warning" subColor="text-tertiary-dim" />
        <StatCard title="NGOs Matched" value="2" subtitle="ALL PICKUPS CONFIRMED" icon="handshake" colorClass="bg-primary" textColor="text-primary" iconColor="text-primary/50" subIcon="check_circle" subColor="text-primary-dim" />
        <StatCard title="Waste Saved" value="87" unit="%" subtitle="NET ZERO GOAL REACHABLE" icon="eco" colorClass="bg-primary-fixed" textColor="text-primary-fixed" iconColor="text-primary-fixed/50" subIcon="auto_graph" subColor="text-primary-dim" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8 rounded-xl h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-syne text-lg font-bold tracking-tight text-on-surface">PREDICTED VS ACTUAL FOOTFALL</h3>
            <div className="flex gap-4 font-spacemono text-[10px]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-secondary/30 border border-secondary rounded-sm"></span>
                <span className="text-on-surface-variant">PREDICTED</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-primary border border-primary rounded-sm"></span>
                <span className="text-on-surface-variant">ACTUAL</span>
              </div>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={chartData} margin={{ top: 20, right: 0, left: 0, bottom: 5 }}>
              <XAxis dataKey="name" stroke="#a6aabf" fontSize={10} fontFamily="'Space Mono', monospace" tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#181f33', borderColor: '#434759', fontFamily: "'Space Mono', monospace", fontSize: '10px' }} />
              <Bar dataKey="predicted" fill="#699cff" fillOpacity={0.2} radius={[2, 2, 0, 0]} barSize={16} />
              <Bar dataKey="actual" fill="#2ff3ad" radius={[2, 2, 0, 0]} barSize={16}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill="#2ff3ad" style={{ filter: 'drop-shadow(0 0 4px rgba(47,243,173,0.5))' }} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-8 rounded-xl">
          <h3 className="font-syne text-lg font-bold tracking-tight mb-8 uppercase text-on-surface">DISH-LEVEL SURPLUS</h3>
          <div className="space-y-6">
            <DishSurplus name="Grilled Sea Bass" amount="42kg" progress="85%" color="bg-tertiary" shadow="shadow-[0_0_8px_rgba(255,130,87,0.4)]" />
            <DishSurplus name="Quinoa Salad" amount="12kg" progress="25%" color="bg-primary" shadow="shadow-[0_0_8px_rgba(47,243,173,0.4)]" isPrimary />
            <DishSurplus name="Truffle Pasta" amount="28kg" progress="60%" color="bg-tertiary" shadow="shadow-[0_0_8px_rgba(255,130,87,0.4)]" />
            <DishSurplus name="Mixed Roast Root Veg" amount="5kg" progress="10%" color="bg-primary" shadow="shadow-[0_0_8px_rgba(47,243,173,0.4)]" isPrimary />
            <DishSurplus name="Classic Tiramisu" amount="18kg" progress="45%" color="bg-tertiary" shadow="shadow-[0_0_8px_rgba(255,130,87,0.4)]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[400px]">
          {/* Map Component */}
          <div className="col-span-1 lg:col-span-2 glass-card rounded-xl overflow-hidden relative">
          <div className="absolute inset-0 pointer-events-none z-10 p-8 border-[20px] border-transparent border-t-[#2ff3ad]/5 border-l-[#2ff3ad]/5 flex flex-col justify-between">
            <div className="flex justify-between items-start pointer-events-auto">
              <div>
                <h3 className="font-syne text-lg font-bold tracking-tight uppercase mb-1">NGO MATCHING MAP</h3>
                <p className="font-spacemono text-[10px] text-primary">REAL-TIME LOGISTICS OVERLAY</p>
              </div>
              <div className="bg-surface-container-high/80 px-4 py-2 rounded-lg border border-primary/20 backdrop-blur-md">
                <span className="font-spacemono text-xs text-on-surface">EST. ARRIVAL: <span className="text-primary">14:40</span></span>
              </div>
            </div>
          </div>
          
          <MapContainer 
              center={[51.505, -0.09]} 
              zoom={13} 
              style={{ height: '100%', width: '100%' }}
              zoomControl={false}
          >
              <TileLayer 
                attribution='&copy; OSM'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[51.505, -0.09]} icon={customIcon}>
                <Popup className="font-spacemono text-xs font-bold text-background bg-on-background">CANTEEN-04 (HUB)</Popup>
              </Marker>
              <Marker position={[51.515, -0.1]} icon={customIcon}>
                <Popup className="font-spacemono text-xs font-bold text-background bg-on-background">FOOD SHELTER ALPHA</Popup>
              </Marker>
          </MapContainer>
        </div>

        <div className="glass-card p-6 rounded-xl flex-1 overflow-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-syne text-base font-bold tracking-tight uppercase">REAL-TIME ACTIVITY</h3>
            <span className="font-spacemono text-[9px] text-on-surface-variant">LIVE_FEED</span>
          </div>
          <div className="space-y-4">
            <ActivityRow color="bg-primary" title="NGO 'ALPHA' PICKUP COMPLETE" time="12:15 PM" loc="CANTEEN-04" shadow="shadow-[0_0_5px_rgba(47,243,173,0.8)]" />
            <ActivityRow color="bg-secondary" title="PREDICTIVE ADJUSTMENT APPLIED" time="11:45 AM" loc="SYSTEM_CORE" shadow="shadow-[0_0_5px_rgba(105,156,255,0.8)]" />
            <ActivityRow color="bg-tertiary" title="SURPLUS ALERT: SEA BASS (+15KG)" time="10:30 AM" loc="KITCHEN_UNIT" shadow="shadow-[0_0_5px_rgba(255,130,87,0.8)]" />
            <ActivityRow color="bg-primary" title="STAFF LOGIN: OPERATOR_882" time="08:00 AM" loc="AUTH_GATE" extraClass="opacity-50" />
          </div>
        </div>
      </div>
    </div>
  );
}
