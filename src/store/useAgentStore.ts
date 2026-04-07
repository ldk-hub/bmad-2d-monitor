import { create } from 'zustand';
import type { Agent, OfficeState, Position } from '../types/agent';
import { AREAS } from '../utils/officeAreas';

const createInitialAgent = (
  id: string, name: string, role: Agent['role'], pos: Position, task: string
): Agent => ({
  id, name, role, status: 'Idle', position: pos, targetPosition: pos, currentTask: task, logs: [`System initialized`]
});

const INITIAL_AGENTS: Agent[] = [
  createInitialAgent('pm-1', 'Alice', 'PM', AREAS.DESKS.PM, 'Planning Epic 2'),
  createInitialAgent('arch-1', 'Bob', 'Architect', AREAS.DESKS.Architect, 'Designing API'),
  createInitialAgent('dev-1', 'Charlie', 'Developer', AREAS.DESKS.Developer, 'Writing Code'),
  createInitialAgent('qa-1', 'Dave', 'QA', AREAS.DESKS.QA, 'Testing Features'),
];

export const useAgentStore = create<OfficeState>((set) => ({
  agents: INITIAL_AGENTS,
  selectedAgentId: null,

  setAgentStatus: (id, status) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, status, logs: [`Status changed to ${status}`, ...a.logs].slice(0, 50) } : a)
  })),

  updateAgentPosition: (id, position) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, position } : a)
  })),

  setAgentTarget: (id, target, newStatus, task) => set((state) => ({
    agents: state.agents.map(a => {
      if (a.id === id) {
        const status = newStatus || a.status;
        const currentTask = task || a.currentTask;
        return { ...a, targetPosition: target, status, currentTask, logs: [`Moving to new location for ${currentTask}`, ...a.logs].slice(0, 50) };
      }
      return a;
    })
  })),

  addLog: (id, log) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, logs: [log, ...a.logs].slice(0, 50) } : a)
  })),

  selectAgent: (id) => set({ selectedAgentId: id })
}));
