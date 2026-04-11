import React, { useRef } from 'react';
import { Stage, Layer, Rect, Text, Group, Image as KonvaImage } from 'react-konva';
import { useAgentStore } from '../../store/useAgentStore';
import { useAgentMovementEngine, useAutonomousBehavior } from '../../hooks/useAgentMovement';
import { AREAS } from '../../utils/officeAreas';
import { AgentSprite } from '../agents/AgentSprite';
import { useImage } from '../../hooks/useImageLoader';
import Konva from 'konva';

const MAP_WIDTH = 800;
const MAP_HEIGHT = 600;

const OfficeMap: React.FC = () => {
  const agents = useAgentStore((state) => state.agents);
  const selectAgent = useAgentStore((state) => state.selectAgent);
  const selectedAgentId = useAgentStore((state) => state.selectedAgentId);

  const layerRef = useRef<Konva.Layer>(null);
  const agentRefs = useRef<Record<string, Konva.Group | null>>({});

  // 고성능 이동 엔진 및 상태 기계 훅 활성화
  useAgentMovementEngine(layerRef, agentRefs);
  useAutonomousBehavior();

  // 배경 이미지 로드
  const [bgImage, bgLoaded] = useImage('/assets/office_bg.png');

  return (
    <div className="border border-slate-700/50 rounded-xl overflow-hidden drop-shadow-2xl ring-4 ring-slate-900/50" style={{ imageRendering: 'pixelated' }}>
      <Stage width={MAP_WIDTH} height={MAP_HEIGHT} style={{ imageRendering: 'pixelated' }}>
        {/* Layer 0: Pixel Art Background */}
        <Layer>
          {bgLoaded && bgImage ? (
            <KonvaImage
              image={bgImage}
              x={0}
              y={0}
              width={MAP_WIDTH}
              height={MAP_HEIGHT}
              imageSmoothingEnabled={false}
            />
          ) : (
            /* 배경 로딩 전 폴백 (기존 타일 그리드) */
            <Rect x={0} y={0} width={MAP_WIDTH} height={MAP_HEIGHT} fill="#1a1a2e" />
          )}
        </Layer>

        {/* Layer 1: Y-Sorted Objects (Agents) */}
        <Layer ref={layerRef}>
          {agents.map((agent) => (
            <AgentSprite
              key={agent.id}
              agent={agent}
              isSelected={selectedAgentId === agent.id}
              onClick={() => selectAgent(agent.id)}
              ref={(node) => { agentRefs.current[agent.id] = node; }}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
};

export default OfficeMap;
