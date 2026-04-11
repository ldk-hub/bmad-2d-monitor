export type AgentStatus = 'Idle' | 'Working' | 'Thinking' | 'Meeting' | 'Walking';

export interface Position {
  x: number;
  y: number;
}

export interface Artifact {
  id: string;
  name: string;
  url: string;
}

export interface SystemStats {
  cpu: number;
  memory: number;
}

export interface Agent {
  id: string;
  name: string;
  role: 'PM' | 'Architect' | 'Developer' | 'QA';
  status: AgentStatus;
  position: Position;
  targetPosition: Position;
  facing: 'left' | 'right';
  currentTask: string;
  bubbleMessage?: string;
  logs: string[];
  artifacts: Artifact[];
  systemStats: SystemStats;
}

export interface OfficeState {
  agents: Agent[];
  selectedAgentId: string | null;
  setAgentStatus: (id: string, status: AgentStatus) => void;
  updateAgentPosition: (id: string, position: Position, facing?: 'left' | 'right') => void;
  setAgentTarget: (id: string, target: Position, newStatus?: AgentStatus, task?: string) => void;
  addLog: (id: string, log: string) => void;
  selectAgent: (id: string | null) => void;
  setBubbleMessage: (id: string, message: string) => void;
}
