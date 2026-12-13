import Matter from 'matter-js';
import {
  BOUNDARY_THICKNESS,
  PULLEY_PAN_HEIGHT,
  PULLEY_PAN_WIDTH,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from './constants';
import { MATERIALS } from './materials';
import { getPartDimensions, PART_CATALOG } from './parts';
import type { BodyPluginMeta, LevelDefinition, PartType, PlacedPart } from './types';

export interface WorldPartInstance {
  part: PlacedPart;
  bodies: Matter.Body[];
  primaryBody: Matter.Body;
}

export interface GoalBasketInstance {
  partId: string;
  sensor: Matter.Body;
  targetType?: PartType;
  x: number;
  y: number;
}

export interface FanInstance {
  partId: string;
  x: number;
  y: number;
  angle: number;
}

export interface MagnetInstance {
  partId: string;
  x: number;
  y: number;
  angle: number;
}

export interface TrampolineInstance {
  partId: string;
  x: number;
  y: number;
  angle: number;
  sensor: Matter.Body;
}

export interface ConveyorInstance {
  partId: string;
  body: Matter.Body;
  angle: number;
  width: number;
  height: number;
}

export interface SeesawInstance {
  partId: string;
  plank: Matter.Body;
  pivotX: number;
  pivotY: number;
}

export interface GlassPlatformInstance {
  partId: string;
  body: Matter.Body;
  x: number;
  y: number;
  angle: number;
  width: number;
  height: number;
}

export interface PulleyInstance {
  partId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  leftPan: Matter.Body;
  rightPan: Matter.Body;
  leftX: number;
  rightX: number;
  wheelY: number;
  basePanY: number;
  maxTravel: number;
  offset: number;
  wheelAngle: number;
}

export interface BellInstance {
  partId: string;
  x: number;
  y: number;
  sensor: Matter.Body;
}

export interface WorldInstance {
  engine: Matter.Engine;
  instances: Map<string, WorldPartInstance>;
  goalBaskets: GoalBasketInstance[];
  bellGoals: BellInstance[];
  targetBodies: Matter.Body[];
  dynamicBodies: Matter.Body[];
  balloons: Matter.Body[];
  fans: FanInstance[];
  magnets: MagnetInstance[];
  trampolines: TrampolineInstance[];
  conveyors: ConveyorInstance[];
  seesaws: SeesawInstance[];
  glassPlatforms: GlassPlatformInstance[];
  pulleys: PulleyInstance[];
  allRenderBodies: Matter.Body[];
  allBodies: Matter.Body[];
}

export function resetMatterDeterministicState(): void {
  const common = Matter.Common as unknown as {
    _nextId: number;
    _seed: number;
  };
  common._nextId = 0;
  common._seed = 0;
}

function makeBoundaryWalls(): Matter.Body[] {
  const t = BOUNDARY_THICKNESS;
  const halfT = t / 2;
  const wallOpts = {
    isStatic: true,
    friction: 0.3,
    restitution: 0.2,
    label: 'boundary',
  };

  const makeMeta = (partId: string, w: number, h: number): BodyPluginMeta => ({
    partId,
    partType: 'platform_static',
    material: 'wood',
    role: 'boundary',
    width: w,
    height: h,
  });

  return [
    Matter.Bodies.rectangle(WORLD_WIDTH / 2, -halfT, WORLD_WIDTH + t * 2, t, {
      ...wallOpts,
      plugin: makeMeta('__boundary_top', WORLD_WIDTH + t * 2, t),
    }),
    Matter.Bodies.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT + halfT, WORLD_WIDTH + t * 2, t, {
      ...wallOpts,
      plugin: makeMeta('__boundary_bottom', WORLD_WIDTH + t * 2, t),
    }),
    Matter.Bodies.rectangle(-halfT, WORLD_HEIGHT / 2, t, WORLD_HEIGHT + t * 2, {
      ...wallOpts,
      plugin: makeMeta('__boundary_left', t, WORLD_HEIGHT + t * 2),
    }),
    Matter.Bodies.rectangle(WORLD_WIDTH + halfT, WORLD_HEIGHT / 2, t, WORLD_HEIGHT + t * 2, {
      ...wallOpts,
      plugin: makeMeta('__boundary_right', t, WORLD_HEIGHT + t * 2),
    }),
  ];
}

