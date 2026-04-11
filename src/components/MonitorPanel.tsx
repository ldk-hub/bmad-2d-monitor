import React from 'react';
import { useAgentStore } from '../store/useAgentStore';
import { Activity, Cpu, Database, Zap, Circle } from 'lucide-react';
import type { Agent } from '../types/agent';

const statusColor = (status: string) => {
  switch (status) {
    case 'Working': return 'text-emerald-400';
    case 'Walking': return 'text-amber-400';
    case 'Thinking': return 'text-violet-400';
    case 'Meeting': return 'text-pink-400';
    default: return 'text-slate-400';
  }
};

const statusDot = (status: string) => {
  switch (status) {
    case 'Working': return 'bg-emerald-400';
    case 'Walking': return 'bg-amber-400';
    case 'Thinking': return 'bg-violet-400';
    case 'Meeting': return 'bg-pink-400';
    default: return 'bg-slate-500';
  }
};

const roleIcon = (role: string) => {
  switch (role) {
    case 'PM': return '📋';
    case 'Architect': return '📐';
    case 'Developer': return '💻';
    case 'QA': return '🔍';
    default: return '🤖';
  }
};

const AgentCard: React.FC<{ agent: Agent; isSelected: boolean; onClick: () => void }> = ({ agent, isSelected, onClick }) => (
  <div
    onClick={onClick}
    className={`p-3 rounded-lg border transition-all cursor-pointer hover:bg-slate-700/50 ${
      isSelected
        ? 'bg-slate-700/70 border-emerald-500/50 ring-1 ring-emerald-500/30'
        : 'bg-slate-800/50 border-slate-700/50'
    }`}
  >
    {/* Header: Name + Status */}
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <span className="text-base">{roleIcon(agent.role)}</span>
        <div>
          <span className="text-sm font-semibold text-white">{agent.name}</span>
          <span className="text-[10px] text-slate-400 ml-1.5">{agent.role}</span>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <div className={`w-2 h-2 rounded-full ${statusDot(agent.status)} animate-pulse`} />
        <span className={`text-[10px] font-bold ${statusColor(agent.status)}`}>{agent.status}</span>
      </div>
    </div>

    {/* Task */}
    <div className="text-[10px] text-slate-300 bg-slate-900/60 rounded px-2 py-1 mb-2 truncate border border-slate-700/50">
      <Zap className="w-2.5 h-2.5 inline mr-1 text-amber-400" />
      {agent.currentTask || 'Idle'}
    </div>

    {/* Stats Row */}
    <div className="flex gap-2">
      <div className="flex-1 flex items-center gap-1 bg-slate-900/40 rounded px-2 py-1 border border-slate-700/30">
        <Cpu className="w-2.5 h-2.5 text-emerald-400" />
        <span className="text-[10px] font-mono text-emerald-300">{agent.systemStats.cpu}%</span>
      </div>
      <div className="flex-1 flex items-center gap-1 bg-slate-900/40 rounded px-2 py-1 border border-slate-700/30">
        <Database className="w-2.5 h-2.5 text-blue-400" />
        <span className="text-[10px] font-mono text-blue-300">{agent.systemStats.memory}%</span>
      </div>
    </div>

    {/* Latest Log */}
    {agent.logs.length > 0 && (
      <div className="mt-2 text-[9px] font-mono text-slate-500 truncate">
        <span className="text-emerald-600 mr-1">{'>'}</span>
        {agent.logs[0]}
      </div>
    )}
  </div>
);

export const MonitorPanel: React.FC = () => {
  const agents = useAgentStore(state => state.agents);
  const selectedAgentId = useAgentStore(state => state.selectedAgentId);
  const selectAgent = useAgentStore(state => state.selectAgent);

  const workingCount = agents.filter(a => a.status === 'Working').length;
  const activeCount = agents.filter(a => a.status !== 'Idle').length;

  return (
    <div className="w-80 bg-slate-800/95 border-l border-slate-700 flex flex-col h-screen overflow-y-auto backdrop-blur-sm">
      {/* Header */}
      <div className="p-4 border-b border-slate-700/80">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400" /> Agent Dashboard
        </h2>
        <p className="text-[10px] text-slate-400 mt-1">Real-time AI Agent Status</p>

        {/* Summary Stats */}
        <div className="flex gap-2 mt-3">
          <div className="flex-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-emerald-400">{workingCount}</div>
            <div className="text-[9px] text-emerald-300/60">WORKING</div>
          </div>
          <div className="flex-1 bg-amber-500/10 border border-amber-500/20 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-amber-400">{activeCount}</div>
            <div className="text-[9px] text-amber-300/60">ACTIVE</div>
          </div>
          <div className="flex-1 bg-blue-500/10 border border-blue-500/20 rounded-lg p-2 text-center">
            <div className="text-lg font-bold text-blue-400">{agents.length}</div>
            <div className="text-[9px] text-blue-300/60">TOTAL</div>
          </div>
        </div>
      </div>

      {/* All Agents List */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        {agents.map(agent => (
          <AgentCard
            key={agent.id}
            agent={agent}
            isSelected={selectedAgentId === agent.id}
            onClick={() => selectAgent(agent.id)}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-700/50 text-center">
        <span className="text-[9px] text-slate-500">AI Agent Monitoring System v1.0</span>
      </div>
    </div>
  );
};
