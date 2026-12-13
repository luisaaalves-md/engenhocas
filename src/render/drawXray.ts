import {
  FAN_RANGE,
  FAN_WIDTH,
  MAGNET_RADIUS,
  PULLEY_PAN_WIDTH,
  WORLD_WIDTH,
} from '../engine/constants';
import { getPartDimensions } from '../engine/parts';
import type { Simulation } from '../engine/simulation';
import type { BodyPluginMeta, LevelDefinition, PlacedPart } from '../engine/types';
import { PT } from '../i18n/pt-PT';

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 3,
  headSize = 10,
): void {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;

  const angle = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(
    x2 - Math.cos(angle - 0.45) * headSize,
    y2 - Math.sin(angle - 0.45) * headSize,
  );
  ctx.lineTo(
    x2 - Math.cos(angle + 0.45) * headSize,
    y2 - Math.sin(angle + 0.45) * headSize,
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bg = 'rgba(15, 23, 42, 0.78)',
  fg = '#F8FAFC',
): void {
  ctx.save();
  ctx.font = '700 12px Inter, system-ui, sans-serif';
  const w = ctx.measureText(text).width + 14;
  const h = 21;
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, 10);
  ctx.fill();

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 0.5);
  ctx.restore();
}

function speedToColor(speed: number): string {
  if (speed < 4) return '#10B981';
  if (speed < 9) return '#F59E0B';
  return '#EF4444';
}

