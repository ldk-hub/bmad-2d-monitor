import React from 'react';
import { Stage, Layer, Rect, Text } from 'react-konva';
import { useAgentStore } from '../../store/useAgentStore';
import { useAgentMovementEngine, useAutonomousBehavior } from '../../hooks/useAgentMovement';
import { AREAS } from '../../utils/officeAreas';
import { AgentSprite } from '../agents/AgentSprite';

const MAP_WIDTH = 800;
const MAP_HEIGHT = 600;
const TILE_SIZE = 32;

const OfficeMap: React.FC = () => {
  const agents = useAgentStore((state) => state.agents);
  const selectAgent = useAgentStore((state) => state.selectAgent);
  const selectedAgentId = useAgentStore((state) => state.selectedAgentId);

  // 이동 엔진 및 자율 주행 훅 활성화
  useAgentMovementEngine();
  useAutonomousBehavior();

  return (
      <div className="border border-slate-700/50 rounded-xl overflow-hidden drop-shadow-2xl bg-slate-800 ring-4 ring-slate-900/50">
        <Stage width={MAP_WIDTH} height={MAP_HEIGHT}>
          <Layer>
            {/* Grid Floor */}
            {Array.from({ length: Math.ceil(MAP_WIDTH / TILE_SIZE) }).map((_, i) =>
              Array.from({ length: Math.ceil(MAP_HEIGHT / TILE_SIZE) }).map((_, j) => (
                <Rect
                  key={`tile-${i}-${j}`}
                  x={i * TILE_SIZE}
                  y={j * TILE_SIZE}
                  width={TILE_SIZE}
                  height={TILE_SIZE}
                  stroke="#1e293b"
                  strokeWidth={1}
                />
              ))
            )}

            {/* Areas */}
            {/* QA Desk */}
            <Rect x={AREAS.DESKS.QA.x - 20} y={AREAS.DESKS.QA.y - 10} width={80} height={50} fill="#334155" cornerRadius={4} />
            <Text x={AREAS.DESKS.QA.x - 10} y={AREAS.DESKS.QA.y + 45} text="QA Zone" fill="#64748b" fontSize={11} />

            {/* Dev Desk */}
            <Rect x={AREAS.DESKS.Developer.x - 20} y={AREAS.DESKS.Developer.y - 10} width={80} height={50} fill="#334155" cornerRadius={4} />
            <Text x={AREAS.DESKS.Developer.x - 10} y={AREAS.DESKS.Developer.y + 45} text="Dev Zone" fill="#64748b" fontSize={11} />

            {/* Arch Desk */}
            <Rect x={AREAS.DESKS.Architect.x - 20} y={AREAS.DESKS.Architect.y - 10} width={80} height={50} fill="#334155" cornerRadius={4} />
            <Text x={AREAS.DESKS.Architect.x - 10} y={AREAS.DESKS.Architect.y + 45} text="Arch Zone" fill="#64748b" fontSize={11} />

            {/* PM Desk */}
            <Rect x={AREAS.DESKS.PM.x - 20} y={AREAS.DESKS.PM.y - 10} width={80} height={50} fill="#334155" cornerRadius={4} />
            <Text x={AREAS.DESKS.PM.x - 10} y={AREAS.DESKS.PM.y + 45} text="PM Zone" fill="#64748b" fontSize={11} />

            {/* Meeting Room */}
            <Rect x={AREAS.MEETING_ROOM.x - 20} y={AREAS.MEETING_ROOM.y - 20} width={150} height={120} fill="#1e293b" stroke="#475569" strokeWidth={2} cornerRadius={8} />
            <Text x={AREAS.MEETING_ROOM.x + 30} y={AREAS.MEETING_ROOM.y - 40} text="Meeting Room" fill="#94a3b8" fontSize={12} fontStyle="bold" />

            {/* Lounge */}
            <Rect x={AREAS.LOUNGE.x - 20} y={AREAS.LOUNGE.y - 20} width={150} height={100} fill="#1e293b" cornerRadius={8} />
            <Text x={AREAS.LOUNGE.x + 50} y={AREAS.LOUNGE.y - 40} text="Lounge" fill="#94a3b8" fontSize={12} fontStyle="bold" />

            {/* Agents */}
            {agents.map((agent) => (
                <AgentSprite 
                   key={agent.id} 
                   agent={agent} 
                   isSelected={selectedAgentId === agent.id}
                   onClick={() => selectAgent(agent.id)}
                />
            ))}
          </Layer>
        </Stage>
      </div>
  );
};

export default OfficeMap;
