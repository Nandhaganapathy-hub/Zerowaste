import React from 'react';

export default function Support() {
  return (
    <div className="pt-24 px-8 pb-12 space-y-8 animate-[fadeIn_0.5s_ease-out] max-w-4xl mx-auto">
      <h2 className="font-syne text-2xl font-bold tracking-tight uppercase text-on-surface mb-8">System Support</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="glass-card p-8 rounded-xl">
           <h3 className="font-spacemono text-sm text-[#699cff] uppercase border-b border-outline-variant/20 pb-2 mb-6">Open Support Ticket</h3>
           <form className="space-y-4" onSubmit={e => e.preventDefault()}>
             <div>
               <label className="block font-spacemono text-[10px] text-on-surface-variant mb-2">Issue Category</label>
               <select className="w-full bg-surface-container border border-outline-variant/30 text-on-surface py-2 px-3 rounded font-body text-sm outline-none focus:border-primary/50">
                 <option>Hardware Failure</option>
                 <option>Software Glitch</option>
                 <option>NGO Dispatch Issue</option>
                 <option>Predictor Accuracy Query</option>
                 <option>Other</option>
               </select>
             </div>
             <div>
               <label className="block font-spacemono text-[10px] text-on-surface-variant mb-2">Subject</label>
               <input type="text" className="w-full bg-surface-container border border-outline-variant/30 text-on-surface py-2 px-3 rounded font-body text-sm outline-none focus:border-primary/50" placeholder="Brief description of the problem" />
             </div>
             <div>
               <label className="block font-spacemono text-[10px] text-on-surface-variant mb-2">Description</label>
               <textarea className="w-full h-32 bg-surface-container border border-outline-variant/30 text-on-surface py-2 px-3 rounded font-body text-sm outline-none focus:border-primary/50 resize-none" placeholder="Provide detailed information regarding the bug or support needed."></textarea>
             </div>
             <button type="submit" className="w-full mt-4 bg-[#699cff] text-on-secondary-fixed font-bold shadow-[0_0_15px_rgba(105,156,255,0.4)] text-xs font-spacemono uppercase py-3 rounded hover:bg-secondary-dim transition-colors">Submit Ticket</button>
           </form>
        </div>

        <div className="space-y-6">
           <div className="glass-card p-6 rounded-xl border border-tertiary/20">
             <div className="flex items-center gap-3 mb-3">
               <span className="material-symbols-outlined text-tertiary">emergency</span>
               <h4 className="font-syne font-bold text-on-surface">Emergency Contact</h4>
             </div>
             <p className="font-spacemono text-xs text-on-surface-variant leading-relaxed">For P1 critical failures (canteen offline, absolute data loss), call network IT instantly.</p>
             <p className="font-spacemono text-lg text-tertiary font-bold mt-4">+1 (800) ZEROWASTE</p>
           </div>

           <div className="glass-card p-6 rounded-xl">
             <div className="flex items-center gap-3 mb-3">
               <span className="material-symbols-outlined text-primary">menu_book</span>
               <h4 className="font-syne font-bold text-on-surface">Knowledge Base</h4>
             </div>
             <p className="font-spacemono text-xs text-on-surface-variant leading-relaxed mb-4">Read our documentation on fixing simple predictor anomalies.</p>
             <a href="#" className="font-spacemono text-xs text-[#2ff3ad] underline hover:text-primary-dim transition-colors">Browse the documentation</a>
           </div>

           <div className="glass-card p-6 rounded-xl">
             <div className="flex items-center gap-3 mb-3">
               <span className="material-symbols-outlined text-on-surface">update</span>
               <h4 className="font-syne font-bold text-on-surface">System Status</h4>
             </div>
             <p className="font-spacemono text-xs text-on-surface-variant leading-relaxed flex items-center gap-2">
                All Core systems nominal <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_5px_rgba(47,243,173,0.8)] animate-pulse"></span>
             </p>
             <p className="font-spacemono text-[10px] text-outline mt-2">Last checked: Just now</p>
           </div>
        </div>

      </div>
    </div>
  );
}
