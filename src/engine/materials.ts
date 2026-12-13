import type { MaterialId } from './types';

export interface MaterialProperties {
  id: MaterialId;
  friction: number;
  frictionStatic: number;
  frictionAir: number;
  restitution: number;
  density: number;
  magnetic: boolean;
}

export const MATERIALS: Record<MaterialId, MaterialProperties> = {
  wood: {
    id: 'wood',
    friction: 0.35,
    frictionStatic: 0.45,
    frictionAir: 0.004,
    restitution: 0.25,
    density: 0.0022,
    magnetic: false,
  },
  rubber: {
    id: 'rubber',
    friction: 0.72,
    frictionStatic: 0.85,
    frictionAir: 0.005,
    restitution: 0.78,
    density: 0.0014,
    magnetic: false,
  },
  ice: {
    id: 'ice',
    friction: 0,
    frictionStatic: 0,
    frictionAir: 0.002,
    restitution: 0.12,
    density: 0.0018,
    magnetic: false,
  },
  metal: {
    id: 'metal',
    friction: 0.22,
    frictionStatic: 0.3,
    frictionAir: 0.002,
    restitution: 0.2,
    density: 0.0085,
    magnetic: true,
  },
  glass: {
    id: 'glass',
    friction: 0.12,
    frictionStatic: 0.16,
    frictionAir: 0.002,
    restitution: 0.18,
    density: 0.0024,
    magnetic: false,
  },
};
