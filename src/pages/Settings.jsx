import React from 'react';

export default function Settings() {
  return (
    <div className="pt-24 px-8 pb-12 space-y-8 animate-[fadeIn_0.5s_ease-out] max-w-4xl mx-auto">
      <h2 className="font-syne text-2xl font-bold tracking-tight uppercase text-on-surface mb-8">System Configuration</h2>

      <div className="glass-card p-8 rounded-xl space-y-10">
        
        {/* Profile Settings */}
        <section>
          <h3 className="font-spacemono text-sm text-primary uppercase border-b border-outline-variant/20 pb-2 mb-6">Profile & Auth</h3>
          <div className="flex items-center gap-6">
             <img alt="Staff Avatar" className="w-16 h-16 rounded-full border-2 border-primary/20 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDADjKTe_UDTNIJcI3ltOp0wKDZoNEX8zEZSPdf_vg8j-RyzxXSMLBKSjd6Tfmrl7Y-0591lZZWvSuuIQrZh_bhfohIztzhF2Mj1B4DW43nf58KyRNjTmuWOXP4c5lZ78B6Q9VDpKAPsTY0UVDYexTx3-u43xKW7Cu1DLnLj39AQXtG_uvtEks1bkmE87NRaH-HcOUvra46rYu9kpIsRBYhzzzxDQYGRgTrF_fFGgLONKnen14RVaXlGhwHNeXmwqe-0sbHT-Z7BV71" />
             <div>
               <p className="font-syne text-lg font-bold">OPERATOR_882</p>
               <p className="font-spacemono text-xs text-on-surface-variant">Hub: CANTEEN-04</p>
             </div>
             <button className="ml-auto bg-surface-container border border-outline-variant/30 px-4 py-2 hover:bg-surface-variant transition-colors rounded text-xs font-spacemono uppercase">Change Access Keys</button>
          </div>
        </section>

        {/* AI Thresholds */}
        <section>
          <h3 className="font-spacemono text-sm text-primary uppercase border-b border-outline-variant/20 pb-2 mb-6">Predictive Thresholds</h3>
          <div className="space-y-6">
             <div>
               <label className="flex justify-between font-spacemono text-xs text-on-surface mb-3">
                 <span>Surplus Alert Threshold (KG)</span>
                 <span className="text-secondary font-bold">15 KG</span>
               </label>
               <input type="range" className="w-full accent-secondary" min="0" max="50" defaultValue="15" />
             </div>
             <div>
               <label className="flex justify-between font-spacemono text-xs text-on-surface mb-3">
                 <span>Auto-Dispatch Confidence Level</span>
                 <span className="text-primary font-bold">90%</span>
               </label>
               <input type="range" className="w-full accent-primary" min="50" max="100" defaultValue="90" />
               <p className="text-[10px] text-on-surface-variant mt-2 font-spacemono">Matches exceeding this score will automatically ping local NGOs.</p>
             </div>
          </div>
        </section>

        {/* Preferences */}
        <section>
          <h3 className="font-spacemono text-sm text-primary uppercase border-b border-outline-variant/20 pb-2 mb-6">Display Preferences</h3>
          <div className="flex flex-col gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="accent-primary w-4 h-4 cursor-pointer" defaultChecked />
              <span className="font-spacemono text-xs text-on-surface">Enable Map HUD Post-Processing Effects</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="accent-primary w-4 h-4 cursor-pointer" defaultChecked />
              <span className="font-spacemono text-xs text-on-surface">Show real-time pulse indicator in Sidebar</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="accent-primary w-4 h-4 cursor-pointer" />
              <span className="font-spacemono text-xs text-on-surface">Mute Audio Navigation Alerts</span>
            </label>
          </div>
        </section>

        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-outline-variant/20">
          <button className="px-6 py-2 rounded bg-surface-container border border-outline-variant/30 text-on-surface text-xs font-spacemono uppercase hover:bg-surface-variant transition-colors">Discard</button>
          <button className="px-6 py-2 rounded bg-primary text-on-primary font-bold shadow-[0_0_15px_rgba(47,243,173,0.4)] text-xs font-spacemono uppercase hover:bg-primary-dim transition-colors">Apply Changes</button>
        </div>

      </div>
    </div>
  );
}
