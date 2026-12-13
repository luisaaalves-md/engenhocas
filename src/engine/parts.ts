import type { MaterialId, PartCategory, PartShape, PartType, PlacedPart } from './types';

export interface PartSpec {
  type: PartType;
  shape: PartShape;
  category: PartCategory;
  material: MaterialId;
  isStatic: boolean;
  rotatable: boolean;
  placeable: boolean;
  width: number;
  height: number;
  radius: number;
}

export const PART_CATALOG: Record<PartType, PartSpec> = {
  ramp_wood: {
    type: 'ramp_wood',
    shape: 'rect',
    category: 'tool',
    material: 'wood',
    isStatic: true,
    rotatable: true,
    placeable: true,
    width: 240,
    height: 24,
    radius: 0,
  },
  ramp_ice: {
    type: 'ramp_ice',
    shape: 'rect',
    category: 'tool',
    material: 'ice',
    isStatic: true,
    rotatable: true,
    placeable: true,
    width: 240,
    height: 24,
    radius: 0,
  },
  glass_platform: {
    type: 'glass_platform',
    shape: 'rect',
    category: 'tool',
    material: 'glass',
    isStatic: true,
    rotatable: true,
    placeable: true,
    width: 220,
    height: 20,
    radius: 0,
  },
  trampoline: {
    type: 'trampoline',
    shape: 'trampoline',
    category: 'tool',
    material: 'rubber',
    isStatic: true,
    rotatable: true,
    placeable: true,
    width: 120,
    height: 34,
    radius: 0,
  },
  fan: {
    type: 'fan',
    shape: 'fan',
    category: 'tool',
    material: 'metal',
    isStatic: true,
    rotatable: true,
    placeable: true,
    width: 72,
    height: 88,
    radius: 0,
  },
  magnet: {
    type: 'magnet',
    shape: 'magnet',
    category: 'tool',
    material: 'metal',
    isStatic: true,
    rotatable: true,
    placeable: true,
    width: 76,
    height: 76,
    radius: 0,
  },
  seesaw: {
    type: 'seesaw',
    shape: 'seesaw',
    category: 'tool',
    material: 'wood',
    isStatic: false,
    rotatable: false,
    placeable: true,
    width: 280,
    height: 20,
    radius: 0,
  },
  pulley: {
    type: 'pulley',
    shape: 'pulley',
    category: 'tool',
    material: 'wood',
    isStatic: false,
    rotatable: false,
    placeable: true,
    width: 240,
    height: 240,
    radius: 0,
  },
  conveyor: {
    type: 'conveyor',
    shape: 'conveyor',
    category: 'tool',
    material: 'rubber',
    isStatic: true,
    rotatable: true,
    placeable: true,
    width: 240,
    height: 30,
    radius: 0,
  },
  domino: {
    type: 'domino',
    shape: 'rect',
    category: 'tool',
    material: 'wood',
    isStatic: false,
    rotatable: true,
    placeable: true,
    width: 18,
    height: 84,
    radius: 0,
  },
  ball_tennis: {
    type: 'ball_tennis',
    shape: 'circle',
    category: 'dynamic',
    material: 'rubber',
    isStatic: false,
    rotatable: false,
    placeable: true,
    width: 52,
    height: 52,
    radius: 26,
  },
  ball_iron: {
    type: 'ball_iron',
    shape: 'circle',
    category: 'dynamic',
    material: 'metal',
    isStatic: false,
    rotatable: false,
    placeable: true,
    width: 56,
    height: 56,
    radius: 28,
  },
  balloon_helium: {
    type: 'balloon_helium',
    shape: 'circle',
    category: 'dynamic',
    material: 'rubber',
    isStatic: false,
    rotatable: false,
    placeable: true,
    width: 56,
    height: 56,
    radius: 28,
  },
  box_wood: {
    type: 'box_wood',
    shape: 'rect',
    category: 'dynamic',
    material: 'wood',
    isStatic: false,
    rotatable: true,
    placeable: true,
    width: 60,
    height: 60,
    radius: 0,
  },
  goal_basket: {
    type: 'goal_basket',
    shape: 'basket',
    category: 'goal',
    material: 'wood',
    isStatic: true,
    rotatable: false,
    placeable: false,
    width: 130,
    height: 96,
    radius: 0,
  },
  goal_bell: {
    type: 'goal_bell',
    shape: 'bell',
    category: 'goal',
    material: 'metal',
    isStatic: true,
    rotatable: false,
    placeable: false,
    width: 60,
    height: 60,
    radius: 30,
  },
  platform_static: {
    type: 'platform_static',
    shape: 'rect',
    category: 'structure',
    material: 'wood',
    isStatic: true,
    rotatable: true,
    placeable: false,
    width: 220,
    height: 28,
    radius: 0,
  },
};

export const PLACEABLE_PART_TYPES: PartType[] = (
  Object.keys(PART_CATALOG) as PartType[]
).filter((key) => PART_CATALOG[key].placeable);

export function getPartDimensions(
  part: Pick<PlacedPart, 'type' | 'width' | 'height' | 'radius'>,
): {
  width: number;
  height: number;
  radius: number;
} {
  const spec = PART_CATALOG[part.type];
  const radius = part.radius ?? spec.radius;
  const isRound = spec.shape === 'circle' || spec.shape === 'bell';
  const width = part.width ?? (isRound ? radius * 2 : spec.width);
  const height = part.height ?? (isRound ? radius * 2 : spec.height);
  return { width, height, radius };
}
