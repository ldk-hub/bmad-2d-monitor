import { useEffect, useRef } from 'react';
import { useAgentStore } from '../store/useAgentStore';
import { AREAS, getRandomArea } from '../utils/officeAreas';
import type { Agent, Position } from '../types/agent';
import Konva from 'konva';

const SPEED = 2.5; 

export const useAgentMovementEngine = (layerRef: React.RefObject<Konva.Layer | null>, agentRefs: React.MutableRefObject<Record<string, Konva.Group | null>>) => {
  const animRef = useRef<Konva.Animation | null>(null);

  useEffect(() => {
    if (!layerRef.current) return;

    animRef.current = new Konva.Animation((frame) => {
      const state = useAgentStore.getState();
      const agents = state.agents;
      let needsSort = false;

      agents.forEach(agent => {
        const node = agentRefs.current[agent.id];
        if (!node) return;

        const currentPos = node.position();
        const { x: tx, y: ty } = agent.targetPosition;
        
        const dx = tx - currentPos.x;
        const dy = ty - currentPos.y;

        if (Math.abs(dx) < SPEED && Math.abs(dy) < SPEED && (dx !== 0 || dy !== 0)) {
          node.position({ x: tx, y: ty });
          needsSort = true;
          if (agent.status === 'Walking') {
             const isDeskArea = Object.values(AREAS.DESKS).some(d => d.chair.x === tx && d.chair.y === ty);
             state.setAgentStatus(agent.id, isDeskArea ? 'Working' : 'Idle');
             // Update final orientation/position cleanly in store (low frequency)
             state.updateAgentPosition(agent.id, { x: tx, y: ty }, agent.facing);
          }
          return;
        }

        let newX = currentPos.x;
        let newY = currentPos.y;
        let newFacing = agent.facing;
        let moved = false;

        if (Math.abs(dx) > SPEED) {
          newX += Math.sign(dx) * SPEED;
          newFacing = dx > 0 ? 'right' : 'left';
          moved = true;
          if (agent.status !== 'Walking') state.setAgentStatus(agent.id, 'Walking');
        } else if (Math.abs(dy) > SPEED) {
          newY += Math.sign(dy) * SPEED;
          moved = true;
          if (agent.status !== 'Walking') state.setAgentStatus(agent.id, 'Walking');
        }

        if (moved) {
          node.position({ x: newX, y: newY });
          needsSort = true;
        }

        // 항상 애니메이션 업데이트 (상태에 따라 다르게)
        const charGroup = node.findOne('.characterGroup') as Konva.Group | undefined;
        if (charGroup) {
           charGroup.scaleX(newFacing === 'left' ? -1 : 1);
        }
        
        const bounceGroup = node.findOne('.bounceGroup') as Konva.Group | undefined;
        if (bounceGroup) {
           const time = frame?.time || 0;
           if (agent.status === 'Walking') {
             bounceGroup.y(Math.sin(time / 80) * 2);
           } else if (agent.status === 'Working') {
             // 타자 치는 듯한 잔잔하고 빠른 바운스 + 약간 아래로 내려간 착석 위치
             bounceGroup.y(4 + Math.sin(time / 50) * 0.5);
           } else {
             // 대기 중 (숨쉬기)
             bounceGroup.y(Math.sin(time / 200) * 0.7);
           }
        }
      });

      // Y-Sorting (Z-Index 기반 깊이 정렬)
      if (needsSort && layerRef.current) {
         const children = layerRef.current.getChildren();
         // 바닥 타일 등 배경 요소 제외 (name 필드를 기준으로 구분)
         const sortables = children.filter(c => c.name() === 'sortable');
         sortables.sort((a, b) => a.y() - b.y());
         sortables.forEach((node, index) => {
             // 타일 갯수만큼(offset) zIndex 시작점 밀림
             node.zIndex(index + (children.length - sortables.length)); 
         });
      }

    }, layerRef.current);

    animRef.current.start();

    return () => {
      animRef.current?.stop();
    };
  }, [layerRef]);
};

export const useAutonomousBehavior = () => {
  useEffect(() => {
    const intervalId = setInterval(() => {
      const state = useAgentStore.getState();
      const agents = state.agents;
      
      agents.forEach(agent => {
         if (agent.status !== 'Walking') {
            const r = Math.random();
            
            // 1. 말풍선 띄우기 (작업 중이거나 대기 중일 때)
            if (r < 0.1 && !agent.bubbleMessage) {
               let msg = agent.currentTask;
               if (agent.status === 'Working' && agent.artifacts.length > 0) {
                  msg = `Editing ${agent.artifacts[0].name}...`;
               } else if (agent.status === 'Thinking') {
                  msg = 'Thinking...';
               }
               state.setBubbleMessage(agent.id, msg);
               setTimeout(() => state.setBubbleMessage(agent.id, ''), 3000);
            }

            // 2. 이동 판단
            // 배회(Wander)
            if (r < 0.1) {
               const wanderPos = {
                 x: agent.position.x + (Math.random() - 0.5) * 40,
                 y: agent.position.y + (Math.random() - 0.5) * 40,
               };
               state.setAgentTarget(agent.id, wanderPos, 'Walking');
            } 
            // 가구 상호작용 (책상 앉기, 커피 마시기 등)
            else if (r < 0.15) {
               const actionR = Math.random();
               if (actionR < 0.5) {
                  // 자신의 책상으로 돌아가기 (이름 기반 매칭 예시)
                  const myDesk = (AREAS.DESKS as any)[agent.role];
                  if (myDesk) {
                     state.setAgentTarget(agent.id, myDesk.chair, 'Walking', 'Coding');
                  }
               } else if (actionR < 0.7) {
                  state.setAgentTarget(agent.id, AREAS.COFFEE_MACHINE, 'Walking', 'Coffee Break');
               } else {
                  state.setAgentTarget(agent.id, AREAS.WHITEBOARD, 'Walking', 'Reviewing Arch');
               }
            }
            // 상태 변경
            else if (r < 0.2) {
               const states = ['Idle', 'Working', 'Thinking'] as const;
               state.setAgentStatus(agent.id, states[Math.floor(Math.random() * states.length)]);
            }
         }
      });
    }, 2000);
    
    return () => clearInterval(intervalId);
  }, []);
};
