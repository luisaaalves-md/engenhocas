import Matter from 'matter-js';
import {
  BALLOON_BUOYANCY_FACTOR,
  CONVEYOR_ACCEL,
  CONVEYOR_SPEED,
  FAN_BASE_FORCE,
  FAN_RANGE,
  FAN_WIDTH,
  MAGNET_MIN_DIST,
  MAGNET_RADIUS,
  MAGNET_STRENGTH,
  PULLEY_DAMPING,
  PULLEY_MAX_SPEED,
  PULLEY_WHEEL_RADIUS,
  SEESAW_MAX_ANGLE,
  TRAMPOLINE_COOLDOWN_TICKS,
  TRAMPOLINE_LAUNCH_SPEED,
} from './constants';
import { MATERIALS } from './materials';
import type { ActiveForceLine, BodyPluginMeta, SimulationEvent } from './types';
import type { WorldInstance } from './world';

export interface ForceRuntimeState {
  trampolineCooldowns: Map<string, number>;
  springPulse: Map<string, number>;
  bellRingPulse: Map<string, number>;
  brokenGlassIds: Set<string>;
  crackedGlassIds: Set<string>;
  conveyorPhase: number;
  activeForceLines: ActiveForceLine[];
}

export function createForceRuntimeState(): ForceRuntimeState {
  return {
    trampolineCooldowns: new Map(),
    springPulse: new Map(),
    bellRingPulse: new Map(),
    brokenGlassIds: new Set(),
    crackedGlassIds: new Set(),
    conveyorPhase: 0,
    activeForceLines: [],
  };
}

export function applyCustomForces(
  world: WorldInstance,
  tick: number,
  state: ForceRuntimeState,
  emitEvent: (ev: SimulationEvent) => void,
): void {
  const { gravity } = world.engine;
  state.activeForceLines = [];

  // 1. Balões de hélio: impulsão ascendente proporcional à gravidade
  for (const balloon of world.balloons) {
    const fx = -balloon.mass * gravity.x * gravity.scale * BALLOON_BUOYANCY_FACTOR;
    const fy = -balloon.mass * gravity.y * gravity.scale * BALLOON_BUOYANCY_FACTOR;
    if (fx !== 0 || fy !== 0) {
      Matter.Body.applyForce(balloon, balloon.position, { x: fx, y: fy });
    }
  }

  // 2. Ventoinhas direcionais: força proporcional ao raio (independente da massa)
  for (const fan of world.fans) {
    const cos = Math.cos(fan.angle);
    const sin = Math.sin(fan.angle);
    for (const body of world.dynamicBodies) {
      const meta = body.plugin as BodyPluginMeta;
      const radius = meta.radius ?? Math.max(meta.width ?? 30, meta.height ?? 30) * 0.5;
      const dx = body.position.x - fan.x;
      const dy = body.position.y - fan.y;
      const along = dx * cos + dy * sin;
      const perp = -dx * sin + dy * cos;

      if (along >= 16 && along <= FAN_RANGE && Math.abs(perp) <= FAN_WIDTH / 2 + radius) {
        const distFactor = 1 - 0.65 * ((along - 16) / (FAN_RANGE - 16));
        const areaFactor = radius / 26;
        const mag = FAN_BASE_FORCE * distFactor * areaFactor;
        Matter.Body.applyForce(body, body.position, {
          x: cos * mag,
          y: sin * mag,
        });
      }
    }
  }

  // 3. Ímanes: atraem apenas materiais magnéticos (metal) proporcionalmente a 1/d²
  for (const magnet of world.magnets) {
    for (const body of world.dynamicBodies) {
      const meta = body.plugin as BodyPluginMeta;
      if (!MATERIALS[meta.material].magnetic) continue;

      const dx = magnet.x - body.position.x;
      const dy = magnet.y - body.position.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 4 && dist <= MAGNET_RADIUS) {
        const effectiveDist = Math.max(dist, MAGNET_MIN_DIST);
        const accel = MAGNET_STRENGTH / (effectiveDist * effectiveDist);
        const forceMag = accel * body.mass;
        const nx = dx / dist;
        const ny = dy / dist;

        Matter.Body.applyForce(body, body.position, {
          x: nx * forceMag,
          y: ny * forceMag,
        });

        state.activeForceLines.push({
          kind: 'magnet_pull',
          fromX: body.position.x,
          fromY: body.position.y,
          toX: magnet.x,
          toY: magnet.y,
          strength: Math.min(1, 1 - (dist - MAGNET_MIN_DIST) / (MAGNET_RADIUS - MAGNET_MIN_DIST)),
        });
      }
    }
  }

  // 4. Trampolins / Molas elásticas: impulso forte direcional ao contacto
  for (const tramp of world.trampolines) {
    const nx = Math.sin(tramp.angle);
    const ny = -Math.cos(tramp.angle);
    const tx = Math.cos(tramp.angle);
    const ty = Math.sin(tramp.angle);

    for (const body of world.dynamicBodies) {
      const hit = Matter.Collision.collides(body, tramp.sensor);
      if (!hit || !hit.collided) continue;

      const key = `${tramp.partId}:${body.id}`;
      const lastTick = state.trampolineCooldowns.get(key) ?? -999;
      if (tick - lastTick < TRAMPOLINE_COOLDOWN_TICKS) continue;

      const vx = body.velocity.x;
      const vy = body.velocity.y;
      const vTang = vx * tx + vy * ty;
      const massFactor = Math.min(1.15, Math.max(0.55, Math.sqrt(3.0 / Math.max(0.5, body.mass))));
      const launchSpeed = TRAMPOLINE_LAUNCH_SPEED * massFactor;

      Matter.Body.setVelocity(body, {
        x: tx * vTang * 0.85 + nx * launchSpeed,
        y: ty * vTang * 0.85 + ny * launchSpeed,
      });

      state.trampolineCooldowns.set(key, tick);
      state.springPulse.set(tramp.partId, 1.0);
      emitEvent({
        type: 'spring',
        partId: tramp.partId,
        x: tramp.x,
        y: tramp.y,
      });
    }
  }

  // 5. Tapetes rolantes: velocidade tangencial constante aos corpos em contacto
  for (const conv of world.conveyors) {
    const tx = Math.cos(conv.angle);
    const ty = Math.sin(conv.angle);
    const nx = -Math.sin(conv.angle);
    const ny = Math.cos(conv.angle);

    for (const body of world.dynamicBodies) {
      const hit = Matter.Collision.collides(body, conv.body);
      if (!hit || !hit.collided) continue;

      const vx = body.velocity.x;
      const vy = body.velocity.y;
      const vTang = vx * tx + vy * ty;
      const vNorm = vx * nx + vy * ny;
      const nextTang = vTang + (CONVEYOR_SPEED - vTang) * CONVEYOR_ACCEL;

      Matter.Body.setVelocity(body, {
        x: tx * nextTang + nx * vNorm,
        y: ty * nextTang + ny * vNorm,
      });
    }
  }

  // 6. Batente angular suave nas gangorras
  for (const seesaw of world.seesaws) {
    const { plank } = seesaw;
    if (plank.angle > SEESAW_MAX_ANGLE) {
      Matter.Body.setAngle(plank, SEESAW_MAX_ANGLE);
      if (plank.angularVelocity > 0) {
        Matter.Body.setAngularVelocity(plank, 0);
      }
    } else if (plank.angle < -SEESAW_MAX_ANGLE) {
      Matter.Body.setAngle(plank, -SEESAW_MAX_ANGLE);
      if (plank.angularVelocity < 0) {
        Matter.Body.setAngularVelocity(plank, 0);
      }
    }
  }

  // 7. Atualizar fase e decaimento visual determinístico
  state.conveyorPhase = (state.conveyorPhase + CONVEYOR_SPEED * 0.45) % 40;

  for (const [id, val] of state.springPulse.entries()) {
    const next = val - 0.08;
    if (next <= 0) state.springPulse.delete(id);
    else state.springPulse.set(id, next);
  }

  for (const [id, val] of state.bellRingPulse.entries()) {
    const next = val - 0.05;
    if (next <= 0) state.bellRingPulse.delete(id);
    else state.bellRingPulse.set(id, next);
  }
}

