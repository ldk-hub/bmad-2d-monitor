import { useEffect } from 'react';
import { useAgentStore } from '../store/useAgentStore';
import { getRandomArea } from '../utils/officeAreas';

const SPEED = 2; // 매 프레임 이동 픽셀 수

export const useAgentMovementEngine = () => {
  useEffect(() => {
    const loop = () => {
      const state = useAgentStore.getState();
      state.agents.forEach(agent => {
        const { x, y } = agent.position;
        const { x: tx, y: ty } = agent.targetPosition;
        
        const dx = tx - x;
        const dy = ty - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > SPEED) {
          const vx = (dx / distance) * SPEED;
          const vy = (dy / distance) * SPEED;
          state.updateAgentPosition(agent.id, { x: x + vx, y: y + vy });
          
          if (agent.status !== 'Walking') {
            state.setAgentStatus(agent.id, 'Walking');
          }
        } else if (distance > 0 && distance <= SPEED) {
          // 목적지 도착
          state.updateAgentPosition(agent.id, { x: tx, y: ty });
          if (agent.status === 'Walking') {
            state.setAgentStatus(agent.id, 'Idle'); // 기본 상태로 복구 (이후 AI 스케줄러가 알아서 할당)
          }
        }
      });
    };

    // 상태 업데이트 부하를 줄이기 위해 30 FPS로 동작 (Zustand는 상태 변경 시만 렌더링)
    const intervalId = setInterval(loop, 1000 / 30); 
    return () => clearInterval(intervalId);
  }, []);
};

export const useAutonomousBehavior = () => {
  useEffect(() => {
    // 임시 AI 행동 스케줄러 (5초마다 임의의 에이전트 하나에게 새 목표 하달)
    const intervalId = setInterval(() => {
      const state = useAgentStore.getState();
      const agents = state.agents;
      
      // 걷지 않고 있는 에이전트 중 하나 선택
      const availableAgents = agents.filter(a => a.status !== 'Walking');
      if (availableAgents.length === 0) return;
      
      const randomAgent = availableAgents[Math.floor(Math.random() * availableAgents.length)];
      
      const tasks = ['Code Review', 'Coffee Break', 'Sync Meeting', 'Debugging', 'Writing Docs'];
      const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
      
      const randomLoc = getRandomArea();
      
      // 약간의 지연 후 출발
      setTimeout(() => {
        state.setAgentTarget(randomAgent.id, randomLoc, 'Walking', randomTask);
      }, 500);

    }, 5000); 
    
    return () => clearInterval(intervalId);
  }, []);
};
