import React from 'react';
import { Group, Rect, Text } from 'react-konva';
import type { Agent } from '../../types/agent';

interface AgentSpriteProps {
  agent: Agent;
  onClick: () => void;
  isSelected?: boolean;
}

export const AgentSprite: React.FC<AgentSpriteProps> = ({ agent, onClick, isSelected }) => {
  // 상태별 색상 매핑
  const getAgentColor = (status: string) => {
    switch (status) {
      case 'Working': return '#10b981'; // Emerald
      case 'Walking': return '#f59e0b'; // Amber
      case 'Thinking': return '#8b5cf6'; // Violet
      case 'Meeting': return '#ec4899'; // Pink
      default: return '#6366f1'; // Indigo (Idle)
    }
  };

  const getAgentEmoji = (role: string) => {
    switch (role) {
      case 'PM': return '📋';
      case 'Architect': return '📐';
      case 'Developer': return '💻';
      case 'QA': return '🔍';
      default: return '🤖';
    }
  };

  return (
    <Group x={agent.position.x} y={agent.position.y} onClick={onClick} onTouchStart={onClick}>
      {isSelected && (
        <Rect x={-5} y={-5} width={42} height={42} stroke="#3b82f6" strokeWidth={2} cornerRadius={6} />
      )}
      
      {/* 캐릭터 본체 (상태 색상) */}
      <Rect width={32} height={32} fill={getAgentColor(agent.status)} cornerRadius={4} shadowBlur={4} shadowColor="rgba(0,0,0,0.5)" />
      
      {/* 역할 아이콘 */}
      <Text x={0} y={8} text={getAgentEmoji(agent.role)} fontSize={16} width={32} align="center" />
      
      {/* 닉네임 박스 */}
      <Rect x={-8} y={35} width={48} height={14} fill="rgba(0,0,0,0.7)" cornerRadius={3} />
      <Text y={38} text={agent.name} fill="white" fontSize={9} align="center" width={32} />
      
      {/* 상태 텍스트 (Walking일 때 약간 강조) */}
      <Text y={51} text={agent.status} fill={agent.status === 'Walking' ? '#fcd34d' : '#cbd5e1'} fontSize={9} fontStyle="bold" align="center" width={32} />
    </Group>
  );
};
