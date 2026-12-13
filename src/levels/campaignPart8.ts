import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { CampaignLevel } from '../engine/types';

const DEG15 = ROTATION_SNAP_RAD;
const CHAPTER_9 = 'Capítulo 9 — Mestres da Engenharia';

export const CAMPAIGN_PART_8: CampaignLevel[] = [
  // NÍVEL 69 — Vidro Duplo (dois vidros em cascata vertical)
  {
    id: 'level-69',
    number: 69,
    chapter: CHAPTER_9,
    name: 'Vidro Duplo',
    theme: 'Quebra em Cascata',
    objective: 'Lança a bola de ferro com velocidade para partir duas plataformas de vidro seguidas até ao cesto.',
    winTitle: 'Dupla rutura!',
    winExplanation:
      'Ao manter pouca perda de velocidade após o primeiro vidro, a gravidade volta a acelerar a bola até quebrar o segundo vidro.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l69-start', type: 'platform_static', x: 220, y: 140, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l69-g1', type: 'glass_platform', x: 780, y: 460, width: 240, height: 20, angle: 0, locked: true },
      { id: 'l69-g2', type: 'glass_platform', x: 880, y: 710, width: 240, height: 20, angle: 0, locked: true },
      { id: 'l69-goal-shelf', type: 'platform_static', x: 880, y: 900, width: 260, height: 28, angle: 0, locked: true },
      { id: 'l69-goal', type: 'goal_basket', x: 880, y: 838, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l69-iron', type: 'ball_iron', x: 165, y: 72, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1 },
    referenceSolution: [
      { id: 'l69-sol-ice', type: 'ramp_ice', x: 440, y: 215, angle: DEG15 },
    ],
  },

  // NÍVEL 70 — Roldana Magnética (íman puxa ferro sobre obstáculo até ao prato da roldana)
  {
    id: 'level-70',
    number: 70,
    chapter: CHAPTER_9,
    name: 'Roldana Magnética',
    theme: 'Magnetismo + Roldana',
    objective: 'Usa o íman para desviar a bola de ferro por cima do muro diretamente para a roldana.',
    winTitle: 'Atração precisa!',
    winExplanation:
      'O campo magnético atrai a bola de ferro por cima do obstáculo, depositando-a com exatidão no prato esquerdo da roldana.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l70-start', type: 'platform_static', x: 200, y: 360, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l70-wall', type: 'platform_static', x: 580, y: 750, width: 32, height: 320, angle: 0, locked: true },
      { id: 'l70-pulley', type: 'pulley', x: 980, y: 660, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l70-bell', type: 'goal_bell', x: 1060, y: 586, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l70-iron', type: 'ball_iron', x: 145, y: 292, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, magnet: 1 },
    referenceSolution: [
      { id: 'l70-sol-ice', type: 'ramp_ice', x: 380, y: 490, angle: DEG15 },
      { id: 'l70-sol-mag', type: 'magnet', x: 640, y: 310, angle: 0 },
    ],
  },

  // NÍVEL 71 — Separação pelo Vidro (ténis passa sobre o vidro; ferro cai alto e parte-o)
  {
    id: 'level-71',
    number: 71,
    chapter: CHAPTER_9,
    name: 'Separação pelo Vidro',
    theme: 'Filtro por Massa e Energia',
    objective: 'Faz a bola de ténis atravessar o vidro até ao cesto direito e a de ferro partir o vidro até ao cesto inferior.',
    winTitle: 'Separação inteligente!',
    winExplanation:
      'O vidro funciona como filtro mecânico: suporta a bola leve de ténis mas quebra sob a grande energia de impacto da bola pesada de ferro.',
    gravity: { x: 0, y: 1 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l71-start-t', type: 'platform_static', x: 435, y: 410, width: 220, height: 24, angle: 0.28, locked: true },
      { id: 'l71-start-i', type: 'platform_static', x: 150, y: 95, width: 280, height: 24, angle: 0.1, locked: true },
      { id: 'l71-glass', type: 'glass_platform', x: 640, y: 500, width: 200, height: 20, angle: 0, locked: true },
      { id: 'l71-shelf-low', type: 'platform_static', x: 640, y: 860, width: 240, height: 28, angle: 0, locked: true },
      { id: 'l71-goal-low', type: 'goal_basket', x: 640, y: 798, width: 130, height: 96, angle: 0, locked: true },
      { id: 'l71-shelf-right', type: 'platform_static', x: 1065, y: 700, width: 240, height: 28, angle: 0, locked: true },
      { id: 'l71-goal-right', type: 'goal_basket', x: 1065, y: 638, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l71-tennis', type: 'ball_tennis', x: 350, y: 315, radius: 26, angle: 0, locked: true },
      { id: 'l71-iron', type: 'ball_iron', x: 45, y: 42, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1, ramp_ice: 1 },
    referenceSolution: [
      { id: 'l71-sol-r2', type: 'ramp_wood', x: 870, y: 560, angle: DEG15 },
      { id: 'l71-sol-ice', type: 'ramp_ice', x: 395, y: 205, angle: DEG15 * 2 },
    ],
  },

  // NÍVEL 72 — Duas Roldanas (primeira roldana eleva bola para a ventoinha -> rampa -> segunda roldana)
  {
    id: 'level-72',
    number: 72,
    chapter: CHAPTER_9,
    name: 'Duas Roldanas',
    theme: 'Revezamento de Roldanas',
    objective: 'Combina as duas roldanas com a ventoinha e a rampa para elevar a segunda bola até ao sino final.',
    winTitle: 'Engenharia sincronizada!',
    winExplanation:
      'A primeira roldana eleva a bola de ténis para a corrente de ar da ventoinha, que a guia pela rampa até acionar a segunda roldana.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l72-start', type: 'platform_static', x: 220, y: 170, width: 180, height: 24, angle: 0.22, locked: true },
      { id: 'l72-p1', type: 'pulley', x: 760, y: 580, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l72-p2', type: 'pulley', x: 1430, y: 780, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l72-bell', type: 'goal_bell', x: 1510, y: 706, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l72-b1', type: 'ball_iron', x: 165, y: 102, radius: 28, angle: 0, locked: true },
      { id: 'l72-b2', type: 'ball_tennis', x: 840, y: 570, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 2, fan: 1 },
    referenceSolution: [
      { id: 'l72-sol-w1', type: 'ramp_wood', x: 440, y: 285, angle: DEG15 },
      { id: 'l72-sol-fan', type: 'fan', x: 580, y: 495, angle: 0 },
      { id: 'l72-sol-w2', type: 'ramp_wood', x: 1100, y: 620, angle: DEG15 },
    ],
  },

  // NÍVEL 73 — Vidro em Marte (gravidade 0.38g + íman abaixo do vidro para atingir energia de rutura)
  {
    id: 'level-73',
    number: 73,
    chapter: CHAPTER_9,
    name: 'Vidro em Marte',
    theme: 'Impacto Magnético em Baixa Gravidade',
    objective: 'Em Marte a gravidade é apenas 0,38 g e não chega para partir o vidro: usa as rampas e o íman por baixo do vidro para acelerar a bola de ferro até ao sino.',
    winTitle: 'Física planetária dominada!',
    winExplanation:
      'Com apenas 0,38 g, a queda livre só estala o vidro; o íman colocado por baixo soma atração magnética à gravidade, gerando o impacto necessário para partir o vidro.',
    gravity: { x: 0, y: 0.38 },
    planet: 'mars',
    fixedParts: [
      { id: 'l73-start', type: 'platform_static', x: 160, y: 110, width: 180, height: 24, angle: 0.22, locked: true },
      { id: 'l73-glass', type: 'glass_platform', x: 1040, y: 800, width: 240, height: 20, angle: 0, locked: true },
      { id: 'l73-bell', type: 'goal_bell', x: 1040, y: 865, radius: 26, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l73-iron', type: 'ball_iron', x: 105, y: 42, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1, ramp_ice: 1, magnet: 1 },
    referenceSolution: [
      { id: 'l73-sol-wood', type: 'ramp_wood', x: 380, y: 215, angle: DEG15 },
      { id: 'l73-sol-ice', type: 'ramp_ice', x: 615, y: 345, angle: DEG15 * 2 },
      { id: 'l73-sol-mag', type: 'magnet', x: 1040, y: 940, angle: 0 },
    ],
  },

  // NÍVEL 74 — Elevador Lunar (Lua 0.16g + roldana + ventoinha)
  {
    id: 'level-74',
    number: 74,
    chapter: CHAPTER_9,
    name: 'Elevador Lunar',
    theme: 'Roldana na Gravidade da Lua',
    objective: 'Na Lua tudo é mais lento: guia a bola pesada à roldana e sopra a bola de ténis para o cesto distante.',
    winTitle: 'Voo lunar perfeito!',
    winExplanation:
      'Mesmo com 0,16 g na Lua, a diferença de peso nos dois pratos continua a mover a roldana e o vento leva a bola bem longe.',
    gravity: { x: 0, y: 0.16 },
    planet: 'moon',
    fixedParts: [
      { id: 'l74-start', type: 'platform_static', x: 180, y: 170, width: 180, height: 24, angle: 0.22, locked: true },
      { id: 'l74-pulley', type: 'pulley', x: 720, y: 580, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l74-goal-shelf', type: 'platform_static', x: 1035, y: 890, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l74-goal', type: 'goal_basket', x: 1035, y: 828, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l74-iron', type: 'ball_iron', x: 125, y: 102, radius: 28, angle: 0, locked: true },
      { id: 'l74-tennis', type: 'ball_tennis', x: 800, y: 570, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1, fan: 1 },
    referenceSolution: [
      { id: 'l74-sol-wood', type: 'ramp_wood', x: 400, y: 285, angle: DEG15 },
      { id: 'l74-sol-fan', type: 'fan', x: 500, y: 455, angle: 0 },
    ],
  },

  // NÍVEL 75 — Balão, Vidro e Roldana (balão ativa bola leve -> empurra ferro -> parte vidro -> cai na roldana)
  {
    id: 'level-75',
    number: 75,
    chapter: CHAPTER_9,
    name: 'Balão, Vidro e Roldana',
    theme: 'Impulsão até à Roldana',
    objective: 'Usa o balão para soltar a bola de ferro pela rampa, partir o vidro e acionar a roldana até ao sino.',
    winTitle: 'Trio perfeito!',
    winExplanation:
      'O balão inicia o movimento por impulsão, a queda parte o vidro e o peso residual aciona a roldana.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l75-ledge', type: 'platform_static', x: 200, y: 180, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l75-rail', type: 'platform_static', x: 360, y: 240, width: 140, height: 22, angle: 0.16, locked: true },
      { id: 'l75-glass', type: 'glass_platform', x: 960, y: 590, width: 220, height: 20, angle: 0, locked: true },
      { id: 'l75-pulley', type: 'pulley', x: 1080, y: 800, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l75-bell', type: 'goal_bell', x: 1160, y: 726, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l75-tennis', type: 'ball_tennis', x: 199, y: 143, radius: 26, angle: 0, locked: true },
      { id: 'l75-iron', type: 'ball_iron', x: 325, y: 195, radius: 28, angle: 0, locked: true },
    ],
    inventory: { balloon_helium: 1, ramp_ice: 1 },
    referenceSolution: [
      { id: 'l75-sol-bal', type: 'balloon_helium', x: 156, y: 420, angle: 0 },
      { id: 'l75-sol-ice', type: 'ramp_ice', x: 560, y: 315, angle: DEG15 },
    ],
  },

  // NÍVEL 76 — Estilhaços e Dominós (tapete + gelo -> parte vidro -> cai na rampa inferior -> 5 dominós)
  {
    id: 'level-76',
    number: 76,
    chapter: CHAPTER_9,
    name: 'Estilhaços e Dominós',
    theme: 'Vidro no Meio da Reação',
    objective: 'Envia a bola de ferro pelo tapete para partir o vidro e derrubar os cinco dominós até ao sino.',
    winTitle: 'Dominó após rutura!',
    winExplanation:
      'A bola atravessa a barreira de vidro com impulso e segue pela rampa inferior para transferir quantidade de movimento aos dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l76-start', type: 'platform_static', x: 160, y: 120, width: 170, height: 24, angle: 0.22, locked: true },
      { id: 'l76-glass', type: 'glass_platform', x: 660, y: 480, width: 220, height: 20, angle: 0, locked: true },
      { id: 'l76-domino-shelf', type: 'platform_static', x: 1360, y: 760, width: 400, height: 24, angle: 0, locked: true },
      { id: 'l76-bell', type: 'goal_bell', x: 1530, y: 710, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l76-iron', type: 'ball_iron', x: 105, y: 52, radius: 28, angle: 0, locked: true },
      { id: 'l76-d1', type: 'domino', x: 1200, y: 706, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l76-d2', type: 'domino', x: 1260, y: 706, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l76-d3', type: 'domino', x: 1320, y: 706, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l76-d4', type: 'domino', x: 1380, y: 706, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l76-d5', type: 'domino', x: 1440, y: 706, width: 18, height: 84, angle: 0, locked: true },
    ],
    inventory: { conveyor: 1, ramp_ice: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l76-sol-conv', type: 'conveyor', x: 400, y: 190, angle: DEG15 },
      { id: 'l76-sol-ramp', type: 'ramp_wood', x: 740, y: 650, angle: DEG15 },
      { id: 'l76-sol-ice', type: 'ramp_ice', x: 995, y: 740, angle: 0 },
    ],
  },

  // NÍVEL 77 — Grande Separação Final (dois cestos obrigatórios: vidro + roldana + ventoinha)
  {
    id: 'level-77',
    number: 77,
    chapter: CHAPTER_9,
    name: 'Grande Separação Final',
    theme: 'Dois Objetivos com Vidro e Roldana',
    objective: 'Usa o vidro e a roldana para elevar uma bola de ténis ao cesto superior enquanto a outra segue para o cesto inferior.',
    winTitle: 'Coordenação total!',
    winExplanation:
      'Enquanto a bola de ferro parte o vidro para acionar a roldana e elevar a primeira bola de ténis, a segunda desliza para completar ambos os cestos.',
    gravity: { x: 0, y: 1 },
    requireAllGoals: true,
    fixedParts: [
      { id: 'l77-start-i', type: 'platform_static', x: 120, y: 110, width: 170, height: 24, angle: 0.24, locked: true },
      { id: 'l77-glass', type: 'glass_platform', x: 640, y: 460, width: 220, height: 20, angle: 0, locked: true },
      { id: 'l77-pulley', type: 'pulley', x: 840, y: 710, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l77-shelf-top', type: 'platform_static', x: 1230, y: 780, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l77-goal-top', type: 'goal_basket', x: 1230, y: 718, width: 130, height: 96, angle: 0, locked: true },
      { id: 'l77-start-t', type: 'platform_static', x: 180, y: 540, width: 180, height: 24, angle: 0.2, locked: true },
      { id: 'l77-shelf-low', type: 'platform_static', x: 540, y: 920, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l77-goal-low', type: 'goal_basket', x: 540, y: 858, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l77-iron', type: 'ball_iron', x: 65, y: 42, radius: 28, angle: 0, locked: true },
      { id: 'l77-tennis-up', type: 'ball_tennis', x: 920, y: 700, radius: 26, angle: 0, locked: true },
      { id: 'l77-tennis-low', type: 'ball_tennis', x: 125, y: 475, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, ramp_wood: 1, fan: 1 },
    referenceSolution: [
      { id: 'l77-sol-ice', type: 'ramp_ice', x: 340, y: 200, angle: DEG15 },
      { id: 'l77-sol-fan', type: 'fan', x: 660, y: 625, angle: 0 },
      { id: 'l77-sol-wood', type: 'ramp_wood', x: 350, y: 690, angle: DEG15 },
    ],
  },

  // NÍVEL 78 — A Obra-Prima Definitiva (grande final com 5 ferramentas: balão + gelo + vidro + roldana + ventoinha + rampa + tapete + dominós)
  {
    id: 'level-78',
    number: 78,
    chapter: CHAPTER_9,
    name: 'A Obra-Prima Definitiva',
    theme: 'Sinfonia Completa de Engenhocas',
    objective: 'Constrói a reação definitiva unindo balão, gelo, vidro, roldana, ventoinha, rampa, tapete e dominós até ao sino final.',
    winTitle: 'Mestre supremo das engenhocas!',
    winExplanation:
      'Combinaste impulsão, atrito reduzido, rutura por impacto, equilíbrio em roldana, força aerodinâmica, transporte e efeito dominó numa máquina perfeita!',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l78-ledge', type: 'platform_static', x: 110, y: 90, width: 26, height: 22, angle: 0, locked: true },
      { id: 'l78-rail', type: 'platform_static', x: 240, y: 145, width: 130, height: 22, angle: 0.16, locked: true },
      { id: 'l78-glass', type: 'glass_platform', x: 640, y: 560, width: 220, height: 20, angle: 0, locked: true },
      { id: 'l78-pulley', type: 'pulley', x: 740, y: 760, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l78-domino-shelf', type: 'platform_static', x: 1480, y: 760, width: 190, height: 24, angle: 0, locked: true },
      { id: 'l78-bell', type: 'goal_bell', x: 1562, y: 710, radius: 26, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l78-starter', type: 'ball_tennis', x: 109, y: 53, radius: 26, angle: 0, locked: true },
      { id: 'l78-iron', type: 'ball_iron', x: 205, y: 100, radius: 28, angle: 0, locked: true },
      { id: 'l78-tennis', type: 'ball_tennis', x: 820, y: 750, radius: 26, angle: 0, locked: true },
      { id: 'l78-d1', type: 'domino', x: 1400, y: 706, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l78-d2', type: 'domino', x: 1440, y: 706, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l78-d3', type: 'domino', x: 1480, y: 706, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l78-d4', type: 'domino', x: 1520, y: 706, width: 18, height: 84, angle: 0, locked: true },
    ],
    inventory: { balloon_helium: 1, ramp_ice: 1, fan: 1, ramp_wood: 1, conveyor: 1 },
    referenceSolution: [
      { id: 'l78-sol-bal', type: 'balloon_helium', x: 66, y: 330, angle: 0 },
      { id: 'l78-sol-wood', type: 'ramp_wood', x: 400, y: 240, angle: DEG15 * 3 },
      { id: 'l78-sol-fan', type: 'fan', x: 560, y: 675, angle: 0 },
      { id: 'l78-sol-ice', type: 'ramp_ice', x: 1015, y: 670, angle: DEG15 },
      { id: 'l78-sol-conv', type: 'conveyor', x: 1255, y: 745, angle: 0 },
    ],
  },
];
