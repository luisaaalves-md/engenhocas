import type { PlanetId } from './gravity';

export type MaterialId = 'wood' | 'rubber' | 'ice' | 'metal' | 'glass';

export type PartType =
  | 'ramp_wood'
  | 'ramp_ice'
  | 'glass_platform'
  | 'trampoline'
  | 'fan'
  | 'magnet'
  | 'seesaw'
  | 'pulley'
  | 'conveyor'
  | 'domino'
  | 'ball_tennis'
  | 'ball_iron'
  | 'balloon_helium'
  | 'box_wood'
  | 'goal_basket'
  | 'goal_bell'
  | 'platform_static';

export type PartShape =
  | 'rect'
  | 'circle'
  | 'basket'
  | 'trampoline'
  | 'fan'
  | 'magnet'
  | 'seesaw'
  | 'pulley'
  | 'conveyor'
  | 'bell';

export type PartCategory = 'tool' | 'dynamic' | 'goal' | 'structure';

export interface PlacedPart {
  id: string;
  type: PartType;
  x: number;
  y: number;
  angle: number;
  locked?: boolean;
  width?: number;
  height?: number;
  radius?: number;
  targetType?: PartType;
}

export interface RectZone {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LevelDefinition {
  id: string;
  name: string;
  objective: string;
  gravity: { x: number; y: number };
  fixedParts: PlacedPart[];
  initialDynamicParts: PlacedPart[];
  inventory: Partial<Record<PartType, number>>;
  forbiddenZones?: RectZone[];
  number?: number;
  chapter?: string;
  theme?: string;
  winTitle?: string;
  winExplanation?: string;
  requireAllGoals?: boolean;
  isSandbox?: boolean;
  planet?: PlanetId;
}

export interface CampaignLevel extends LevelDefinition {
  number: number;
  chapter: string;
  theme: string;
  winTitle: string;
  winExplanation: string;
  referenceSolution: PlacedPart[];
}

export interface BodyTransform {
  id: number;
  partId: string;
  x: number;
  y: number;
  angle: number;
}

export interface BodyPluginMeta {
  partId: string;
  partType: PartType;
  material: MaterialId;
  role:
    | 'main'
    | 'wall'
    | 'goal_sensor'
    | 'spring_sensor'
    | 'bell_sensor'
    | 'pulley_pan_left'
    | 'pulley_pan_right'
    | 'boundary';
  isTarget?: boolean;
  isSeesaw?: boolean;
  width?: number;
  height?: number;
  radius?: number;
}

export type SimulationEvent =
  | {
      type: 'collision';
      materialA: MaterialId;
      materialB: MaterialId;
      speed: number;
      x: number;
      y: number;
    }
  | { type: 'spring'; partId: string; x: number; y: number }
  | { type: 'bell'; partId: string; x: number; y: number }
  | { type: 'glass_crack'; partId: string; x: number; y: number }
  | { type: 'glass_break'; partId: string; x: number; y: number }
  | { type: 'goal_won'; x: number; y: number };

export interface TrailPoint {
  x: number;
  y: number;
}

export interface ActiveForceLine {
  kind: 'magnet_pull';
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  strength: number;
}

export interface BodySnapshot {
  id: number;
  partId: string;
  x: number;
  y: number;
  angle: number;
  vx: number;
  vy: number;
  angularVelocity: number;
}

export interface DeterministicSnapshot {
  tick: number;
  goalReached: boolean;
  goalDwellTicks: number;
  bodies: BodySnapshot[];
  hash: string;
}
