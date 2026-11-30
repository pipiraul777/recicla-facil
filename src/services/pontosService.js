import { pontosDeColeta, CATEGORIAS_PONTOS } from '../data/pontosDeColeta.js'
import { PONTOS_POR_ITEM } from '../data/pontosPorItem.js'
import { DICIONARIO_RESIDUOS } from '../data/dicionarioResiduos.js'

/**
 * Normaliza um texto removendo acentos, convertendo para minúsculas e limpando espaços.
 * Essencial para atender ao requisito de busca tolerante [RN-04].
 *
 * @param {string} texto
 * @returns {string}
 */
export function normalizarTexto(texto) {
  if (!texto || typeof texto !== 'string') {
    return ''
  }
  return texto
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

/**
 * Identifica o destino exato de descarte e ponto de coleta para qualquer resíduo
 * ou objeto do cotidiano pesquisado pelo usuário.
 * Atende às especificações [RN-01], [RN-04] e [RN-07].
 *
 * @param {string} termoBusca
 * @returns {Object|null}
 */
export function identificarDestinoItem(termoBusca) {
  const termo = normalizarTexto(termoBusca)
  if (!termo || termo.length < 2) {
    return null
  }

  // 1. Busca exata ou por similaridade no DICIONARIO_RESIDUOS
  // 1.1 Match exato em sinônimos
  let match = DICIONARIO_RESIDUOS.find((item) =>
    item.sinonimos.some((s) => normalizarTexto(s) === termo)
  )

  // 1.2 Match por inclusão mútua (termo contém sinônimo ou sinônimo contém termo)
  if (!match) {
    match = DICIONARIO_RESIDUOS.find((item) =>
      item.sinonimos.some((s) => {
        const sinNorm = normalizarTexto(s)
        return termo.includes(sinNorm) || (sinNorm.length >= 3 && sinNorm.includes(termo))
      })
    )
  }

  // 1.3 Match no título do termo do dicionário
  if (!match) {
    match = DICIONARIO_RESIDUOS.find((item) =>
      normalizarTexto(item.termo).includes(termo)
    )
  }

  if (match) {
    return {
      encontrado: true,
      id: match.id,
      termo: match.termo,
      icone: match.icone,
      categoriaId: match.categoriaId,
      categoriaNome: match.categoriaNome,
      pontoDestinoId: match.pontoDestinoId,
      pontoDestinoNome: match.pontoDestinoNome,
      cor: match.cor,
      itemId: match.itemId,
      comoDescartar: match.comoDescartar,
      alerta: match.alerta,
    }
  }

  // 2. Busca complementar em PONTOS_POR_ITEM
  const matchItem = PONTOS_POR_ITEM.find((item) => {
    const nomeNorm = normalizarTexto(item.nome)
    const kwMatch = item.palavrasChave?.some((kw) => {
      const kwNorm = normalizarTexto(kw)
      return kwNorm === termo || termo.includes(kwNorm) || kwNorm.includes(termo)
    })
    const aceitosMatch = item.itensAceitos?.some((aceito) =>
      normalizarTexto(aceito).includes(termo)
    )
    return nomeNorm.includes(termo) || kwMatch || aceitosMatch
  })

  if (matchItem) {
    const isEcoponto = matchItem.id === 'moveis-entulho' || matchItem.id === 'oleo-cozinha'
    const isLogistica = ['pilhas-baterias', 'lampadas', 'eletronicos', 'medicamentos'].includes(matchItem.id)
    const isComum = matchItem.id === 'organicos'

    const catId = isEcoponto ? 'ecopontos' : isLogistica ? 'logistica-reversa' : isComum ? 'coleta-comum' : 'coleta-seletiva'
    const pontoId = isEcoponto ? 'ecopontos-municipais' : isLogistica ? 'postos-comercio-farmacia' : isComum ? 'lixeira-domiciliar' : 'lixeiras-publicas'

    return {
      encontrado: true,
      id: matchItem.id,
      termo: matchItem.nome,
      icone: matchItem.icone,
      categoriaId: catId,
      categoriaNome: matchItem.lixeiraCor,
      pontoDestinoId: pontoId,
      pontoDestinoNome: matchItem.pontoColeta,
      cor: matchItem.cor,
      itemId: matchItem.id,
      comoDescartar: matchItem.comoDescartar,
      alerta: matchItem.dicaOuro,
    }
  }

  return null
}

/**
 * Filtra a lista de pontos de coleta com base na categoria e em termo de busca textual.
 * Atende às regras de negócio [RN-01], [RN-02], [RN-04] e [RN-07].
 *
 * @param {Object} params
 * @param {Array} [params.pontos=pontosDeColeta] - Lista de pontos a filtrar
 * @param {string} [params.categoria='todos'] - Identificador da categoria selecionada
 * @param {string} [params.termoBusca=''] - Termo pesquisado pelo usuário
 * @returns {Array} Lista filtrada de pontos de coleta
 */
export function filtrarPontos(params = {}) {
  const {
    pontos = pontosDeColeta,
    categoria = 'todos',
    termoBusca = '',
  } = params || {}

  let resultado = Array.isArray(pontos) ? pontos : []

  // 1. Filtro por Categoria
  if (categoria && categoria !== 'todos') {
    resultado = resultado.filter((ponto) => ponto.categoriaId === categoria)
  }

  // 2. Filtro por Termo de Busca (normalizado e tolerante a acentos/maiúsculas)
  const termoNormalizado = normalizarTexto(termoBusca)
  if (termoNormalizado) {
    const destinoItem = identificarDestinoItem(termoBusca)
    const destinoPontoId = destinoItem?.pontoDestinoId

    resultado = resultado.filter((ponto) => {
      // Se o resolvedor de resíduos identificou este ponto como destino do item
      if (destinoPontoId && ponto.id === destinoPontoId) {
        return true
      }

      // Verifica no título
      if (normalizarTexto(ponto.titulo).includes(termoNormalizado)) {
        return true
      }

      // Verifica na descrição geral
      if (normalizarTexto(ponto.descricao).includes(termoNormalizado)) {
        return true
      }

      // Verifica na dica de destinação
      if (normalizarTexto(ponto.dicaDestino).includes(termoNormalizado)) {
        return true
      }

      // Verifica na lista de itens permitidos
      const atendePermitidos = ponto.itensPermitidos?.some((item) =>
        normalizarTexto(item).includes(termoNormalizado)
      )
      if (atendePermitidos) {
        return true
      }

      // Verifica no vocabulário de palavras-chave
      const atendePalavrasChave = ponto.palavrasChave?.some((kw) =>
        normalizarTexto(kw).includes(termoNormalizado)
      )
      if (atendePalavrasChave) {
        return true
      }

      return false
    })
  }

  return resultado
}

/**
 * Retorna todos os pontos de coleta catalogados.
 * @returns {Array}
 */
export function obterTodosPontos() {
  return pontosDeColeta
}

/**
 * Retorna as categorias disponíveis para filtragem.
 * @returns {Array}
 */
export function obterCategorias() {
  return CATEGORIAS_PONTOS
}

/**
 * Retorna a lista detalhada de pontos de coleta para cada item e material.
 * @returns {Array}
 */
export function obterPontosPorItem() {
  return PONTOS_POR_ITEM
}

