import {
  GOAL_DWELL_TICKS,
  PULLEY_PAN_HEIGHT,
  PULLEY_PAN_WIDTH,
  PULLEY_WHEEL_RADIUS,
} from '../engine/constants';
import { getPartDimensions } from '../engine/parts';
import type { PlacedPart } from '../engine/types';
import type { RenderAssets } from './textures';

export interface PartDrawOptions {
  goalDwellTicks?: number;
  goalReached?: boolean;
  alpha?: number;
  springPulse?: number;
  bellRingPulse?: number;
  conveyorPhase?: number;
  fanAnimPhase?: number;
  isRunning?: boolean;
  glassState?: 'intact' | 'cracked' | 'broken';
  pulleyOffset?: number;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawRivet(ctx: CanvasRenderingContext2D, x: number, y: number, r = 3.2): void {
  ctx.fillStyle = '#4B5563';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#E5E7EB';
  ctx.beginPath();
  ctx.arc(x - r * 0.28, y - r * 0.28, r * 0.45, 0, Math.PI * 2);
  ctx.fill();
}

export function drawPartShadow(
  ctx: CanvasRenderingContext2D,
  part: PlacedPart,
  x: number,
  y: number,
  angle: number,
): void {
  const dims = getPartDimensions(part);
  ctx.save();
  ctx.translate(x + 6, y + 8);
  ctx.rotate(angle);
  ctx.fillStyle = 'rgba(42, 34, 24, 0.16)';

  if (
    part.type === 'ball_tennis' ||
    part.type === 'ball_iron' ||
    part.type === 'balloon_helium' ||
    part.type === 'goal_bell'
  ) {
    ctx.beginPath();
    ctx.arc(0, 0, dims.radius, 0, Math.PI * 2);
    ctx.fill();
  } else if (part.type === 'goal_basket') {
    const wallT = 14;
    const bottomT = 16;
    roundRectPath(ctx, -dims.width / 2, -dims.height / 2, wallT, dims.height - 4, 4);
    ctx.fill();
    roundRectPath(ctx, dims.width / 2 - wallT, -dims.height / 2, wallT, dims.height - 4, 4);
    ctx.fill();
    roundRectPath(ctx, -dims.width / 2, dims.height / 2 - bottomT, dims.width, bottomT, 5);
    ctx.fill();
  } else if (part.type === 'pulley') {
    const halfSpan = Math.max(44, (dims.width - PULLEY_PAN_WIDTH) / 2);
    roundRectPath(ctx, -halfSpan - PULLEY_PAN_WIDTH / 2, 24 - PULLEY_PAN_HEIGHT / 2, PULLEY_PAN_WIDTH, PULLEY_PAN_HEIGHT, 4);
    ctx.fill();
    roundRectPath(ctx, halfSpan - PULLEY_PAN_WIDTH / 2, 24 - PULLEY_PAN_HEIGHT / 2, PULLEY_PAN_WIDTH, PULLEY_PAN_HEIGHT, 4);
    ctx.fill();
  } else {
    roundRectPath(ctx, -dims.width / 2, -dims.height / 2, dims.width, dims.height, 5);
    ctx.fill();
  }
  ctx.restore();
}

export function drawPart(
  ctx: CanvasRenderingContext2D,
  part: PlacedPart,
  x: number,
  y: number,
  angle: number,
  assets: RenderAssets,
  options?: PartDrawOptions,
): void {
  const dims = getPartDimensions(part);

  // Suporte fixo do fulcro da gangorra desenhado antes da prancha (não roda com a prancha)
  if (part.type === 'seesaw') {
    ctx.save();
    if (options?.alpha !== undefined) ctx.globalAlpha = options.alpha;
    ctx.translate(part.x, part.y);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-22, 34);
    ctx.lineTo(22, 34);
    ctx.closePath();
    ctx.fillStyle = '#475569';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#1E293B';
    ctx.stroke();

    // Base do fulcro
    roundRectPath(ctx, -28, 30, 56, 8, 3);
    ctx.fillStyle = '#334155';
    ctx.fill();
    ctx.restore();
  }

