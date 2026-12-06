// TODO(Ramalho): todo o conteúdo do jogo vive aqui. Textos marcados com [TODO] são provisórios.

export type StatKey = 'cafes' | 'reunioes' | 'slides' | 'golos' | 'moral'
export type Effect = Partial<Record<StatKey, number>>

export interface Option {
  label: string
  result: string // frase de comentador depois da escolha
  effect: Effect
  difficulty: 1 | 2 | 3 // dificuldade do penálti (1 = fácil)
}

export interface Match {
  id: string
  kind: 'match' | 'elevator'
  minute: string // "Out 2025"
  title: string
  opponent: string
  intro: string
  question: string
  options: Option[]
  star?: string // ⭐ do update semanal
  clown?: string // 🤡
}

export const player = {
  name: 'António Ramalho',
  short: 'RAMALHO',
  number: 10,
  position: 'ALA', // [TODO] confirmar posição no futsal
  startup: 'Futsal Substats', // [TODO] confirmar grafia
}

export const season = 'Época 2025/27'

export const statLabels: Record<StatKey, string> = {
  cafes: 'Cafés',
  reunioes: 'Reuniões',
  slides: 'Slides',
  golos: 'Golos',
  moral: 'Moral da equipa',
}

export const initialStats: Record<StatKey, number> = {
  cafes: 0, reunioes: 0, slides: 0, golos: 0, moral: 50,
}

export const matches: Match[] = [
  {
    id: 'estreia',
    kind: 'match',
    minute: 'Out 2025', // [TODO] dia exato
    title: 'A Estreia',
    opponent: 'Primeiro dia na consultoria',
    intro: 'Eletrotecnia, 2.º ano, filho de treinador de futsal. Chega à JUNITEC e vai direto para a Consultoria.',
    question: 'Primeira reunião de departamento. Que fazes?',
    options: [
      { label: 'Sentar-me ao fundo e observar', result: 'Jogo de reconhecimento. Cauteloso.', effect: { reunioes: 1, moral: 2 }, difficulty: 1 },
      { label: 'Oferecer-me para o primeiro projeto', result: 'Entra a pés juntos! O treinador adorou.', effect: { reunioes: 1, cafes: 1, moral: 8 }, difficulty: 2 },
      { label: 'Perguntar quando é o intervalo', result: 'Ainda nem aqueceu e já quer café.', effect: { cafes: 3 }, difficulty: 3 },
    ],
  },
  {
    id: 'reply',
    kind: 'elevator',
    minute: 'Nov 2025', // [TODO]
    title: 'O Elevador da Reply',
    opponent: 'Reply (Porto)',
    intro: 'Projeto de hardware com a Mariana Francisco e o Eduardo Santos: um elevador físico onde se faz um elevator pitch de 1 minuto.',
    question: 'O elevador está a subir. Tens 60 segundos. Monta o pitch!',
    options: [],
    star: 'O elevador foi um sucesso! [TODO frase real]',
    clown: 'Ficou preso no andar de baixo. [TODO frase real]',
  },
  {
    id: 'tecstorm',
    kind: 'match',
    minute: 'TecStorm', // [TODO] data
    title: 'A Final: TecStorm',
    opponent: 'O público do TecStorm',
    intro: 'O elevador está montado no evento. Fila à porta. Total sucesso.',
    question: 'Chega uma fila enorme. Como geres?',
    options: [
      { label: 'Fazer o pitch em pessoa para todos', result: 'Joga a final com o coração!', effect: { slides: 2, moral: 6 }, difficulty: 2 },
      { label: 'Deixar a Mariana tratar do assunto', result: 'Passe de ouro. A Mariana marca.', effect: { moral: 10 }, difficulty: 1 },
      { label: 'Fotografar a fila para o Instagram', result: 'Tirou a bola do jogo para a selfie.', effect: { slides: 1, golos: 1 }, difficulty: 3 },
    ],
  },
  {
    id: 'gepack',
    kind: 'match',
    minute: '2026', // [TODO]
    title: 'Gepack: de jogador a capitão',
    opponent: 'Gepack (armazéns)',
    intro: 'Substitui o Pedro Mónico como gestor de projeto. O sistema identifica lotes no armazém e aloca-os automaticamente.',
    question: 'Os lotes estão trocados na prateleira 7. O que fazes?',
    options: [
      { label: 'Ir ao armazém verificar tudo à mão', result: 'Um 9-to-5 na Gepack, outra vez.', effect: { cafes: 4, reunioes: 1 }, difficulty: 2 },
      { label: 'Culpar o algoritmo', result: 'Cartão amarelo por reclamar com o árbitro.', effect: { moral: -5 }, difficulty: 3 },
      { label: 'Marcar uma reunião para decidir', result: 'Mais uma reunião. A equipa respira fundo.', effect: { reunioes: 3, moral: 3 }, difficulty: 1 },
    ],
    star: 'Piloto fechado! [TODO frase real]',
    clown: 'Ontem foi um 9 to 5 na gepack e hoje talvez seja igual',
  },
  {
    id: 'transferencia',
    kind: 'match',
    minute: 'Jul 2026', // [TODO]
    title: 'Transferência surpresa',
    opponent: 'O mercado de verão',
    intro: 'Há males que vêm por bem: o Vasco Pereira sobe a VP Externo e o Ramalho assume a coordenação de consultoria.',
    question: 'Novo cargo, mas ainda és GP da Gepack. E agora?',
    options: [
      { label: 'Aceitar tudo e dormir depois', result: 'Joga os 40 minutos sem substituições.', effect: { cafes: 5, moral: 4 }, difficulty: 3 },
      { label: 'Delegar a quem pode', result: 'Boa rotação de plantel!', effect: { moral: 8, reunioes: 2 }, difficulty: 1 },
      { label: 'Criar uma folha de Excel', result: 'Cria uma tática em Excel. Resulta, para espanto geral.', effect: { slides: 3, reunioes: 1 }, difficulty: 2 },
    ],
  },
]

export const reportLines = [
  'Reuniões em inglês: 1 (o inglês não está assim tão mau)',
  'Horas seguidas na Gepack: 9',
  'Posse de bola nas reuniões: 100% (ninguém mais falou)',
] // [TODO] trocar por estatísticas reais do #pds
