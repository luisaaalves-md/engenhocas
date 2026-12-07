import { describe, expect, it } from 'vitest';
import { PLANET_ORDER } from '../src/engine/gravity';
import { Simulation } from '../src/engine/simulation';
import type { PartType, PlacedPart } from '../src/engine/types';
import { validatePlacement } from '../src/engine/validation';
import { CAMPAIGN_LEVELS } from '../src/levels/campaign';
import { createSandboxLevel } from '../src/levels/sandbox';

const MAX_SIM_TICKS = 1200; // 20 segundos a 60 Hz

describe('Campanha — Verificação headless dos 8 níveis', () => {
  it('contém exatamente 8 níveis numerados de 1 a 8 com cartão científico', () => {
    expect(CAMPAIGN_LEVELS).toHaveLength(8);
    CAMPAIGN_LEVELS.forEach((lvl, idx) => {
      expect(lvl.number).toBe(idx + 1);
      expect(lvl.winExplanation.length).toBeGreaterThan(20);
    });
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

      // 3. Cada peça da solução passa validatePlacement
      const placedAcc: PlacedPart[] = [];
      for (const part of level.referenceSolution) {
        const check = validatePlacement(part, placedAcc, level);
        expect(check.valid).toBe(true);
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

  it('Nível 8 combina pelo menos 4 ferramentas/princípios diferentes e mantém determinismo', () => {
    const level8 = CAMPAIGN_LEVELS[7];
    const distinctTypes = new Set(level8.referenceSolution.map((p) => p.type));
    expect(distinctTypes.size).toBeGreaterThanOrEqual(4);

    const run1 = new Simulation(level8, level8.referenceSolution);
    while (!run1.goalReached && run1.tick < MAX_SIM_TICKS) {
      run1.stepFixed();
    }
    const snap1 = run1.getDeterministicSnapshot();

    const run2 = new Simulation(level8, level8.referenceSolution);
    while (!run2.goalReached && run2.tick < MAX_SIM_TICKS) {
      run2.stepFixed();
    }
    const snap2 = run2.getDeterministicSnapshot();

    expect(run1.goalReached).toBe(true);
    expect(snap1.tick).toBe(snap2.tick);
    expect(snap1.hash).toBe(snap2.hash);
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
