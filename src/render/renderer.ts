import { WORLD_HEIGHT, WORLD_WIDTH } from '../engine/constants';
import type { Simulation } from '../engine/simulation';
import type { LevelDefinition, PlacedPart } from '../engine/types';
import {
  drawGhostPreview,
  drawHoverHighlight,
  drawSelectionAndRotationRing,
} from './drawOverlay';
import { drawPart, drawPartShadow } from './drawParts';
import { drawXrayOverlay } from './drawXray';
import type { ParticleSystem } from './particles';
import { getBackgroundForPlanet, getRenderAssets } from './textures';
import type { StageViewport } from './viewport';

export interface SceneRenderState {
  mode: 'edit' | 'running' | 'won';
  level: LevelDefinition;
  placedParts: PlacedPart[];
  simulation: Simulation | null;
  alpha: number;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  draggingGhost: { part: PlacedPart; valid: boolean } | null;
  isRotating: boolean;
  xrayEnabled: boolean;
  animTimeSec: number;
  particles: ParticleSystem;
}

export function renderScene(
  ctx: CanvasRenderingContext2D,
  dpr: number,
  viewport: StageViewport,
  state: SceneRenderState,
): void {
  const assets = getRenderAssets(ctx);
  const planet = state.level.planet ?? 'earth';
  const isSpace = planet === 'space';

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Fundo externo da moldura do ecrã
  ctx.fillStyle = isSpace ? '#0F172A' : planet === 'moon' ? '#CBD5E1' : '#E5DEC9';
  ctx.fillRect(0, 0, viewport.cssWidth, viewport.cssHeight);

  // Aplicar viewport lógico 1600 x 1000
  ctx.translate(viewport.offsetX, viewport.offsetY);
  ctx.scale(viewport.scale, viewport.scale);

  // Sombra da prancha de desenho
  ctx.fillStyle = isSpace ? 'rgba(0, 0, 0, 0.35)' : 'rgba(54, 42, 26, 0.14)';
  ctx.fillRect(8, 10, WORLD_WIDTH, WORLD_HEIGHT);

  // Fundo pré-renderizado do planeta
  ctx.drawImage(getBackgroundForPlanet(assets, planet), 0, 0);

  // Zonas proibidas (se existirem)
  if (state.level.forbiddenZones) {
    for (const zone of state.level.forbiddenZones) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.08)';
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.fillRect(zone.x, zone.y, zone.width, zone.height);
      ctx.strokeRect(zone.x, zone.y, zone.width, zone.height);
      ctx.setLineDash([]);
    }
  }

  const allParts: PlacedPart[] = [
    ...state.level.fixedParts,
    ...state.level.initialDynamicParts,
    ...state.placedParts,
  ];

  // Resolver transformações
  const resolved = allParts.map((part) => {
    if (state.mode === 'edit' || !state.simulation) {
      return { part, x: part.x, y: part.y, angle: part.angle };
    }
    const inst = state.simulation.world.instances.get(part.id);
    if (!inst) {
      return { part, x: part.x, y: part.y, angle: part.angle };
    }
    if (
      part.type === 'goal_basket' ||
      part.type === 'trampoline' ||
      part.type === 'goal_bell' ||
      part.type === 'pulley'
    ) {
      return { part, x: part.x, y: part.y, angle: part.angle };
    }
    const interp = state.simulation.getInterpolatedTransform(inst.primaryBody.id, state.alpha);
    if (interp) {
      return { part, x: interp.x, y: interp.y, angle: interp.angle };
    }
    return {
      part,
      x: inst.primaryBody.position.x,
      y: inst.primaryBody.position.y,
      angle: inst.primaryBody.angle,
    };
  });

  // 1. Passagem de sombras projetadas
  for (const item of resolved) {
    if (
      item.part.type === 'glass_platform' &&
      state.simulation?.forceState.brokenGlassIds.has(item.part.id)
    ) {
      continue;
    }
    drawPartShadow(ctx, item.part, item.x, item.y, item.angle);
  }

  // 2. Passagem de peças
  const levelWon = state.mode === 'won' || (state.simulation?.goalReached ?? false);
  const conveyorPhase = state.simulation?.forceState.conveyorPhase ?? 0;
  const fanAnimPhase = state.animTimeSec * 18;
  const isRunning = state.mode === 'running';

  for (const item of resolved) {
    const springPulse = state.simulation?.forceState.springPulse.get(item.part.id) ?? 0;
    const bellRingPulse = state.simulation?.forceState.bellRingPulse.get(item.part.id) ?? 0;
    const basketDwell =
      item.part.type === 'goal_basket'
        ? state.simulation?.basketDwellTicks.get(item.part.id) ?? 0
        : 0;
    const basketDone =
      item.part.type === 'goal_basket'
        ? levelWon || (state.simulation?.completedBaskets.has(item.part.id) ?? false)
        : levelWon;

    const glassState =
      item.part.type === 'glass_platform'
        ? state.simulation?.forceState.brokenGlassIds.has(item.part.id)
          ? 'broken'
          : state.simulation?.forceState.crackedGlassIds.has(item.part.id)
            ? 'cracked'
            : 'intact'
        : undefined;

    let pulleyOffset = 0;
    if (item.part.type === 'pulley' && state.simulation && state.mode !== 'edit') {
      const pulleyInst = state.simulation.world.pulleys.find((p) => p.partId === item.part.id);
      if (pulleyInst) {
        const interp = state.simulation.getInterpolatedTransform(
          pulleyInst.leftPan.id,
          state.alpha,
        );
        pulleyOffset = interp ? interp.y - pulleyInst.basePanY : pulleyInst.offset;
      }
    }

    drawPart(ctx, item.part, item.x, item.y, item.angle, assets, {
      goalDwellTicks: basketDwell,
      goalReached: basketDone,
      springPulse,
      bellRingPulse,
      conveyorPhase,
      fanAnimPhase,
      isRunning,
      glassState,
      pulleyOffset,
    });
  }

  // 3. Partículas vivas (ar, íman, mola, campainha, celebração)
  state.particles.draw(ctx);

  // 4. Modo "Visão Física" (Raio-X)
  if (state.xrayEnabled) {
    drawXrayOverlay(ctx, state.level, allParts, state.simulation, state.animTimeSec);
  }

  // 5. Sobreposições do modo Edição
  if (state.mode === 'edit') {
    if (state.hoveredPartId && state.hoveredPartId !== state.selectedPartId) {
      const hovered = state.placedParts.find((p) => p.id === state.hoveredPartId);
      if (hovered) {
        drawHoverHighlight(ctx, hovered);
      }
    }

    if (state.selectedPartId) {
      const selected = state.placedParts.find((p) => p.id === state.selectedPartId);
      if (selected) {
        drawSelectionAndRotationRing(ctx, selected, state.isRotating);
      }
    }

    if (state.draggingGhost) {
      drawGhostPreview(ctx, state.draggingGhost.part, state.draggingGhost.valid, assets);
    }
  }

  ctx.restore();
}
