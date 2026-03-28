import React from 'react';

export default function Alerts() {
  const alerts = [
    { id: 1, type: 'critical', title: 'Temperature Breach in Storage Unit B', time: '10 Mins Ago', action: 'Investigate', icon: 'thermostat' },
    { id: 2, type: 'warning', title: 'Surplus anomaly detected: +20kg expected from Canteen-04', time: '1 Hour Ago', action: 'Acknowledge', icon: 'error' },
    { id: 3, type: 'info', title: 'System update applied successfully', time: '3 Hours Ago', action: 'Dismiss', icon: 'info' },
    { id: 4, type: 'success', title: 'Monthly zero-waste target achieved!', time: '1 Day Ago', action: 'Share', icon: 'celebration' }
  ];

  const getTypeStyle = (type) => {
    switch(type) {
      case 'critical': return 'border-[#ff716c] bg-[#ff716c]/10 text-[#ff716c] shadow-[0_0_10px_rgba(255,113,108,0.2)]';
      case 'warning': return 'border-[#ff8257] bg-[#ff8257]/10 text-[#ff8257]';
      case 'success': return 'border-[#2ff3ad] bg-[#2ff3ad]/10 text-[#2ff3ad] shadow-[0_0_10px_rgba(47,243,173,0.1)]';
      case 'info': default: return 'border-outline-variant/30 bg-surface-container-high text-on-surface-variant';
    }
  };

  return (
    <div className="pt-24 px-8 pb-12 space-y-8 animate-[fadeIn_0.5s_ease-out] max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
         <h2 className="font-syne text-2xl font-bold tracking-tight uppercase text-on-surface">System Alerts</h2>
         <button className="font-spacemono text-xs text-on-surface-variant hover:text-white transition-colors underline">Clear All Resolved</button>
      </div>

      <div className="space-y-4">
        {alerts.map(alert => (
          <div key={alert.id} className={`p-5 rounded-xl border flex items-center justify-between transition-all ${getTypeStyle(alert.type)}`}>
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-opacity-20 bg-background flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">{alert.icon}</span>
               </div>
               <div>
                 <h4 className="font-body font-bold text-on-surface">{alert.title}</h4>
                 <p className="font-spacemono text-xs opacity-70 mt-1 uppercase">{alert.time}</p>
               </div>
            </div>
            <button className="px-4 py-2 rounded font-spacemono text-xs uppercase bg-background/40 hover:bg-background/80 transition-colors border border-current">
              {alert.action}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
