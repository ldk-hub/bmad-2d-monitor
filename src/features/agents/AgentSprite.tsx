import React, { forwardRef } from 'react';
import { Group, Image as KonvaImage, Rect, Text } from 'react-konva';
import type { Agent } from '../../types/agent';
import { useImage } from '../../hooks/useImageLoader';
import Konva from 'konva';

interface AgentSpriteProps {
  agent: Agent;
  onClick: () => void;
  isSelected?: boolean;
}

// 캐릭터별 스프라이트 시트 내 크롭 좌표 (1024x1024 시트, 4열x2행 레이아웃)
// 상단 행 사용: 각 캐릭터 약 256x512 영역
const CHARACTER_CROPS: Record<string, { x: number; y: number; width: number; height: number }> = {
  PM:        { x: 10,   y: 30,  width: 230, height: 460 },  // 파란 블레이저 여성
  Architect: { x: 260,  y: 30,  width: 230, height: 460 },  // 안경 오렌지 후디 남성
  Developer: { x: 515,  y: 30,  width: 230, height: 460 },  // 보라색 머리 여성
  QA:        { x: 768,  y: 30,  width: 230, height: 460 },  // 빨간 재킷 남성
};

const DISPLAY_W = 32;
const DISPLAY_H = 48;

export const AgentSprite = forwardRef<Konva.Group, AgentSpriteProps>(
  ({ agent, onClick, isSelected }, ref) => {
    const [charImage] = useImage('/assets/characters.png', true);

    const crop = CHARACTER_CROPS[agent.role] || CHARACTER_CROPS.PM;

    const isWorking = agent.status === 'Working';
    const isWalking = agent.status === 'Walking';

    return (
      <Group
        ref={ref}
        x={agent.position.x}
        y={agent.position.y}
        onClick={onClick}
        onTouchStart={onClick}
        name="sortable"
      >
        {/* 선택 표시 */}
        {isSelected && (
          <Rect
            x={-DISPLAY_W / 2 - 4}
            y={-DISPLAY_H + 8}
            width={DISPLAY_W + 8}
            height={DISPLAY_H + 8}
            stroke="#3b82f6"
            strokeWidth={2}
            cornerRadius={4}
            dash={[4, 4]}
          />
        )}

        {/* 그림자 */}
        <Rect
          x={-10}
          y={2}
          width={20}
          height={6}
          fill="rgba(0,0,0,0.3)"
          cornerRadius={10}
        />

        {/* 말풍선 */}
        {agent.bubbleMessage && (
          <Group y={-DISPLAY_H - 20}>
            <Rect x={-50} y={0} width={100} height={18} fill="white" cornerRadius={6} stroke="#94a3b8" strokeWidth={1} shadowBlur={3} shadowOpacity={0.15} />
            <Rect x={-3} y={16} width={6} height={6} fill="white" rotation={45} />
            <Text x={-50} y={3} text={agent.bubbleMessage} fill="#1e293b" fontSize={8} align="center" width={100} fontStyle="bold" />
          </Group>
        )}

        {/* 캐릭터 그룹 (바운스 & 방향 적용) */}
        <Group name="characterGroup" scaleX={agent.facing === 'left' ? -1 : 1}>
          <Group name="bounceGroup" y={isWorking ? 4 : 0}>
            {charImage ? (
              <KonvaImage
                image={charImage}
                x={-DISPLAY_W / 2}
                y={-DISPLAY_H}
                width={DISPLAY_W}
                height={DISPLAY_H}
                crop={crop}
                imageSmoothingEnabled={false}
              />
            ) : (
              /* 이미지 로딩 전 폴백 */
              <>
                <Rect x={-11} y={-DISPLAY_H + 14} width={22} height={18} fill="#6366f1" cornerRadius={4} />
                <Rect x={-8} y={-DISPLAY_H + 30} width={16} height={12} fill="#6366f1" cornerRadius={2} />
              </>
            )}
          </Group>
        </Group>

        {/* 닉네임 */}
        <Group y={8}>
          <Rect x={-26} y={0} width={52} height={14} fill="rgba(0,0,0,0.75)" cornerRadius={3} />
          <Text x={-26} y={2.5} text={agent.name} fill="white" fontSize={9} align="center" width={52} wrap="none" fontFamily="'Press Start 2P', monospace" />
        </Group>

        {/* 상태 */}
        <Text
          x={-40}
          y={24}
          text={agent.status}
          fill={isWalking ? '#fcd34d' : isWorking ? '#34d399' : '#94a3b8'}
          fontSize={8}
          fontStyle="bold"
          align="center"
          width={80}
          wrap="none"
          fontFamily="'Press Start 2P', monospace"
        />
      </Group>
    );
  }
);