function applyMaterialToBody(
  body: Matter.Body,
  friction: number,
  frictionStatic: number,
  restitution: number,
): void {
  // Matter.Body.setStatic(true) repõe friction=1 e restitution=0; reaplicar explicitamente.
  body.friction = friction;
  body.frictionStatic = frictionStatic;
  body.restitution = restitution;
}

function createGoalBasketBodies(part: PlacedPart): {
  bodies: Matter.Body[];
  primaryBody: Matter.Body;
  sensor: Matter.Body;
} {
  const { width, height } = getPartDimensions(part);
  const mat = MATERIALS.wood;
  const wallThickness = 14;
  const bottomThickness = 16;

  // 4 corpos estáticos independentes para evitar mistura de isSensor num corpo composto.
  const leftWall = Matter.Bodies.rectangle(
    part.x - width / 2 + wallThickness / 2,
    part.y - bottomThickness / 2 + 2,
    wallThickness,
    height - 4,
    {
      isStatic: true,
      plugin: {
        partId: part.id,
        partType: 'goal_basket',
        material: 'wood',
        role: 'wall',
        width: wallThickness,
        height: height - 4,
      } satisfies BodyPluginMeta,
    },
  );
  applyMaterialToBody(leftWall, mat.friction, mat.frictionStatic, 0.15);

  const rightWall = Matter.Bodies.rectangle(
    part.x + width / 2 - wallThickness / 2,
    part.y - bottomThickness / 2 + 2,
    wallThickness,
    height - 4,
    {
      isStatic: true,
      plugin: {
        partId: part.id,
        partType: 'goal_basket',
        material: 'wood',
        role: 'wall',
        width: wallThickness,
        height: height - 4,
      } satisfies BodyPluginMeta,
    },
  );
  applyMaterialToBody(rightWall, mat.friction, mat.frictionStatic, 0.15);

  const bottomWall = Matter.Bodies.rectangle(
    part.x,
    part.y + height / 2 - bottomThickness / 2,
    width,
    bottomThickness,
    {
      isStatic: true,
      plugin: {
        partId: part.id,
        partType: 'goal_basket',
        material: 'wood',
        role: 'main',
        width,
        height: bottomThickness,
      } satisfies BodyPluginMeta,
    },
  );
  applyMaterialToBody(bottomWall, 0.6, mat.frictionStatic, 0.1);

  const sensorWidth = width - wallThickness * 2 - 4;
  const sensorHeight = height - bottomThickness - 14;
  const sensor = Matter.Bodies.rectangle(
    part.x,
    part.y - bottomThickness / 2 + 4,
    sensorWidth,
    sensorHeight,
    {
      isStatic: true,
      isSensor: true,
      plugin: {
        partId: part.id,
        partType: 'goal_basket',
        material: 'wood',
        role: 'goal_sensor',
        width: sensorWidth,
        height: sensorHeight,
      } satisfies BodyPluginMeta,
    },
  );

  return {
    bodies: [leftWall, rightWall, bottomWall, sensor],
    primaryBody: bottomWall,
    sensor,
  };
}

function createTrampolineBodies(part: PlacedPart): {
  bodies: Matter.Body[];
  primaryBody: Matter.Body;
  sensor: Matter.Body;
} {
  const { width } = getPartDimensions(part);
  const cos = Math.cos(part.angle);
  const sin = Math.sin(part.angle);
  const mat = MATERIALS.rubber;

  // Base inferior deslocada +8 na normal local
  const baseBody = Matter.Bodies.rectangle(
    part.x - 8 * sin,
    part.y + 8 * cos,
    width,
    18,
    {
      isStatic: true,
      angle: part.angle,
      chamfer: { radius: 4 },
      plugin: {
        partId: part.id,
        partType: 'trampoline',
        material: 'rubber',
        role: 'main',
        width,
        height: 18,
      } satisfies BodyPluginMeta,
    },
  );
  applyMaterialToBody(baseBody, mat.friction, mat.frictionStatic, 0.85);

  // Sensor superior deslocado -10 na normal local
  const sensorBody = Matter.Bodies.rectangle(
    part.x + 10 * sin,
    part.y - 10 * cos,
    width - 10,
    14,
    {
      isStatic: true,
      isSensor: true,
      angle: part.angle,
      plugin: {
        partId: part.id,
        partType: 'trampoline',
        material: 'rubber',
        role: 'spring_sensor',
        width: width - 10,
        height: 14,
      } satisfies BodyPluginMeta,
    },
  );

  return {
    bodies: [baseBody, sensorBody],
    primaryBody: baseBody,
    sensor: sensorBody,
  };
}