  // Fio do balão pende sempre verticalmente no mundo
  if (part.type === 'balloon_helium') {
    ctx.save();
    if (options?.alpha !== undefined) ctx.globalAlpha = options.alpha;
    ctx.translate(x, y);
    ctx.strokeStyle = '#78716C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, dims.radius + 4);
    ctx.bezierCurveTo(-6, dims.radius + 20, 7, dims.radius + 36, -2, dims.radius + 52);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  if (options?.alpha !== undefined) {
    ctx.globalAlpha = options.alpha;
  }
  ctx.translate(x, y);
  ctx.rotate(angle);

  switch (part.type) {
    case 'platform_static': {
      const { width, height } = dims;
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 6);
      ctx.fillStyle = '#4A5568';
      ctx.fill();

      roundRectPath(ctx, -width / 2 + 2, -height / 2 + 2, width - 4, 6, 3);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.fill();

      roundRectPath(ctx, -width / 2, -height / 2, width, height, 6);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#2D3748';
      ctx.stroke();

      drawRivet(ctx, -width / 2 + 14, 0, 3.5);
      drawRivet(ctx, width / 2 - 14, 0, 3.5);
      break;
    }

    case 'ramp_wood': {
      const { width, height } = dims;
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 5);
      ctx.fillStyle = assets.patterns.wood ?? '#D79E61';
      ctx.fill();

      roundRectPath(ctx, -width / 2 + 2, -height / 2 + 1.5, width - 4, 5, 2.5);
      ctx.fillStyle = 'rgba(255, 240, 214, 0.35)';
      ctx.fill();

      roundRectPath(ctx, -width / 2 + 2, height / 2 - 5, width - 4, 3.5, 2);
      ctx.fillStyle = 'rgba(110, 58, 18, 0.25)';
      ctx.fill();

      roundRectPath(ctx, -width / 2, -height / 2, width, height, 5);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#7C4A1E';
      ctx.stroke();

      drawRivet(ctx, -width / 2 + 14, 0, 3);
      drawRivet(ctx, width / 2 - 14, 0, 3);
      break;
    }

    case 'ramp_ice': {
      const { width, height } = dims;
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 6);
      ctx.fillStyle = assets.patterns.ice ?? '#9ADEF7';
      ctx.fill();

      // Brilho vítreo superior
      roundRectPath(ctx, -width / 2 + 3, -height / 2 + 2, width - 6, 5, 2.5);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.fill();

