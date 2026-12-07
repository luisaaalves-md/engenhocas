import { WORLD_HEIGHT, WORLD_WIDTH } from '../engine/constants';
import type { PlanetId } from '../engine/gravity';
import type { MaterialId } from '../engine/types';

export interface RenderAssets {
  backgroundsByPlanet: Partial<Record<PlanetId, HTMLCanvasElement>>;
  patterns: Partial<Record<MaterialId, CanvasPattern | null>>;
}

function createOffscreenCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function buildPlanetBackgroundCanvas(planet: PlanetId): HTMLCanvasElement {
  const canvas = createOffscreenCanvas(WORLD_WIDTH, WORLD_HEIGHT);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const isSpace = planet === 'space';

  const bgGrad = ctx.createLinearGradient(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  if (planet === 'mars') {
    bgGrad.addColorStop(0, '#FCF2EA');
    bgGrad.addColorStop(0.55, '#F6E4D4');
    bgGrad.addColorStop(1, '#EED4BE');
  } else if (planet === 'moon') {
    bgGrad.addColorStop(0, '#F3F6FA');
    bgGrad.addColorStop(0.55, '#E9EEF5');
    bgGrad.addColorStop(1, '#DCE3EE');
  } else if (planet === 'space') {
    bgGrad.addColorStop(0, '#131C2E');
    bgGrad.addColorStop(0.55, '#19243A');
    bgGrad.addColorStop(1, '#1E293B');
  } else {
    bgGrad.addColorStop(0, '#FAF6EE');
    bgGrad.addColorStop(0.55, '#F5EFE3');
    bgGrad.addColorStop(1, '#EDE5D5');
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  // Estrelas discretas e determinísticas no fundo Espaço
  if (isSpace) {
    let seed = 918273;
    for (let i = 0; i < 85; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const sx = 30 + ((seed % 1540));
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const sy = 30 + ((seed % 940));
      const sr = (i % 4 === 0 ? 1.8 : 1.1);
      ctx.fillStyle = i % 5 === 0 ? 'rgba(186, 230, 253, 0.55)' : 'rgba(248, 250, 252, 0.42)';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const glow = ctx.createRadialGradient(220, 140, 40, 260, 180, 1250);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  }

  // Grelha secundária (40 u)
  ctx.lineWidth = 1;
  ctx.strokeStyle = isSpace
    ? 'rgba(148, 163, 184, 0.10)'
    : planet === 'mars'
      ? 'rgba(154, 92, 62, 0.10)'
      : planet === 'moon'
        ? 'rgba(100, 116, 139, 0.11)'
        : 'rgba(138, 125, 102, 0.11)';
  ctx.beginPath();
  for (let x = 40; x < WORLD_WIDTH; x += 40) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, WORLD_HEIGHT);
  }
  for (let y = 40; y < WORLD_HEIGHT; y += 40) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(WORLD_WIDTH, y + 0.5);
  }
  ctx.stroke();

  // Grelha principal (200 u)
  ctx.strokeStyle = isSpace
    ? 'rgba(148, 163, 184, 0.20)'
    : planet === 'mars'
      ? 'rgba(154, 92, 62, 0.18)'
      : planet === 'moon'
        ? 'rgba(100, 116, 139, 0.20)'
        : 'rgba(122, 108, 86, 0.20)';
  ctx.beginPath();
  for (let x = 200; x < WORLD_WIDTH; x += 200) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, WORLD_HEIGHT);
  }
  for (let y = 200; y < WORLD_HEIGHT; y += 200) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(WORLD_WIDTH, y + 0.5);
  }
  ctx.stroke();

  // Marcas de cruz discretas nas interseções principais
  ctx.strokeStyle = isSpace ? 'rgba(186, 230, 253, 0.24)' : 'rgba(110, 96, 74, 0.26)';
  ctx.lineWidth = 1.25;
  for (let x = 200; x < WORLD_WIDTH; x += 200) {
    for (let y = 200; y < WORLD_HEIGHT; y += 200) {
      ctx.beginPath();
      ctx.moveTo(x - 5, y + 0.5);
      ctx.lineTo(x + 6, y + 0.5);
      ctx.moveTo(x + 0.5, y - 5);
      ctx.lineTo(x + 0.5, y + 6);
      ctx.stroke();
    }
  }

  // Moldura interior da bancada
  ctx.strokeStyle = isSpace ? 'rgba(148, 163, 184, 0.30)' : 'rgba(105, 92, 72, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, WORLD_WIDTH - 20, WORLD_HEIGHT - 20);

  return canvas;
}

