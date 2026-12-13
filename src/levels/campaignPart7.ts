import { ROTATION_SNAP_RAD } from '../engine/constants';
import type { CampaignLevel } from '../engine/types';

const DEG15 = ROTATION_SNAP_RAD;
const CHAPTER_7 = 'Capítulo 7 — Grandes Máquinas';
const CHAPTER_8 = 'Capítulo 8 — Vidro e Roldanas';

export const CAMPAIGN_PART_7: CampaignLevel[] = [
  // NÍVEL 59 — Salto Interplanetário (Marte, sem vidro/roldana)
  {
    id: 'level-59',
    number: 59,
    chapter: CHAPTER_7,
    name: 'Salto Interplanetário',
    theme: 'Gravidade Marciana Combinada',
    objective: 'Aproveita os 0,38 g de Marte com gelo, trampolim e ventoinha para cruzar os dois muros.',
    winTitle: 'Missão marciana cumprida!',
    winExplanation:
      'Na gravidade mais fraca de Marte, um único impulso bem orientado leva a bola muito mais longe por cima dos obstáculos.',
    gravity: { x: 0, y: 0.38 },
    planet: 'mars',
    fixedParts: [
      { id: 'l59-start', type: 'platform_static', x: 160, y: 240, width: 180, height: 24, angle: 0.22, locked: true },
      { id: 'l59-wall1', type: 'platform_static', x: 800, y: 760, width: 32, height: 300, angle: 0, locked: true },
      { id: 'l59-wall2', type: 'platform_static', x: 1120, y: 740, width: 32, height: 340, angle: 0, locked: true },
      { id: 'l59-goal-shelf', type: 'platform_static', x: 1440, y: 820, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l59-goal', type: 'goal_basket', x: 1440, y: 758, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l59-ball', type: 'ball_tennis', x: 105, y: 175, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, trampoline: 1, fan: 1 },
    referenceSolution: [
      { id: 'l59-sol-ice', type: 'ramp_ice', x: 350, y: 390, angle: DEG15 },
      { id: 'l59-sol-tramp', type: 'trampoline', x: 640, y: 720, angle: DEG15 },
      { id: 'l59-sol-fan', type: 'fan', x: 930, y: 380, angle: 0 },
    ],
  },

  // NÍVEL 60 — Vidro Quebradiço (introduz glass_platform)
  {
    id: 'level-60',
    number: 60,
    chapter: CHAPTER_8,
    name: 'Vidro Quebradiço',
    theme: 'Energia de Impacto no Vidro',
    objective: 'Guia a bola de ferro de uma altura suficiente para partir a plataforma de vidro e cair no cesto.',
    winTitle: 'Vidro estilhaçado!',
    winExplanation:
      'A bola de ferro tem massa elevada e, ao cair de uma altura grande, atinge energia cinética suficiente para partir o vidro.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l60-start', type: 'platform_static', x: 220, y: 200, width: 200, height: 24, angle: 0.2, locked: true },
      { id: 'l60-glass', type: 'glass_platform', x: 760, y: 540, width: 240, height: 20, angle: 0, locked: true },
      { id: 'l60-left-wall', type: 'platform_static', x: 610, y: 700, width: 26, height: 320, angle: 0, locked: true },
      { id: 'l60-right-wall', type: 'platform_static', x: 910, y: 700, width: 26, height: 320, angle: 0, locked: true },
      { id: 'l60-goal-shelf', type: 'platform_static', x: 760, y: 845, width: 260, height: 28, angle: 0, locked: true },
      { id: 'l60-goal', type: 'goal_basket', x: 760, y: 783, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l60-ball', type: 'ball_iron', x: 165, y: 132, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1 },
    referenceSolution: [
      { id: 'l60-sol-ramp', type: 'ramp_wood', x: 460, y: 310, angle: DEG15 },
    ],
  },

  // NÍVEL 61 — Altura Certa (trampolim dá altura extra para partir vidro)
  {
    id: 'level-61',
    number: 61,
    chapter: CHAPTER_8,
    name: 'Altura Certa',
    theme: 'Salto para Ganhar Altura',
    objective: 'Usa o trampolim para lançar a bola de ferro por cima do muro e partir o vidro lá em baixo.',
    winTitle: 'Impacto certeiro!',
    winExplanation:
      'Sem o salto do trampolim, a bola não ganha altura nem impulso para cruzar o muro e partir o vidro abaixo.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l61-start', type: 'platform_static', x: 180, y: 360, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l61-wall', type: 'platform_static', x: 540, y: 760, width: 32, height: 280, angle: 0, locked: true },
      { id: 'l61-glass', type: 'glass_platform', x: 960, y: 820, width: 240, height: 20, angle: 0, locked: true },
      { id: 'l61-goal', type: 'goal_bell', x: 960, y: 925, radius: 32, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l61-ball', type: 'ball_iron', x: 125, y: 290, radius: 28, angle: 0, locked: true },
    ],
    inventory: { trampoline: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l61-sol-tramp', type: 'trampoline', x: 370, y: 630, angle: DEG15 },
      { id: 'l61-sol-ramp', type: 'ramp_wood', x: 680, y: 550, angle: DEG15 },
    ],
  },

  // NÍVEL 62 — Ponte Frágil (vidro colocável + rampa para atravessar suavemente sem partir o vidro)
  {
    id: 'level-62',
    number: 62,
    chapter: CHAPTER_8,
    name: 'Ponte Frágil',
    theme: 'Poupar o Vidro numa Queda Baixa',
    objective: 'Amortece a descida com a rampa e coloca a ponte de vidro para a bola atravessar sem a partir até ao cesto.',
    winTitle: 'Passagem delicada!',
    winExplanation:
      'Uma queda suave perto da plataforma de vidro reduz a velocidade vertical de impacto, mantendo a energia abaixo do limite de rutura.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l62-start', type: 'platform_static', x: 200, y: 210, width: 180, height: 24, angle: 0.2, locked: true },
      { id: 'l62-mid', type: 'platform_static', x: 450, y: 400, width: 200, height: 24, angle: 0.2, locked: true },
      { id: 'l62-goal-shelf', type: 'platform_static', x: 1045, y: 685, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l62-goal', type: 'goal_basket', x: 1045, y: 623, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l62-ball', type: 'ball_iron', x: 145, y: 142, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1, glass_platform: 1 },
    referenceSolution: [
      { id: 'l62-sol-r1', type: 'ramp_wood', x: 610, y: 480, angle: DEG15 },
      { id: 'l62-sol-glass', type: 'glass_platform', x: 865, y: 555, angle: DEG15 },
    ],
  },

  // NÍVEL 63 — A Primeira Roldana (introduz pulley)
  {
    id: 'level-63',
    number: 63,
    chapter: CHAPTER_8,
    name: 'A Primeira Roldana',
    theme: 'Corda e Contrapeso',
    objective: 'Encaminha a bola de ferro para o prato esquerdo da roldana para elevar o prato direito até ao sino.',
    winTitle: 'Elevador de roldana!',
    winExplanation:
      'Quando um lado da roldana fica mais pesado, a corda puxa o outro prato exatamente na mesma distância para cima.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l63-start', type: 'platform_static', x: 240, y: 240, width: 200, height: 24, angle: 0.22, locked: true },
      { id: 'l63-pulley', type: 'pulley', x: 760, y: 560, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l63-bell', type: 'goal_bell', x: 840, y: 486, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l63-ball', type: 'ball_iron', x: 185, y: 172, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1 },
    referenceSolution: [
      { id: 'l63-sol-ramp', type: 'ramp_wood', x: 460, y: 370, angle: DEG15 },
    ],
  },

  // NÍVEL 64 — Elevador de Roldana (roldana eleva bola de ténis para a ventoinha)
  {
    id: 'level-64',
    number: 64,
    chapter: CHAPTER_8,
    name: 'Elevador de Roldana',
    theme: 'Elevar uma Bola com Contrapeso',
    objective: 'Usa a bola de ferro para erguer a bola de ténis na roldana e sopra-a até ao cesto elevado.',
    winTitle: 'Subida e voo!',
    winExplanation:
      'A bola de ferro fornece a força descendente na roldana para elevar a bola de ténis até à corrente de ar da ventoinha.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l64-start', type: 'platform_static', x: 220, y: 170, width: 180, height: 24, angle: 0.22, locked: true },
      { id: 'l64-pulley', type: 'pulley', x: 760, y: 580, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l64-goal-shelf', type: 'platform_static', x: 1100, y: 640, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l64-goal', type: 'goal_basket', x: 1100, y: 578, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l64-iron', type: 'ball_iron', x: 165, y: 102, radius: 28, angle: 0, locked: true },
      { id: 'l64-tennis', type: 'ball_tennis', x: 840, y: 570, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1, fan: 1 },
    referenceSolution: [
      { id: 'l64-sol-wood', type: 'ramp_wood', x: 440, y: 285, angle: DEG15 },
      { id: 'l64-sol-fan', type: 'fan', x: 580, y: 495, angle: 0 },
    ],
  },

  // NÍVEL 65 — Monta a Roldana (jogador posiciona a roldana do inventário)
  {
    id: 'level-65',
    number: 65,
    chapter: CHAPTER_8,
    name: 'Monta a Roldana',
    theme: 'Posicionar o Mecanismo',
    objective: 'Coloca a roldana no sítio certo para apanhar a bola de ferro e tocar o sino elevado.',
    winTitle: 'Roldana bem montada!',
    winExplanation:
      'O alinhamento entre o ponto de queda do contrapeso e a posição do sino determina se o prato direito consegue alcançá-lo.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l65-start', type: 'platform_static', x: 260, y: 220, width: 220, height: 24, angle: 0.22, locked: true },
      { id: 'l65-bell', type: 'goal_bell', x: 820, y: 530, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l65-ball', type: 'ball_iron', x: 200, y: 152, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1, pulley: 1 },
    referenceSolution: [
      { id: 'l65-sol-ramp', type: 'ramp_wood', x: 480, y: 350, angle: DEG15 },
      { id: 'l65-sol-pulley', type: 'pulley', x: 740, y: 565, angle: 0 },
    ],
  },

  // NÍVEL 66 — Vidro e Gangorra (ferro parte vidro -> gangorra -> ténis ao cesto)
  {
    id: 'level-66',
    number: 66,
    chapter: CHAPTER_8,
    name: 'Vidro e Gangorra',
    theme: 'Rutura Seguida de Alavanca',
    objective: 'Faz a bola de ferro partir o vidro para cair na gangorra e catapultar a bola de ténis para o cesto.',
    winTitle: 'Catapulta libertada!',
    winExplanation:
      'Ao partir o vidro, a bola de ferro conserva impulso suficiente para inverter a gangorra e lançar a bola mais leve.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l66-start', type: 'platform_static', x: 200, y: 140, width: 180, height: 24, angle: 0.24, locked: true },
      { id: 'l66-glass', type: 'glass_platform', x: 650, y: 500, width: 220, height: 20, angle: 0, locked: true },
      { id: 'l66-seesaw', type: 'seesaw', x: 910, y: 760, width: 280, height: 20, angle: 0, locked: true },
      { id: 'l66-stop-right', type: 'platform_static', x: 1030, y: 782, width: 32, height: 18, angle: 0, locked: true },
      { id: 'l66-goal-shelf', type: 'platform_static', x: 580, y: 920, width: 220, height: 28, angle: 0, locked: true },
      { id: 'l66-goal', type: 'goal_basket', x: 580, y: 858, width: 130, height: 96, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l66-iron', type: 'ball_iron', x: 145, y: 72, radius: 28, angle: 0, locked: true },
      { id: 'l66-tennis', type: 'ball_tennis', x: 1000, y: 720, radius: 26, angle: 0, locked: true },
    ],
    inventory: { ramp_ice: 1, ramp_wood: 1 },
    referenceSolution: [
      { id: 'l66-sol-ice', type: 'ramp_ice', x: 380, y: 230, angle: DEG15 },
      { id: 'l66-sol-ramp', type: 'ramp_wood', x: 800, y: 720, angle: -DEG15 },
    ],
  },

  // NÍVEL 67 — Vidro sobre Roldana (ferro parte vidro alto e cai no prato esquerdo da roldana)
  {
    id: 'level-67',
    number: 67,
    chapter: CHAPTER_8,
    name: 'Vidro sobre Roldana',
    theme: 'Dupla Etapa Vertical',
    objective: 'Guia a bola de ferro pela rampa para partir o vidro em queda alta e acionar a roldana até ao sino.',
    winTitle: 'Transição perfeita!',
    winExplanation:
      'Depois de romper o vidro em queda alta, a bola continua com peso e velocidade até ao prato da roldana lá em baixo.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l67-start', type: 'platform_static', x: 200, y: 120, width: 180, height: 24, angle: 0.22, locked: true },
      { id: 'l67-glass', type: 'glass_platform', x: 640, y: 470, width: 220, height: 20, angle: 0, locked: true },
      { id: 'l67-pulley', type: 'pulley', x: 780, y: 710, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l67-bell', type: 'goal_bell', x: 860, y: 636, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l67-iron', type: 'ball_iron', x: 145, y: 52, radius: 28, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1 },
    referenceSolution: [
      { id: 'l67-sol-ramp', type: 'ramp_wood', x: 420, y: 215, angle: DEG15 },
    ],
  },

  // NÍVEL 68 — Roldana em Cadeia (roldana eleva bola -> ventoinha -> 4 dominós -> sino)
  {
    id: 'level-68',
    number: 68,
    chapter: CHAPTER_8,
    name: 'Roldana em Cadeia',
    theme: 'Elevador + Vento + Dominós',
    objective: 'Ergue a bola de ténis com a roldana, empurra-a com a ventoinha e derruba os dominós até ao sino.',
    winTitle: 'Reação em cadeia elevada!',
    winExplanation:
      'A roldana transforma a energia potencial da bola de ferro em altura para a bola de ténis, iniciando depois a fila de dominós.',
    gravity: { x: 0, y: 1 },
    fixedParts: [
      { id: 'l68-start', type: 'platform_static', x: 220, y: 170, width: 180, height: 24, angle: 0.22, locked: true },
      { id: 'l68-pulley', type: 'pulley', x: 760, y: 580, width: 240, height: 240, angle: 0, locked: true },
      { id: 'l68-domino-shelf', type: 'platform_static', x: 1200, y: 590, width: 340, height: 24, angle: 0, locked: true },
      { id: 'l68-bell', type: 'goal_bell', x: 1350, y: 540, radius: 30, angle: 0, locked: true },
    ],
    initialDynamicParts: [
      { id: 'l68-iron', type: 'ball_iron', x: 165, y: 102, radius: 28, angle: 0, locked: true },
      { id: 'l68-tennis', type: 'ball_tennis', x: 840, y: 570, radius: 26, angle: 0, locked: true },
      { id: 'l68-d1', type: 'domino', x: 1090, y: 536, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l68-d2', type: 'domino', x: 1150, y: 536, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l68-d3', type: 'domino', x: 1210, y: 536, width: 18, height: 84, angle: 0, locked: true },
      { id: 'l68-d4', type: 'domino', x: 1270, y: 536, width: 18, height: 84, angle: 0, locked: true },
    ],
    inventory: { ramp_wood: 1, fan: 1 },
    referenceSolution: [
      { id: 'l68-sol-wood', type: 'ramp_wood', x: 440, y: 285, angle: DEG15 },
      { id: 'l68-sol-fan', type: 'fan', x: 580, y: 495, angle: 0 },
    ],
  },
];
