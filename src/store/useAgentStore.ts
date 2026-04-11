import { create } from 'zustand';
import type { Agent, OfficeState, Position } from '../types/agent';
import { AREAS } from '../utils/officeAreas';

const createInitialAgent = (
  id: string, name: string, role: Agent['role'], pos: Position, task: string
): Agent => ({
  id, name, role, status: 'Idle', position: pos, targetPosition: pos, currentTask: task, 
  facing: 'right',
  logs: [`System initialized`],
  artifacts: [],
  systemStats: { cpu: Math.floor(Math.random() * 20) + 10, memory: Math.floor(Math.random() * 30) + 20 }
});

const INITIAL_AGENTS: Agent[] = [
  { ...createInitialAgent('pm-1', 'Alice', 'PM', AREAS.DESKS.PM, 'Planning Epic 2'), artifacts: [{ id: 'a1', name: 'PRD_v2.md', url: '#' }] },
  { ...createInitialAgent('arch-1', 'Bob', 'Architect', AREAS.DESKS.Architect, 'Designing API'), artifacts: [{ id: 'a2', name: 'architecture_diagram.png', url: '#' }] },
  { ...createInitialAgent('dev-1', 'Charlie', 'Developer', AREAS.DESKS.Developer, 'Writing Code'), artifacts: [{ id: 'a3', name: 'MonitorPanel.tsx', url: '#' }, { id: 'a4', name: 'useAgentStore.ts', url: '#' }] },
  { ...createInitialAgent('qa-1', 'Dave', 'QA', AREAS.DESKS.QA, 'Testing Features'), artifacts: [] },
];

export const useAgentStore = create<OfficeState>((set) => ({
  agents: INITIAL_AGENTS,
  selectedAgentId: null,

  setAgentStatus: (id, status) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, status, bubbleMessage: '', logs: [`Status changed to ${status}`, ...a.logs].slice(0, 50) } : a)
  })),

  updateAgentPosition: (id, position, facing) => set((state) => ({
    agents: state.agents.map(a => {
      if (a.id === id) {
        return { ...a, position, facing: facing || a.facing };
      }
      return a;
    })
  })),

  setAgentTarget: (id, target, newStatus, task) => set((state) => ({
    agents: state.agents.map(a => {
      if (a.id === id) {
        const status = newStatus || a.status;
        const currentTask = task || a.currentTask;
        return { ...a, targetPosition: target, status, currentTask, bubbleMessage: '', logs: [`Target set to ${currentTask}`, ...a.logs].slice(0, 50) };
      }
      return a;
    })
  })),

  setBubbleMessage: (id, message) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, bubbleMessage: message } : a)
  })),

  addLog: (id, log) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, logs: [log, ...a.logs].slice(0, 50) } : a)
  })),

  selectAgent: (id) => set({ selectedAgentId: id })
}));