function buildWoodTile(): HTMLCanvasElement {
  const tile = createOffscreenCanvas(128, 64);
  const ctx = tile.getContext('2d');
  if (!ctx) return tile;

  ctx.fillStyle = '#D79E61';
  ctx.fillRect(0, 0, 128, 64);

  for (let y = 4; y < 64; y += 7) {
    ctx.strokeStyle = y % 14 === 4 ? 'rgba(130, 74, 28, 0.22)' : 'rgba(255, 224, 180, 0.22)';
    ctx.lineWidth = y % 14 === 4 ? 1.8 : 1.1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(32, y - 2.2, 96, y + 2.2, 128, y);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(124, 68, 24, 0.16)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(84, 34, 12, 4.5, 0.05, 0, Math.PI * 2);
  ctx.stroke();

  return tile;
}

function buildRubberTile(): HTMLCanvasElement {
  const tile = createOffscreenCanvas(32, 32);
  const ctx = tile.getContext('2d');
  if (!ctx) return tile;

  ctx.fillStyle = '#E8613C';
  ctx.fillRect(0, 0, 32, 32);

  ctx.strokeStyle = 'rgba(145, 38, 18, 0.25)';
  ctx.lineWidth = 2;
  for (let i = -32; i < 64; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 32, 32);
    ctx.stroke();
  }
  return tile;
}

function buildIceTile(): HTMLCanvasElement {
  const tile = createOffscreenCanvas(64, 64);
  const ctx = tile.getContext('2d');
  if (!ctx) return tile;

  ctx.fillStyle = 'rgba(154, 222, 247, 0.85)';
  ctx.fillRect(0, 0, 64, 64);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-10, 44);
  ctx.lineTo(44, -10);
  ctx.moveTo(16, 74);
  ctx.lineTo(74, 16);
  ctx.stroke();
  return tile;
}

function buildMetalTile(): HTMLCanvasElement {
  const tile = createOffscreenCanvas(64, 64);
  const ctx = tile.getContext('2d');
  if (!ctx) return tile;

  const grad = ctx.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0, '#A3AEB8');
  grad.addColorStop(0.5, '#C4CDD5');
  grad.addColorStop(1, '#8D98A3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.lineWidth = 1;
  for (let y = 3; y < 64; y += 5) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(64, y);
    ctx.stroke();
  }
  return tile;
}

let cachedAssets: RenderAssets | null = null;

export function getRenderAssets(ctx: CanvasRenderingContext2D): RenderAssets {
  if (!cachedAssets) {
    cachedAssets = {
      backgroundsByPlanet: {},
      patterns: {
        wood: ctx.createPattern(buildWoodTile(), 'repeat'),
        rubber: ctx.createPattern(buildRubberTile(), 'repeat'),
        ice: ctx.createPattern(buildIceTile(), 'repeat'),
        metal: ctx.createPattern(buildMetalTile(), 'repeat'),
      },
    };
  }
  return cachedAssets;
}

export function getBackgroundForPlanet(assets: RenderAssets, planet: PlanetId): HTMLCanvasElement {
  let bg = assets.backgroundsByPlanet[planet];
  if (!bg) {
    bg = buildPlanetBackgroundCanvas(planet);
    assets.backgroundsByPlanet[planet] = bg;
  }
  return bg;
}
