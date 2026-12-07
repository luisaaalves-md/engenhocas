import {
  ROTATION_HANDLE_RADIUS,
  ROTATION_RING_RADIUS,
  ROTATION_SNAP_RAD,
} from '../engine/constants';
import { getPartDimensions, PART_CATALOG } from '../engine/parts';
import type { PlacedPart } from '../engine/types';
import { drawPart } from './drawParts';
import type { RenderAssets } from './textures';

export function drawGhostPreview(
  ctx: CanvasRenderingContext2D,
  part: PlacedPart,
  valid: boolean,
  assets: RenderAssets,
): void {
  drawPart(ctx, part, part.x, part.y, part.angle, assets, { alpha: 0.62 });

  const dims = getPartDimensions(part);
  const spec = PART_CATALOG[part.type];

  ctx.save();
  ctx.translate(part.x, part.y);
  ctx.rotate(part.angle);
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = valid ? '#10B981' : '#EF4444';
  ctx.fillStyle = valid ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.2)';

  if (spec.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, dims.radius + 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(-dims.width / 2 - 5, -dims.height / 2 - 5, dims.width + 10, dims.height + 10, 8);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawHoverHighlight(ctx: CanvasRenderingContext2D, part: PlacedPart): void {
  const dims = getPartDimensions(part);
  const spec = PART_CATALOG[part.type];

  ctx.save();
  ctx.translate(part.x, part.y);
  ctx.rotate(part.angle);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';

  if (spec.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, dims.radius + 7, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(-dims.width / 2 - 6, -dims.height / 2 - 6, dims.width + 12, dims.height + 12, 8);
    ctx.stroke();
  }
  ctx.restore();
}

export function getRotationHandlePosition(part: PlacedPart): { x: number; y: number } {
  return {
    x: part.x + Math.cos(part.angle) * ROTATION_RING_RADIUS,
    y: part.y + Math.sin(part.angle) * ROTATION_RING_RADIUS,
  };
}

export function drawSelectionAndRotationRing(
  ctx: CanvasRenderingContext2D,
  part: PlacedPart,
  isRotating: boolean,
): void {
  const spec = PART_CATALOG[part.type];
  const dims = getPartDimensions(part);

  // Halo ao redor da peça selecionada
  ctx.save();
  ctx.translate(part.x, part.y);
  ctx.rotate(part.angle);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#2563EB';
  ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
  if (spec.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, dims.radius + 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.roundRect(-dims.width / 2 - 6, -dims.height / 2 - 6, dims.width + 12, dims.height + 12, 8);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  if (!spec.rotatable) {
    return;
  }

  // Anel externo de rotação com marcações de 15 em 15 graus
  ctx.save();
  ctx.translate(part.x, part.y);

  ctx.beginPath();
  ctx.arc(0, 0, ROTATION_RING_RADIUS, 0, Math.PI * 2);
  ctx.strokeStyle = isRotating ? 'rgba(37, 99, 235, 0.65)' : 'rgba(37, 99, 235, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Marcas de encaixe (24 marcas de 15°)
  for (let i = 0; i < 24; i++) {
    const tickAngle = i * ROTATION_SNAP_RAD;
    const isMajor = i % 3 === 0; // 45°
    const inner = ROTATION_RING_RADIUS - (isMajor ? 9 : 5);
    const outer = ROTATION_RING_RADIUS + (isMajor ? 9 : 5);
    ctx.beginPath();
    ctx.moveTo(Math.cos(tickAngle) * inner, Math.sin(tickAngle) * inner);
    ctx.lineTo(Math.cos(tickAngle) * outer, Math.sin(tickAngle) * outer);
    ctx.strokeStyle = isMajor ? 'rgba(37, 99, 235, 0.65)' : 'rgba(37, 99, 235, 0.32)';
    ctx.lineWidth = isMajor ? 2 : 1.3;
    ctx.stroke();
  }

  // Raio conector do centro à pega
  const hx = Math.cos(part.angle) * ROTATION_RING_RADIUS;
  const hy = Math.sin(part.angle) * ROTATION_RING_RADIUS;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(hx, hy);
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Pega circular tátil grande para agarrar/rodar
  ctx.beginPath();
  ctx.arc(hx, hy, ROTATION_HANDLE_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = isRotating ? '#1D4ED8' : '#2563EB';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  // Ícone simples de seta curva dentro da pega
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(hx, hy, 9, -Math.PI * 0.75, Math.PI * 0.55);
  ctx.stroke();

  // Etiqueta de ângulo em graus
  const rawDeg = Math.round((part.angle * 180) / Math.PI);
  const normDeg = ((rawDeg % 360) + 360) % 360;
  const displayDeg = normDeg > 180 ? normDeg - 360 : normDeg;
  const label = `${displayDeg}°`;

  ctx.font = '700 16px Inter, system-ui, sans-serif';
  const textW = ctx.measureText(label).width;
  const pillW = Math.max(48, textW + 18);
  const pillX = -pillW / 2;
  const pillY = -ROTATION_RING_RADIUS - 36;

  ctx.fillStyle = '#1E3A8A';
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, 28, 14);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, pillY + 14.5);

  ctx.restore();
}
