import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { CampaignLevel } from '../engine/types';

const DEG15 = ROTATION_SNAP_RAD;
const CHAPTER_5 = 'Capítulo 5 — Desafios de Precisão';

export const CAMPAIGN_PART_4: CampaignLevel[] = [
  // NÍVEL 29 — Ponte de Gelo Dupla (caixa + 2 rampas de gelo)
  {
    id: 'level-29',
    number: 29,
    chapter: CHAPTER_5,
    name: 'Ponte de Gelo Dupla',
    theme: 'Atrito Reduzido e Velocidade',
    objective: 'Alinha as duas rampas de gelo para a caixa atravessar o abismo até tocar na campainha.',
    winTitle: 'Deslize perfeito!',
    winExplanation:
      'Sem quase nenhum atrito nas duas rampas de gelo em sequência, a caixa ganha velocidade suficiente para vencer toda a distância até à campainha.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l29-start', type: 'platform_static', x: 180, y: 240, width: 220, height: 24, angle: 0.52, locked: true },
      { id: 'l29-bell-shelf', type: 'platform_static', x: 1120, y: 740, width: 160, height: 26, angle: 0, locked: true },
      { id: 'l29-bell', type: 'goal_bell', x: 1120, y: 685, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l29-box', type: 'box_wood', x: 135, y: 160, angle: 0.52, locked: true },
    ],
    inventory: { ramp_ice: 2, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l29-sol-i1', type: 'ramp_ice', x: 430, y: 420, angle: DEG15 },
      { id: 'l29-sol-i2', type: 'ramp_ice', x: 760, y: 580, angle: DEG15 },
    ],
  },

  // NÍVEL 30 — Ricochete Triplo (3 trampolins sobre 2 muros)
  {
    id: 'level-30',
    number: 30,
    chapter: CHAPTER_5,
    name: 'Ricochete Triplo',
    theme: 'Três Arcos Parabólicos',
    objective: 'Usa os três trampolins em sequência para fazer a bola saltar dois muros altos até ao cesto.',
    winTitle: 'Saltos em sequência!',
    winExplanation:
      'Cada trampolim devolve energia elástica na direção da sua inclinação, criando três arcos seguidos por cima dos muros.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l30-start', type: 'platform_static', x: 150, y: 240, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l30-wall1', type: 'platform_static', x: 520, y: 720, width: 30, height: 340, angle: 0, locked: true },
      { id: 'l30-wall2', type: 'platform_static', x: 1000, y: 720, width: 30, height: 340, angle: 0, locked: true },
      { id: 'l30-goal-shelf', type: 'platform_static', x: 1380, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l30-goal', type: 'goal_basket', x: 1380, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l30-ball', type: 'ball_tennis', x: 100, y: 175, radius: 26, angle: 0, locked: true },
    ],
    inventory: { trampoline: 3 },
    referenceSolution: [
      { id: 'l30-sol-t1', type: 'trampoline', x: 330, y: 700, angle: DEG15 },
      { id: 'l30-sol-t2', type: 'trampoline', x: 840, y: 760, angle: DEG15 },
      { id: 'l30-sol-t3', type: 'trampoline', x: 1180, y: 780, angle: DEG15 },
    ],
  },

  // NÍVEL 31 — Corredor de Vento (2 ventoinhas + rampa para cesto elevado)
  {
    id: 'level-31',
    number: 31,
    chapter: CHAPTER_5,
    name: 'Corredor de Vento',
    theme: 'Impulso Aéreo Contínuo',
    objective: 'Combina a rampa e duas ventoinhas para fazer a bola subir até ao cesto elevado.',
    winTitle: 'Corrente ascendente!',
    winExplanation:
      'Os jatos de ar das duas ventoinhas somam força ao longo do trajeto, vencendo a gravidade para elevar a bola até ao cesto superior.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l31-start', type: 'platform_static', x: 170, y: 340, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l31-goal-shelf', type: 'platform_static', x: 1260, y: 722, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l31-goal', type: 'goal_basket', x: 1260, y: 660, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l31-ball', type: 'ball_tennis', x: 115, y: 275, radius: 26, angle: 0, locked: true },
    ],
    inventory: { fan: 2, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l31-sol-r', type: 'ramp_wood', x: 380, y: 510, angle: DEG15 },
      { id: 'l31-sol-f1', type: 'fan', x: 560, y: 700, angle: -DEG15 * 2 },
      { id: 'l31-sol-f2', type: 'fan', x: 920, y: 580, angle: -DEG15 * 2 },
    ],
  },

  // NÍVEL 32 — Dominós em Escada (gelo + tapete + 6 dominós)
  {
    id: 'level-32',
    number: 32,
    chapter: CHAPTER_5,
    name: 'Dominós em Escada',
    theme: 'Reação em Cadeia Longa',
    objective: 'Acelera a bola pesada no gelo e no tapete para derrubar os 6 dominós até à campainha.',
    winTitle: 'Cadeia impecável!',
    winExplanation:
      'A bola de ferro transfere momento linear ao primeiro dominó, desencadeando uma onda mecânica que percorre todos os seis dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l32-start', type: 'platform_static', x: 180, y: 220, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l32-dom-shelf', type: 'platform_static', x: 1140, y: 600, width: 480, height: 26, angle: 0, locked: true },
      { id: 'l32-bell', type: 'goal_bell', x: 1265, y: 545, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l32-iron', type: 'ball_iron', x: 120, y: 150, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, conveyor: 1, domino: 6 },
    referenceSolution: [
      { id: 'l32-sol-ice', type: 'ramp_ice', x: 400, y: 380, angle: DEG15 },
      { id: 'l32-sol-conv', type: 'conveyor', x: 670, y: 530, angle: 0 },
      { id: 'l32-sol-d1', type: 'domino', x: 940, y: 542, angle: 0 },
      { id: 'l32-sol-d2', type: 'domino', x: 985, y: 542, angle: 0 },
      { id: 'l32-sol-d3', type: 'domino', x: 1030, y: 542, angle: 0 },
      { id: 'l32-sol-d4', type: 'domino', x: 1075, y: 542, angle: 0 },
      { id: 'l32-sol-d5', type: 'domino', x: 1120, y: 542, angle: 0 },
      { id: 'l32-sol-d6', type: 'domino', x: 1165, y: 542, angle: 0 },
    ],
  },

  // NÍVEL 33 — Balão em Zig-Zag (balão + 2 rampas de gelo + 1 rampa madeira)
  {
    id: 'level-33',
    number: 33,
    chapter: CHAPTER_5,
    name: 'Balão em Zig-Zag',
    theme: 'Impulsão Guiada',
    objective: 'Guia o balão por baixo dos dois tetos até tocar na campainha lá no alto.',
    winTitle: 'Subida em ziguezague!',
    winExplanation:
      'As rampas inclinadas funcionam como calhas invertidas para o balão de hélio, desviando a sua força ascendente para os lados.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l33-c1', type: 'platform_static', x: 460, y: 520, width: 260, height: 24, angle: 0, locked: true },
      { id: 'l33-c2', type: 'platform_static', x: 720, y: 200, width: 260, height: 24, angle: 0, locked: true },
      { id: 'l33-bell', type: 'goal_bell', x: 1010, y: 125, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [],
    inventory: { balloon_helium: 1, ramp_ice: 2, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l33-sol-b', type: 'balloon_helium', x: 380, y: 800, angle: 0 },
      { id: 'l33-sol-i1', type: 'ramp_ice', x: 470, y: 630, angle: -DEG15 },
      { id: 'l33-sol-i2', type: 'ramp_ice', x: 620, y: 380, angle: -DEG15 },
      { id: 'l33-sol-w', type: 'ramp_wood', x: 880, y: 220, angle: -DEG15 },
    ],
  },

  // NÍVEL 34 — Alavanca de Precisão (gangorra + tapete para cesto alto)
  {
    id: 'level-34',
    number: 34,
    chapter: CHAPTER_5,
    name: 'Alavanca de Precisão',
    theme: 'Momento e Transporte',
    objective: 'Catapulta a bola de ténis para o tapete rolante superior e leva-a até ao cesto.',
    winTitle: 'Passagem aérea perfeita!',
    winExplanation:
      'A energia potencial da bola de ferro é convertida em energia cinética na bola leve pela gangorra, alcançando o tapete superior.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l34-iron-shelf', type: 'platform_static', x: 200, y: 230, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l34-ten-rest', type: 'platform_static', x: 645, y: 785, width: 70, height: 20, angle: 0, locked: true },
      { id: 'l34-ten-stop', type: 'platform_static', x: 696, y: 715, width: 20, height: 90, angle: 0, locked: true },
      { id: 'l34-goal-shelf', type: 'platform_static', x: 90, y: 880, width: 140, height: 26, angle: 0, locked: true },
      { id: 'l34-goal', type: 'goal_basket', x: 90, y: 818, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l34-iron', type: 'ball_iron', x: 130, y: 155, radius: 28, angle: 0, locked: true },
      { id: 'l34-tennis', type: 'ball_tennis', x: 640, y: 690, radius: 26, angle: 0, locked: true },
    ],
    inventory: { seesaw: 1, conveyor: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l34-sol-seesaw', type: 'seesaw', x: 535, y: 740, angle: 0 },
      { id: 'l34-sol-conv', type: 'conveyor', x: 280, y: 780, angle: Math.PI },
    ],
  },

  // NÍVEL 35 — Íman em Arco (2 ímanes em curva à volta do muro)
  {
    id: 'level-35',
    number: 35,
    chapter: CHAPTER_5,
    name: 'Íman em Arco',
    theme: 'Curvatura Magnética Dupla',
    objective: 'Usa os dois ímanes para curvar a bola de ferro à volta do obstáculo até à campainha.',
    winTitle: 'Órbita magnética dupla!',
    winExplanation:
      'Cada íman exerce uma atração progressiva na bola ferromagnética; posicionados em sequência, desenham uma trajetória em arco suave.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l35-start', type: 'platform_static', x: 170, y: 210, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l35-wall', type: 'platform_static', x: 660, y: 700, width: 32, height: 360, angle: 0, locked: true },
      { id: 'l35-bell', type: 'goal_bell', x: 1120, y: 600, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l35-iron', type: 'ball_iron', x: 115, y: 140, radius: 28, angle: 0, locked: true },
    ],
    inventory: { magnet: 2, ramp_ice: 1 },
    referenceSolution: [
      { id: 'l35-sol-ice', type: 'ramp_ice', x: 420, y: 340, angle: DEG15 },
      { id: 'l35-sol-m1', type: 'magnet', x: 780, y: 300, angle: Math.PI },
      { id: 'l35-sol-m2', type: 'magnet', x: 980, y: 540, angle: Math.PI },
    ],
  },

  // NÍVEL 36 — Caixa Voadora (caixa + gelo + trampolim + ventoinha)
  {
    id: 'level-36',
    number: 36,
    chapter: CHAPTER_5,
    name: 'Caixa Voadora',
    theme: 'Atrito, Salto e Vento',
    objective: 'Faz a caixa escorregar no gelo, saltar no trampolim e apanhar o vento até à campainha.',
    winTitle: 'A caixa levantou voo!',
    winExplanation:
      'Mesmo um bloco quadrado ganha impulso elástico no trampolim quando acelerado previamente numa rampa de gelo quase sem atrito.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l36-start', type: 'platform_static', x: 170, y: 230, width: 200, height: 24, angle: 0.52, locked: true },
      { id: 'l36-wall', type: 'platform_static', x: 860, y: 740, width: 32, height: 300, angle: 0, locked: true },
      { id: 'l36-bell', type: 'goal_bell', x: 980, y: 630, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l36-box', type: 'box_wood', x: 125, y: 150, angle: 0.52, locked: true },
    ],
    inventory: { ramp_ice: 1, trampoline: 1, fan: 1 },
    referenceSolution: [
      { id: 'l36-sol-ice', type: 'ramp_ice', x: 400, y: 400, angle: DEG15 },
      { id: 'l36-sol-tramp', type: 'trampoline', x: 760, y: 760, angle: 0 },
      { id: 'l36-sol-fan', type: 'fan', x: 600, y: 740, angle: -DEG15 * 2 },
    ],
  },

  // NÍVEL 37 — Dupla Seleção Rápida (gelo + ventoinha + íman, 2 cestos)
  {
    id: 'level-37',
    number: 37,
    chapter: CHAPTER_5,
    name: 'Dupla Seleção Rápida',
    theme: 'Separação por Massa e Magnetismo',
    objective: 'Envia a bola de ténis pelo ar até ao cesto distante e atrai a de ferro com o íman.',
    winTitle: 'Triagem perfeita!',
    winExplanation:
      'A rampa de gelo acelera ambas, mas o vento eleva a bola leve de ténis enquanto o íman captura apenas a bola de ferro.',
    gravity: { x: 0, y: 1 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l37-chute', type: 'platform_static', x: 220, y: 240, width: 240, height: 24, angle: 0.24, locked: true },
      { id: 'l37-iron-shelf', type: 'platform_static', x: 850, y: 845, width: 140, height: 26, angle: 0, locked: true },
      { id: 'l37-iron-basket', type: 'goal_basket', x: 850, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_iron', locked: true },
      { id: 'l37-ten-shelf', type: 'platform_static', x: 1040, y: 822, width: 140, height: 26, angle: 0, locked: true },
      { id: 'l37-ten-basket', type: 'goal_basket', x: 1040, y: 760, width: 130, height: 96, angle: 0, targetType: 'ball_tennis', locked: true },
    ],
    initialDynamicParts: [
      { id: 'l37-tennis', type: 'ball_tennis', x: 220, y: 175, radius: 26, angle: 0, locked: true },
      { id: 'l37-iron', type: 'ball_iron', x: 135, y: 155, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, fan: 1, magnet: 1 },
    referenceSolution: [
      { id: 'l37-sol-ice', type: 'ramp_ice', x: 460, y: 390, angle: DEG15 },
      { id: 'l37-sol-fan', type: 'fan', x: 640, y: 600, angle: -DEG15 * 2 },
      { id: 'l37-sol-mag', type: 'magnet', x: 850, y: 920, angle: Math.PI },
    ],
  },

  // NÍVEL 38 — Gangorra em Cadeia (gangorra + trampolim + 4 dominós)
  {
    id: 'level-38',
    number: 38,
    chapter: CHAPTER_5,
    name: 'Gangorra em Cadeia',
    theme: 'Alavanca, Salto e Dominós',
    objective: 'Catapulta a bola pelo trampolim para atingir a fila de dominós lá em cima.',
    winTitle: 'Combo mestre de alavanca!',
    winExplanation:
      'A gangorra lança a bola contra o trampolim inclinado, que redireciona a energia exatamente para derrubar a sequência de dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l38-iron-shelf', type: 'platform_static', x: 200, y: 230, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l38-ten-rest', type: 'platform_static', x: 645, y: 785, width: 70, height: 20, angle: 0, locked: true },
      { id: 'l38-ten-stop', type: 'platform_static', x: 696, y: 715, width: 20, height: 90, angle: 0, locked: true },
      { id: 'l38-dom-shelf', type: 'platform_static', x: 1200, y: 678, width: 400, height: 26, angle: 0, locked: true },
      { id: 'l38-bell', type: 'goal_bell', x: 1320, y: 623, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l38-iron', type: 'ball_iron', x: 130, y: 155, radius: 28, angle: 0, locked: true },
      { id: 'l38-tennis', type: 'ball_tennis', x: 640, y: 690, radius: 26, angle: 0, locked: true },
    ],
    inventory: { seesaw: 1, trampoline: 1, domino: 4 },
    referenceSolution: [
      { id: 'l38-sol-seesaw', type: 'seesaw', x: 535, y: 740, angle: 0 },
      { id: 'l38-sol-tramp', type: 'trampoline', x: 600, y: 390, angle: DEG15 * 5 },
      { id: 'l38-sol-d1', type: 'domino', x: 1060, y: 620, angle: 0 },
      { id: 'l38-sol-d2', type: 'domino', x: 1105, y: 620, angle: 0 },
      { id: 'l38-sol-d3', type: 'domino', x: 1150, y: 620, angle: 0 },
      { id: 'l38-sol-d4', type: 'domino', x: 1195, y: 620, angle: 0 },
    ],
  },
];
