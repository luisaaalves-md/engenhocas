import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { CampaignLevel } from '../engine/types';

const DEG15 = ROTATION_SNAP_RAD;
const CHAPTER_7 = 'Capítulo 7 — Grandes Máquinas';

export const CAMPAIGN_PART_6: CampaignLevel[] = [
  // NÍVEL 49 — Balão e Trampolim (balão + gelo + trampolim sobre muro)
  {
    id: 'level-49',
    number: 49,
    chapter: CHAPTER_7,
    name: 'Balão e Trampolim',
    theme: 'Impulsão e Salto Alto',
    objective: 'Usa o balão para soltar a bola pelo gelo e fazê-la saltar o muro com o trampolim.',
    winTitle: 'Sincronia perfeita!',
    winExplanation:
      'O balão inicia a reação por impulsão, o gelo garante velocidade na descida e o trampolim converte essa queda num salto sobre o muro.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l49-ledge', type: 'platform_static', x: 240, y: 260, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l49-wall', type: 'platform_static', x: 880, y: 680, width: 32, height: 380, angle: 0, locked: true },
      { id: 'l49-goal-shelf', type: 'platform_static', x: 950, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l49-goal', type: 'goal_basket', x: 950, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l49-ball', type: 'ball_tennis', x: 239, y: 223, radius: 26, angle: 0, locked: true },
    ],
    inventory: { balloon_helium: 1, ramp_ice: 1, trampoline: 1 },
    referenceSolution: [
      { id: 'l49-sol-bal', type: 'balloon_helium', x: 196, y: 500, angle: 0 },
      { id: 'l49-sol-ice', type: 'ramp_ice', x: 380, y: 390, angle: DEG15 },
      { id: 'l49-sol-tramp', type: 'trampoline', x: 640, y: 740, angle: DEG15 },
    ],
  },

  // NÍVEL 50 — Fábrica de Gelo e Vento (gelo + tapete + 2 ventoinhas)
  {
    id: 'level-50',
    number: 50,
    chapter: CHAPTER_7,
    name: 'Fábrica de Gelo e Vento',
    theme: '4 Etapas Contínuas',
    objective: 'Combina gelo, tapete e duas ventoinhas para guiar a bola por cima do muro até ao cesto.',
    winTitle: 'Produção em alta velocidade!',
    winExplanation:
      'Cada peça mantém ou aumenta a energia cinética da bola, garantindo que supera o obstáculo central até ao objetivo.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l50-start', type: 'platform_static', x: 160, y: 220, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l50-wall', type: 'platform_static', x: 960, y: 700, width: 32, height: 340, angle: 0, locked: true },
      { id: 'l50-goal-shelf', type: 'platform_static', x: 1280, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l50-goal', type: 'goal_basket', x: 1280, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l50-ball', type: 'ball_tennis', x: 105, y: 155, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, conveyor: 1, fan: 2 },
    referenceSolution: [
      { id: 'l50-sol-ice', type: 'ramp_ice', x: 380, y: 370, angle: DEG15 },
      { id: 'l50-sol-conv', type: 'conveyor', x: 600, y: 500, angle: 0 },
      { id: 'l50-sol-f1', type: 'fan', x: 780, y: 580, angle: -DEG15 * 2 },
      { id: 'l50-sol-f2', type: 'fan', x: 940, y: 380, angle: DEG15 },
    ],
  },

  // NÍVEL 51 — Trio Magnético (gelo + tapete + íman + 5 dominós)
  {
    id: 'level-51',
    number: 51,
    chapter: CHAPTER_7,
    name: 'Trio Magnético',
    theme: 'Atrito, Transporte, Íman e Dominós',
    objective: 'Conduz a bola de ferro pelo gelo e tapete, desvia-a com o íman e derruba os dominós.',
    winTitle: 'Engenhoca magnética perfeita!',
    winExplanation:
      'Depois de ganhar impulso no tapete, a bola de ferro é puxada pelo íman exatamente para a altura da prateleira dos dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l51-start', type: 'platform_static', x: 160, y: 210, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l51-dom-shelf', type: 'platform_static', x: 1120, y: 700, width: 420, height: 26, angle: 0, locked: true },
      { id: 'l51-bell', type: 'goal_bell', x: 1220, y: 645, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l51-iron', type: 'ball_iron', x: 105, y: 140, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, conveyor: 1, magnet: 1, domino: 5 },
    referenceSolution: [
      { id: 'l51-sol-ice', type: 'ramp_ice', x: 370, y: 360, angle: DEG15 },
      { id: 'l51-sol-conv', type: 'conveyor', x: 600, y: 490, angle: 0 },
      { id: 'l51-sol-mag', type: 'magnet', x: 1020, y: 780, angle: Math.PI },
      { id: 'l51-sol-d1', type: 'domino', x: 940, y: 642, angle: 0 },
      { id: 'l51-sol-d2', type: 'domino', x: 985, y: 642, angle: 0 },
      { id: 'l51-sol-d3', type: 'domino', x: 1030, y: 642, angle: 0 },
      { id: 'l51-sol-d4', type: 'domino', x: 1075, y: 642, angle: 0 },
      { id: 'l51-sol-d5', type: 'domino', x: 1120, y: 642, angle: 0 },
    ],
  },

  // NÍVEL 52 — Catapulta em Cascata (gangorra + trampolim + ventoinha sobre 2 muros)
  {
    id: 'level-52',
    number: 52,
    chapter: CHAPTER_7,
    name: 'Catapulta em Cascata',
    theme: 'Alavanca, Elasticidade e Vento',
    objective: 'Catapulta a bola, faz ricochete no trampolim superior e usa o vento para cruzar o segundo muro.',
    winTitle: 'Engenharia acrobática!',
    winExplanation:
      'A soma de alavanca mecânica, ressalto elástico e força aerodinâmica leva a bola através de dois muros espaçados.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l52-iron-shelf', type: 'platform_static', x: 200, y: 230, width: 200, height: 24, angle: 0.24, locked: true },
      { id: 'l52-ten-rest', type: 'platform_static', x: 645, y: 785, width: 70, height: 20, angle: 0, locked: true },
      { id: 'l52-ten-stop', type: 'platform_static', x: 696, y: 715, width: 20, height: 90, angle: 0, locked: true },
      { id: 'l52-wall1', type: 'platform_static', x: 880, y: 700, width: 30, height: 340, angle: 0, locked: true },
      { id: 'l52-wall2', type: 'platform_static', x: 1140, y: 740, width: 30, height: 280, angle: 0, locked: true },
      { id: 'l52-goal-shelf', type: 'platform_static', x: 1380, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l52-goal', type: 'goal_basket', x: 1380, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l52-iron', type: 'ball_iron', x: 130, y: 155, radius: 28, angle: 0, locked: true },
      { id: 'l52-tennis', type: 'ball_tennis', x: 640, y: 690, radius: 26, angle: 0, locked: true },
    ],
    inventory: { seesaw: 1, trampoline: 1, fan: 1 },
    referenceSolution: [
      { id: 'l52-sol-seesaw', type: 'seesaw', x: 535, y: 740, angle: 0 },
      { id: 'l52-sol-tramp', type: 'trampoline', x: 600, y: 390, angle: DEG15 * 5 },
      { id: 'l52-sol-fan', type: 'fan', x: 960, y: 460, angle: 0 },
    ],
  },

  // NÍVEL 53 — Correio Aéreo Marciano (Marte 0.38 g + balão + tapete + trampolim + dominós)
  {
    id: 'level-53',
    number: 53,
    chapter: CHAPTER_7,
    name: 'Correio Aéreo Marciano',
    theme: 'Marte (0.38 g) + 4 Etapas',
    objective: 'Em Marte, usa balão, tapete, trampolim e dominós para fazer soar a campainha!',
    winTitle: 'Correio entregue em Marte!',
    winExplanation:
      'Em Marte (0.38 g), o balão aciona o arranque, o tapete acelera a bola até ao trampolim e os dominós completam o sinal.',
    planet: 'mars',
    gravity: { x: 0, y: 0.38 },
    fixedParts: [
      { id: 'l53-ledge', type: 'platform_static', x: 240, y: 300, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l53-dom-shelf', type: 'platform_static', x: 1260, y: 638, width: 380, height: 26, angle: 0, locked: true },
      { id: 'l53-bell', type: 'goal_bell', x: 1380, y: 583, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l53-ball', type: 'ball_tennis', x: 239, y: 263, radius: 26, angle: 0, locked: true },
    ],
    inventory: { balloon_helium: 1, conveyor: 1, trampoline: 1, domino: 4 },
    referenceSolution: [
      { id: 'l53-sol-bal', type: 'balloon_helium', x: 196, y: 540, angle: 0 },
      { id: 'l53-sol-conv', type: 'conveyor', x: 420, y: 480, angle: 0 },
      { id: 'l53-sol-tramp', type: 'trampoline', x: 720, y: 740, angle: DEG15 },
      { id: 'l53-sol-d1', type: 'domino', x: 1120, y: 580, angle: 0 },
      { id: 'l53-sol-d2', type: 'domino', x: 1165, y: 580, angle: 0 },
      { id: 'l53-sol-d3', type: 'domino', x: 1210, y: 580, angle: 0 },
      { id: 'l53-sol-d4', type: 'domino', x: 1255, y: 580, angle: 0 },
    ],
  },

  // NÍVEL 54 — Cruzamento Duplo (gelo + trampolim + íman, 2 cestos)
  {
    id: 'level-54',
    number: 54,
    chapter: CHAPTER_7,
    name: 'Cruzamento Duplo',
    theme: 'Elasticidade e Magnetismo',
    objective: 'Lança as duas bolas no trampolim e usa o íman para desviar a de ferro antes do salto longo.',
    winTitle: 'Cruzamento perfeito!',
    winExplanation:
      'Depois da rampa de gelo e do trampolim, o íman trava e atrai apenas a bola de ferro para o seu cesto enquanto a bola leve continua até ao cesto distante.',
    gravity: { x: 0, y: 1 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l54-chute', type: 'platform_static', x: 200, y: 220, width: 240, height: 24, angle: 0.24, locked: true },
      { id: 'l54-iron-shelf', type: 'platform_static', x: 1220, y: 845, width: 140, height: 26, angle: 0, locked: true },
      { id: 'l54-iron-basket', type: 'goal_basket', x: 1220, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_iron', locked: true },
      { id: 'l54-ten-shelf', type: 'platform_static', x: 1420, y: 522, width: 150, height: 26, angle: 0, locked: true },
      { id: 'l54-ten-basket', type: 'goal_basket', x: 1420, y: 460, width: 130, height: 96, angle: 0, targetType: 'ball_tennis', locked: true },
    ],
    initialDynamicParts: [
      { id: 'l54-tennis', type: 'ball_tennis', x: 215, y: 155, radius: 26, angle: 0, locked: true },
      { id: 'l54-iron', type: 'ball_iron', x: 120, y: 135, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, trampoline: 1, magnet: 1 },
    referenceSolution: [
      { id: 'l54-sol-ice', type: 'ramp_ice', x: 420, y: 380, angle: DEG15 },
      { id: 'l54-sol-tramp', type: 'trampoline', x: 720, y: 690, angle: DEG15 },
      { id: 'l54-sol-mag', type: 'magnet', x: 1220, y: 920, angle: Math.PI },
    ],
  },

  // NÍVEL 55 — Expresso Lunar (Lua 0.16 g + gelo + tapete + ventoinha + dominós)
  {
    id: 'level-55',
    number: 55,
    chapter: CHAPTER_7,
    name: 'Expresso Lunar',
    theme: 'Lua (0.16 g) + 4 Etapas',
    objective: 'Na Lua, faz a bola percorrer gelo, tapete e jato de vento até derrubar os dominós.',
    winTitle: 'Expresso lunar pontual!',
    winExplanation:
      'Na gravidade lunar de 0.16 g, uma pequena inclinação do vento eleva suavemente a bola desde o tapete até aos dominós no andar superior.',
    planet: 'moon',
    gravity: { x: 0, y: 0.16 },
    fixedParts: [
      { id: 'l55-start', type: 'platform_static', x: 170, y: 230, width: 190, height: 24, angle: 0.24, locked: true },
      { id: 'l55-dom-shelf', type: 'platform_static', x: 1300, y: 478, width: 380, height: 26, angle: 0, locked: true },
      { id: 'l55-bell', type: 'goal_bell', x: 1410, y: 423, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l55-ball', type: 'ball_tennis', x: 110, y: 165, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, conveyor: 1, fan: 1, domino: 4 },
    referenceSolution: [
      { id: 'l55-sol-ice', type: 'ramp_ice', x: 400, y: 390, angle: DEG15 },
      { id: 'l55-sol-conv', type: 'conveyor', x: 660, y: 520, angle: 0 },
      { id: 'l55-sol-fan', type: 'fan', x: 820, y: 580, angle: -DEG15 * 2 },
      { id: 'l55-sol-d1', type: 'domino', x: 1180, y: 420, angle: 0 },
      { id: 'l55-sol-d2', type: 'domino', x: 1225, y: 420, angle: 0 },
      { id: 'l55-sol-d3', type: 'domino', x: 1270, y: 420, angle: 0 },
      { id: 'l55-sol-d4', type: 'domino', x: 1315, y: 420, angle: 0 },
    ],
  },

  // NÍVEL 56 — Máquina de Cinco Etapas (balão + gelo + trampolim + ventoinha + dominós)
  {
    id: 'level-56',
    number: 56,
    chapter: CHAPTER_7,
    name: 'Máquina de Cinco Etapas',
    theme: '5 Princípios Combinados',
    objective: 'Liga balão, gelo, trampolim, ventoinha e dominós numa máquina contínua de 5 etapas.',
    winTitle: 'Engenheiro avançado!',
    winExplanation:
      'Cada secção transforma energia de uma forma diferente — impulsão, deslizamento sem atrito, salto elástico, força do ar e reação em cadeia.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l56-ledge', type: 'platform_static', x: 225, y: 270, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l56-dom-shelf', type: 'platform_static', x: 1300, y: 558, width: 360, height: 26, angle: 0, locked: true },
      { id: 'l56-bell', type: 'goal_bell', x: 1425, y: 503, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l56-ball', type: 'ball_tennis', x: 224, y: 232, radius: 26, angle: 0, locked: true },
    ],
    inventory: { balloon_helium: 1, ramp_ice: 1, trampoline: 1, fan: 1, domino: 4 },
    referenceSolution: [
      { id: 'l56-sol-bal', type: 'balloon_helium', x: 180, y: 540, angle: 0 },
      { id: 'l56-sol-ice', type: 'ramp_ice', x: 350, y: 400, angle: DEG15 },
      { id: 'l56-sol-tramp', type: 'trampoline', x: 720, y: 740, angle: 0 },
      { id: 'l56-sol-fan', type: 'fan', x: 740, y: 300, angle: 0 },
      { id: 'l56-sol-d1', type: 'domino', x: 1200, y: 500, angle: 0 },
      { id: 'l56-sol-d2', type: 'domino', x: 1245, y: 500, angle: 0 },
      { id: 'l56-sol-d3', type: 'domino', x: 1290, y: 500, angle: 0 },
      { id: 'l56-sol-d4', type: 'domino', x: 1335, y: 500, angle: 0 },
    ],
  },

  // NÍVEL 57 — Missão Interplanetária (Marte 0.38 g + tapete + 2 ventoinhas + íman, 2 cestos)
  {
    id: 'level-57',
    number: 57,
    chapter: CHAPTER_7,
    name: 'Missão Interplanetária',
    theme: 'Marte (0.38 g) + Grande Separação',
    objective: 'Em Marte, transporta as bolas pelo tapete, sopra a de ténis lá para cima e atrai a de ferro.',
    winTitle: 'Comando espacial aprovado!',
    winExplanation:
      'Combinando transporte contínuo, corrente de vento marciana e campo magnético, cada esfera segue exatamente para o seu destino.',
    planet: 'mars',
    gravity: { x: 0, y: 0.38 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l57-chute', type: 'platform_static', x: 200, y: 260, width: 220, height: 24, angle: 0.24, locked: true },
      { id: 'l57-iron-shelf', type: 'platform_static', x: 780, y: 845, width: 180, height: 26, angle: 0, locked: true },
      { id: 'l57-iron-basket', type: 'goal_basket', x: 780, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_iron', locked: true },
      { id: 'l57-ten-shelf', type: 'platform_static', x: 1260, y: 402, width: 220, height: 26, angle: 0, locked: true },
      { id: 'l57-ten-basket', type: 'goal_basket', x: 1260, y: 340, width: 130, height: 96, angle: 0, targetType: 'ball_tennis', locked: true },
    ],
    initialDynamicParts: [
      { id: 'l57-tennis', type: 'ball_tennis', x: 205, y: 195, radius: 26, angle: 0, locked: true },
      { id: 'l57-iron', type: 'ball_iron', x: 120, y: 175, radius: 28, angle: 0, locked: true },
    ],
    inventory: { conveyor: 1, fan: 2, magnet: 1 },
    referenceSolution: [
      { id: 'l57-sol-conv', type: 'conveyor', x: 400, y: 400, angle: 0 },
      { id: 'l57-sol-f1', type: 'fan', x: 560, y: 560, angle: -DEG15 * 2 },
      { id: 'l57-sol-f2', type: 'fan', x: 820, y: 480, angle: -DEG15 * 2 },
      { id: 'l57-sol-mag', type: 'magnet', x: 780, y: 920, angle: Math.PI },
    ],
  },

  // NÍVEL 58 — A Máquina Suprema (Grande Final — 6 ferramentas + 5 dominós)
  {
    id: 'level-58',
    number: 58,
    chapter: CHAPTER_7,
    name: 'A Máquina Suprema',
    theme: 'Grande Final — 6 Ferramentas',
    objective: 'A grande máquina final de 58 desafios: balão, gelo, tapete, trampolim, ventoinha e 5 dominós!',
    winTitle: 'Lenda das Engenhocas!',
    winExplanation:
      'Completaste todos os 58 desafios da campanha ligando seis princípios da física numa única máquina Rube Goldberg perfeitamente sincronizada!',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l58-ledge', type: 'platform_static', x: 225, y: 270, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l58-dom-shelf', type: 'platform_static', x: 1320, y: 500, width: 380, height: 26, angle: 0, locked: true },
      { id: 'l58-bell', type: 'goal_bell', x: 1455, y: 445, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l58-ball', type: 'ball_tennis', x: 224, y: 232, radius: 26, angle: 0, locked: true },
    ],
    inventory: {
      balloon_helium: 1,
      ramp_ice: 1,
      conveyor: 1,
      trampoline: 1,
      fan: 1,
      domino: 5,
    },
    referenceSolution: [
      { id: 'l58-sol-bal', type: 'balloon_helium', x: 180, y: 560, angle: 0 },
      { id: 'l58-sol-ice', type: 'ramp_ice', x: 350, y: 400, angle: DEG15 },
      { id: 'l58-sol-conv', type: 'conveyor', x: 580, y: 520, angle: 0 },
      { id: 'l58-sol-tramp', type: 'trampoline', x: 840, y: 740, angle: 0 },
      { id: 'l58-sol-fan', type: 'fan', x: 740, y: 380, angle: 0 },
      { id: 'l58-sol-d1', type: 'domino', x: 1200, y: 442, angle: 0 },
      { id: 'l58-sol-d2', type: 'domino', x: 1245, y: 442, angle: 0 },
      { id: 'l58-sol-d3', type: 'domino', x: 1290, y: 442, angle: 0 },
      { id: 'l58-sol-d4', type: 'domino', x: 1335, y: 442, angle: 0 },
      { id: 'l58-sol-d5', type: 'domino', x: 1380, y: 442, angle: 0 },
    ],
  },
];
