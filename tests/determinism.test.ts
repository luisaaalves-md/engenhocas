import { describe, expect, it } from 'vitest';
import { FIXED_DT_MS, ROTATION_SNAP_RAD } from '../src/engine/constants';
import { Simulation } from '../src/engine/simulation';
import type { PlacedPart } from '../src/engine/types';
import { validatePlacement } from '../src/engine/validation';
import { DEMO_PHASE1, DEMO_PHASE1_SOLUTION } from '../src/levels/demoPhase1';

describe('Motor de física determinístico — Engenhocas (Fase 1)', () => {
  it('produz exatamente o mesmo resultado entre duas corridas independentes (Reset -> Testar)', () => {
    const run1 = new Simulation(DEMO_PHASE1, DEMO_PHASE1_SOLUTION);
    for (let i = 0; i < 360; i++) {
      run1.stepFixed();
    }
    const snap1 = run1.getDeterministicSnapshot();

    const run2 = new Simulation(DEMO_PHASE1, DEMO_PHASE1_SOLUTION);
    for (let i = 0; i < 360; i++) {
      run2.stepFixed();
    }
    const snap2 = run2.getDeterministicSnapshot();

    expect(snap1.hash).toBe(snap2.hash);
    expect(snap1).toEqual(snap2);
  });

  it('é independente da taxa de atualização do ecrã (60 Hz 1x vs 90 Hz 0.25x)', () => {
    const simFast = new Simulation(DEMO_PHASE1, DEMO_PHASE1_SOLUTION);
    simFast.setTimeScale(1.0);
    while (simFast.tick < 180) {
      simFast.advance(FIXED_DT_MS);
    }

    const simSlow = new Simulation(DEMO_PHASE1, DEMO_PHASE1_SOLUTION);
    simSlow.setTimeScale(0.25);
    while (simSlow.tick < 180) {
      simSlow.advance(1000 / 90);
    }

    expect(simFast.tick).toBe(180);
    expect(simSlow.tick).toBe(180);
    expect(simFast.getDeterministicSnapshot()).toEqual(simSlow.getDeterministicSnapshot());
  });

  it('bancada da Fase 1 falha sem peças e é resolvida pela solução de referência', () => {
    const emptySim = new Simulation(DEMO_PHASE1, []);
    for (let i = 0; i < 600; i++) {
      emptySim.stepFixed();
    }
    expect(emptySim.goalReached).toBe(false);

    // Confirmar que as peças da solução são válidas e respeitam o inventário
    const acc: PlacedPart[] = [];
    for (const part of DEMO_PHASE1_SOLUTION) {
      const check = validatePlacement(part, acc, DEMO_PHASE1);
      expect(check.valid).toBe(true);
      acc.push(part);
    }

    const solvedSim = new Simulation(DEMO_PHASE1, DEMO_PHASE1_SOLUTION);
    for (let i = 0; i < 600; i++) {
      solvedSim.stepFixed();
      if (solvedSim.goalReached) break;
    }
    expect(solvedSim.goalReached).toBe(true);
  });

  it('rejeita peças fora das margens ou sobrepostas e aceita posições livres', () => {
    const outOfBounds: PlacedPart = {
      id: 'bad-oob',
      type: 'ramp_wood',
      x: 40,
      y: 500,
      angle: 0,
    };
    expect(validatePlacement(outOfBounds, [], DEMO_PHASE1)).toEqual({
      valid: false,
      reason: 'out_of_bounds',
    });

    const overlappingShelf: PlacedPart = {
      id: 'bad-overlap',
      type: 'box_wood',
      x: 230,
      y: 260,
      angle: 0,
    };
    expect(validatePlacement(overlappingShelf, [], DEMO_PHASE1)).toEqual({
      valid: false,
      reason: 'overlap',
    });

    const freePart: PlacedPart = {
      id: 'good-part',
      type: 'ramp_wood',
      x: 700,
      y: 450,
      angle: ROTATION_SNAP_RAD,
    };
    expect(validatePlacement(freePart, [], DEMO_PHASE1)).toEqual({ valid: true });
  });
});