function createBellBodies(part: PlacedPart): {
  bodies: Matter.Body[];
  primaryBody: Matter.Body;
  sensor: Matter.Body;
} {
  const { radius } = getPartDimensions(part);
  const mat = MATERIALS.metal;

  const core = Matter.Bodies.circle(part.x, part.y, radius, {
    isStatic: true,
    plugin: {
      partId: part.id,
      partType: 'goal_bell',
      material: 'metal',
      role: 'main',
      radius,
    } satisfies BodyPluginMeta,
  });
  applyMaterialToBody(core, mat.friction, mat.frictionStatic, 0.45);

  const sensor = Matter.Bodies.circle(part.x, part.y, radius + 5, {
    isStatic: true,
    isSensor: true,
    plugin: {
      partId: part.id,
      partType: 'goal_bell',
      material: 'metal',
      role: 'bell_sensor',
      radius: radius + 5,
    } satisfies BodyPluginMeta,
  });

  return {
    bodies: [core, sensor],
    primaryBody: core,
    sensor,
  };
}

function createPartBodies(
  part: PlacedPart,
  isTargetBall: boolean,
): {
  bodies: Matter.Body[];
  primaryBody: Matter.Body;
  constraints?: Matter.Constraint[];
  goalSensor?: Matter.Body;
  springSensor?: Matter.Body;
  bellSensor?: Matter.Body;
} {
  const spec = PART_CATALOG[part.type];
  const mat = MATERIALS[spec.material];
  const dims = getPartDimensions(part);

  if (part.type === 'goal_basket') {
    const res = createGoalBasketBodies(part);
    return { bodies: res.bodies, primaryBody: res.primaryBody, goalSensor: res.sensor };
  }

  if (part.type === 'trampoline') {
    const res = createTrampolineBodies(part);
    return { bodies: res.bodies, primaryBody: res.primaryBody, springSensor: res.sensor };
  }

  if (part.type === 'goal_bell') {
    const res = createBellBodies(part);
    return { bodies: res.bodies, primaryBody: res.primaryBody, bellSensor: res.sensor };
  }

  if (part.type === 'seesaw') {
    const plank = Matter.Bodies.rectangle(part.x, part.y, dims.width, dims.height, {
      isStatic: false,
      angle: part.angle,
      friction: 0.5,
      frictionStatic: 0.65,
      frictionAir: 0.012,
      restitution: 0.15,
      density: 0.0018,
      chamfer: { radius: 4 },
      plugin: {
        partId: part.id,
        partType: 'seesaw',
        material: 'wood',
        role: 'main',
        isSeesaw: true,
        width: dims.width,
        height: dims.height,
      } satisfies BodyPluginMeta,
    });
    const constraint = Matter.Constraint.create({
      pointA: { x: part.x, y: part.y },
      bodyB: plank,
      pointB: { x: 0, y: 0 },
      stiffness: 1,
      length: 0,
    });
    return { bodies: [plank], primaryBody: plank, constraints: [constraint] };
  }

  if (part.type === 'pulley') {
    const halfSpan = Math.max(44, (dims.width - PULLEY_PAN_WIDTH) / 2);
    const leftX = part.x - halfSpan;
    const rightX = part.x + halfSpan;
    const basePanY = part.y + 24;
    const panOpts: Matter.IChamferableBodyDefinition = {
      isStatic: false,
      inertia: Infinity,
      inverseInertia: 0,
      friction: 0.48,
      frictionStatic: 0.6,
      frictionAir: 0.015,
      restitution: 0.08,
      density: 0.0025,
      chamfer: { radius: 3 },
      slop: 0.01,
    };

    const leftPan = Matter.Bodies.rectangle(
      leftX,
      basePanY,
      PULLEY_PAN_WIDTH,
      PULLEY_PAN_HEIGHT,
      {
        ...panOpts,
        plugin: {
          partId: part.id,
          partType: 'pulley',
          material: 'wood',
          role: 'pulley_pan_left',
          width: PULLEY_PAN_WIDTH,
          height: PULLEY_PAN_HEIGHT,
        } satisfies BodyPluginMeta,
      },
    );

    const rightPan = Matter.Bodies.rectangle(
      rightX,
      basePanY,
      PULLEY_PAN_WIDTH,
      PULLEY_PAN_HEIGHT,
      {
        ...panOpts,
        plugin: {
          partId: part.id,
          partType: 'pulley',
          material: 'wood',
          role: 'pulley_pan_right',
          width: PULLEY_PAN_WIDTH,
          height: PULLEY_PAN_HEIGHT,
        } satisfies BodyPluginMeta,
      },
    );

    return { bodies: [leftPan, rightPan], primaryBody: leftPan };
  }

  const isBalloon = part.type === 'balloon_helium';
  const isIron = part.type === 'ball_iron';
  const isDomino = part.type === 'domino';
  const isConveyor = part.type === 'conveyor';

  const commonOpts: Matter.IBodyDefinition = {
    isStatic: spec.isStatic,
    angle: part.angle,
    friction: isConveyor ? 0.6 : isDomino ? 0.42 : mat.friction,
    frictionStatic: isDomino ? 0.55 : mat.frictionStatic,
    frictionAir: isBalloon ? 0.032 : mat.frictionAir,
    restitution: isBalloon ? 0.45 : isIron ? 0.18 : isDomino ? 0.12 : isConveyor ? 0.08 : mat.restitution,
    density: isBalloon ? 0.00055 : mat.density,
    slop: 0.01,
  };

  if (spec.shape === 'circle') {
    const body = Matter.Bodies.circle(part.x, part.y, dims.radius, {
      ...commonOpts,
      plugin: {
        partId: part.id,
        partType: part.type,
        material: spec.material,
        role: 'main',
        isTarget: isTargetBall,
        radius: dims.radius,
      } satisfies BodyPluginMeta,
    });
    return { bodies: [body], primaryBody: body };
  }

  const chamferRadius =
    part.type === 'ramp_wood' || part.type === 'ramp_ice' || part.type === 'platform_static'
      ? 4
      : part.type === 'glass_platform' || isDomino
        ? 2
        : 4;

  const body = Matter.Bodies.rectangle(part.x, part.y, dims.width, dims.height, {
    ...commonOpts,
    chamfer: { radius: chamferRadius },
    plugin: {
      partId: part.id,
      partType: part.type,
      material: spec.material,
      role: 'main',
      isTarget: isTargetBall,
      width: dims.width,
      height: dims.height,
    } satisfies BodyPluginMeta,
  });

  if (spec.isStatic) {
    applyMaterialToBody(
      body,
      commonOpts.friction ?? mat.friction,
      commonOpts.frictionStatic ?? mat.frictionStatic,
      commonOpts.restitution ?? mat.restitution,
    );
  }

  return { bodies: [body], primaryBody: body };
}

