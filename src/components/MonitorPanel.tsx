import React from 'react';
import { useAgentStore } from '../store/useAgentStore';
import { User, Activity, AlignLeft, Info } from 'lucide-react';

export const MonitorPanel: React.FC = () => {
    const agents = useAgentStore(state => state.agents);
    const selectedAgentId = useAgentStore(state => state.selectedAgentId);
    
    const selectedAgent = agents.find(a => a.id === selectedAgentId);

    return (
        <div className="w-80 bg-slate-800 border-l border-slate-700 flex flex-col h-screen overflow-y-auto">
           <div className="p-4 border-b border-slate-700 flex flex-col gap-1">
               <h2 className="text-xl font-bold text-white flex items-center gap-2">
                   <Activity className="w-5 h-5 text-emerald-400" /> System Monitor
               </h2>
               <p className="text-xs text-slate-400">BMAD Agents Status</p>
           </div>
           
           <div className="p-4 flex-1">
               {selectedAgent ? (
                   <div className="flex flex-col gap-5 animate-in fade-in duration-300">
                       {/* Agent Info Card */}
                       <div className="bg-slate-700/50 p-4 rounded-xl border border-slate-600 shadow-inner">
                           <div className="flex items-center gap-3 mb-4">
                               <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center border border-indigo-500/50">
                                   <User className="text-indigo-300 w-6 h-6" />
                               </div>
                               <div>
                                   <h3 className="text-lg font-bold text-white">{selectedAgent.name}</h3>
                                   <span className="text-xs px-2 py-0.5 bg-indigo-500/30 text-indigo-200 rounded-full font-medium">
                                       {selectedAgent.role}
                                   </span>
                               </div>
                           </div>
                           
                           <div className="space-y-3">
                               <div className="flex justify-between items-center text-sm">
                                   <span className="text-slate-400">Status</span>
                                   <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                        selectedAgent.status === 'Working' ? 'bg-emerald-500/20 text-emerald-300' :
                                        selectedAgent.status === 'Walking' ? 'bg-amber-500/20 text-amber-300' :
                                        'bg-slate-500/20 text-slate-300'
                                   }`}>
                                       {selectedAgent.status}
                                   </span>
                               </div>
                               <div className="flex flex-col gap-1 text-sm">
                                   <span className="text-slate-400">Current Task</span>
                                   <span className="text-slate-200 bg-slate-800 p-2 rounded border border-slate-700 text-xs">
                                       {selectedAgent.currentTask || 'None'}
                                   </span>
                               </div>
                               <div className="flex justify-between items-center text-sm">
                                   <span className="text-slate-400">Location</span>
                                   <span className="text-slate-400 font-mono text-xs">
                                       x: {Math.round(selectedAgent.position.x)}, y: {Math.round(selectedAgent.position.y)}
                                   </span>
                               </div>
                           </div>
                       </div>
                       
                       {/* Activity Logs */}
                       <div className="flex flex-col gap-2">
                           <h4 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                               <AlignLeft className="w-4 h-4" /> Activity Logs
                           </h4>
                           <div className="bg-[#0D1117] border border-slate-700 rounded-xl p-3 h-72 overflow-y-auto font-mono text-[11px] leading-relaxed shadow-inner">
                               {selectedAgent.logs.length > 0 ? selectedAgent.logs.map((log, idx) => (
                                   <div key={idx} className="mb-2 text-emerald-400 break-words hover:bg-slate-800/50 p-1 rounded transition-colors">
                                       <span className="text-slate-500 mr-2 select-none">{'>'}</span>
                                       <span className={idx === 0 ? 'text-emerald-300' : 'text-slate-400'}>{log}</span>
                                   </div>
                               )) : (
                                  <div className="text-slate-600 text-center mt-10">No logs available</div>
                               )}
                           </div>
                       </div>
                   </div>
               ) : (
                   <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3 border-2 border-dashed border-slate-700 rounded-xl p-6">
                       <Info className="w-8 h-8 text-slate-400" />
                       <p className="text-sm text-center">Select an agent on the map to view live monitoring details.</p>
                   </div>
               )}
           </div>
        </div>
    );
};
