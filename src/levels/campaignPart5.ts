import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { CampaignLevel } from '../engine/types';

const DEG15 = ROTATION_SNAP_RAD;
const CHAPTER_6 = 'Capítulo 6 — Engenharia Planetária';

export const CAMPAIGN_PART_5: CampaignLevel[] = [
  // NÍVEL 39 — Duplo Salto em Marte (0.38 g + 2 trampolins)
  {
    id: 'level-39',
    number: 39,
    chapter: CHAPTER_6,
    name: 'Duplo Salto em Marte',
    theme: 'Marte (0.38 g) + Saltos Longos',
    objective: 'Em Marte os saltos vão muito mais longe! Salta ambos os obstáculos com dois trampolins.',
    winTitle: 'Dois saltos em Marte!',
    winExplanation:
      'Com gravidade reduzida a 0.38 g, a bola demora mais tempo a cair, permitindo cobrir distâncias enormes entre cada trampolim.',
    planet: 'mars',
    gravity: { x: 0, y: 0.38 },
    fixedParts: [
      { id: 'l39-start', type: 'platform_static', x: 160, y: 260, width: 190, height: 24, angle: 0.25, locked: true },
      { id: 'l39-wall1', type: 'platform_static', x: 600, y: 740, width: 32, height: 320, angle: 0, locked: true },
      { id: 'l39-wall2', type: 'platform_static', x: 1020, y: 740, width: 32, height: 320, angle: 0, locked: true },
      { id: 'l39-goal-shelf', type: 'platform_static', x: 1360, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l39-goal', type: 'goal_basket', x: 1360, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l39-ball', type: 'ball_tennis', x: 105, y: 195, radius: 26, angle: 0, locked: true },
    ],
    inventory: { trampoline: 2 },
    referenceSolution: [
      { id: 'l39-sol-t1', type: 'trampoline', x: 340, y: 720, angle: DEG15 },
      { id: 'l39-sol-t2', type: 'trampoline', x: 690, y: 780, angle: DEG15 },
    ],
  },

  // NÍVEL 40 — Tapete Marciano (0.38 g + gelo + tapete + ventoinha)
  {
    id: 'level-40',
    number: 40,
    chapter: CHAPTER_6,
    name: 'Tapete Marciano',
    theme: 'Marte (0.38 g) + Vento',
    objective: 'Usa gelo, tapete rolante e ventoinha em Marte para fazer a bola voar até ao cesto alto.',
    winTitle: 'Voo marciano concluído!',
    winExplanation:
      'Como o peso em Marte é menos de metade do terrestre, uma ventoinha eleva facilmente a bola vinda do tapete rolante até ao cesto alto.',
    planet: 'mars',
    gravity: { x: 0, y: 0.38 },
    fixedParts: [
      { id: 'l40-start', type: 'platform_static', x: 170, y: 240, width: 190, height: 24, angle: 0.24, locked: true },
      { id: 'l40-goal-shelf', type: 'platform_static', x: 1220, y: 602, width: 220, height: 26, angle: 0, locked: true },
      { id: 'l40-goal', type: 'goal_basket', x: 1220, y: 540, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l40-ball', type: 'ball_tennis', x: 110, y: 175, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, conveyor: 1, fan: 1 },
    referenceSolution: [
      { id: 'l40-sol-ice', type: 'ramp_ice', x: 400, y: 400, angle: DEG15 },
      { id: 'l40-sol-conv', type: 'conveyor', x: 660, y: 540, angle: 0 },
      { id: 'l40-sol-fan', type: 'fan', x: 880, y: 610, angle: -DEG15 * 2 },
    ],
  },

  // NÍVEL 41 — Dominós em Marte (0.38 g + trampolim + 5 dominós)
  {
    id: 'level-41',
    number: 41,
    chapter: CHAPTER_6,
    name: 'Dominós em Marte',
    theme: 'Marte (0.38 g) + Reação em Cadeia',
    objective: 'Salta no trampolim marciano até à plataforma alta e derruba os dominós.',
    winTitle: 'Campainha tocada em Marte!',
    winExplanation:
      'Mesmo com gravidade reduzida, o momento horizontal transferido entre os dominós mantém a reação em cadeia até à campainha.',
    planet: 'mars',
    gravity: { x: 0, y: 0.38 },
    fixedParts: [
      { id: 'l41-start', type: 'platform_static', x: 170, y: 250, width: 200, height: 24, angle: 0.25, locked: true },
      { id: 'l41-dom-shelf', type: 'platform_static', x: 1120, y: 500, width: 440, height: 26, angle: 0, locked: true },
      { id: 'l41-bell', type: 'goal_bell', x: 1260, y: 445, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l41-ball', type: 'ball_tennis', x: 110, y: 185, radius: 26, angle: 0, locked: true },
    ],
    inventory: { trampoline: 1, domino: 5 },
    referenceSolution: [
      { id: 'l41-sol-tramp', type: 'trampoline', x: 350, y: 700, angle: DEG15 * 2 },
      { id: 'l41-sol-d1', type: 'domino', x: 960, y: 442, angle: 0 },
      { id: 'l41-sol-d2', type: 'domino', x: 1005, y: 442, angle: 0 },
      { id: 'l41-sol-d3', type: 'domino', x: 1050, y: 442, angle: 0 },
      { id: 'l41-sol-d4', type: 'domino', x: 1095, y: 442, angle: 0 },
      { id: 'l41-sol-d5', type: 'domino', x: 1140, y: 442, angle: 0 },
    ],
  },

  // NÍVEL 42 — Balão na Lua (0.16 g + balão + 2 rampas gelo)
  {
    id: 'level-42',
    number: 42,
    chapter: CHAPTER_6,
    name: 'Balão na Lua',
    theme: 'Lua (0.16 g) + Impulsão',
    objective: 'Na Lua a força ascendente relativa é ainda maior! Guia o balão até à campainha.',
    winTitle: 'Explorador lunar!',
    winExplanation:
      'Como o balão mantém impulsão ascendente e quase nada trava o seu deslize no gelo lunar, contorna o teto com facilidade.',
    planet: 'moon',
    gravity: { x: 0, y: 0.16 },
    fixedParts: [
      { id: 'l42-ceiling', type: 'platform_static', x: 460, y: 500, width: 150, height: 24, angle: 0, locked: true },
      { id: 'l42-bell', type: 'goal_bell', x: 690, y: 420, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [],
    inventory: { balloon_helium: 1, ramp_ice: 2 },
    referenceSolution: [
      { id: 'l42-sol-b', type: 'balloon_helium', x: 460, y: 740, angle: 0 },
      { id: 'l42-sol-r1', type: 'ramp_ice', x: 520, y: 580, angle: -DEG15 * 2 },
      { id: 'l42-sol-r2', type: 'ramp_ice', x: 680, y: 350, angle: -DEG15 * 2 },
    ],
  },

  // NÍVEL 43 — Salto Gigante Lunar (0.16 g + trampolim + ventoinha)
  {
    id: 'level-43',
    number: 43,
    chapter: CHAPTER_6,
    name: 'Salto Gigante Lunar',
    theme: 'Lua (0.16 g) + Salto e Vento',
    objective: 'Aproveita a baixa gravidade lunar com o trampolim e a ventoinha para alcançar o cesto distante.',
    winTitle: 'Um grande salto!',
    winExplanation:
      'Na Lua (0.16 g) a bola fica vários segundos no ar após o trampolim, dando tempo à ventoinha para a conduzir até ao outro lado do cenário.',
    planet: 'moon',
    gravity: { x: 0, y: 0.16 },
    fixedParts: [
      { id: 'l43-start', type: 'platform_static', x: 160, y: 340, width: 190, height: 24, angle: 0.24, locked: true },
      { id: 'l43-wall', type: 'platform_static', x: 760, y: 680, width: 32, height: 380, angle: 0, locked: true },
      { id: 'l43-goal-shelf', type: 'platform_static', x: 1320, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l43-goal', type: 'goal_basket', x: 1320, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l43-ball', type: 'ball_tennis', x: 105, y: 275, radius: 26, angle: 0, locked: true },
    ],
    inventory: { trampoline: 1, fan: 1 },
    referenceSolution: [
      { id: 'l43-sol-tramp', type: 'trampoline', x: 315, y: 780, angle: DEG15 },
      { id: 'l43-sol-fan', type: 'fan', x: 420, y: 140, angle: 0 },
    ],
  },

  // NÍVEL 44 — Catapulta Lunar (0.16 g + gangorra + rampa)
  {
    id: 'level-44',
    number: 44,
    chapter: CHAPTER_6,
    name: 'Catapulta Lunar',
    theme: 'Lua (0.16 g) + Alavanca',
    objective: 'Lança a bola de ténis com a gangorra na Lua e desvia-a com a rampa para o cesto.',
    winTitle: 'Lançamento lunar!',
    winExplanation:
      'Na Lua a gravidade é 1/6 da terrestre: a bola pesada cai devagar, mas ainda assim transfere impulso suficiente para catapultar a bola de ténis.',
    planet: 'moon',
    gravity: { x: 0, y: 0.16 },
    fixedParts: [
      { id: 'l44-iron-shelf', type: 'platform_static', x: 180, y: 160, width: 200, height: 24, angle: 0.36, locked: true },
      { id: 'l44-ten-rest', type: 'platform_static', x: 640, y: 785, width: 70, height: 20, angle: 0, locked: true },
      { id: 'l44-ten-stop', type: 'platform_static', x: 691, y: 715, width: 20, height: 90, angle: 0, locked: true },
      { id: 'l44-goal-shelf', type: 'platform_static', x: 700, y: 920, width: 220, height: 26, angle: 0, locked: true },
      { id: 'l44-goal', type: 'goal_basket', x: 700, y: 858, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l44-iron', type: 'ball_iron', x: 115, y: 80, radius: 28, angle: 0, locked: true },
      { id: 'l44-tennis', type: 'ball_tennis', x: 635, y: 690, radius: 26, angle: 0, locked: true },
    ],
    inventory: { seesaw: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l44-sol-seesaw', type: 'seesaw', x: 530, y: 740, angle: 0 },
      { id: 'l44-sol-ramp', type: 'ramp_wood', x: 440, y: 800, angle: -DEG15 },
    ],
  },

  // NÍVEL 45 — Slalom Espacial (Espaço 0 g + ventoinha + 2 ímanes)
  {
    id: 'level-45',
    number: 45,
    chapter: CHAPTER_6,
    name: 'Slalom Espacial',
    theme: 'Gravidade Zero (0 g) + Curvas',
    objective: 'Impulsiona a bola de ferro em 0 g e contorna a barreira com dois ímanes.',
    winTitle: 'Navegação de precisão!',
    winExplanation:
      'Sem gravidade para puxar a bola para baixo, dois ímanes posicionados em lados alternados dobram a sua trajetória em torno do obstáculo.',
    planet: 'space',
    gravity: { x: 0, y: 0 },
    fixedParts: [
      { id: 'l45-wall', type: 'platform_static', x: 640, y: 480, width: 34, height: 340, angle: 0, locked: true },
      { id: 'l45-bell', type: 'goal_bell', x: 1120, y: 440, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l45-iron', type: 'ball_iron', x: 240, y: 340, radius: 28, angle: 0, locked: true },
    ],
    inventory: { fan: 1, magnet: 2 },
    referenceSolution: [
      { id: 'l45-sol-fan', type: 'fan', x: 130, y: 410, angle: -DEG15 },
      { id: 'l45-sol-m1', type: 'magnet', x: 820, y: 480, angle: Math.PI },
      { id: 'l45-sol-m2', type: 'magnet', x: 1080, y: 520, angle: Math.PI },
    ],
  },

  // NÍVEL 46 — Ricochete Orbital (Espaço 0 g + 2 ventoinhas + rampa madeira)
  {
    id: 'level-46',
    number: 46,
    chapter: CHAPTER_6,
    name: 'Ricochete Orbital',
    theme: 'Gravidade Zero (0 g) + Reflexão',
    objective: 'Em 0 g, faz a bola de ténis viajar em linha reta, fazer ricochete na rampa e tocar na campainha.',
    winTitle: 'Ângulo orbital exato!',
    winExplanation:
      'Sem peso em 0 g, a bola move-se em linha reta (1.ª Lei de Newton) até bater na rampa inclinada e refletir para baixo na direção da segunda ventoinha.',
    planet: 'space',
    gravity: { x: 0, y: 0 },
    fixedParts: [
      { id: 'l46-wall', type: 'platform_static', x: 640, y: 600, width: 32, height: 420, angle: 0, locked: true },
      { id: 'l46-bell', type: 'goal_bell', x: 920, y: 660, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l46-ball', type: 'ball_tennis', x: 240, y: 260, radius: 26, angle: 0, locked: true },
    ],
    inventory: { fan: 2, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l46-sol-f1', type: 'fan', x: 120, y: 260, angle: 0 },
      { id: 'l46-sol-ramp', type: 'ramp_wood', x: 940, y: 300, angle: DEG15 * 2 },
      { id: 'l46-sol-f2', type: 'fan', x: 920, y: 440, angle: DEG15 * 6 },
    ],
  },

  // NÍVEL 47 — Separação Lunar (Lua 0.16 g + ventoinha + íman, 2 cestos)
  {
    id: 'level-47',
    number: 47,
    chapter: CHAPTER_6,
    name: 'Separação Lunar',
    theme: 'Lua (0.16 g) + Vento vs. Íman',
    objective: 'Na Lua, sopra a bola de ténis para o cesto alto e puxa a de ferro com o íman para baixo.',
    winTitle: 'Missão lunar completa!',
    winExplanation:
      'Na gravidade lunar de 0.16 g, a ventoinha levanta facilmente a bola leve enquanto o íman mantém a bola de ferro no percurso inferior.',
    planet: 'moon',
    gravity: { x: 0, y: 0.16 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l47-chute', type: 'platform_static', x: 230, y: 420, width: 240, height: 24, angle: 0.24, locked: true },
      { id: 'l47-iron-shelf', type: 'platform_static', x: 1200, y: 845, width: 180, height: 26, angle: 0, locked: true },
      { id: 'l47-iron-basket', type: 'goal_basket', x: 1200, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_iron', locked: true },
      { id: 'l47-ten-shelf', type: 'platform_static', x: 1380, y: 682, width: 180, height: 26, angle: 0, locked: true },
      { id: 'l47-ten-basket', type: 'goal_basket', x: 1380, y: 620, width: 130, height: 96, angle: 0, targetType: 'ball_tennis', locked: true },
    ],
    initialDynamicParts: [
      { id: 'l47-tennis', type: 'ball_tennis', x: 220, y: 355, radius: 26, angle: 0, locked: true },
      { id: 'l47-iron', type: 'ball_iron', x: 130, y: 335, radius: 28, angle: 0, locked: true },
    ],
    inventory: { fan: 1, magnet: 1 },
    referenceSolution: [
      { id: 'l47-sol-fan', type: 'fan', x: 400, y: 620, angle: -DEG15 * 2 },
      { id: 'l47-sol-mag', type: 'magnet', x: 1200, y: 920, angle: Math.PI },
    ],
  },

  // NÍVEL 48 — Órbita Dupla (Espaço 0 g + ventoinha + 2 ímanes em S)
  {
    id: 'level-48',
    number: 48,
    chapter: CHAPTER_6,
    name: 'Órbita Dupla',
    theme: 'Gravidade Zero (0 g) + Slalom em S',
    objective: 'Faz a bola metálica contornar duas barreiras opostas em 0 g até à campainha.',
    winTitle: 'Piloto espacial!',
    winExplanation:
      'Em gravidade zero, cada íman atua como um ponto de assistência gravitacional, curvando a rota primeiro para cima e depois para baixo.',
    planet: 'space',
    gravity: { x: 0, y: 0 },
    fixedParts: [
      { id: 'l48-wall1', type: 'platform_static', x: 540, y: 500, width: 30, height: 360, angle: 0, locked: true },
      { id: 'l48-wall2', type: 'platform_static', x: 960, y: 460, width: 30, height: 320, angle: 0, locked: true },
      { id: 'l48-bell', type: 'goal_bell', x: 1160, y: 440, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l48-iron', type: 'ball_iron', x: 240, y: 360, radius: 28, angle: 0, locked: true },
    ],
    inventory: { fan: 1, magnet: 2 },
    referenceSolution: [
      { id: 'l48-sol-fan', type: 'fan', x: 120, y: 420, angle: -DEG15 },
      { id: 'l48-sol-m1', type: 'magnet', x: 1060, y: 440, angle: Math.PI },
      { id: 'l48-sol-m2', type: 'magnet', x: 1180, y: 540, angle: Math.PI },
    ],
  },
];
