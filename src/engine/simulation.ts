import Matter from 'matter-js';
import {
  FIXED_DT_MS,
  GOAL_DWELL_TICKS,
  MAX_FRAME_DT_MS,
  MAX_SUBSTEPS_PER_FRAME,
  TRAIL_MAX_POINTS,
  TRAIL_SAMPLE_INTERVAL,
} from './constants';
import {
  applyCustomForces,
  createForceRuntimeState,
  type ForceRuntimeState,
} from './forces';
import type {
  BodyPluginMeta,
  BodySnapshot,
  BodyTransform,
  DeterministicSnapshot,
  LevelDefinition,
  PlacedPart,
  SimulationEvent,
  TrailPoint,
} from './types';
import { buildWorld, type WorldInstance } from './world';

function captureTransforms(world: WorldInstance): Map<number, BodyTransform> {
  const map = new Map<number, BodyTransform>();
  for (const body of world.allRenderBodies) {
    const meta = body.plugin as BodyPluginMeta;
    map.set(body.id, {
      id: body.id,
      partId: meta.partId,
      x: body.position.x,
      y: body.position.y,
      angle: body.angle,
    });
  }
  return map;
}

function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export class Simulation {
  public readonly world: WorldInstance;
  public readonly level: LevelDefinition;
  public readonly forceState: ForceRuntimeState;
  public readonly trails = new Map<number, TrailPoint[]>();
  public readonly basketDwellTicks = new Map<string, number>();
  public readonly completedBaskets = new Set<string>();

  public accumulatorMs = 0;
  public tick = 0;
  public timeScale = 1;
  public goalReached = false;
  public goalDwellTicks = 0;

  private prevTransforms: Map<number, BodyTransform>;
  private currTransforms: Map<number, BodyTransform>;
  private pendingEvents: SimulationEvent[] = [];

  constructor(level: LevelDefinition, placedParts: PlacedPart[]) {
    this.level = level;
    this.world = buildWorld(level, placedParts);
    this.forceState = createForceRuntimeState();
    this.prevTransforms = captureTransforms(this.world);
    this.currTransforms = captureTransforms(this.world);
    this.attachCollisionListener();
  }

  private attachCollisionListener(): void {
    Matter.Events.on(this.world.engine, 'collisionStart', (event) => {
      for (const pair of event.pairs) {
        const { bodyA, bodyB } = pair;
        if (bodyA.isSensor || bodyB.isSensor) continue;

        const rvx = bodyA.velocity.x - bodyB.velocity.x;
        const rvy = bodyA.velocity.y - bodyB.velocity.y;
        const speed = Math.hypot(rvx, rvy);
        if (speed < 1.35) continue;

        const metaA = bodyA.plugin as BodyPluginMeta | undefined;
        const metaB = bodyB.plugin as BodyPluginMeta | undefined;
        const matA = metaA?.material ?? 'wood';
        const matB = metaB?.material ?? 'wood';

        const cx = (bodyA.position.x + bodyB.position.x) * 0.5;
        const cy = (bodyA.position.y + bodyB.position.y) * 0.5;

        this.pendingEvents.push({
          type: 'collision',
          materialA: matA,
          materialB: matB,
          speed,
          x: cx,
          y: cy,
        });
      }
    });
  }

  public setTimeScale(scale: number): void {
    this.timeScale = scale;
  }

  public setGravity(gx: number, gy: number): void {
    this.world.engine.gravity.x = gx;
    this.world.engine.gravity.y = gy;
  }

  public consumeEvents(): SimulationEvent[] {
    if (this.pendingEvents.length === 0) return [];
    const copy = this.pendingEvents;
    this.pendingEvents = [];
    return copy;
  }

  public stepFixed(): void {
    this.prevTransforms = this.currTransforms;

    applyCustomForces(this.world, this.tick, this.forceState, (ev) => {
      this.pendingEvents.push(ev);
    });

    Matter.Engine.update(this.world.engine, FIXED_DT_MS);
    this.tick += 1;

    this.evaluateGoalState();
    this.recordTrails();
    this.currTransforms = captureTransforms(this.world);
  }

  private recordTrails(): void {
    if (this.tick % TRAIL_SAMPLE_INTERVAL !== 0) return;

    for (const body of this.world.dynamicBodies) {
      let arr = this.trails.get(body.id);
      if (!arr) {
        arr = [];
        this.trails.set(body.id, arr);
      }
      const last = arr[arr.length - 1];
      if (!last || Math.hypot(body.position.x - last.x, body.position.y - last.y) >= 4) {
        arr.push({ x: body.position.x, y: body.position.y });
        if (arr.length > TRAIL_MAX_POINTS) {
          arr.shift();
        }
      }
    }
  }

  private evaluateGoalState(): void {
    if (this.goalReached) return;

    // 1. Verificar campainhas (qualquer corpo dinâmico que toque o sensor)
    for (const bell of this.world.bellGoals) {
      for (const body of this.world.dynamicBodies) {
        const hit = Matter.Collision.collides(body, bell.sensor);
        if (hit && hit.collided) {
          this.goalReached = true;
          this.forceState.bellRingPulse.set(bell.partId, 1.0);
          this.pendingEvents.push({
            type: 'bell',
            partId: bell.partId,
            x: bell.x,
            y: bell.y,
          });
          this.pendingEvents.push({
            type: 'goal_won',
            x: bell.x,
            y: bell.y,
          });
          return;
        }
      }
    }

    // 2. Verificar cestos (cada cesto exige GOAL_DWELL_TICKS de permanência do alvo certo)
    if (this.world.goalBaskets.length === 0 || this.world.targetBodies.length === 0) {
      return;
    }

    let maxDwell = 0;
    let lastWinPos = { x: 0, y: 0 };

    for (const basket of this.world.goalBaskets) {
      if (this.completedBaskets.has(basket.partId)) {
        maxDwell = Math.max(maxDwell, GOAL_DWELL_TICKS);
        continue;
      }

      let matchedInside = false;
      for (const target of this.world.targetBodies) {
        const meta = target.plugin as BodyPluginMeta;
        if (basket.targetType && meta.partType !== basket.targetType) {
          continue;
        }
        const collision = Matter.Collision.collides(target, basket.sensor);
        if (collision && collision.collided) {
          matchedInside = true;
          break;
        }
      }

      const prevDwell = this.basketDwellTicks.get(basket.partId) ?? 0;
      const nextDwell = matchedInside ? prevDwell + 1 : 0;
      this.basketDwellTicks.set(basket.partId, nextDwell);
      maxDwell = Math.max(maxDwell, nextDwell);

      if (nextDwell >= GOAL_DWELL_TICKS) {
        this.completedBaskets.add(basket.partId);
        lastWinPos = { x: basket.x, y: basket.y };
      }
    }

    this.goalDwellTicks = maxDwell;

    const wonByBaskets = this.level.requireAllGoals
      ? this.completedBaskets.size === this.world.goalBaskets.length
      : this.completedBaskets.size > 0;

    if (wonByBaskets) {
      this.goalReached = true;
      this.pendingEvents.push({
        type: 'goal_won',
        x: lastWinPos.x,
        y: lastWinPos.y,
      });
    }
  }

  public advance(realDeltaMs: number): number {
    const clampedDt = Math.max(0, Math.min(MAX_FRAME_DT_MS, realDeltaMs));
    this.accumulatorMs += clampedDt * this.timeScale;

    let substeps = 0;
    while (this.accumulatorMs >= FIXED_DT_MS && substeps < MAX_SUBSTEPS_PER_FRAME) {
      this.stepFixed();
      this.accumulatorMs -= FIXED_DT_MS;
      substeps += 1;
    }

    if (substeps === MAX_SUBSTEPS_PER_FRAME && this.accumulatorMs >= FIXED_DT_MS) {
      this.accumulatorMs = this.accumulatorMs % FIXED_DT_MS;
    }

    return Math.min(1, Math.max(0, this.accumulatorMs / FIXED_DT_MS));
  }

  public getInterpolatedTransform(bodyId: number, alpha: number): BodyTransform | undefined {
    const curr = this.currTransforms.get(bodyId);
    if (!curr) return undefined;
    const prev = this.prevTransforms.get(bodyId);
    if (!prev || alpha >= 1) return curr;
    if (alpha <= 0) return prev;

    return {
      id: curr.id,
      partId: curr.partId,
      x: prev.x + (curr.x - prev.x) * alpha,
      y: prev.y + (curr.y - prev.y) * alpha,
      angle: prev.angle + (curr.angle - prev.angle) * alpha,
    };
  }

  public getDeterministicSnapshot(): DeterministicSnapshot {
    const bodies: BodySnapshot[] = this.world.allRenderBodies
      .slice()
      .sort((a, b) => a.id - b.id)
      .map((b) => {
        const meta = b.plugin as BodyPluginMeta;
        return {
          id: b.id,
          partId: meta.partId,
          x: b.position.x,
          y: b.position.y,
          angle: b.angle,
          vx: b.velocity.x,
          vy: b.velocity.y,
          angularVelocity: b.angularVelocity,
        };
      });

    const serialized = JSON.stringify({
      tick: this.tick,
      goalReached: this.goalReached,
      goalDwellTicks: this.goalDwellTicks,
      bodies,
    });

    return {
      tick: this.tick,
      goalReached: this.goalReached,
      goalDwellTicks: this.goalDwellTicks,
      bodies,
      hash: fnv1aHash(serialized),
    };
  }
}
