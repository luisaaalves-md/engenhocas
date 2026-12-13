import { PLANET_GRAVITIES, type PlanetId } from '../engine/gravity';
import type { LevelDefinition } from '../engine/types';

export function createSandboxLevel(planet: PlanetId): LevelDefinition {
  const spec = PLANET_GRAVITIES[planet];
  return {
    id: 'sandbox',
    name: 'Oficina Livre',
    objective: 'Constrói a tua própria máquina de Rube Goldberg e testa-a em diferentes gravidades!',
    gravity: { ...spec.gravity },
    isSandbox: true,
    planet,
    fixedParts: [],
    initialDynamicParts: [],
    inventory: {
      ramp_wood: Infinity,
      ramp_ice: Infinity,
      glass_platform: Infinity,
      trampoline: Infinity,
      fan: Infinity,
      magnet: Infinity,
      seesaw: Infinity,
      pulley: Infinity,
      conveyor: Infinity,
      domino: Infinity,
      ball_tennis: Infinity,
      ball_iron: Infinity,
      balloon_helium: Infinity,
      box_wood: Infinity,
      goal_basket: Infinity,
      goal_bell: Infinity,
    },
  };
}
