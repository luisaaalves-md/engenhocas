import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { CampaignLevel } from '../engine/types';

const DEG15 = ROTATION_SNAP_RAD;
const CHAPTER_3 = 'Capítulo 3 — Engenhocas Complexas';
const CHAPTER_4 = 'Capítulo 4 — Missão Espacial e Mestre';

export const CAMPAIGN_PART_3: CampaignLevel[] = [
  // NÍVEL 19 — Balão Mensageiro (balão + tapete + dominós)
  {
    id: 'level-19',
    number: 19,
    chapter: CHAPTER_3,
    name: 'Balão Mensageiro',
    theme: 'Impulsão, Transporte e Dominós',
    objective: 'Faz o balão empurrar a bola para o tapete rolante e acionar os dominós até à campainha.',
    winTitle: 'Mensagem entregue!',
    winExplanation:
      'O balão inicia a reação por impulsão, o tapete garante velocidade constante até à prateleira e os dominós transmitem o toque final.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l19-ledge', type: 'platform_static', x: 300, y: 370, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l19-dom-shelf', type: 'platform_static', x: 940, y: 598, width: 460, height: 26, angle: 0, locked: true },
      { id: 'l19-bell', type: 'goal_bell', x: 1035, y: 543, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l19-ball', type: 'ball_tennis', x: 299, y: 333, radius: 26, angle: 0, locked: true },
    ],
    inventory: { balloon_helium: 1, conveyor: 1, domino: 5 },
    referenceSolution: [
      { id: 'l19-sol-b', type: 'balloon_helium', x: 256, y: 580, angle: 0 },
      { id: 'l19-sol-conv', type: 'conveyor', x: 480, y: 420, angle: 0 },
      { id: 'l19-sol-d1', type: 'domino', x: 780, y: 540, angle: 0 },
      { id: 'l19-sol-d2', type: 'domino', x: 825, y: 540, angle: 0 },
      { id: 'l19-sol-d3', type: 'domino', x: 870, y: 540, angle: 0 },
      { id: 'l19-sol-d4', type: 'domino', x: 915, y: 540, angle: 0 },
      { id: 'l19-sol-d5', type: 'domino', x: 960, y: 540, angle: 0 },
    ],
  },

  // NÍVEL 20 — Labirinto em S (gelo + trampolim + ventoinha)
  {
    id: 'level-20',
    number: 20,
    chapter: CHAPTER_3,
    name: 'Labirinto em S',
    theme: 'Atrito, Ressalto e Vento',
    objective: 'Combina gelo, trampolim e ventoinha para contornar os dois obstáculos até ao cesto.',
    winTitle: 'Percurso em S concluído!',
    winExplanation:
      'A rampa de gelo dá velocidade inicial, o trampolim lança a bola por cima do muro inferior e a ventoinha empurra-a por baixo da barreira superior.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l20-start', type: 'platform_static', x: 170, y: 210, width: 180, height: 24, angle: 0.25, locked: true },
      { id: 'l20-wall1', type: 'platform_static', x: 840, y: 740, width: 30, height: 280, angle: 0, locked: true },
      { id: 'l20-top-wall', type: 'platform_static', x: 1020, y: 180, width: 30, height: 280, angle: 0, locked: true },
      { id: 'l20-goal-shelf', type: 'platform_static', x: 1320, y: 845, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l20-goal', type: 'goal_basket', x: 1320, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l20-ball', type: 'ball_tennis', x: 115, y: 145, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, trampoline: 1, fan: 1 },
    referenceSolution: [
      { id: 'l20-sol-ice', type: 'ramp_ice', x: 370, y: 360, angle: DEG15 },
      { id: 'l20-sol-tramp', type: 'trampoline', x: 700, y: 760, angle: 0 },
      { id: 'l20-sol-fan', type: 'fan', x: 920, y: 440, angle: 0 },
    ],
  },

  // NÍVEL 21 — Separação Aérea (trampolim + íman, 2 cestos)
  {
    id: 'level-21',
    number: 21,
    chapter: CHAPTER_4,
    name: 'Separação Aérea',
    theme: 'Massa, Ressalto e Magnetismo',
    objective: 'Salta ambas as bolas no trampolim e usa o íman para desviar só a de ferro para o cesto inferior.',
    winTitle: 'Separação perfeita no ar!',
    winExplanation:
      'No trampolim, a bola leve salta mais alto até ao cesto distante, enquanto a bola de ferro pesada é atraída pelo íman para o cesto mais próximo.',
    gravity: { x: 0, y: 1 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l21-start', type: 'platform_static', x: 190, y: 230, width: 240, height: 24, angle: 0.24, locked: true },
      { id: 'l21-iron-shelf', type: 'platform_static', x: 810, y: 845, width: 170, height: 26, angle: 0, locked: true },
      { id: 'l21-iron-basket', type: 'goal_basket', x: 810, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_iron', locked: true },
      { id: 'l21-ten-shelf', type: 'platform_static', x: 1000, y: 845, width: 190, height: 26, angle: 0, locked: true },
      { id: 'l21-ten-basket', type: 'goal_basket', x: 1000, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_tennis', locked: true },
    ],
    initialDynamicParts: [
      { id: 'l21-tennis', type: 'ball_tennis', x: 210, y: 165, radius: 26, angle: 0, locked: true },
      { id: 'l21-iron', type: 'ball_iron', x: 115, y: 145, radius: 28, angle: 0, locked: true },
    ],
    inventory: { trampoline: 1, magnet: 1 },
    referenceSolution: [
      { id: 'l21-sol-tramp', type: 'trampoline', x: 430, y: 690, angle: DEG15 },
      { id: 'l21-sol-mag', type: 'magnet', x: 810, y: 920, angle: Math.PI },
    ],
  },

  // NÍVEL 22 — Efeito Cascata (4 princípios: gelo + tapete + trampolim + dominós)
  {
    id: 'level-22',
    number: 22,
    chapter: CHAPTER_4,
    name: 'Efeito Cascata',
    theme: '4 Princípios em Cascata',
    objective: 'Une rampa de gelo, tapete rolante, trampolim e dominós para fazer soar a campainha.',
    winTitle: 'Cascata imparável!',
    winExplanation:
      'Combinaste quatro princípios físicos seguidos: atrito nulo, transporte contínuo, impulso elástico e transferência de momento em dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l22-start', type: 'platform_static', x: 160, y: 220, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l22-dom-shelf', type: 'platform_static', x: 1240, y: 540, width: 380, height: 26, angle: 0, locked: true },
      { id: 'l22-bell', type: 'goal_bell', x: 1390, y: 485, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l22-ball', type: 'ball_tennis', x: 105, y: 155, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, conveyor: 1, trampoline: 1, domino: 4 },
    referenceSolution: [
      { id: 'l22-sol-ice', type: 'ramp_ice', x: 380, y: 370, angle: DEG15 },
      { id: 'l22-sol-conv', type: 'conveyor', x: 640, y: 500, angle: 0 },
      { id: 'l22-sol-tramp', type: 'trampoline', x: 880, y: 760, angle: 0 },
      { id: 'l22-sol-d1', type: 'domino', x: 1140, y: 482, angle: 0 },
      { id: 'l22-sol-d2', type: 'domino', x: 1185, y: 482, angle: 0 },
      { id: 'l22-sol-d3', type: 'domino', x: 1230, y: 482, angle: 0 },
      { id: 'l22-sol-d4', type: 'domino', x: 1275, y: 482, angle: 0 },
    ],
  },

  // NÍVEL 23 — Salto em Marte (0.38 g + trampolim)
  {
    id: 'level-23',
    number: 23,
    chapter: CHAPTER_4,
    name: 'Salto em Marte',
    theme: 'Gravidade Marciana (0.38 g)',
    objective: 'Em Marte a gravidade é mais fraca! Usa o trampolim para saltar o grande desfiladeiro.',
    winTitle: 'Aterragem em Marte!',
    winExplanation:
      'Com apenas 0.38 g, a gravidade puxa menos para baixo, pelo que o mesmo impulso do trampolim produz um salto muito mais comprido do que na Terra.',
    planet: 'mars',
    gravity: { x: 0, y: 0.38 },
    fixedParts: [
      { id: 'l23-start', type: 'platform_static', x: 170, y: 260, width: 200, height: 24, angle: 0.25, locked: true },
      { id: 'l23-wall', type: 'platform_static', x: 760, y: 660, width: 32, height: 420, angle: 0, locked: true },
      { id: 'l23-goal-shelf', type: 'platform_static', x: 1260, y: 845, width: 240, height: 28, angle: 0, locked: true },
      { id: 'l23-goal', type: 'goal_basket', x: 1260, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l23-ball', type: 'ball_tennis', x: 110, y: 195, radius: 26, angle: 0, locked: true },
    ],
    inventory: { trampoline: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l23-sol-tramp', type: 'trampoline', x: 330, y: 720, angle: DEG15 * 2 },
    ],
  },

  // NÍVEL 24 — Voo Lunar (0.16 g + ventoinha)
  {
    id: 'level-24',
    number: 24,
    chapter: CHAPTER_4,
    name: 'Voo Lunar',
    theme: 'Gravidade Lunar (0.16 g)',
    objective: 'Na Lua quase não há peso! Orienta a bola com a ventoinha por cima da montanha até ao cesto.',
    winTitle: 'Alunagem suave!',
    winExplanation:
      'Na Lua a gravidade é apenas 1/6 da terrestre (0.16 g). Uma única ventoinha chega para fazer a bola planar por cima de todo o obstáculo.',
    planet: 'moon',
    gravity: { x: 0, y: 0.16 },
    fixedParts: [
      { id: 'l24-start', type: 'platform_static', x: 170, y: 520, width: 200, height: 24, angle: 0.22, locked: true },
      { id: 'l24-wall', type: 'platform_static', x: 780, y: 720, width: 34, height: 320, angle: 0, locked: true },
      { id: 'l24-goal-shelf', type: 'platform_static', x: 1300, y: 740, width: 240, height: 28, angle: 0, locked: true },
      { id: 'l24-goal', type: 'goal_basket', x: 1300, y: 678, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l24-ball', type: 'ball_tennis', x: 110, y: 455, radius: 26, angle: 0, locked: true },
    ],
    inventory: { fan: 1, ramp_ice: 1 },
    referenceSolution: [
      { id: 'l24-sol-fan', type: 'fan', x: 260, y: 740, angle: -DEG15 * 2 },
    ],
  },

  // NÍVEL 25 — Órbita Magnética (Espaço 0 g + 1.ª Lei de Newton + íman)
  {
    id: 'level-25',
    number: 25,
    chapter: CHAPTER_4,
    name: 'Órbita Magnética',
    theme: 'Gravidade Zero (0 g)',
    objective: 'No Espaço (0 g) nada cai! Impulsiona a bola de ferro e usa o íman para a curvar até à campainha.',
    winTitle: 'Navegação espacial!',
    winExplanation:
      'Sem gravidade, os objetos seguem em linha reta quando empurrados (1.ª Lei de Newton), até uma força magnética curvar a sua rota até à campainha.',
    planet: 'space',
    gravity: { x: 0, y: 0 },
    fixedParts: [
      { id: 'l25-wall', type: 'platform_static', x: 640, y: 480, width: 32, height: 320, angle: 0, locked: true },
      { id: 'l25-bell', type: 'goal_bell', x: 1020, y: 440, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l25-iron', type: 'ball_iron', x: 260, y: 340, radius: 28, angle: 0, locked: true },
    ],
    inventory: { fan: 1, magnet: 1 },
    referenceSolution: [
      { id: 'l25-sol-fan', type: 'fan', x: 140, y: 420, angle: -DEG15 },
      { id: 'l25-sol-mag', type: 'magnet', x: 920, y: 420, angle: Math.PI },
    ],
  },

  // NÍVEL 26 — A Fábrica Completa (5 princípios na Terra)
  {
    id: 'level-26',
    number: 26,
    chapter: CHAPTER_4,
    name: 'A Fábrica Completa',
    theme: '5 Princípios na Terra',
    objective: 'Ativa o balão, desliza no gelo, segue no tapete, sobe com o vento e derruba os dominós!',
    winTitle: 'Linha de montagem perfeita!',
    winExplanation:
      'Ligaste impulsão, atrito nulo, movimento contínuo, força do ar e reação em cadeia numa linha de montagem completa!',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l26-ledge', type: 'platform_static', x: 220, y: 320, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l26-dom-shelf', type: 'platform_static', x: 1365, y: 598, width: 380, height: 26, angle: 0, locked: true },
      { id: 'l26-bell', type: 'goal_bell', x: 1460, y: 543, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l26-ball', type: 'ball_tennis', x: 219, y: 283, radius: 26, angle: 0, locked: true },
    ],
    inventory: { balloon_helium: 1, ramp_ice: 1, conveyor: 1, fan: 1, domino: 4 },
    referenceSolution: [
      { id: 'l26-sol-bal', type: 'balloon_helium', x: 176, y: 540, angle: 0 },
      { id: 'l26-sol-ice', type: 'ramp_ice', x: 380, y: 440, angle: DEG15 },
      { id: 'l26-sol-conv', type: 'conveyor', x: 640, y: 560, angle: 0 },
      { id: 'l26-sol-fan', type: 'fan', x: 780, y: 620, angle: -DEG15 * 2 },
      { id: 'l26-sol-d1', type: 'domino', x: 1230, y: 540, angle: 0 },
      { id: 'l26-sol-d2', type: 'domino', x: 1275, y: 540, angle: 0 },
      { id: 'l26-sol-d3', type: 'domino', x: 1320, y: 540, angle: 0 },
      { id: 'l26-sol-d4', type: 'domino', x: 1365, y: 540, angle: 0 },
    ],
  },

  // NÍVEL 27 — Grande Separação Marciana (Marte 0.38 g + Vento vs. Magnetismo, 2 cestos)
  {
    id: 'level-27',
    number: 27,
    chapter: CHAPTER_4,
    name: 'Separação Marciana',
    theme: 'Marte: Vento vs. Magnetismo',
    objective: 'Em Marte (0.38 g), sopra a bola de ténis para o cesto alto e puxa a de ferro com o íman para baixo!',
    winTitle: 'Engenharia interplanetária!',
    winExplanation:
      'A ventoinha empurra a bola leve para cima no ambiente marciano, enquanto a bola pesada de ferro ignora o vento e é capturada pelo íman.',
    planet: 'mars',
    gravity: { x: 0, y: 0.38 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l27-chute', type: 'platform_static', x: 240, y: 380, width: 260, height: 24, angle: 0.24, locked: true },
      { id: 'l27-ten-shelf', type: 'platform_static', x: 1260, y: 402, width: 220, height: 26, angle: 0, locked: true },
      { id: 'l27-ten-basket', type: 'goal_basket', x: 1260, y: 340, width: 130, height: 96, angle: 0, targetType: 'ball_tennis', locked: true },
      { id: 'l27-iron-shelf', type: 'platform_static', x: 1020, y: 845, width: 180, height: 26, angle: 0, locked: true },
      { id: 'l27-iron-basket', type: 'goal_basket', x: 1020, y: 783, width: 130, height: 96, angle: 0, targetType: 'ball_iron', locked: true },
    ],
    initialDynamicParts: [
      { id: 'l27-tennis', type: 'ball_tennis', x: 230, y: 315, radius: 26, angle: 0, locked: true },
      { id: 'l27-iron', type: 'ball_iron', x: 140, y: 295, radius: 28, angle: 0, locked: true },
    ],
    inventory: { fan: 2, magnet: 1 },
    referenceSolution: [
      { id: 'l27-sol-f1', type: 'fan', x: 340, y: 580, angle: -DEG15 * 2 },
      { id: 'l27-sol-f2', type: 'fan', x: 800, y: 500, angle: -DEG15 * 2 },
      { id: 'l27-sol-mag', type: 'magnet', x: 720, y: 740, angle: Math.PI },
    ],
  },

  // NÍVEL 28 — Obra-Prima do Inventor (Desafio Final — 6 ferramentas)
  {
    id: 'level-28',
    number: 28,
    chapter: CHAPTER_4,
    name: 'Obra-Prima do Inventor',
    theme: 'Desafio Final — 6 Ferramentas',
    objective: 'O grande desafio final: combina balão, gelo, tapete, trampolim, ventoinha e dominós!',
    winTitle: 'Grande Mestre Engenheiro!',
    winExplanation:
      'Dominaste todas as leis da física da oficina numa máquina épica de seis etapas — da impulsão inicial do balão ao toque final na campainha!',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l28-ledge', type: 'platform_static', x: 225, y: 270, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l28-dom-shelf', type: 'platform_static', x: 1300, y: 500, width: 340, height: 26, angle: 0, locked: true },
      { id: 'l28-bell', type: 'goal_bell', x: 1425, y: 445, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l28-ball', type: 'ball_tennis', x: 224, y: 232, radius: 26, angle: 0, locked: true },
    ],
    inventory: {
      balloon_helium: 1,
      ramp_ice: 1,
      conveyor: 1,
      trampoline: 1,
      fan: 1,
      domino: 4,
    },
    referenceSolution: [
      { id: 'l28-sol-bal', type: 'balloon_helium', x: 180, y: 560, angle: 0 },
      { id: 'l28-sol-ice', type: 'ramp_ice', x: 350, y: 400, angle: DEG15 },
      { id: 'l28-sol-conv', type: 'conveyor', x: 580, y: 520, angle: 0 },
      { id: 'l28-sol-tramp', type: 'trampoline', x: 840, y: 740, angle: 0 },
      { id: 'l28-sol-fan', type: 'fan', x: 740, y: 380, angle: 0 },
      { id: 'l28-sol-d1', type: 'domino', x: 1200, y: 442, angle: 0 },
      { id: 'l28-sol-d2', type: 'domino', x: 1245, y: 442, angle: 0 },
      { id: 'l28-sol-d3', type: 'domino', x: 1290, y: 442, angle: 0 },
      { id: 'l28-sol-d4', type: 'domino', x: 1335, y: 442, angle: 0 },
    ],
  },
];
