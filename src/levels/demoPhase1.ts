import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { LevelDefinition, PlacedPart } from '../engine/types';

export const DEMO_PHASE1: LevelDefinition = {
  id: 'demo-phase-1',
  name: 'Bancada de Testes',
  objective: 'Leva a bola de ténis até ao cesto iluminado usando as rampas de madeira.',
  gravity: { x: 0, y: 1 },
  fixedParts: [
    {
      id: 'start-shelf',
      type: 'platform_static',
      x: 230,
      y: 260,
      width: 240,
      height: 24,
      angle: 0.24,
      locked: true,
    },
    {
      id: 'goal-shelf',
      type: 'platform_static',
      x: 1070,
      y: 845,
      width: 260,
      height: 28,
      angle: 0,
      locked: true,
    },
    {
      id: 'goal-basket',
      type: 'goal_basket',
      x: 1070,
      y: 783,
      width: 130,
      height: 96,
      angle: 0,
      locked: true,
    },
  ],
  initialDynamicParts: [
    {
      id: 'main-ball',
      type: 'ball_tennis',
      x: 155,
      y: 195,
      radius: 26,
      angle: 0,
      locked: true,
    },
  ],
  inventory: {
    ramp_wood: 4,
    box_wood: 3,
    ball_tennis: 2,
  },
};

export const DEMO_PHASE1_SOLUTION: PlacedPart[] = [
  {
    id: 'sol-ramp-1',
    type: 'ramp_wood',
    x: 490,
    y: 410,
    angle: ROTATION_SNAP_RAD * 1, // 15°
  },
  {
    id: 'sol-ramp-2',
    type: 'ramp_wood',
    x: 810,
    y: 630,
    angle: ROTATION_SNAP_RAD * 1, // 15°
  },
];
