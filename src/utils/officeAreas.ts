import type { Position } from '../types/agent';

/**
 * 배경 이미지 (office_bg.png) 내 실제 가구 위치에 맞춘 좌표 정의.
 * 이미지 해상도: 1024x1024 → 캔버스: 800x600 으로 매핑 (비율: 0.78, 0.586)
 */
export const AREAS = {
  DESKS: {
    // 좌상단 책상 (PM)
    PM: { 
      x: 200, y: 240, 
      chair: { x: 200, y: 270 }, 
      monitor: { x: 200, y: 220 }, 
      color: '#4f46e5' 
    },
    // 우상단 책상 (Architect)
    Architect: { 
      x: 560, y: 240, 
      chair: { x: 560, y: 270 }, 
      monitor: { x: 560, y: 220 }, 
      color: '#f59e0b' 
    },
    // 좌하단 책상 (Developer)
    Developer: { 
      x: 200, y: 440, 
      chair: { x: 200, y: 470 }, 
      monitor: { x: 200, y: 420 }, 
      color: '#8b5cf6' 
    },
    // 우하단 책상 (QA)
    QA: { 
      x: 560, y: 440, 
      chair: { x: 560, y: 470 }, 
      monitor: { x: 560, y: 420 }, 
      color: '#dc2626' 
    },
  },
  // 중앙 회의 테이블
  MEETING_TABLE: { x: 400, y: 350, width: 120, height: 80 },
  // 좌측 하단 정수기
  COFFEE_MACHINE: { x: 60, y: 520 },
  // 좌측 화이트보드
  WHITEBOARD: { x: 120, y: 360 },
  // 우측 라운지
  LOUNGE: { x: 700, y: 380, width: 80, height: 60 },
};

export const getRandomArea = (): Position => {
  const allPositions = [
    AREAS.DESKS.PM.chair,
    AREAS.DESKS.Architect.chair,
    AREAS.DESKS.Developer.chair,
    AREAS.DESKS.QA.chair,
    AREAS.MEETING_TABLE,
    AREAS.COFFEE_MACHINE,
    AREAS.WHITEBOARD,
  ];
  return allPositions[Math.floor(Math.random() * allPositions.length)];
};