function isBasketEligibleTarget(part: PlacedPart): boolean {
  return (
    part.type === 'ball_tennis' ||
    part.type === 'ball_iron' ||
    part.type === 'box_wood'
  );
}

export function buildWorld(level: LevelDefinition, placedParts: PlacedPart[]): WorldInstance {
  resetMatterDeterministicState();

  const engine = Matter.Engine.create({
    positionIterations: 8,
    velocityIterations: 6,
    constraintIterations: 4,
  });
  engine.gravity.x = level.gravity.x;
  engine.gravity.y = level.gravity.y;
  engine.gravity.scale = 0.001;

  const instances = new Map<string, WorldPartInstance>();
  const goalBaskets: GoalBasketInstance[] = [];
  const bellGoals: BellInstance[] = [];
  const targetBodies: Matter.Body[] = [];
  const dynamicBodies: Matter.Body[] = [];
  const balloons: Matter.Body[] = [];
  const fans: FanInstance[] = [];
  const magnets: MagnetInstance[] = [];
  const trampolines: TrampolineInstance[] = [];
  const conveyors: ConveyorInstance[] = [];
  const seesaws: SeesawInstance[] = [];
  const glassPlatforms: GlassPlatformInstance[] = [];
  const pulleys: PulleyInstance[] = [];
  const allRenderBodies: Matter.Body[] = [];
  const allBodies: Matter.Body[] = [];

  const boundaries = makeBoundaryWalls();
  Matter.Composite.add(engine.world, boundaries);
  allBodies.push(...boundaries);

  const orderedEntries: Array<{ part: PlacedPart; isTarget: boolean }> = [
    ...level.fixedParts.map((part) => ({ part, isTarget: false })),
    ...level.initialDynamicParts.map((part) => ({
      part,
      isTarget: isBasketEligibleTarget(part),
    })),
    ...placedParts.map((part) => ({
      part,
      isTarget: isBasketEligibleTarget(part),
    })),
  ];

  for (const entry of orderedEntries) {
    const created = createPartBodies(entry.part, entry.isTarget);
    Matter.Composite.add(engine.world, created.bodies);
    if (created.constraints) {
      Matter.Composite.add(engine.world, created.constraints);
    }

    instances.set(entry.part.id, {
      part: entry.part,
      bodies: created.bodies,
      primaryBody: created.primaryBody,
    });

    if (created.goalSensor) {
      goalBaskets.push({
        partId: entry.part.id,
        sensor: created.goalSensor,
        targetType: entry.part.targetType,
        x: entry.part.x,
        y: entry.part.y,
      });
    }
    if (created.bellSensor) {
      bellGoals.push({
        partId: entry.part.id,
        x: entry.part.x,
        y: entry.part.y,
        sensor: created.bellSensor,
      });
    }
    if (created.springSensor) {
      trampolines.push({
        partId: entry.part.id,
        x: entry.part.x,
        y: entry.part.y,
        angle: entry.part.angle,
        sensor: created.springSensor,
      });
    }
    if (entry.part.type === 'fan') {
      fans.push({
        partId: entry.part.id,
        x: entry.part.x,
        y: entry.part.y,
        angle: entry.part.angle,
      });
    }
    if (entry.part.type === 'magnet') {
      magnets.push({
        partId: entry.part.id,
        x: entry.part.x,
        y: entry.part.y,
        angle: entry.part.angle,
      });
    }
    if (entry.part.type === 'conveyor') {
      const dims = getPartDimensions(entry.part);
      conveyors.push({
        partId: entry.part.id,
        body: created.primaryBody,
        angle: entry.part.angle,
        width: dims.width,
        height: dims.height,
      });
    }
    if (entry.part.type === 'seesaw') {
      seesaws.push({
        partId: entry.part.id,
        plank: created.primaryBody,
        pivotX: entry.part.x,
        pivotY: entry.part.y,
      });
    }
    if (entry.part.type === 'glass_platform') {
      const dims = getPartDimensions(entry.part);
      glassPlatforms.push({
        partId: entry.part.id,
        body: created.primaryBody,
        x: entry.part.x,
        y: entry.part.y,
        angle: entry.part.angle,
        width: dims.width,
        height: dims.height,
      });
    }
    if (entry.part.type === 'pulley') {
      const dims = getPartDimensions(entry.part);
      const halfSpan = Math.max(44, (dims.width - PULLEY_PAN_WIDTH) / 2);
      pulleys.push({
        partId: entry.part.id,
        x: entry.part.x,
        y: entry.part.y,
        width: dims.width,
        height: dims.height,
        leftPan: created.bodies[0],
        rightPan: created.bodies[1],
        leftX: entry.part.x - halfSpan,
        rightX: entry.part.x + halfSpan,
        wheelY: entry.part.y - dims.height / 2 + 24,
        basePanY: entry.part.y + 24,
        maxTravel: Math.max(36, dims.height / 2 - 44),
        offset: 0,
        wheelAngle: 0,
      });
    }
    if (entry.part.type === 'balloon_helium') {
      balloons.push(created.primaryBody);
    }

    if (entry.isTarget) {
      targetBodies.push(created.primaryBody);
    }

    const spec = PART_CATALOG[entry.part.type];
    if (!spec.isStatic && entry.part.type !== 'seesaw' && entry.part.type !== 'pulley') {
      dynamicBodies.push(created.primaryBody);
    }

    allBodies.push(...created.bodies);
    for (const b of created.bodies) {
      const meta = b.plugin as BodyPluginMeta | undefined;
      if (meta && meta.role !== 'boundary') {
        allRenderBodies.push(b);
      }
    }
  }

  return {
    engine,
    instances,
    goalBaskets,
    bellGoals,
    targetBodies,
    dynamicBodies,
    balloons,
    fans,
    magnets,
    trampolines,
    conveyors,
    seesaws,
    glassPlatforms,
    pulleys,
    allRenderBodies,
    allBodies,
  };
}