/** Acoplamento de corda inextensível entre os dois pratos de cada roldana. */
export function enforcePulleyConstraints(world: WorldInstance): void {
  for (const pulley of world.pulleys) {
    const yL = pulley.leftPan.position.y - pulley.basePanY;
    const yR = pulley.rightPan.position.y - pulley.basePanY;
    let d = (yL - yR) * 0.5;
    let v = ((pulley.leftPan.velocity.y - pulley.rightPan.velocity.y) * 0.5) * PULLEY_DAMPING;

    if (v > PULLEY_MAX_SPEED) v = PULLEY_MAX_SPEED;
    else if (v < -PULLEY_MAX_SPEED) v = -PULLEY_MAX_SPEED;

    if (d >= pulley.maxTravel) {
      d = pulley.maxTravel;
      if (v > 0) v = 0;
    } else if (d <= -pulley.maxTravel) {
      d = -pulley.maxTravel;
      if (v < 0) v = 0;
    }

    pulley.offset = d;
    pulley.wheelAngle = d / PULLEY_WHEEL_RADIUS;

    Matter.Body.setPosition(pulley.leftPan, { x: pulley.leftX, y: pulley.basePanY + d });
    Matter.Body.setVelocity(pulley.leftPan, { x: 0, y: v });
    Matter.Body.setAngle(pulley.leftPan, 0);
    Matter.Body.setAngularVelocity(pulley.leftPan, 0);

    Matter.Body.setPosition(pulley.rightPan, { x: pulley.rightX, y: pulley.basePanY - d });
    Matter.Body.setVelocity(pulley.rightPan, { x: 0, y: -v });
    Matter.Body.setAngle(pulley.rightPan, 0);
    Matter.Body.setAngularVelocity(pulley.rightPan, 0);
  }
}