      roundRectPath(ctx, -width / 2, -height / 2, width, height, 6);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#0284C7';
      ctx.stroke();
      break;
    }

    case 'glass_platform': {
      const { width, height } = dims;
      const state = options?.glassState ?? 'intact';

      if (state === 'broken') {
        for (const sign of [-1, 1]) {
          const mx = sign * (width / 2 - 14);
          roundRectPath(ctx, mx - 12, -height / 2 - 2, 24, height + 4, 4);
          ctx.fillStyle = '#475569';
          ctx.fill();
          ctx.strokeStyle = '#1E293B';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
          ctx.beginPath();
          ctx.moveTo(mx - sign * 12, -height / 2 + 2);
          ctx.lineTo(mx - sign * 24, -2);
          ctx.lineTo(mx - sign * 17, 4);
          ctx.lineTo(mx - sign * 21, height / 2 - 2);
          ctx.lineTo(mx - sign * 12, height / 2 - 2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        break;
      }

      roundRectPath(ctx, -width / 2, -height / 2, width, height, 4);
      ctx.fillStyle = 'rgba(186, 230, 253, 0.56)';
      ctx.fill();

      ctx.save();
      roundRectPath(ctx, -width / 2 + 2, -height / 2 + 2, width - 4, height - 4, 3);
      ctx.clip();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
      for (let gx = -width / 2 - 20; gx < width / 2 + 20; gx += 46) {
        ctx.beginPath();
        ctx.moveTo(gx, -height / 2);
        ctx.lineTo(gx + 14, -height / 2);
        ctx.lineTo(gx + 4, height / 2);
        ctx.lineTo(gx - 10, height / 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      if (state === 'cracked') {
        ctx.strokeStyle = '#0369A1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-26, -height / 2 + 2);
        ctx.lineTo(-8, -1);
        ctx.lineTo(6, -5);
        ctx.lineTo(24, height / 2 - 2);
        ctx.moveTo(-8, -1);
        ctx.lineTo(-18, height / 2 - 2);
        ctx.moveTo(6, -5);
        ctx.lineTo(18, -height / 2 + 2);
        ctx.stroke();
      }

      roundRectPath(ctx, -width / 2, -height / 2, width, height, 4);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#0284C7';
      ctx.stroke();

      for (const sign of [-1, 1]) {
        const mx = sign * (width / 2 - 12);
        roundRectPath(ctx, mx - 10, -height / 2 - 2, 20, height + 4, 3);
        ctx.fillStyle = '#475569';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#1E293B';
        ctx.stroke();
        drawRivet(ctx, mx, 0, 2.8);
      }
      break;
    }

    case 'box_wood': {
      const { width, height } = dims;
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 6);
      ctx.fillStyle = assets.patterns.wood ?? '#D79E61';
      ctx.fill();

      ctx.strokeStyle = 'rgba(124, 74, 30, 0.5)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-width / 2 + 8, -height / 2 + 8, width - 16, height - 16);

      ctx.beginPath();
      ctx.moveTo(-width / 2 + 8, -height / 2 + 8);
      ctx.lineTo(width / 2 - 8, height / 2 - 8);
      ctx.stroke();

      roundRectPath(ctx, -width / 2, -height / 2, width, height, 6);
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#7C4A1E';
      ctx.stroke();

      const inset = width / 2 - 6;
      drawRivet(ctx, -inset, -inset, 2.3);
      drawRivet(ctx, inset, -inset, 2.3);
      drawRivet(ctx, -inset, inset, 2.3);
      drawRivet(ctx, inset, inset, 2.3);
      break;
    }

    case 'domino': {
      const { width, height } = dims;
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 3);
      ctx.fillStyle = '#F3E5D0';
      ctx.fill();

      roundRectPath(ctx, -width / 2, -height / 2, width, height, 3);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#7C4A1E';
      ctx.stroke();

      // Linha divisória e pintas clássicas
      ctx.beginPath();
      ctx.moveTo(-width / 2 + 3, 0);
      ctx.lineTo(width / 2 - 3, 0);
      ctx.strokeStyle = '#9A6331';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#7C4A1E';
      ctx.beginPath();
      ctx.arc(0, -height * 0.25, 2.3, 0, Math.PI * 2);
      ctx.arc(0, height * 0.22, 2.3, 0, Math.PI * 2);
      ctx.arc(0, height * 0.34, 2.3, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'ball_tennis': {
      const r = dims.radius;
      const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.15, 0, 0, r);
      grad.addColorStop(0, '#E9F96B');
      grad.addColorStop(0.65, '#C8E628');
      grad.addColorStop(1, '#8EB012');

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, r - 1.5, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-r * 0.68, 0, r * 0.72, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(r * 0.68, 0, r * 0.72, Math.PI * 0.58, Math.PI * 1.42);
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#5F770A';
      ctx.stroke();
      break;
    }

    case 'ball_iron': {
      const r = dims.radius;
      const grad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.12, 0, 0, r);
      grad.addColorStop(0, '#E2E8F0');
      grad.addColorStop(0.35, '#94A3B8');
      grad.addColorStop(0.85, '#475569');
      grad.addColorStop(1, '#1E293B');

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Marcas discretas de rotação tipo bola de bowling / aço
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(-6, -8, 3, 0, Math.PI * 2);
      ctx.arc(6, -8, 3, 0, Math.PI * 2);
      ctx.arc(0, -15, 2.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#1E293B';
      ctx.stroke();
      break;
    }

    case 'balloon_helium': {
      const r = dims.radius;
      const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.12, 0, 0, r);
      grad.addColorStop(0, '#FCA5A5');
      grad.addColorStop(0.55, '#EF4444');
      grad.addColorStop(1, '#B91C1C');

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Reflexo brilhante
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.34, -r * 0.34, r * 0.22, r * 0.13, -0.7, 0, Math.PI * 2);
      ctx.fill();

      // Nó do balão
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(-5, r - 1);
      ctx.lineTo(5, r - 1);
      ctx.lineTo(0, r + 6);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#991B1B';
      ctx.stroke();
      break;
    }

    case 'trampoline': {
      const { width } = dims;
      const pulse = options?.springPulse ?? 0;
      const compression = Math.sin(pulse * Math.PI) * 7;

      // Base metálica inferior
      roundRectPath(ctx, -width / 2 + 6, 4, width - 12, 12, 4);
      ctx.fillStyle = '#475569';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#1E293B';
      ctx.stroke();

      // Duas molas em ziguezague que comprimem ao ativar
      const drawCoil = (cx: number) => {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        const topY = -8 + compression;
        const botY = 4;
        const midY = (topY + botY) * 0.5;
        ctx.moveTo(cx, botY);
        ctx.lineTo(cx - 7, (botY + midY) * 0.5);
        ctx.lineTo(cx + 7, midY);
        ctx.lineTo(cx - 7, (midY + topY) * 0.5);
        ctx.lineTo(cx, topY);
        ctx.stroke();
      };
      drawCoil(-width * 0.26);
      drawCoil(width * 0.26);

      // Almofada de borracha elástica no topo
      roundRectPath(ctx, -width / 2, -16 + compression, width, 14, 6);
      ctx.fillStyle = assets.patterns.rubber ?? '#E8613C';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#9A3412';
      ctx.stroke();

      // Seta indicadora da direção do impulso
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-6, -8 + compression);
      ctx.lineTo(0, -13 + compression);
      ctx.lineTo(6, -8 + compression);
      ctx.stroke();
      break;
    }

    case 'fan': {
      const { width, height } = dims;
      const phase = options?.fanAnimPhase ?? 0;

      // Corpo metálico da ventoinha (sopra para +X local)
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 10);
      ctx.fillStyle = assets.patterns.metal ?? '#94A3B8';
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#334155';
      ctx.stroke();

      // Bocal frontal (+X)
      roundRectPath(ctx, width / 2 - 12, -height / 2 + 8, 12, height - 16, 4);
      ctx.fillStyle = '#0EA5E9';
      ctx.fill();

      // Pás interiores animadas
      ctx.save();
      ctx.translate(-4, 0);
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#1E293B';
      ctx.fill();

      const bladeOffset = options?.isRunning ? Math.sin(phase) * 14 : 8;
      ctx.fillStyle = '#38BDF8';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.ellipse(0, i * 7 + bladeOffset * 0.25, 16, 4, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Setas de direção do sopro na carcaça
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(width / 2 - 8, -8);
      ctx.lineTo(width / 2 - 3, 0);
      ctx.lineTo(width / 2 - 8, 8);
      ctx.stroke();
      break;
    }

    case 'magnet': {
      const { width, height } = dims;
      const rOuter = width * 0.46;
      const rInner = width * 0.23;

      // Base subtil translúcida para corresponder à caixa física
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 12);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
      ctx.stroke();

      // Ferradura clássica orientada para +X
      ctx.beginPath();
      ctx.arc(-4, 0, rOuter, Math.PI * 0.5, Math.PI * 1.5);
      ctx.lineTo(24, -rOuter);
      ctx.lineTo(24, -rInner);
      ctx.lineTo(-4, -rInner);
      ctx.arc(-4, 0, rInner, Math.PI * 1.5, Math.PI * 0.5, true);
      ctx.lineTo(24, rInner);
      ctx.lineTo(24, rOuter);
      ctx.closePath();

      ctx.fillStyle = '#DC2626';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#7F1D1D';
      ctx.stroke();

      // Pontas metálicas N / S
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(14, -rOuter + 1, 14, rOuter - rInner - 2);
      ctx.fillRect(14, rInner + 1, 14, rOuter - rInner - 2);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(14, -rOuter + 1, 14, rOuter - rInner - 2);
      ctx.strokeRect(14, rInner + 1, 14, rOuter - rInner - 2);
      break;
    }

    case 'seesaw': {
      const { width, height } = dims;
      roundRectPath(ctx, -width / 2, -height / 2, width, height, 5);
      ctx.fillStyle = assets.patterns.wood ?? '#D79E61';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#7C4A1E';
      ctx.stroke();

      // Marcas nas pontas para ajudar a ver inclinação
      ctx.fillStyle = '#D97706';
      ctx.fillRect(-width / 2 + 12, -height / 2 + 3, 18, height - 6);
      ctx.fillRect(width / 2 - 30, -height / 2 + 3, 18, height - 6);

      // Pino central do fulcro
      drawRivet(ctx, 0, 0, 5.5);
      break;
    }

    case 'pulley': {
      const { width, height } = dims;
      const offset = options?.pulleyOffset ?? 0;
      const halfSpan = Math.max(44, (width - PULLEY_PAN_WIDTH) / 2);
      const wheelLocalY = -height / 2 + 24;
      const wheelRadius = PULLEY_WHEEL_RADIUS;
      const wheelCenterOffset = halfSpan - wheelRadius;
      const baseLocalY = 24;
      const leftPanY = baseLocalY + offset;
      const rightPanY = baseLocalY - offset;
      const wheelAngle = offset / wheelRadius;

      // Viga superior de suporte
      roundRectPath(ctx, -wheelCenterOffset - 22, wheelLocalY - 30, wheelCenterOffset * 2 + 44, 12, 4);
      ctx.fillStyle = '#475569';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#1E293B';
      ctx.stroke();

      // Corda esticada por cima das duas roldanas até aos pratos
      ctx.strokeStyle = '#92400E';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-halfSpan, leftPanY - PULLEY_PAN_HEIGHT / 2);
      ctx.lineTo(-halfSpan, wheelLocalY);
      ctx.arc(-wheelCenterOffset, wheelLocalY, wheelRadius, Math.PI, Math.PI * 1.5, false);
      ctx.lineTo(wheelCenterOffset, wheelLocalY - wheelRadius);
      ctx.arc(wheelCenterOffset, wheelLocalY, wheelRadius, Math.PI * 1.5, Math.PI * 2, false);
      ctx.lineTo(halfSpan, rightPanY - PULLEY_PAN_HEIGHT / 2);
      ctx.stroke();

      // Duas roldanas com raios rotativos
      for (const cx of [-wheelCenterOffset, wheelCenterOffset]) {
        roundRectPath(ctx, cx - 5, wheelLocalY - 22, 10, 24, 3);
        ctx.fillStyle = '#64748B';
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#1E293B';
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, wheelLocalY);
        ctx.rotate(wheelAngle);

        ctx.beginPath();
        ctx.arc(0, 0, wheelRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#E2E8F0';
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = '#334155';
        ctx.stroke();

        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2;
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(-Math.cos(a) * (wheelRadius - 4), -Math.sin(a) * (wheelRadius - 4));
          ctx.lineTo(Math.cos(a) * (wheelRadius - 4), Math.sin(a) * (wheelRadius - 4));
          ctx.stroke();
        }
        drawRivet(ctx, 0, 0, 4);
        ctx.restore();
      }

      // Pratos esquerdo e direito
      for (const [px, py] of [
        [-halfSpan, leftPanY],
        [halfSpan, rightPanY],
      ] as const) {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(px, py - PULLEY_PAN_HEIGHT / 2 - 2, 4, 0, Math.PI * 2);
        ctx.fill();

        roundRectPath(
          ctx,
          px - PULLEY_PAN_WIDTH / 2,
          py - PULLEY_PAN_HEIGHT / 2,
          PULLEY_PAN_WIDTH,
          PULLEY_PAN_HEIGHT,
          4,
        );
        ctx.fillStyle = assets.patterns.wood ?? '#D79E61';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = '#7C4A1E';
        ctx.stroke();

        drawRivet(ctx, px - PULLEY_PAN_WIDTH / 2 + 10, py, 2.5);
        drawRivet(ctx, px + PULLEY_PAN_WIDTH / 2 - 10, py, 2.5);
      }
      break;
    }

    case 'conveyor': {
      const { width, height } = dims;
      const phase = options?.conveyorPhase ?? 0;

      // Carcaça do tapete
      roundRectPath(ctx, -width / 2, -height / 2, width, height, height / 2);
      ctx.fillStyle = '#334155';
      ctx.fill();

      // Estrias do tapete em movimento
      ctx.save();
      roundRectPath(ctx, -width / 2 + 2, -height / 2 + 2, width - 4, height - 4, height / 2 - 2);
      ctx.clip();
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 3;
      for (let gx = -width / 2 - 40 + phase; gx < width / 2 + 40; gx += 20) {
        ctx.beginPath();
        ctx.moveTo(gx, -height / 2);
        ctx.lineTo(gx + 6, -height / 2 + 6);
        ctx.moveTo(gx, height / 2);
        ctx.lineTo(gx - 6, height / 2 - 6);
        ctx.stroke();
      }
      ctx.restore();

      roundRectPath(ctx, -width / 2, -height / 2, width, height, height / 2);
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#0F172A';
      ctx.stroke();

      // 3 rolos metálicos internos e setas de direção (+X)
      for (const rx of [-width / 2 + 20, 0, width / 2 - 20]) {
        drawRivet(ctx, rx, 0, 6);
      }

      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      for (const ax of [-52, 52]) {
        ctx.beginPath();
        ctx.moveTo(ax - 6, -5);
        ctx.lineTo(ax + 3, 0);
        ctx.lineTo(ax - 6, 5);
        ctx.stroke();
      }
      break;
    }

    case 'goal_basket': {
      const { width, height } = dims;
      const wallT = 14;
      const bottomT = 16;
      const won = options?.goalReached ?? false;
      const dwell = options?.goalDwellTicks ?? 0;
      const progress = won ? 1 : Math.min(1, dwell / GOAL_DWELL_TICKS);
      const isIronTarget = part.targetType === 'ball_iron';
      const isTennisTarget = part.targetType === 'ball_tennis';

      const haloGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, width * 0.78);
      if (won) {
        haloGrad.addColorStop(0, 'rgba(34, 197, 94, 0.45)');
        haloGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
      } else if (isIronTarget) {
        haloGrad.addColorStop(0, 'rgba(100, 116, 139, 0.34)');
        haloGrad.addColorStop(1, 'rgba(100, 116, 139, 0)');
      } else {
        haloGrad.addColorStop(0, 'rgba(251, 191, 36, 0.36)');
        haloGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      }
      ctx.fillStyle = haloGrad;
      ctx.fillRect(-width * 0.75, -height * 0.75, width * 1.5, height * 1.5);

      ctx.fillStyle = won
        ? 'rgba(34, 197, 94, 0.16)'
        : isIronTarget
          ? 'rgba(148, 163, 184, 0.18)'
          : 'rgba(251, 191, 36, 0.14)';
      ctx.fillRect(
        -width / 2 + wallT,
        -height / 2 + 6,
        width - wallT * 2,
        height - bottomT - 6,
      );

      ctx.strokeStyle = won ? '#16A34A' : isIronTarget ? '#475569' : '#D97706';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(0, 8);
      ctx.moveTo(-10, -2);
      ctx.lineTo(0, 9);
      ctx.lineTo(10, -2);
      ctx.stroke();

      const drawWallPiece = (wx: number, wy: number, ww: number, wh: number) => {
        roundRectPath(ctx, wx, wy, ww, wh, 4);
        ctx.fillStyle = won ? '#15803D' : isIronTarget ? '#64748B' : '#D97706';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = won ? '#14532D' : isIronTarget ? '#334155' : '#92400E';
        ctx.stroke();
      };

      drawWallPiece(-width / 2, -height / 2, wallT, height - 4);
      drawWallPiece(width / 2 - wallT, -height / 2, wallT, height - 4);
      drawWallPiece(-width / 2, height / 2 - bottomT, width, bottomT);

      if (progress > 0) {
        const barW = (width - 24) * progress;
        roundRectPath(ctx, -width / 2 + 12, height / 2 - bottomT + 4, barW, bottomT - 8, 3);
        ctx.fillStyle = won ? '#4ADE80' : '#FEF08A';
        ctx.fill();
      }

      if (isIronTarget || isTennisTarget) {
        const tag = isIronTarget ? 'FERRO' : 'TÉNIS';
        ctx.fillStyle = isIronTarget ? '#1E293B' : '#3F6212';
        ctx.beginPath();
        ctx.roundRect(-28, height / 2 + 4, 56, 18, 9);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 10px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tag, 0, height / 2 + 13.5);
      }
      break;
    }

    case 'goal_bell': {
      const r = dims.radius;
      const ring = options?.bellRingPulse ?? 0;
      const wobble = ring > 0 ? Math.sin(ring * Math.PI * 8) * 0.18 * ring : 0;
      const won = options?.goalReached ?? false;

      // Halo de objetivo
      const halo = ctx.createRadialGradient(0, 0, 6, 0, 0, r * 1.8);
      halo.addColorStop(0, won ? 'rgba(34, 197, 94, 0.45)' : 'rgba(251, 191, 36, 0.38)');
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(wobble);

      // Sino dourado estilizado
      const grad = ctx.createRadialGradient(-8, -10, 4, 0, 0, r);
      grad.addColorStop(0, '#FEF08A');
      grad.addColorStop(0.55, '#F59E0B');
      grad.addColorStop(1, '#B45309');

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = won ? '#15803D' : '#92400E';
      ctx.stroke();

      // Desenho de campainha no interior
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(0, -4, 10, Math.PI, 0);
      ctx.lineTo(14, 9);
      ctx.lineTo(-14, 9);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 12, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}
