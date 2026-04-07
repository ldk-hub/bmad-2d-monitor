import type { Position } from '../types/agent';

export const AREAS = {
  DESKS: {
    PM: { x: 100, y: 150 },
    Architect: { x: 300, y: 150 },
    Developer: { x: 100, y: 400 },
    QA: { x: 300, y: 400 },
  },
  MEETING_ROOM: { x: 600, y: 250 },
  LOUNGE: { x: 600, y: 450 },
};

export const getRandomArea = (): Position => {
  const allAreas = [
    AREAS.DESKS.PM, AREAS.DESKS.Architect, AREAS.DESKS.Developer, AREAS.DESKS.QA,
    AREAS.MEETING_ROOM, AREAS.LOUNGE
  ];
  return allAreas[Math.floor(Math.random() * allAreas.length)];
};
