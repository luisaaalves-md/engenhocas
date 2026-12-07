export type PlanetId = 'earth' | 'mars' | 'moon' | 'space';

export interface PlanetGravitySpec {
  id: PlanetId;
  g: number;
  gravity: { x: number; y: number };
}

export const PLANET_ORDER: PlanetId[] = ['earth', 'mars', 'moon', 'space'];

export const PLANET_GRAVITIES: Record<PlanetId, PlanetGravitySpec> = {
  earth: {
    id: 'earth',
    g: 1.0,
    gravity: { x: 0, y: 1.0 },
  },
  mars: {
    id: 'mars',
    g: 0.38,
    gravity: { x: 0, y: 0.38 },
  },
  moon: {
    id: 'moon',
    g: 0.16,
    gravity: { x: 0, y: 0.16 },
  },
  space: {
    id: 'space',
    g: 0,
    gravity: { x: 0, y: 0 },
  },
};
