import { pontosDeColeta, CATEGORIAS_PONTOS } from '../data/pontosDeColeta.js'
import { PONTOS_POR_ITEM } from '../data/pontosPorItem.js'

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
 * Filtra a lista de pontos de coleta com base na categoria e em termo de busca textual.
 * Atende às regras de negócio [RN-01], [RN-02] e [RN-04].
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
    resultado = resultado.filter((ponto) => {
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

