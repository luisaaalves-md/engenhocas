import { WORLD_HEIGHT, WORLD_MARGIN, WORLD_WIDTH } from './constants';
import { getPartDimensions, PART_CATALOG } from './parts';
import type { PlacedPart, RectZone } from './types';

interface Vec2 {
  x: number;
  y: number;
}

type ShapeProxy =
  | { kind: 'circle'; x: number; y: number; radius: number }
  | { kind: 'obb'; x: number; y: number; halfW: number; halfH: number; angle: number };

function toShapeProxy(part: PlacedPart): ShapeProxy {
  const spec = PART_CATALOG[part.type];
  const dims = getPartDimensions(part);
  if (spec.shape === 'circle' || spec.shape === 'bell') {
    return {
      kind: 'circle',
      x: part.x,
      y: part.y,
      radius: dims.radius,
    };
  }
  return {
    kind: 'obb',
    x: part.x,
    y: part.y,
    halfW: dims.width / 2,
    halfH: dims.height / 2,
    angle: part.angle,
  };
}

function getObbCorners(obb: Extract<ShapeProxy, { kind: 'obb' }>): Vec2[] {
  const cos = Math.cos(obb.angle);
  const sin = Math.sin(obb.angle);
  const dx1 = cos * obb.halfW;
  const dy1 = sin * obb.halfW;
  const dx2 = -sin * obb.halfH;
  const dy2 = cos * obb.halfH;

  return [
    { x: obb.x + dx1 + dx2, y: obb.y + dy1 + dy2 },
    { x: obb.x - dx1 + dx2, y: obb.y - dy1 + dy2 },
    { x: obb.x - dx1 - dx2, y: obb.y - dy1 - dy2 },
    { x: obb.x + dx1 - dx2, y: obb.y + dy1 - dy2 },
  ];
}

function getObbAxes(obb: Extract<ShapeProxy, { kind: 'obb' }>): [Vec2, Vec2] {
  const cos = Math.cos(obb.angle);
  const sin = Math.sin(obb.angle);
  return [
    { x: cos, y: sin },
    { x: -sin, y: cos },
  ];
}

function projectCorners(corners: Vec2[], axis: Vec2): { min: number; max: number } {
  let min = corners[0].x * axis.x + corners[0].y * axis.y;
  let max = min;
  for (let i = 1; i < corners.length; i++) {
    const p = corners[i].x * axis.x + corners[i].y * axis.y;
    if (p < min) min = p;
    if (p > max) max = p;
  }
  return { min, max };
}

function obbVsObb(
  a: Extract<ShapeProxy, { kind: 'obb' }>,
  b: Extract<ShapeProxy, { kind: 'obb' }>,
  padding = 0,
): boolean {
  const pa = padding > 0 ? { ...a, halfW: a.halfW + padding, halfH: a.halfH + padding } : a;
  const cornersA = getObbCorners(pa);
  const cornersB = getObbCorners(b);
  const axes = [...getObbAxes(pa), ...getObbAxes(b)];

  for (const axis of axes) {
    const projA = projectCorners(cornersA, axis);
    const projB = projectCorners(cornersB, axis);
    if (projA.max <= projB.min || projB.max <= projA.min) {
      return false;
    }
  }
  return true;
}

function circleVsObb(
  circle: Extract<ShapeProxy, { kind: 'circle' }>,
  obb: Extract<ShapeProxy, { kind: 'obb' }>,
  padding = 0,
): boolean {
  const dx = circle.x - obb.x;
  const dy = circle.y - obb.y;
  const cos = Math.cos(-obb.angle);
  const sin = Math.sin(-obb.angle);
  const localX = dx * cos - dy * sin;
  const localY = dx * sin + dy * cos;

  const clampedX = Math.max(-obb.halfW, Math.min(obb.halfW, localX));
  const clampedY = Math.max(-obb.halfH, Math.min(obb.halfH, localY));
  const distX = localX - clampedX;
  const distY = localY - clampedY;
  const r = circle.radius + padding;
  return distX * distX + distY * distY < r * r;
}

function shapesOverlap(a: ShapeProxy, b: ShapeProxy, padding = 0): boolean {
  if (a.kind === 'circle' && b.kind === 'circle') {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const r = a.radius + b.radius + padding;
    return dx * dx + dy * dy < r * r;
  }
  if (a.kind === 'circle' && b.kind === 'obb') {
    return circleVsObb(a, b, padding);
  }
  if (a.kind === 'obb' && b.kind === 'circle') {
    return circleVsObb(b, a, padding);
  }
  return obbVsObb(
    a as Extract<ShapeProxy, { kind: 'obb' }>,
    b as Extract<ShapeProxy, { kind: 'obb' }>,
    padding,
  );
}

export function partsOverlap(a: PlacedPart, b: PlacedPart, padding = 1): boolean {
  return shapesOverlap(toShapeProxy(a), toShapeProxy(b), padding);
}

export function partOverlapsZone(part: PlacedPart, zone: RectZone): boolean {
  const zoneProxy: ShapeProxy = {
    kind: 'obb',
    x: zone.x + zone.width / 2,
    y: zone.y + zone.height / 2,
    halfW: zone.width / 2,
    halfH: zone.height / 2,
    angle: 0,
  };
  return shapesOverlap(toShapeProxy(part), zoneProxy, 0);
}

export function partInsideWorld(part: PlacedPart): boolean {
  const proxy = toShapeProxy(part);
  if (proxy.kind === 'circle') {
    return (
      proxy.x - proxy.radius >= WORLD_MARGIN &&
      proxy.x + proxy.radius <= WORLD_WIDTH - WORLD_MARGIN &&
      proxy.y - proxy.radius >= WORLD_MARGIN &&
      proxy.y + proxy.radius <= WORLD_HEIGHT - WORLD_MARGIN
    );
  }

  const corners = getObbCorners(proxy);
  for (const c of corners) {
    if (
      c.x < WORLD_MARGIN ||
      c.x > WORLD_WIDTH - WORLD_MARGIN ||
      c.y < WORLD_MARGIN ||
      c.y > WORLD_HEIGHT - WORLD_MARGIN
    ) {
      return false;
    }
  }
  return true;
}

export function pointInPart(wx: number, wy: number, part: PlacedPart, hitMargin = 14): boolean {
  const proxy = toShapeProxy(part);
  if (proxy.kind === 'circle') {
    const dx = wx - proxy.x;
    const dy = wy - proxy.y;
    const r = proxy.radius + hitMargin;
    return dx * dx + dy * dy <= r * r;
  }

  const dx = wx - proxy.x;
  const dy = wy - proxy.y;
  const cos = Math.cos(-proxy.angle);
  const sin = Math.sin(-proxy.angle);
  const localX = dx * cos - dy * sin;
  const localY = dx * sin + dy * cos;
  return (
    Math.abs(localX) <= proxy.halfW + hitMargin &&
    Math.abs(localY) <= proxy.halfH + hitMargin
  );
}