export function drawXrayOverlay(
  ctx: CanvasRenderingContext2D,
  level: LevelDefinition,
  allParts: PlacedPart[],
  simulation: Simulation | null,
  animTimeSec: number,
): void {
  // 1. Zonas e campos das ferramentas (visíveis tanto em Edição como em Testar)
  for (const part of allParts) {
    if (part.type === 'fan') {
      ctx.save();
      ctx.translate(part.x, part.y);
      ctx.rotate(part.angle);

      ctx.fillStyle = 'rgba(14, 165, 233, 0.1)';
      ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 5]);
      ctx.fillRect(20, -FAN_WIDTH / 2, FAN_RANGE - 20, FAN_WIDTH);
      ctx.strokeRect(20, -FAN_WIDTH / 2, FAN_RANGE - 20, FAN_WIDTH);
      ctx.setLineDash([]);

      const shift = (animTimeSec * 90) % 60;
      for (let gx = 45 + shift; gx < FAN_RANGE - 20; gx += 60) {
        for (const gy of [-22, 0, 22]) {
          drawArrow(ctx, gx - 14, gy, gx + 14, gy, 'rgba(2, 132, 199, 0.7)', 2.2, 7);
        }
      }
      ctx.restore();
    } else if (part.type === 'magnet') {
      ctx.save();
      ctx.translate(part.x, part.y);

      ctx.beginPath();
      ctx.arc(0, 0, MAGNET_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(225, 29, 72, 0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(225, 29, 72, 0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arcos concêntricos a pulsar para o centro
      for (let i = 0; i < 3; i++) {
        const phase = ((animTimeSec * 0.7 + i / 3) % 1);
        const r = MAGNET_RADIUS * (1 - phase * 0.7);
        ctx.beginPath();
        ctx.arc(0, 0, r, -0.55, 0.55);
        ctx.strokeStyle = `rgba(225, 29, 72, ${(1 - phase) * 0.55})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();
    } else if (part.type === 'trampoline') {
      const nx = Math.sin(part.angle);
      const ny = -Math.cos(part.angle);
      drawArrow(
        ctx,
        part.x + nx * 16,
        part.y + ny * 16,
        part.x + nx * 86,
        part.y + ny * 86,
        '#EA580C',
        3,
        10,
      );
      drawPill(ctx, part.x + nx * 102, part.y + ny * 102, PT.xray.springLabel, 'rgba(234, 88, 12, 0.85)');
    } else if (part.type === 'conveyor') {
      const tx = Math.cos(part.angle);
      const ty = Math.sin(part.angle);
      drawArrow(
        ctx,
        part.x - tx * 70,
        part.y - ty * 70 - 26,
        part.x + tx * 70,
        part.y + ty * 70 - 26,
        '#D97706',
        3,
        10,
      );
    } else if (part.type === 'ramp_ice') {
      drawPill(ctx, part.x, part.y - 26, PT.xray.lowFriction, 'rgba(2, 132, 199, 0.85)');
    } else if (part.type === 'ramp_wood') {
      drawPill(ctx, part.x, part.y - 26, PT.xray.mediumFriction, 'rgba(124, 74, 30, 0.82)');
    } else if (part.type === 'glass_platform') {
      if (!simulation?.forceState.brokenGlassIds.has(part.id)) {
        drawPill(ctx, part.x, part.y - 24, PT.xray.glassFragile, 'rgba(2, 132, 199, 0.88)');
      }
    } else if (part.type === 'pulley') {
      const dims = getPartDimensions(part);
      const halfSpan = Math.max(44, (dims.width - PULLEY_PAN_WIDTH) / 2);
      const wheelY = part.y - dims.height / 2 + 24;
      drawArrow(ctx, part.x - halfSpan, wheelY + 35, part.x - halfSpan, wheelY + 95, '#B45309', 2.4, 8);
      drawArrow(ctx, part.x + halfSpan, wheelY + 95, part.x + halfSpan, wheelY + 35, '#B45309', 2.4, 8);
      drawPill(ctx, part.x, wheelY - 40, PT.xray.pulleyTension, 'rgba(146, 64, 14, 0.86)');
    }
  }

  // 2. Trajetórias tracejadas, vetores de velocidade e forças ativas durante a simulação
  if (simulation) {
    // Rastos
    for (const trail of simulation.trails.values()) {
      if (trail.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < trail.length; i++) {
        ctx.lineTo(trail[i].x, trail[i].y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Linhas de atração magnética ativas
    for (const line of simulation.forceState.activeForceLines) {
      ctx.save();
      ctx.strokeStyle = 'rgba(225, 29, 72, 0.78)';
      ctx.lineWidth = 2.2 + line.strength * 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(line.fromX, line.fromY);
      ctx.lineTo(line.toX, line.toY);
      ctx.stroke();
      ctx.restore();
    }

    // Vetores de velocidade e etiquetas dos corpos dinâmicos
    for (const body of simulation.world.dynamicBodies) {
      const meta = body.plugin as BodyPluginMeta;
      const vx = body.velocity.x;
      const vy = body.velocity.y;
      const speed = Math.hypot(vx, vy);

      if (speed > 0.35) {
        const len = Math.min(130, speed * 9);
        const nx = vx / speed;
        const ny = vy / speed;
        const color = speedToColor(speed);
        drawArrow(
          ctx,
          body.position.x,
          body.position.y,
          body.position.x + nx * len,
          body.position.y + ny * len,
          color,
          3.4,
          11,
        );
      }

      if (meta.partType === 'balloon_helium' && level.gravity.y > 0) {
        drawArrow(
          ctx,
          body.position.x,
          body.position.y - 26,
          body.position.x,
          body.position.y - 78,
          '#DC2626',
          2.8,
          9,
        );
        drawPill(ctx, body.position.x, body.position.y - 92, PT.xray.buoyancyLabel, 'rgba(220, 38, 38, 0.85)');
      } else if (meta.partType === 'ball_iron') {
        drawPill(ctx, body.position.x, body.position.y + 42, PT.xray.heavyMagnetic, 'rgba(30, 41, 59, 0.84)');
      } else if (meta.partType === 'ball_tennis') {
        drawPill(ctx, body.position.x, body.position.y + 40, PT.xray.highBounce, 'rgba(77, 124, 15, 0.84)');
      }
    }
  } else {
    // Em modo de edição, mostrar etiquetas nas peças dinâmicas já colocadas
    for (const part of allParts) {
      if (part.type === 'balloon_helium' && level.gravity.y > 0) {
        drawArrow(ctx, part.x, part.y - 26, part.x, part.y - 78, '#DC2626', 2.8, 9);
        drawPill(ctx, part.x, part.y - 92, PT.xray.buoyancyLabel, 'rgba(220, 38, 38, 0.85)');
      } else if (part.type === 'ball_iron') {
        drawPill(ctx, part.x, part.y + 42, PT.xray.heavyMagnetic, 'rgba(30, 41, 59, 0.84)');
      } else if (part.type === 'ball_tennis') {
        drawPill(ctx, part.x, part.y + 40, PT.xray.highBounce, 'rgba(77, 124, 15, 0.84)');
      }
    }
  }

  // 3. Indicador de gravidade no canto superior direito
  const gMag = Math.hypot(level.gravity.x, level.gravity.y);
  drawPill(
    ctx,
    WORLD_WIDTH - 108,
    34,
    `${PT.xray.gravityLabel}: ${gMag.toFixed(1)} g`,
    'rgba(30, 58, 138, 0.85)',
  );
  if (gMag > 0.01) {
    const gx = level.gravity.x / gMag;
    const gy = level.gravity.y / gMag;
    drawArrow(
      ctx,
      WORLD_WIDTH - 108,
      54,
      WORLD_WIDTH - 108 + gx * 30,
      54 + gy * 30,
      '#1E3A8A',
      3,
      9,
    );
  }
}
