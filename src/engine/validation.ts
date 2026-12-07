import { partInsideWorld, partOverlapsZone, partsOverlap } from './geometry';
import type { LevelDefinition, PlacedPart } from './types';

export interface PlacementValidationResult {
  valid: boolean;
  reason?: 'out_of_bounds' | 'forbidden_zone' | 'overlap';
}

export function validatePlacement(
  candidate: PlacedPart,
  placedParts: PlacedPart[],
  level: LevelDefinition,
): PlacementValidationResult {
  if (!partInsideWorld(candidate)) {
    return { valid: false, reason: 'out_of_bounds' };
  }

  if (level.forbiddenZones) {
    for (const zone of level.forbiddenZones) {
      if (partOverlapsZone(candidate, zone)) {
        return { valid: false, reason: 'forbidden_zone' };
      }
    }
  }

  const staticAndInitial = [...level.fixedParts, ...level.initialDynamicParts];
  for (const other of staticAndInitial) {
    if (other.id === candidate.id) continue;
    if (partsOverlap(candidate, other, 2)) {
      return { valid: false, reason: 'overlap' };
    }
  }

  for (const other of placedParts) {
    if (other.id === candidate.id) continue;
    if (partsOverlap(candidate, other, 2)) {
      return { valid: false, reason: 'overlap' };
    }
  }

  return { valid: true };
}
