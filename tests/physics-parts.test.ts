import { describe, expect, it } from 'vitest';
import { FIXED_DT_MS, ROTATION_SNAP_RAD } from '../src/engine/constants';
import { Simulation } from '../src/engine/simulation';
import type { LevelDefinition, PlacedPart } from '../src/engine/types';

function makeEmptyLevel(overrides?: Partial<LevelDefinition>): LevelDefinition {
  return {
    id: 'test-level',
    name: 'Teste',
    objective: 'Teste unitário',
    gravity: { x: 0, y: 1 },
    fixedParts: [],
    initialDynamicParts: [],
    inventory: {},
    ...overrides,
  };
}

describe('Catálogo completo de peças físicas (Fase 2)', () => {
  it('rampa de gelo tem muito menos atrito que rampa de madeira', () => {
    const angle = ROTATION_SNAP_RAD; // 15°
    const woodLevel = makeEmptyLevel({
      fixedParts: [{ id: 'rw', type: 'ramp_wood', x: 300, y: 300, angle }],
      initialDynamicParts: [{ id: 'bw', type: 'box_wood', x: 220, y: 210, angle }],
    });
    const iceLevel = makeEmptyLevel({
      fixedParts: [{ id: 'ri', type: 'ramp_ice', x: 300, y: 300, angle }],
      initialDynamicParts: [{ id: 'bi', type: 'box_wood', x: 220, y: 210, angle }],
    });

    const simWood = new Simulation(woodLevel, []);
    const simIce = new Simulation(iceLevel, []);
    for (let i = 0; i < 90; i++) {
      simWood.stepFixed();
      simIce.stepFixed();
    }

    const boxWoodX = simWood.world.instances.get('bw')!.primaryBody.position.x;
    const boxIceX = simIce.world.instances.get('bi')!.primaryBody.position.x;
    expect(boxIceX).toBeGreaterThan(boxWoodX + 35);
  });

  it('trampolim lança a bola para cima e emite evento spring', () => {
    const level = makeEmptyLevel({
      fixedParts: [{ id: 'tramp', type: 'trampoline', x: 400, y: 500, angle: 0 }],
      initialDynamicParts: [{ id: 'ball', type: 'ball_tennis', x: 400, y: 380, angle: 0 }],
    });

    const sim = new Simulation(level, []);
    let springFired = false;
    let minYAfterBounce = 9999;

    for (let i = 0; i < 120; i++) {
      sim.stepFixed();
      for (const ev of sim.consumeEvents()) {
        if (ev.type === 'spring') springFired = true;
      }
      if (springFired) {
        const y = sim.world.instances.get('ball')!.primaryBody.position.y;
        if (y < minYAfterBounce) minYAfterBounce = y;
      }
    }

    expect(springFired).toBe(true);
    // Impulso forte deve elevar a bola acima da altura inicial (380)
    expect(minYAfterBounce).toBeLessThan(300);
  });

  it('ventoinha empurra fortemente a bola de ténis e quase não move a bola de ferro', () => {
    const tennisLevel = makeEmptyLevel({
      gravity: { x: 0, y: 0 },
      fixedParts: [{ id: 'fan1', type: 'fan', x: 200, y: 400, angle: 0 }],
      initialDynamicParts: [{ id: 'bt', type: 'ball_tennis', x: 310, y: 400, angle: 0 }],
    });
    const ironLevel = makeEmptyLevel({
      gravity: { x: 0, y: 0 },
      fixedParts: [{ id: 'fan2', type: 'fan', x: 200, y: 400, angle: 0 }],
      initialDynamicParts: [{ id: 'bi', type: 'ball_iron', x: 310, y: 400, angle: 0 }],
    });

    const simT = new Simulation(tennisLevel, []);
    const simI = new Simulation(ironLevel, []);
    for (let i = 0; i < 60; i++) {
      simT.stepFixed();
      simI.stepFixed();
    }

    const dxTennis = simT.world.instances.get('bt')!.primaryBody.position.x - 310;
    const dxIron = simI.world.instances.get('bi')!.primaryBody.position.x - 310;

    expect(dxTennis).toBeGreaterThan(120);
    expect(dxTennis).toBeGreaterThan(dxIron * 4);
  });

  it('íman atrai a bola de ferro e não afeta a bola de ténis', () => {
    const level = makeEmptyLevel({
      gravity: { x: 0, y: 0 },
      fixedParts: [{ id: 'mag', type: 'magnet', x: 500, y: 400, angle: Math.PI }],
      initialDynamicParts: [
        { id: 'bi', type: 'ball_iron', x: 320, y: 340, angle: 0 },
        { id: 'bt', type: 'ball_tennis', x: 320, y: 460, angle: 0 },
      ],
    });

    const sim = new Simulation(level, []);
    for (let i = 0; i < 70; i++) {
      sim.stepFixed();
    }

    const ironX = sim.world.instances.get('bi')!.primaryBody.position.x;
    const tennisX = sim.world.instances.get('bt')!.primaryBody.position.x;

    expect(ironX).toBeGreaterThan(360);
    expect(tennisX).toBeCloseTo(320, 4);
  });

  it('balão de hélio sobe na Terra (1g) e flutua estacionário em 0g', () => {
    const earthLevel = makeEmptyLevel({
      gravity: { x: 0, y: 1 },
      initialDynamicParts: [{ id: 'b1', type: 'balloon_helium', x: 400, y: 600, angle: 0 }],
    });
    const spaceLevel = makeEmptyLevel({
      gravity: { x: 0, y: 0 },
      initialDynamicParts: [{ id: 'b2', type: 'balloon_helium', x: 400, y: 600, angle: 0 }],
    });

    const simEarth = new Simulation(earthLevel, []);
    const simSpace = new Simulation(spaceLevel, []);
    for (let i = 0; i < 90; i++) {
      simEarth.stepFixed();
      simSpace.stepFixed();
    }

    const yEarth = simEarth.world.instances.get('b1')!.primaryBody.position.y;
    const ySpace = simSpace.world.instances.get('b2')!.primaryBody.position.y;

    expect(yEarth).toBeLessThan(480);
    expect(ySpace).toBeCloseTo(600, 4);
  });

  it('gangorra com bola de ferro catapulta a bola de ténis na outra ponta', () => {
    const level = makeEmptyLevel({
      fixedParts: [
        { id: 'floor', type: 'platform_static', x: 500, y: 650, width: 500, height: 28, angle: 0 },
      ],
      initialDynamicParts: [
        { id: 'seesaw', type: 'seesaw', x: 500, y: 580, angle: 0 },
        { id: 'tennis', type: 'ball_tennis', x: 605, y: 540, angle: 0 },
        { id: 'iron', type: 'ball_iron', x: 395, y: 310, angle: 0 },
      ],
    });

    const sim = new Simulation(level, []);
    let minTennisY = 540;
    for (let i = 0; i < 120; i++) {
      sim.stepFixed();
      const ty = sim.world.instances.get('tennis')!.primaryBody.position.y;
      if (ty < minTennisY) minTennisY = ty;
    }

    expect(minTennisY).toBeLessThan(450);
  });

  it('tapete rolante transporta caixa de madeira na sua direção', () => {
    const level = makeEmptyLevel({
      fixedParts: [{ id: 'conv', type: 'conveyor', x: 500, y: 500, angle: 0 }],
      initialDynamicParts: [{ id: 'box', type: 'box_wood', x: 420, y: 452, angle: 0 }],
    });

    const sim = new Simulation(level, []);
    for (let i = 0; i < 45; i++) {
      sim.stepFixed();
    }

    const boxX = sim.world.instances.get('box')!.primaryBody.position.x;
    expect(boxX).toBeGreaterThan(520);
  });

  it('reação em cadeia de dominós aciona a campainha e conclui o nível', () => {
    const level = makeEmptyLevel({
      fixedParts: [
        { id: 'shelf', type: 'platform_static', x: 500, y: 600, width: 420, height: 28, angle: 0 },
        { id: 'bell', type: 'goal_bell', x: 590, y: 550, angle: 0 },
      ],
      initialDynamicParts: [
        { id: 'd1', type: 'domino', x: 410, y: 540, angle: 0.25 },
        { id: 'd2', type: 'domino', x: 452, y: 544, angle: 0 },
        { id: 'd3', type: 'domino', x: 494, y: 544, angle: 0 },
        { id: 'd4', type: 'domino', x: 536, y: 544, angle: 0 },
      ],
    });

    const sim = new Simulation(level, []);
    let bellRang = false;
    for (let i = 0; i < 240; i++) {
      sim.stepFixed();
      for (const ev of sim.consumeEvents()) {
        if (ev.type === 'bell') bellRang = true;
      }
      if (sim.goalReached) break;
    }

    expect(bellRang).toBe(true);
    expect(sim.goalReached).toBe(true);
  });

  it('mantém determinismo bit a bit com todas as forças ativas (1x vs 0.25x a 90 Hz)', () => {
    const parts: PlacedPart[] = [
      { id: 'fan1', type: 'fan', x: 250, y: 420, angle: 0 },
      { id: 'mag1', type: 'magnet', x: 750, y: 420, angle: Math.PI },
      { id: 'tramp1', type: 'trampoline', x: 500, y: 780, angle: 0 },
      { id: 'conv1', type: 'conveyor', x: 920, y: 740, angle: 0 },
      { id: 'ice1', type: 'ramp_ice', x: 350, y: 600, angle: ROTATION_SNAP_RAD },
      { id: 'seesaw1', type: 'seesaw', x: 640, y: 640, angle: 0 },
      { id: 'dom1', type: 'domino', x: 900, y: 680, angle: 0.1 },
    ];
    const level = makeEmptyLevel({
      fixedParts: [{ id: 'bell', type: 'goal_bell', x: 1120, y: 700, angle: 0 }],
      initialDynamicParts: [
        { id: 'bt', type: 'ball_tennis', x: 320, y: 400, angle: 0 },
        { id: 'bi', type: 'ball_iron', x: 620, y: 380, angle: 0 },
        { id: 'bal', type: 'balloon_helium', x: 460, y: 700, angle: 0 },
      ],
    });

    const simA = new Simulation(level, parts);
    simA.setTimeScale(1.0);
    while (simA.tick < 240) {
      simA.advance(FIXED_DT_MS);
    }

    const simB = new Simulation(level, parts);
    simB.setTimeScale(0.25);
    while (simB.tick < 240) {
      simB.advance(1000 / 90);
    }

    const snapA = simA.getDeterministicSnapshot();
    const snapB = simB.getDeterministicSnapshot();
    expect(snapA.hash).toBe(snapB.hash);
    expect(snapA).toEqual(snapB);
  });

  it('plataforma de vidro resiste a queda baixa ou bola leve, mas parte com bola de ferro de grande altura', () => {
    // 1. Queda baixa (~70 px) da bola de ferro não parte o vidro
    const lowIronLevel = makeEmptyLevel({
      fixedParts: [{ id: 'g', type: 'glass_platform', x: 500, y: 500, angle: 0 }],
      initialDynamicParts: [{ id: 'bi', type: 'ball_iron', x: 500, y: 402, angle: 0 }],
    });
    const simLow = new Simulation(lowIronLevel, []);
    for (let i = 0; i < 90; i++) simLow.stepFixed();
    expect(simLow.forceState.brokenGlassIds.has('g')).toBe(false);
    expect(simLow.world.instances.get('bi')!.primaryBody.position.y).toBeLessThan(500);

    // 2. Queda alta (~300 px) da bola de ténis leve também não parte o vidro
    const highTennisLevel = makeEmptyLevel({
      fixedParts: [{ id: 'g', type: 'glass_platform', x: 500, y: 600, angle: 0 }],
      initialDynamicParts: [{ id: 'bt', type: 'ball_tennis', x: 500, y: 260, angle: 0 }],
    });
    const simTennis = new Simulation(highTennisLevel, []);
    for (let i = 0; i < 120; i++) simTennis.stepFixed();
    expect(simTennis.forceState.brokenGlassIds.has('g')).toBe(false);
    expect(simTennis.world.instances.get('bt')!.primaryBody.position.y).toBeLessThan(600);

    // 3. Queda alta (~300 px) da bola de ferro parte o vidro, emite glass_break e deixa a bola atravessar
    const highIronLevel = makeEmptyLevel({
      fixedParts: [{ id: 'g', type: 'glass_platform', x: 500, y: 600, angle: 0 }],
      initialDynamicParts: [{ id: 'bi', type: 'ball_iron', x: 500, y: 260, angle: 0 }],
    });
    const simHigh = new Simulation(highIronLevel, []);
    let breakEvents = 0;
    for (let i = 0; i < 120; i++) {
      simHigh.stepFixed();
      for (const ev of simHigh.consumeEvents()) {
        if (ev.type === 'glass_break' && ev.partId === 'g') breakEvents += 1;
      }
    }
    expect(breakEvents).toBe(1);
    expect(simHigh.forceState.brokenGlassIds.has('g')).toBe(true);
    expect(simHigh.world.instances.get('bi')!.primaryBody.position.y).toBeGreaterThan(680);
  });

  it('roldana mantém equilíbrio vazia e eleva o prato oposto quando a bola de ferro cai num lado', () => {
    // 1. Vazia mantém-se em equilíbrio
    const emptyPulleyLevel = makeEmptyLevel({
      fixedParts: [{ id: 'p', type: 'pulley', x: 600, y: 500, angle: 0 }],
    });
    const simEmpty = new Simulation(emptyPulleyLevel, []);
    for (let i = 0; i < 90; i++) simEmpty.stepFixed();
    expect(Math.abs(simEmpty.world.pulleys[0].offset)).toBeLessThan(2);

    // 2. Bola de ferro no prato esquerdo baixa o prato esquerdo e eleva a bola de ténis do prato direito
    const liftLevel = makeEmptyLevel({
      fixedParts: [{ id: 'p', type: 'pulley', x: 600, y: 560, angle: 0 }],
      initialDynamicParts: [
        { id: 'bi', type: 'ball_iron', x: 520, y: 420, angle: 0 },
        { id: 'bt', type: 'ball_tennis', x: 680, y: 550, angle: 0 },
      ],
    });
    const simLift = new Simulation(liftLevel, []);
    let minTennisY = 9999;
    for (let i = 0; i < 150; i++) {
      simLift.stepFixed();
      const ty = simLift.world.instances.get('bt')!.primaryBody.position.y;
      if (ty < minTennisY) minTennisY = ty;
    }
    const pulley = simLift.world.pulleys[0];
    expect(pulley.offset).toBeGreaterThan(40);
    expect(pulley.rightPan.position.y).toBeLessThan(pulley.leftPan.position.y - 80);
    expect(minTennisY).toBeLessThan(530);
  });
});
