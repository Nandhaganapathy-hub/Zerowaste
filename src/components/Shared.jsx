import React from 'react';

export function StatCard({ title, value, unit, subtitle, icon, subIcon, colorClass, textColor, iconColor, subColor }) {
  return (
    <div className="glass-card p-6 rounded-xl relative overflow-hidden group">
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${colorClass}`}></div>
      <div className="flex justify-between items-start mb-4">
        <span className={`font-spacemono text-xs uppercase tracking-tighter ${textColor}`}>{title}</span>
        <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
      </div>
      <div className="font-spacemono text-3xl font-bold text-on-surface">
        {value}{unit && <span className="text-sm font-normal text-on-surface-variant">{unit}</span>}
      </div>
      <div className={`mt-2 text-[10px] flex items-center gap-1 ${subColor}`}>
        <span className="material-symbols-outlined text-xs">{subIcon}</span>
        {subtitle}
      </div>
    </div>
  );
}

export function DishSurplus({ name, amount, progress, color, shadow, isPrimary }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="font-spacemono text-xs text-on-surface">{name}</span>
        <span className={`font-spacemono text-xs ${isPrimary ? 'text-primary' : 'text-tertiary'}`}>{amount}</span>
      </div>
      <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
        <div className={`h-full ${color} ${shadow}`} style={{ width: progress }}></div>
      </div>
    </div>
  );
}

export function ActivityRow({ color, title, time, loc, shadow, extraClass="" }) {
  return (
    <div className="flex gap-3">
      <div className={`w-1.5 h-1.5 rounded-full ${color} mt-1 ${shadow} ${extraClass}`}></div>
      <div>
        <p className="font-spacemono text-[11px] leading-tight uppercase">{title}</p>
        <p className="font-spacemono text-[9px] text-on-surface-variant">{time} | {loc}</p>
      </div>
    </div>
  );
}
