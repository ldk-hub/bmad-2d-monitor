import React from 'react';
import { Group, Rect, Circle, Line } from 'react-konva';

interface FurnitureProps {
  x: number;
  y: number;
}

export const Desk: React.FC<FurnitureProps & { color?: string }> = ({ x, y, color = '#475569' }) => (
  <Group x={x} y={y} name="sortable">
    {/* Desk Top */}
    <Rect x={-40} y={-10} width={80} height={30} fill={color} cornerRadius={2} shadowBlur={5} shadowOpacity={0.3} />
    {/* Desk Edge */}
    <Rect x={-40} y={20} width={80} height={4} fill="rgba(0,0,0,0.2)" />
    {/* Legs */}
    <Rect x={-35} y={20} width={4} height={15} fill="#1e293b" />
    <Rect x={31} y={20} width={4} height={15} fill="#1e293b" />
  </Group>
);

export const Monitor: React.FC<FurnitureProps> = ({ x, y }) => (
  <Group x={x} y={y} name="sortable">
    {/* Stand */}
    <Rect x={-5} y={15} width={10} height={5} fill="#334155" />
    <Rect x={-10} y={18} width={20} height={2} fill="#0f172a" />
    {/* Screen Frame */}
    <Rect x={-18} y={-5} width={36} height={22} fill="#1e293b" cornerRadius={2} stroke="#334155" strokeWidth={1} />
    {/* Glow */}
    <Rect x={-16} y={-3} width={32} height={18} fill="#1e40af" opacity={0.3} />
    {/* Coding lines (static) */}
    <Group x={-14} y={-1}>
       <Rect width={20} height={2} fill="#10b981" opacity={0.6} />
       <Rect y={4} width={15} height={2} fill="#3b82f6" opacity={0.6} />
       <Rect y={8} width={24} height={2} fill="#8b5cf6" opacity={0.6} />
       <Rect y={12} width={10} height={2} fill="#f59e0b" opacity={0.6} />
    </Group>
  </Group>
);

export const OfficeChair: React.FC<FurnitureProps> = ({ x, y }) => (
  <Group x={x} y={y} name="sortable">
    {/* Wheels base */}
    <Rect x={-8} y={8} width={16} height={2} fill="#0f172a" />
    <Rect x={-1} y={4} width={2} height={6} fill="#334155" />
    {/* Seat */}
    <Rect x={-12} y={-4} width={24} height={8} fill="#334155" cornerRadius={2} />
    {/* Backrest */}
    <Rect x={-12} y={-18} width={24} height={14} fill="#1e293b" cornerRadius={3} />
    <Rect x={-8} y={-14} width={16} height={6} fill="#334155" opacity={0.5} />
  </Group>
);

export const Plant: React.FC<FurnitureProps> = ({ x, y }) => (
  <Group x={x} y={y} name="sortable">
    {/* Pot */}
    <Rect x={-8} y={4} width={16} height={12} fill="#78350f" cornerRadius={1} />
    <Rect x={-9} y={4} width={18} height={3} fill="#92400e" />
    {/* Leaves */}
    <Circle x={-4} y={-2} radius={6} fill="#065f46" />
    <Circle x={4} y={-4} radius={7} fill="#059669" />
    <Circle x={0} y={-10} radius={8} fill="#10b981" />
  </Group>
);

export const WaterCooler: React.FC<FurnitureProps> = ({ x, y }) => (
  <Group x={x} y={y} name="sortable">
    <Rect x={-10} y={0} width={20} height={35} fill="#cbd5e1" cornerRadius={1} />
    <Rect x={-10} y={30} width={20} height={5} fill="#64748b" />
    {/* Water bottle */}
    <Rect x={-8} y={-25} width={16} height={25} fill="#7dd3fc" cornerRadius={8} opacity={0.6} />
    <Line points={[-8, -10, 8, -10]} stroke="#bae6fd" strokeWidth={1} opacity={0.5} />
  </Group>
);
