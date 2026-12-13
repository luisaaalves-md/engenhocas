import { describe, expect, it } from 'vitest';
import { ROTATION_SNAP_RAD } from '../src/engine/constants';
import { PLANET_ORDER } from '../src/engine/gravity';
import { Simulation } from '../src/engine/simulation';
import type { PartType, PlacedPart } from '../src/engine/types';
import { validatePlacement } from '../src/engine/validation';
import { CAMPAIGN_LEVELS } from '../src/levels/campaign';
import { createSandboxLevel } from '../src/levels/sandbox';

const MAX_SIM_TICKS = 1200; // 20 segundos a 60 Hz

describe('Campanha — Verificação headless dos 78 níveis', () => {
  it('contém exatamente 78 níveis numerados de 1 a 78 com capítulo e cartão científico', () => {
    expect(CAMPAIGN_LEVELS).toHaveLength(78);
    CAMPAIGN_LEVELS.forEach((lvl, idx) => {
      expect(lvl.number).toBe(idx + 1);
      expect(lvl.chapter.length).toBeGreaterThan(0);
      expect(lvl.winExplanation.length).toBeGreaterThan(20);
    });
  });

  it('vidro quebrável e roldanas só aparecem a partir do nível 60 e estão ambos presentes entre 60 e 78', () => {
    const newParts = new Set<PartType>(['glass_platform', 'pulley']);
    let foundGlassAfter59 = false;
    let foundPulleyAfter59 = false;
    let foundPlaceableGlass = false;
    let foundPlaceablePulley = false;

    for (const lvl of CAMPAIGN_LEVELS) {
      const usedTypes = new Set<PartType>([
        ...lvl.fixedParts.map((p) => p.type),
        ...lvl.initialDynamicParts.map((p) => p.type),
        ...lvl.referenceSolution.map((p) => p.type),
        ...(Object.keys(lvl.inventory) as PartType[]),
      ]);

      if (lvl.number < 60) {
        for (const t of newParts) {
          expect(usedTypes.has(t)).toBe(false);
        }
      } else {
        if (usedTypes.has('glass_platform')) foundGlassAfter59 = true;
        if (usedTypes.has('pulley')) foundPulleyAfter59 = true;
        if ((lvl.inventory.glass_platform ?? 0) > 0) foundPlaceableGlass = true;
        if ((lvl.inventory.pulley ?? 0) > 0) foundPlaceablePulley = true;
      }
    }

    expect(foundGlassAfter59).toBe(true);
    expect(foundPulleyAfter59).toBe(true);
    expect(foundPlaceableGlass).toBe(true);
    expect(foundPlaceablePulley).toBe(true);
  });

  for (const level of CAMPAIGN_LEVELS) {
    it(`Nível ${level.number} (${level.name}) falha sem peças e resolve com a solução de referência`, () => {
      // 1. Não pode vencer sozinho sem peças colocadas
      const emptySim = new Simulation(level, []);
      for (let t = 0; t < MAX_SIM_TICKS; t++) {
        emptySim.stepFixed();
        if (emptySim.goalReached) break;
      }
      expect(emptySim.goalReached).toBe(false);

      // 2. A solução tem de respeitar o inventário do nível
      const counts = new Map<PartType, number>();
      for (const part of level.referenceSolution) {
        counts.set(part.type, (counts.get(part.type) ?? 0) + 1);
      }
      for (const [type, used] of counts.entries()) {
        const limit = level.inventory[type] ?? 0;
        expect(used).toBeLessThanOrEqual(limit);
      }

      // 3. Cada peça da solução passa validatePlacement e usa ângulo múltiplo de 15°
      const placedAcc: PlacedPart[] = [];
      for (const part of level.referenceSolution) {
        const check = validatePlacement(part, placedAcc, level);
        expect(check.valid).toBe(true);
        const snapRatio = part.angle / ROTATION_SNAP_RAD;
        expect(Math.abs(snapRatio - Math.round(snapRatio))).toBeLessThan(1e-6);
        placedAcc.push(part);
      }

      // 4. A simulação com a solução atinge a vitória em <= 20 s
      const solvedSim = new Simulation(level, level.referenceSolution);
      for (let t = 1; t <= MAX_SIM_TICKS; t++) {
        solvedSim.stepFixed();
        if (solvedSim.goalReached) break;
      }
      expect(solvedSim.goalReached).toBe(true);
    });
  }

  it('Níveis 8, 28, 58 e 78 combinam múltiplas ferramentas e mantêm determinismo', () => {
    const level8 = CAMPAIGN_LEVELS[7];
    expect(new Set(level8.referenceSolution.map((p) => p.type)).size).toBeGreaterThanOrEqual(4);

    const level28 = CAMPAIGN_LEVELS[27];
    expect(new Set(level28.referenceSolution.map((p) => p.type)).size).toBeGreaterThanOrEqual(5);

    const level58 = CAMPAIGN_LEVELS[57];
    expect(new Set(level58.referenceSolution.map((p) => p.type)).size).toBeGreaterThanOrEqual(6);

    const level78 = CAMPAIGN_LEVELS[77];
    expect(new Set(level78.referenceSolution.map((p) => p.type)).size).toBeGreaterThanOrEqual(5);

    for (const targetLevel of [level8, level28, level58, level78]) {
      const run1 = new Simulation(targetLevel, targetLevel.referenceSolution);
      while (!run1.goalReached && run1.tick < MAX_SIM_TICKS) {
        run1.stepFixed();
      }
      const snap1 = run1.getDeterministicSnapshot();

      const run2 = new Simulation(targetLevel, targetLevel.referenceSolution);
      while (!run2.goalReached && run2.tick < MAX_SIM_TICKS) {
        run2.stepFixed();
      }
      const snap2 = run2.getDeterministicSnapshot();

      expect(run1.goalReached).toBe(true);
      expect(snap1.tick).toBe(snap2.tick);
      expect(snap1.hash).toBe(snap2.hash);
    }
  });
});

describe('Modo Oficina Livre — Gravidades Planetárias', () => {
  it('ordena corretamente a queda nos 4 cenários (Terra > Marte > Lua > Espaço 0 g)', () => {
    const fallByPlanet: Record<string, number> = {};

    for (const planet of PLANET_ORDER) {
      const level = createSandboxLevel(planet);
      const sim = new Simulation(level, [
        { id: 'test-ball', type: 'ball_tennis', x: 500, y: 200, angle: 0 },
      ]);
      for (let t = 0; t < 60; t++) {
        sim.stepFixed();
      }
      const ball = sim.world.instances.get('test-ball')!.primaryBody;
      fallByPlanet[planet] = ball.position.y - 200;
    }

    expect(fallByPlanet.earth).toBeGreaterThan(fallByPlanet.mars);
    expect(fallByPlanet.mars).toBeGreaterThan(fallByPlanet.moon);
    expect(fallByPlanet.moon).toBeGreaterThan(0);
    expect(fallByPlanet.space).toBeCloseTo(0, 6);
  });
});
