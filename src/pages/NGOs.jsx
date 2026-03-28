import React from 'react';

const ngoList = [
  { id: 1, name: 'Food Shelter Alpha', status: 'Active Request', distance: '1.2 km', capacity: '50kg', match: '98%', statusColor: 'bg-[#2ff3ad]', textColor: 'text-[#2ff3ad]' },
  { id: 2, name: 'Community Kitchen B', status: 'Standby', distance: '3.4 km', capacity: '120kg', match: '85%', statusColor: 'bg-[#699cff]', textColor: 'text-[#699cff]' },
  { id: 3, name: 'Grace Orphanage', status: 'En-Route', distance: '5.1 km', capacity: '30kg', match: '92%', statusColor: 'bg-[#ff8257]', textColor: 'text-[#ff8257]' },
  { id: 4, name: 'Hope Center', status: 'Full Capacity', distance: '2.0 km', capacity: '0kg', match: '0%', statusColor: 'bg-[#707588]', textColor: 'text-[#707588]' },
];

export default function NGOs() {
  return (
    <div className="pt-24 px-8 pb-12 space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <h2 className="font-syne text-2xl font-bold tracking-tight uppercase text-on-surface">NGO Partners Network</h2>

      <div className="glass-card rounded-xl overflow-hidden mt-6">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-high border-b border-outline-variant/30">
              <th className="p-5 font-spacemono text-xs text-on-surface-variant uppercase tracking-wider">NGO Name</th>
              <th className="p-5 font-spacemono text-xs text-on-surface-variant uppercase tracking-wider">Live Status</th>
              <th className="p-5 font-spacemono text-xs text-on-surface-variant uppercase tracking-wider">Distance</th>
              <th className="p-5 font-spacemono text-xs text-on-surface-variant uppercase tracking-wider">Available Capacity</th>
              <th className="p-5 font-spacemono text-xs text-on-surface-variant uppercase tracking-wider font-bold">Match Score</th>
              <th className="p-5 font-spacemono text-xs text-on-surface-variant uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {ngoList.map((ngo) => (
              <tr key={ngo.id} className="border-b border-outline-variant/10 hover:bg-surface-container-high/50 transition-colors">
                <td className="p-5 font-body font-bold text-on-surface flex items-center gap-3">
                   <div className={`w-2 h-2 rounded-full ${ngo.statusColor} shadow-[0_0_8px_rgba(255,255,255,0.2)]`}></div>
                   {ngo.name}
                </td>
                <td className="p-5 font-spacemono text-[11px] uppercase">
                   <span className={`px-2 py-1 rounded-md bg-opacity-10 ${ngo.statusColor} ${ngo.textColor} bg-surface-container-low`}>{ngo.status}</span>
                </td>
                <td className="p-5 font-spacemono text-xs text-on-surface-variant">{ngo.distance}</td>
                <td className="p-5 font-spacemono text-xs text-on-surface-variant">{ngo.capacity}</td>
                <td className="p-5 font-spacemono text-sm font-bold text-[#2ff3ad] drop-shadow-[0_0_5px_rgba(47,243,173,0.5)]">{ngo.match}</td>
                <td className="p-5 text-right">
                  <button className="bg-[#2ff3ad] hover:bg-opacity-80 text-[#00563a] font-spacemono font-bold text-[10px] uppercase px-4 py-2 rounded transition-all disabled:opacity-20 disabled:cursor-not-allowed" disabled={ngo.match === '0%'}>
                    Dispatch
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
