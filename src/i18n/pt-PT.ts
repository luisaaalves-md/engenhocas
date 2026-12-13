import type { PlanetId } from '../engine/gravity';
import type { MaterialId, PartType } from '../engine/types';

export interface PhysicsCardInfo {
  principle: string;
  explanation: string;
  tags: [string, string];
}

export const PT = {
  appName: 'Engenhocas',
  modes: {
    edit: 'Modo de Edição',
    running: 'A Testar',
    won: 'Objetivo Cumprido!',
  },
  buttons: {
    test: 'Testar',
    resetToEdit: 'Voltar a Editar',
    clear: 'Limpar',
    rotateLeft: 'Rodar -15°',
    rotateRight: 'Rodar +15°',
    remove: 'Remover',
    xray: 'Visão Física',
    mute: 'Silenciar',
    unmute: 'Ativar som',
    gotIt: 'Percebi!',
    slowMotion: 'Câmara Lenta',
    levels: 'Níveis',
    sandbox: 'Oficina Livre',
    nextLevel: 'Próximo Nível',
    chooseLevel: 'Escolher Nível',
    slots: 'Meus Puzzles',
    save: 'Guardar',
    load: 'Carregar',
    close: 'Fechar',
    fullscreen: 'Ecrã inteiro',
    exitFullscreen: 'Sair de ecrã inteiro',
    updateNow: 'Atualizar',
    updateLater: 'Depois',
  },
  pwa: {
    updateAvailable: 'Nova versão disponível!',
    updateDesc: 'Atualiza para teres as últimas melhorias da oficina.',
    offlineReady: 'Pronto para jogar sem internet!',
  },
  orientation: {
    title: 'Roda o tablet para a horizontal',
    subtitle: 'O jogo Engenhocas foi desenhado para ecrã horizontal — a tua montagem continua guardada!',
  },
  campaign: {
    modalTitle: 'Campanha — 78 Desafios de Física',
    modalSubtitle: 'Resolve cada máquina para desbloquear o nível seguinte ou explora a Oficina Livre.',
    levelLabel: 'Nível',
    completed: 'Concluído',
    unlocked: 'Disponível',
    locked: 'Bloqueado',
    completedCountLabel: 'concluídos',
    sandboxBannerTitle: 'Modo Oficina Livre (Sandbox)',
    sandboxBannerDesc: 'Peças ilimitadas, guarda até 100 puzzles criados por ti e testa em diferentes gravidades planetárias.',
    enterSandbox: 'Abrir Oficina Livre',
    whyWorked: 'Por que razão funcionou?',
    allDoneTitle: 'Parabéns! Concluíste todos os 78 níveis da campanha!',
  },
  planets: {
    title: 'Gravidade Planetária',
    earth: { name: 'Terra', gLabel: '1.0 g' },
    mars: { name: 'Marte', gLabel: '0.38 g' },
    moon: { name: 'Lua', gLabel: '0.16 g' },
    space: { name: 'Espaço', gLabel: '0 g' },
  } satisfies Record<PlanetId, { name: string; gLabel: string }> & { title: string },
  sandboxSlots: {
    title: 'Os Meus Puzzles',
    subtitle: 'Guarda até 100 puzzles construídos na Oficina Livre para jogar quando quiseres.',
    defaultPrefix: 'Puzzle',
    savedCountLabel: 'guardados',
    activeBadge: 'Aberto',
    namePlaceholder: 'Nome do puzzle (ex.: Super Catapulta)',
    searchPlaceholder: 'Procurar puzzle...',
    saveNew: 'Guardar Novo',
    updateCurrent: 'Atualizar Atual',
    overwrite: 'Substituir',
    delete: 'Apagar',
    confirmDelete: 'Confirmar?',
    emptyList: 'Ainda não guardaste nenhum puzzle. Constrói a tua máquina na Oficina Livre e toca em Guardar Novo!',
    noSearchResults: 'Nenhum puzzle encontrado com esse nome.',
    partsCount: 'peças',
    partSingular: 'peça',
    savedToast: 'Puzzle guardado!',
    updatedToast: 'Puzzle atualizado!',
    loadedToast: 'Puzzle carregado!',
    deletedToast: 'Puzzle apagado.',
    limitReached: 'Atingiste o limite de 100 puzzles guardados. Apaga um antigo para guardar um novo.',
    storageError: 'Não foi possível guardar neste browser (armazenamento local indisponível).',
  },
  toolbox: {
    title: 'Caixa de Ferramentas',
    hint: 'Arrasta ou toca para colocar • ? explica a física',
    toolsSection: 'Ferramentas',
    objectsSection: 'Objetos',
    goalsSection: 'Objetivos',
    empty: 'Sem peças disponíveis',
    infoAria: 'Saber mais sobre',
  },
  modal: {
    title: 'A Física em Ação',
    principleLabel: 'Princípio Físico',
  },
  xray: {
    gravityLabel: 'Gravidade',
    buoyancyLabel: 'Impulsão ↑',
    springLabel: 'Impulso ↑',
    windLabel: 'Corrente de ar',
    magnetLabel: 'Campo magnético',
    conveyorLabel: 'Velocidade',
    lowFriction: 'Atrito baixo',
    mediumFriction: 'Atrito médio',
    highBounce: 'Ressalto alto',
    heavyMagnetic: 'Pesada • Magnética',
    light: 'Leve',
    glassFragile: 'Vidro frágil',
    pulleyTension: 'Roldana • Tensão',
  },
  parts: {
    ramp_wood: {
      name: 'Rampa de Madeira',
      shortDesc: 'Atrito médio',
    },
    ramp_ice: {
      name: 'Rampa de Gelo',
      shortDesc: 'Atrito mínimo',
    },
    glass_platform: {
      name: 'Plataforma de Vidro',
      shortDesc: 'Parte com impacto forte',
    },
    trampoline: {
      name: 'Trampolim',
      shortDesc: 'Impulso elástico',
    },
    fan: {
      name: 'Ventoinha',
      shortDesc: 'Força do ar',
    },
    magnet: {
      name: 'Íman',
      shortDesc: 'Atrai metal',
    },
    seesaw: {
      name: 'Gangorra',
      shortDesc: 'Alavanca',
    },
    pulley: {
      name: 'Roldana',
      shortDesc: 'Troca peso por altura',
    },
    conveyor: {
      name: 'Tapete Rolante',
      shortDesc: 'Move em frente',
    },
    domino: {
      name: 'Dominó',
      shortDesc: 'Reação em cadeia',
    },
    ball_tennis: {
      name: 'Bola de Ténis',
      shortDesc: 'Leve, ressalto alto',
    },
    ball_iron: {
      name: 'Bola de Ferro',
      shortDesc: 'Pesada e magnética',
    },
    balloon_helium: {
      name: 'Balão de Hélio',
      shortDesc: 'Sobe no ar',
    },
    box_wood: {
      name: 'Caixa de Madeira',
      shortDesc: 'Bloco sólido',
    },
    goal_basket: {
      name: 'Cesto',
      shortDesc: 'Objetivo do nível',
    },
    goal_bell: {
      name: 'Campainha',
      shortDesc: 'Toca para vencer',
    },
    platform_static: {
      name: 'Plataforma Fixa',
      shortDesc: 'Apoio fixo da bancada',
    },
  } satisfies Record<PartType, { name: string; shortDesc: string }>,
  physicsCards: {
    ramp_wood: {
      principle: 'Plano Inclinado e Atrito',
      explanation:
        'A rampa inclina o caminho para a gravidade puxar os objetos suavemente para a frente. A madeira tem atrito médio, travando um pouco o deslizar mas ajudando as bolas a rodar.',
      tags: ['Atrito médio', 'Plano inclinado'],
    },
    ramp_ice: {
      principle: 'Atrito Mínimo',
      explanation:
        'O gelo é tão liso que quase não cria resistência contra os objetos que passam por cima. Assim, uma caixa ou bola conserva a velocidade e desliza muito mais longe.',
      tags: ['Atrito muito baixo', 'Alta velocidade'],
    },
    glass_platform: {
      principle: 'Energia de Queda e Fragilidade',
      explanation:
        'O vidro aguenta bolas leves ou quedas baixinhas, mas estilhaça-se quando a bola pesada cai de grande altura! Quanto mais alto cai, maior é a energia cinética no impacto.',
      tags: ['Depende da altura', 'Energia de impacto'],
    },
    trampoline: {
      principle: 'Energia Elástica',
      explanation:
        'Quando uma bola toca no trampolim, a mola comprime-se e devolve energia num impulso rápido para a frente da superfície. Podes rodá-lo para apontar o salto na direção certa!',
      tags: ['Força elástica', 'Impulso direcional'],
    },
    fan: {
      principle: 'Força do Ar',
      explanation:
        'As pás em movimento empurram o ar e aplicam uma força contínua tudo o que entra na corrente à sua frente. Objetos leves como a bola de ténis desviam-se muito, enquanto os pesados quase não mexem.',
      tags: ['Força contínua', 'Afeta mais os leves'],
    },
    magnet: {
      principle: 'Magnetismo',
      explanation:
        'O íman cria um campo invisível à sua volta que atrai apenas objetos de metal, como a bola de ferro. Quanto mais perto a bola estiver do íman, mais forte é a atração!',
      tags: ['Atrai só metal', 'Mais forte ao perto'],
    },
    seesaw: {
      principle: 'Alavanca e Momento',
      explanation:
        'A gangorra gira em torno de um ponto fixo no centro chamado fulcro. Quando um objeto pesado cai num dos lados, empurra o outro lado para cima como uma catapulta.',
      tags: ['Fulcro fixo', 'Catapulta por peso'],
    },
    pulley: {
      principle: 'Roldana e Contrapeso',
      explanation:
        'Dois pratos ligados por uma corda que passa por roldanas: quando um peso desce num dos lados, puxa a corda e faz o outro prato subir na vertical.',
      tags: ['Tensão na corda', 'Elevação vertical'],
    },
    conveyor: {
      principle: 'Movimento Contínuo',
      explanation:
        'O tapete rolante transfere movimento horizontal constante a tudo o que assenta na sua superfície. Serve para transportar caixas ou dar velocidade extra às bolas.',
      tags: ['Velocidade constante', 'Transporte'],
    },
    domino: {
      principle: 'Transferência de Momento',
      explanation:
        'Ao cair, uma peça de dominó passa o seu movimento para a peça seguinte num efeito em cadeia. É uma forma divertida de levar energia de um lado ao outro da bancada!',
      tags: ['Reação em cadeia', 'Transferência de energia'],
    },
    ball_tennis: {
      principle: 'Elasticidade e Massa Leve',
      explanation:
        'A bola de ténis é leve e feita de borracha elástica, por isso ressalta alto sempre que bate numa superfície. Por ter pouca massa, é facilmente desviada pelo vento da ventoinha.',
      tags: ['Massa leve', 'Ressalto alto'],
    },
    ball_iron: {
      principle: 'Inércia e Magnetismo',
      explanation:
        'Esta bola metálica é muito pesada e tem grande inércia, por isso ressalta pouco e derruba obstáculos com facilidade. Como é feita de ferro, responde à força dos ímanes!',
      tags: ['Massa pesada', 'Magnética'],
    },
    balloon_helium: {
      principle: 'Impulsão (Força Ascendente)',
      explanation:
        'O gás hélio é mais leve do que o ar à nossa volta, criando uma força que empurra o balão para cima contra a gravidade. Se não houver gravidade, o balão fica simplesmente a flutuar!',
      tags: ['Sobe na Terra', 'Flutua em 0 g'],
    },
    box_wood: {
      principle: 'Atrito de Deslizamento',
      explanation:
        'Ao contrário das bolas, a caixa tem faces planas e não rola facilmente, por isso desliza conforme o atrito da rampa. Em madeira abranda depressa, mas no gelo escorrega muito bem!',
      tags: ['Desliza em vez de rolar', 'Massa média'],
    },
    goal_basket: {
      principle: 'Objetivo — Cesto',
      explanation:
        'O cesto recolhe as bolas que caem no seu interior e mede se ficam lá dentro durante meio segundo. Quando o cesto fica verde, o objetivo foi cumprido!',
      tags: ['Recolha', 'Meta'],
    },
    goal_bell: {
      principle: 'Objetivo — Campainha',
      explanation:
        'Qualquer objeto em movimento que toque na campainha faz o metal vibrar e ativa a vitória instantaneamente. É ideal para terminar reações em cadeia de dominós!',
      tags: ['Toque imediato', 'Som metálico'],
    },
  } satisfies Partial<Record<PartType, PhysicsCardInfo>>,
  materials: {
    wood: 'Madeira',
    rubber: 'Borracha',
    ice: 'Gelo',
    metal: 'Metal',
    glass: 'Vidro',
  } satisfies Record<MaterialId, string>,
  messages: {
    goalReached: 'Objetivo cumprido! A tua engenhoca funcionou perfeitamente.',
    invalidPosition: 'Posição inválida — afasta de outras peças ou das margens.',
    lockedInEdit: 'Carrega em "Voltar a Editar" para mexer nas peças.',
    selectHint: 'Toca numa peça para a mover ou rodar.',
    noSpaceForTap: 'Não há espaço livre no centro. Tenta arrastar a peça diretamente.',
  },
} as const;
