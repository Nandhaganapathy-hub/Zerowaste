import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { StatCard } from '../components/Shared';

const forecastData = [
  { day: 'Day 1', predicted: 120 },
  { day: 'Day 2', predicted: 132 },
  { day: 'Day 3', predicted: 101 },
  { day: 'Day 4', predicted: 140 },
  { day: 'Day 5', predicted: 90 },
  { day: 'Day 6', predicted: 85 },
  { day: 'Day 7', predicted: 80 },
];

export default function Predictor() {
  return (
    <div className="pt-24 px-8 pb-12 space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex items-center justify-between mb-6">
         <h2 className="font-syne text-2xl font-bold tracking-tight uppercase">AI Waste Prediction Engine</h2>
         <button className="bg-primary/20 text-primary border border-primary/50 px-4 py-2 rounded-lg font-spacemono text-xs uppercase flex items-center gap-2 hover:bg-primary/30 transition-all shadow-[0_0_10px_rgba(47,243,173,0.3)]">
           <span className="material-symbols-outlined text-sm">refresh</span> Re-Calibrate Model
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Model Accuracy" value="94.2" unit="%" subtitle="Improved 1.2% this week" icon="psychology" colorClass="bg-[#699cff]" textColor="text-[#699cff]" iconColor="text-[#699cff]/50" subIcon="trending_up" subColor="text-[#699cff]" />
        <StatCard title="Est. Tomorrow Surplus" value="45" unit="kg" subtitle="Confidence High" icon="data_exploration" colorClass="bg-[#ff8257]" textColor="text-[#ff8257]" iconColor="text-[#ff8257]/50" subIcon="check_circle" subColor="text-[#ff8257]" />
        <StatCard title="Factor Variation" value="Weather" subtitle="Rain expected, footfall -15%" icon="cloud" colorClass="bg-[#2ff3ad]" textColor="text-[#2ff3ad]" iconColor="text-[#2ff3ad]/50" subIcon="info" subColor="text-[#2ff3ad]" />
      </div>

      <div className="glass-card p-8 rounded-xl h-[450px]">
         <div className="flex justify-between items-center mb-8">
            <h3 className="font-syne text-lg font-bold tracking-tight uppercase text-on-surface">7-Day Surplus Forecast (KG)</h3>
         </div>
         <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={forecastData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2ff3ad" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#2ff3ad" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e253b" vertical={false} />
              <XAxis dataKey="day" stroke="#a6aabf" fontSize={10} fontFamily="'Space Mono', monospace" tickLine={false} axisLine={false} />
              <YAxis stroke="#a6aabf" fontSize={10} fontFamily="'Space Mono', monospace" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#181f33', borderColor: '#434759', fontFamily: "'Space Mono', monospace", fontSize: '10px' }} itemStyle={{ color: '#2ff3ad' }} />
              <Area type="monotone" dataKey="predicted" stroke="#2ff3ad" strokeWidth={2} fillOpacity={1} fill="url(#colorPredicted)" />
            </AreaChart>
         </ResponsiveContainer>
      </div>
    </div>
  );
}
