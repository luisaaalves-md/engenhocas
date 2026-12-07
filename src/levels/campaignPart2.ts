import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { CampaignLevel } from '../engine/types';

const DEG15 = ROTATION_SNAP_RAD;
const CHAPTER_2 = 'Capítulo 2 — Combinações';
const CHAPTER_3 = 'Capítulo 3 — Engenhocas Complexas';

export const CAMPAIGN_PART_2: CampaignLevel[] = [
  // NÍVEL 9 — Duplo Ressalto (2 trampolins)
  {
    id: 'level-9',
    number: 9,
    chapter: CHAPTER_2,
    name: 'Duplo Ressalto',
    theme: 'Energia Elástica em Cadeia',
    objective: 'Faz a bola atravessar dois muros usando os dois trampolins até ao cesto.',
    winTitle: 'Dois saltos certeiros!',
    winExplanation:
      'Cada trampolim devolve energia elástica ao longo da sua inclinação. Combinando dois saltos em arco parabólico, a bola ultrapassa ambos os muros.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l9-start', type: 'platform_static', x: 170, y: 240, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l9-wall1', type: 'platform_static', x: 560, y: 740, width: 30, height: 320, angle: 0, locked: true },
      { id: 'l9-wall2', type: 'platform_static', x: 1050, y: 750, width: 30, height: 300, angle: 0, locked: true },
      { id: 'l9-goal-shelf', type: 'platform_static', x: 1360, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l9-goal', type: 'goal_basket', x: 1360, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l9-ball', type: 'ball_tennis', x: 110, y: 175, radius: 26, angle: 0, locked: true },
    ],
    inventory: { trampoline: 2, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l9-sol-t1', type: 'trampoline', x: 350, y: 690, angle: DEG15 },
      { id: 'l9-sol-t2', type: 'trampoline', x: 790, y: 760, angle: DEG15 },
    ],
  },

  // NÍVEL 10 — Tapete Expresso (rampa de gelo + tapete rolante)
  {
    id: 'level-10',
    number: 10,
    chapter: CHAPTER_2,
    name: 'Tapete Expresso',
    theme: 'Movimento Contínuo e Atrito',
    objective: 'Guia a caixa pelo gelo e pelo tapete rolante até tocar na campainha.',
    winTitle: 'Entrega expressa!',
    winExplanation:
      'A rampa de gelo acelera a caixa quase sem atrito e o tapete rolante mantém uma velocidade horizontal constante até à campainha.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l10-start', type: 'platform_static', x: 190, y: 260, width: 220, height: 24, angle: 0.52, locked: true },
      { id: 'l10-bell-shelf', type: 'platform_static', x: 1030, y: 660, width: 140, height: 24, angle: 0, locked: true },
      { id: 'l10-bell', type: 'goal_bell', x: 1030, y: 605, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l10-box', type: 'box_wood', x: 145, y: 180, angle: 0.52, locked: true },
    ],
    inventory: { ramp_ice: 1, conveyor: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l10-sol-ice', type: 'ramp_ice', x: 410, y: 430, angle: DEG15 },
      { id: 'l10-sol-conv', type: 'conveyor', x: 740, y: 580, angle: 0 },
    ],
  },

  // NÍVEL 11 — Desvio no Ar (trampolim + ventoinha)
  {
    id: 'level-11',
    number: 11,
    chapter: CHAPTER_2,
    name: 'Desvio no Ar',
    theme: 'Energia Elástica e Força do Ar',
    objective: 'Salta no trampolim e usa a ventoinha lá em cima para empurrar a bola para o cesto.',
    winTitle: 'Curva no ar!',
    winExplanation:
      'O trampolim dá à bola energia para subir na vertical e, no ponto mais alto, a ventoinha aplica uma força lateral que muda a trajetória para a direita.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l11-start', type: 'platform_static', x: 180, y: 230, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l11-wall', type: 'platform_static', x: 640, y: 660, width: 32, height: 420, angle: 0, locked: true },
      { id: 'l11-goal-shelf', type: 'platform_static', x: 1000, y: 802, width: 240, height: 26, angle: 0, locked: true },
      { id: 'l11-goal', type: 'goal_basket', x: 1000, y: 740, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l11-ball', type: 'ball_tennis', x: 120, y: 165, radius: 26, angle: 0, locked: true },
    ],
    inventory: { trampoline: 1, fan: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l11-sol-tramp', type: 'trampoline', x: 380, y: 740, angle: 0 },
      { id: 'l11-sol-fan', type: 'fan', x: 280, y: 340, angle: 0 },
    ],
  },

  // NÍVEL 12 — Peso Pesado no Gelo (bola de ferro + gelo + dominós)
  {
    id: 'level-12',
    number: 12,
    chapter: CHAPTER_2,
    name: 'Peso Pesado no Gelo',
    theme: 'Inércia e Reação em Cadeia',
    objective: 'Faz a bola de ferro deslizar pelo gelo e derrubar os dominós até à campainha.',
    winTitle: 'Força imparável!',
    winExplanation:
      'Com pouca resistência no gelo, a bola de ferro pesada ganha grande quantidade de movimento e derruba facilmente toda a fila de dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l12-start', type: 'platform_static', x: 180, y: 260, width: 220, height: 24, angle: 0.28, locked: true },
      { id: 'l12-shelf', type: 'platform_static', x: 1020, y: 560, width: 460, height: 26, angle: 0, locked: true },
      { id: 'l12-bell', type: 'goal_bell', x: 1200, y: 505, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l12-iron', type: 'ball_iron', x: 120, y: 185, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 2, domino: 5 },
    referenceSolution: [
      { id: 'l12-sol-i1', type: 'ramp_ice', x: 430, y: 400, angle: DEG15 },
      { id: 'l12-sol-i2', type: 'ramp_ice', x: 690, y: 490, angle: DEG15 },
      { id: 'l12-sol-d1', type: 'domino', x: 960, y: 502, angle: 0 },
      { id: 'l12-sol-d2', type: 'domino', x: 1005, y: 502, angle: 0 },
      { id: 'l12-sol-d3', type: 'domino', x: 1050, y: 502, angle: 0 },
      { id: 'l12-sol-d4', type: 'domino', x: 1095, y: 502, angle: 0 },
      { id: 'l12-sol-d5', type: 'domino', x: 1140, y: 502, angle: 0 },
    ],
  },

  // NÍVEL 13 — Alavanca em Cadeia (gangorra + rampa + dominós)
  {
    id: 'level-13',
    number: 13,
    chapter: CHAPTER_2,
    name: 'Alavanca em Cadeia',
    theme: 'Alavanca e Momento',
    objective: 'Catapulta a bola de ténis para a prateleira superior e derruba os dominós até à campainha.',
    winTitle: 'Lançamento certeiro!',
    winExplanation:
      'A gangorra transformou a queda da bola pesada num lançamento para cima, levando energia até aos dominós no andar superior.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l13-iron-shelf', type: 'platform_static', x: 240, y: 230, width: 220, height: 24, angle: 0.24, locked: true },
      { id: 'l13-ten-rest', type: 'platform_static', x: 695, y: 785, width: 70, height: 20, angle: 0, locked: true },
      { id: 'l13-ten-stop', type: 'platform_static', x: 746, y: 715, width: 20, height: 90, angle: 0, locked: true },
      { id: 'l13-upper-shelf', type: 'platform_static', x: 320, y: 540, width: 380, height: 26, angle: 0, locked: true },
      { id: 'l13-bell', type: 'goal_bell', x: 170, y: 485, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l13-iron', type: 'ball_iron', x: 165, y: 155, radius: 28, angle: 0, locked: true },
      { id: 'l13-tennis', type: 'ball_tennis', x: 690, y: 690, radius: 26, angle: 0, locked: true },
    ],
    inventory: { seesaw: 1, ramp_wood: 1, domino: 4 },
    referenceSolution: [
      { id: 'l13-sol-seesaw', type: 'seesaw', x: 585, y: 740, angle: 0 },
      { id: 'l13-sol-ramp', type: 'ramp_wood', x: 650, y: 460, angle: -DEG15 },
      { id: 'l13-sol-d1', type: 'domino', x: 400, y: 482, angle: 0 },
      { id: 'l13-sol-d2', type: 'domino', x: 355, y: 482, angle: 0 },
      { id: 'l13-sol-d3', type: 'domino', x: 310, y: 482, angle: 0 },
      { id: 'l13-sol-d4', type: 'domino', x: 265, y: 482, angle: 0 },
    ],
  },

  // NÍVEL 14 — Balão Guiado (impulsão + rampa teto invertida)
  {
    id: 'level-14',
    number: 14,
    chapter: CHAPTER_3,
    name: 'Balão Guiado',
    theme: 'Impulsão e Plano Inclinado',
    objective: 'Usa as rampas inclinadas como guia para o balão subir de lado até tocar na campainha.',
    winTitle: 'Navegação aérea!',
    winExplanation:
      'Como o balão é empurrado para cima pela impulsão, uma rampa inclinada por cima funciona como um teto escorregadio que o orienta para o lado!',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l14-ceiling', type: 'platform_static', x: 500, y: 440, width: 280, height: 24, angle: 0, locked: true },
      { id: 'l14-bell', type: 'goal_bell', x: 880, y: 180, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [],
    inventory: { balloon_helium: 1, ramp_ice: 2, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l14-sol-b', type: 'balloon_helium', x: 420, y: 760, angle: 0 },
      { id: 'l14-sol-r1', type: 'ramp_ice', x: 500, y: 580, angle: -DEG15 },
      { id: 'l14-sol-r2', type: 'ramp_ice', x: 760, y: 280, angle: -DEG15 },
    ],
  },

  // NÍVEL 15 — Ponte Magnética (tapete rolante + íman, 2 cestos)
  {
    id: 'level-15',
    number: 15,
    chapter: CHAPTER_3,
    name: 'Ponte Magnética',
    theme: 'Movimento Contínuo e Magnetismo',
    objective: 'Transporta as duas bolas no tapete e usa o íman para desviar a de ferro até ao seu cesto.',
    winTitle: 'Separação na ponte!',
    winExplanation:
      'Ambas as bolas avançam juntas no tapete rolante, mas apenas a bola metálica sente a força do íman ao cair, entrando no cesto certo.',
    gravity: { x: 0, y: 1 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l15-chute', type: 'platform_static', x: 240, y: 230, width: 240, height: 24, angle: 0.22, locked: true },
      { id: 'l15-ten-shelf', type: 'platform_static', x: 800, y: 845, width: 150, height: 26, angle: 0, locked: true },
      { id: 'l15-ten-basket', type: 'goal_basket', x: 800, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_tennis', locked: true },
      { id: 'l15-iron-shelf', type: 'platform_static', x: 960, y: 845, width: 150, height: 26, angle: 0, locked: true },
      { id: 'l15-iron-basket', type: 'goal_basket', x: 960, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_iron', locked: true },
    ],
    initialDynamicParts: [
      { id: 'l15-tennis', type: 'ball_tennis', x: 230, y: 165, radius: 26, angle: 0, locked: true },
      { id: 'l15-iron', type: 'ball_iron', x: 145, y: 145, radius: 28, angle: 0, locked: true },
    ],
    inventory: { conveyor: 1, magnet: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l15-sol-conv', type: 'conveyor', x: 460, y: 380, angle: 0 },
      { id: 'l15-sol-mag', type: 'magnet', x: 1120, y: 740, angle: Math.PI },
    ],
  },

  // NÍVEL 16 — Elevador de Vento (2 ventoinhas + tapete rolante)
  {
    id: 'level-16',
    number: 16,
    chapter: CHAPTER_3,
    name: 'Elevador de Vento',
    theme: 'Força do Ar e Transporte',
    objective: 'Eleva a bola com as ventoinhas até ao tapete rolante lá em cima para chegar ao cesto.',
    winTitle: 'Subida e transporte!',
    winExplanation:
      'As ventoinhas vencem a gravidade para elevar a bola leve até ao segundo andar, onde o tapete rolante a conduz suavemente ao cesto.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l16-start', type: 'platform_static', x: 170, y: 580, width: 200, height: 24, angle: 0.22, locked: true },
      { id: 'l16-goal-shelf', type: 'platform_static', x: 1240, y: 480, width: 200, height: 26, angle: 0, locked: true },
      { id: 'l16-goal', type: 'goal_basket', x: 1240, y: 418, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l16-ball', type: 'ball_tennis', x: 110, y: 515, radius: 26, angle: 0, locked: true },
    ],
    inventory: { fan: 2, conveyor: 1 },
    referenceSolution: [
      { id: 'l16-sol-f1', type: 'fan', x: 340, y: 760, angle: -DEG15 * 4 },
      { id: 'l16-sol-f2', type: 'fan', x: 520, y: 580, angle: -DEG15 * 3 },
      { id: 'l16-sol-conv', type: 'conveyor', x: 960, y: 440, angle: 0 },
    ],
  },

  // NÍVEL 17 — Curva Magnética (gelo + íman + dominós)
  {
    id: 'level-17',
    number: 17,
    chapter: CHAPTER_3,
    name: 'Curva Magnética',
    theme: 'Atrito, Magnetismo e Dominós',
    objective: 'Acelera a bola de ferro no gelo e usa o íman para a puxar contra os dominós.',
    winTitle: 'Trajetória curvada!',
    winExplanation:
      'Sem atrito no gelo, a bola de ferro cai rapidamente; o íman curva a sua trajetória no ar na direção exata para derrubar os dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l17-start', type: 'platform_static', x: 200, y: 220, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l17-dom-shelf', type: 'platform_static', x: 960, y: 660, width: 420, height: 26, angle: 0, locked: true },
      { id: 'l17-bell', type: 'goal_bell', x: 1120, y: 605, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l17-iron', type: 'ball_iron', x: 140, y: 150, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, magnet: 1, domino: 4 },
    referenceSolution: [
      { id: 'l17-sol-ice', type: 'ramp_ice', x: 430, y: 360, angle: DEG15 },
      { id: 'l17-sol-mag', type: 'magnet', x: 820, y: 550, angle: Math.PI },
      { id: 'l17-sol-d1', type: 'domino', x: 890, y: 602, angle: 0 },
      { id: 'l17-sol-d2', type: 'domino', x: 935, y: 602, angle: 0 },
      { id: 'l17-sol-d3', type: 'domino', x: 980, y: 602, angle: 0 },
      { id: 'l17-sol-d4', type: 'domino', x: 1025, y: 602, angle: 0 },
    ],
  },

  // NÍVEL 18 — Catapulta Dupla (gangorra + trampolim)
  {
    id: 'level-18',
    number: 18,
    chapter: CHAPTER_3,
    name: 'Catapulta Dupla',
    theme: 'Alavanca e Energia Elástica',
    objective: 'Catapulta a bola de ténis com a gangorra para atingir o trampolim inclinado e passar o muro.',
    winTitle: 'Combo de catapultas!',
    winExplanation:
      'A gangorra transfere o peso da bola de ferro num salto inicial; o trampolim acrescenta energia elástica e aponta a bola por cima do muro.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l18-iron-shelf', type: 'platform_static', x: 200, y: 230, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l18-ten-rest', type: 'platform_static', x: 645, y: 785, width: 70, height: 20, angle: 0, locked: true },
      { id: 'l18-ten-stop', type: 'platform_static', x: 696, y: 715, width: 20, height: 90, angle: 0, locked: true },
      { id: 'l18-wall', type: 'platform_static', x: 940, y: 660, width: 32, height: 420, angle: 0, locked: true },
      { id: 'l18-goal-shelf', type: 'platform_static', x: 1340, y: 845, width: 240, height: 28, angle: 0, locked: true },
      { id: 'l18-goal', type: 'goal_basket', x: 1340, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l18-iron', type: 'ball_iron', x: 130, y: 155, radius: 28, angle: 0, locked: true },
      { id: 'l18-tennis', type: 'ball_tennis', x: 640, y: 690, radius: 26, angle: 0, locked: true },
    ],
    inventory: { seesaw: 1, trampoline: 1 },
    referenceSolution: [
      { id: 'l18-sol-seesaw', type: 'seesaw', x: 535, y: 740, angle: 0 },
      { id: 'l18-sol-tramp', type: 'trampoline', x: 600, y: 390, angle: DEG15 * 5 },
    ],
  },
];
