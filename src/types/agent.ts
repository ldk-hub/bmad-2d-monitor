export type AgentStatus = 'Idle' | 'Working' | 'Thinking' | 'Meeting' | 'Walking';

export interface Position {
  x: number;
  y: number;
}

export interface Agent {
  id: string;
  name: string;
  role: 'PM' | 'Architect' | 'Developer' | 'QA';
  status: AgentStatus;
  position: Position;
  targetPosition: Position;
  currentTask: string;
  logs: string[];
}

export interface OfficeState {
  agents: Agent[];
  selectedAgentId: string | null;
  setAgentStatus: (id: string, status: AgentStatus) => void;
  updateAgentPosition: (id: string, position: Position) => void;
  setAgentTarget: (id: string, target: Position, newStatus?: AgentStatus, task?: string) => void;
  addLog: (id: string, log: string) => void;
  selectAgent: (id: string | null) => void;
}
