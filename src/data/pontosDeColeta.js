/**
 * Categorias disponíveis para filtragem dos pontos de coleta.
 */
export const CATEGORIAS_PONTOS = [
  { id: 'todos', nome: 'Todos os Pontos', icone: '🌐' },
  { id: 'coleta-seletiva', nome: 'Coleta Seletiva', icone: '♻️' },
  { id: 'ecopontos', nome: 'Ecopontos', icone: '🪵' },
  { id: 'logistica-reversa', nome: 'Logística Reversa', icone: '🔋' },
  { id: 'coleta-comum', nome: 'Coleta Comum', icone: '🗑️' },
]

/**
 * Catálogo dos pontos de coleta e categorias fundamentais de descarte urbano.
 * Atende às especificações [RN-01], [RN-02] e [RN-03].
 */
export const pontosDeColeta = [
  {
    id: 'lixeiras-publicas',
    titulo: 'Lixeiras Públicas (Coleta Seletiva)',
    categoriaId: 'coleta-seletiva',
    categoriaNome: 'Coleta Seletiva',
    corBorda: '#1565c0', // Azul padrão papel/seletiva
    icone: '♻️',
    descricao:
      'Encontradas em praças, calçadas e parques, servem para o descarte rápido de resíduos secos gerados no cotidiano urbano.',
    itensPermitidos: [
      'Embalagens plásticas limpas',
      'Garrafas PET e potes',
      'Latinhas de refrigerante e cerveja (alumínio)',
      'Papéis e papelões secos',
    ],
    itensEvitar: [
      'Restos de comida e materiais orgânicos',
      'Líquidos e embalagens engorduradas ou molhadas',
      'Pilhas, baterias e vidros quebrados sem proteção',
    ],
    dicaDestino: 'Destino correto para pequenos descartes durante o trânsito na rua.',
    palavrasChave: [
      'papel',
      'papelao',
      'plastico',
      'pet',
      'garrafa',
      'latinha',
      'aluminio',
      'refrigerante',
      'embalagem',
      'lixeira',
      'publica',
      'rua',
      'praca',
      'parque',
      'seletiva',
    ],
  },
  {
    id: 'ecopontos-municipais',
    titulo: 'Ecopontos Municipais',
    categoriaId: 'ecopontos',
    categoriaNome: 'Ecopontos',
    corBorda: '#2e7d32', // Verde
    icone: '🪵',
    descricao:
      'Áreas públicas estruturadas para receber volumes maiores que não cabem nas lixeiras comuns ou na coleta porta a porta regular.',
    itensPermitidos: [
      'Móveis velhos (sofás, armários desmontados, cadeiras)',
      'Restos de poda de árvores e jardinagem',
      'Sobras de materiais de construção civil e pequenas reformas',
      'Entulhos em volumes limitados (geralmente até 1 m³)',
    ],
    itensEvitar: [
      'Lixo doméstico orgânico comum do dia a dia',
      'Resíduos industriais perigosos em grandes quantidades',
      'Lixo hospitalar ou materiais biológicos infectantes',
    ],
    dicaDestino: 'Destino correto para limpezas de quintal e pequenas reformas.',
    palavrasChave: [
      'ecoponto',
      'ecopontos',
      'movel',
      'moveis',
      'poda',
      'podas',
      'arvore',
      'galho',
      'entulho',
      'construcao',
      'obra',
      'reforma',
      'tijolo',
      'concreto',
      'madeira',
      'sobra de poda',
      'quintal',
    ],
  },
  {
    id: 'postos-comercio-farmacia',
    titulo: 'Postos em Comércios e Farmácias (Logística Reversa)',
    categoriaId: 'logistica-reversa',
    categoriaNome: 'Logística Reversa',
    corBorda: '#c62828', // Vermelho carmim / alerta
    icone: '🔋',
    descricao:
      'Coletores localizados em estabelecimentos comerciais parceiros destinados a itens perigosos que exigem logística reversa.',
    itensPermitidos: [
      'Pilhas e baterias de celulares e eletrônicos',
      'Lâmpadas fluorescentes e LED intactas',
      'Medicamentos vencidos ou em desuso com suas cartelas',
      'Eletrodomésticos e eletrônicos de pequeno porte (fones, carregadores)',
    ],
    itensEvitar: [
      'Descartar esses itens no lixo comum ou em lixeiras de rua',
      'Despejar medicamentos na pia ou no vaso sanitário',
      'Lâmpadas quebradas sem embalagem protetora reforçada',
    ],
    dicaDestino: 'Destino correto para evitar a contaminação do solo por metais pesados.',
    palavrasChave: [
      'pilha',
      'pilhas',
      'bateria',
      'baterias',
      'celular',
      'smartphone',
      'lampada',
      'lampadas',
      'fluorescente',
      'led',
      'medicamento',
      'medicamentos',
      'remedio',
      'remedios',
      'vencido',
      'farmacia',
      'supermercado',
      'eletronico',
      'eletronicos',
      'carregador',
      'fone',
      'logistica reversa',
      'metal pesado',
    ],
  },
  {
    id: 'lixeira-domiciliar',
    titulo: 'Lixeira Domiciliar (Coleta Comum)',
    categoriaId: 'coleta-comum',
    categoriaNome: 'Coleta Comum',
    corBorda: '#4e342e', // Marrom rejeito
    icone: '🗑️',
    descricao:
      'Lixeiras comuns de calçada ou lixeiras internas de uso residencial voltadas para rejeitos que não podem ser reciclados.',
    itensPermitidos: [
      'Restos de alimentos e matéria orgânica crua ou cozida',
      'Papéis higiênicos usados, lenços e fraldas descartáveis',
      'Esponjas de cozinha usadas e panos de limpeza desgastados',
      'Materiais plastificados engordurados ou contaminados',
    ],
    itensEvitar: [
      'Misturar com materiais recicláveis limpos e secos',
      'Descartar pilhas, lâmpadas ou eletrônicos',
      'Materiais perfurocortantes soltos sem proteção (garrafas quebradas, agulhas)',
    ],
    dicaDestino: 'Destino correto para o caminhão de lixo convencional recolher.',
    palavrasChave: [
      'lixo comum',
      'comum',
      'organico',
      'rejeito',
      'comida',
      'resto de comida',
      'papel higienico',
      'fralda',
      'esponja',
      'contaminado',
      'caminhao',
      'calçada',
      'domiciliar',
      'residencial',
    ],
  },
]
