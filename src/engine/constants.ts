export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 1000;

export const FIXED_DT_MS = 1000 / 60;
export const MAX_FRAME_DT_MS = 100;
export const MAX_SUBSTEPS_PER_FRAME = 5;

/** Número de passos fixos (0.5 s a 60 Hz) que um objeto alvo tem de permanecer no cesto. */
export const GOAL_DWELL_TICKS = 30;

/** Passo de encaixe de rotação (15 graus). */
export const ROTATION_SNAP_DEG = 15;
export const ROTATION_SNAP_RAD = (ROTATION_SNAP_DEG * Math.PI) / 180;

/** Raio do anel de rotação em coordenadas do mundo lógico. */
export const ROTATION_RING_RADIUS = 138;
export const ROTATION_HANDLE_RADIUS = 24;

/** Margem de segurança mínima às bordas do palco. */
export const WORLD_MARGIN = 12;
export const BOUNDARY_THICKNESS = 80;

/** Parâmetros das forças e mecanismos físicos da Fase 2. */
export const FAN_RANGE = 360;
export const FAN_WIDTH = 104;
export const FAN_BASE_FORCE = 0.0072;

export const MAGNET_RADIUS = 290;
export const MAGNET_STRENGTH = 46;
export const MAGNET_MIN_DIST = 58;

export const TRAMPOLINE_LAUNCH_SPEED = 17.5;
export const TRAMPOLINE_COOLDOWN_TICKS = 14;

export const CONVEYOR_SPEED = 5.4;
export const CONVEYOR_ACCEL = 0.28;

export const BALLOON_BUOYANCY_FACTOR = 1.42;
export const SEESAW_MAX_ANGLE = 0.72; // ~41°

export const TRAIL_SAMPLE_INTERVAL = 2;
export const TRAIL_MAX_POINTS = 180;

export const TIME_SCALES = [0.25, 0.5, 1] as const;
export type TimeScaleOption = (typeof TIME_SCALES)[number];
