import { WORLD_HEIGHT, WORLD_WIDTH } from '../engine/constants';

export interface StageViewport {
  cssWidth: number;
  cssHeight: number;
  scale: number;
  offsetX: number;
  offsetY: number;
}

export function computeViewport(cssWidth: number, cssHeight: number): StageViewport {
  const safeW = Math.max(1, cssWidth);
  const safeH = Math.max(1, cssHeight);
  const pad = 16;
  const availW = Math.max(1, safeW - pad * 2);
  const availH = Math.max(1, safeH - pad * 2);

  const scale = Math.min(availW / WORLD_WIDTH, availH / WORLD_HEIGHT);
  const drawnW = WORLD_WIDTH * scale;
  const drawnH = WORLD_HEIGHT * scale;

  return {
    cssWidth: safeW,
    cssHeight: safeH,
    scale,
    offsetX: (safeW - drawnW) / 2,
    offsetY: (safeH - drawnH) / 2,
  };
}

export function screenToWorld(
  clientX: number,
  clientY: number,
  canvasRect: DOMRect,
  viewport: StageViewport,
): { x: number; y: number } {
  const localX = clientX - canvasRect.left;
  const localY = clientY - canvasRect.top;
  return {
    x: (localX - viewport.offsetX) / viewport.scale,
    y: (localY - viewport.offsetY) / viewport.scale,
  };
}

export function worldToScreen(
  wx: number,
  wy: number,
  viewport: StageViewport,
): { x: number; y: number } {
  return {
    x: viewport.offsetX + wx * viewport.scale,
    y: viewport.offsetY + wy * viewport.scale,
  };
}
