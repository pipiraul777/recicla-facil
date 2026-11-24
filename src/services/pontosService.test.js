import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  normalizarTexto,
  filtrarPontos,
  obterTodosPontos,
  obterCategorias,
} from './pontosService.js'

describe('Validação dos Critérios de Aceite BDD - Pontos de Coleta', () => {
  // =========================================================================
  // CENÁRIO 1: Caminho Feliz - Exibição Inicial dos Pontos de Coleta
  // =========================================================================
  describe('Cenário 1: Exibição Inicial dos Pontos de Coleta', () => {
    it('deve carregar exatamente os 4 pontos de coleta urbanos fundamentais [RN-01]', () => {
      const pontos = obterTodosPontos()
      assert.equal(Array.isArray(pontos), true)
      assert.equal(pontos.length, 4)

      const ids = pontos.map((p) => p.id)
      assert.deepEqual(ids, [
        'lixeiras-publicas',
        'ecopontos-municipais',
        'postos-comercio-farmacia',
        'lixeira-domiciliar',
      ])
    })

    it('cada ponto deve conter todos os atributos estruturais obrigatórios [RN-02]', () => {
      const pontos = obterTodosPontos()
      const camposObrigatorios = [
        'id',
        'titulo',
        'categoriaId',
        'categoriaNome',
        'corBorda',
        'descricao',
        'itensPermitidos',
        'itensEvitar',
        'dicaDestino',
        'palavrasChave',
      ]

      pontos.forEach((ponto) => {
        camposObrigatorios.forEach((campo) => {
          assert.notEqual(
            ponto[campo],
            undefined,
            `Campo obrigatório ${campo} ausente no ponto ${ponto.id}`
          )
        })
        assert.equal(ponto.itensPermitidos.length > 0, true)
        assert.equal(ponto.itensEvitar.length > 0, true)
        assert.equal(ponto.palavrasChave.length > 0, true)
      })
    })

    it('deve respeitar a identidade visual de cores da reciclagem [RN-03]', () => {
      const pontos = obterTodosPontos()
      const coresEsperadas = {
        'lixeiras-publicas': '#1565c0', // Azul
        'ecopontos-municipais': '#2e7d32', // Verde
        'postos-comercio-farmacia': '#c62828', // Vermelho carmim / alerta
        'lixeira-domiciliar': '#4e342e', // Marrom rejeito
      }

      pontos.forEach((ponto) => {
        assert.equal(
          ponto.corBorda,
          coresEsperadas[ponto.id],
          `Cor incorreta para ${ponto.id}`
        )
      })
    })
  })

  // =========================================================================
  // CENÁRIO 2: Caminho Feliz - Filtragem por Categoria de Ponto
  // =========================================================================
  describe('Cenário 2: Filtragem por Categoria de Ponto', () => {
    it('deve filtrar isoladamente a categoria de Logística Reversa', () => {
      const resultado = filtrarPontos({ categoria: 'logistica-reversa' })
      assert.equal(resultado.length, 1)
      assert.equal(resultado[0].id, 'postos-comercio-farmacia')
      assert.equal(resultado[0].categoriaId, 'logistica-reversa')
    })

    it('deve filtrar isoladamente a categoria de Ecopontos', () => {
      const resultado = filtrarPontos({ categoria: 'ecopontos' })
      assert.equal(resultado.length, 1)
      assert.equal(resultado[0].id, 'ecopontos-municipais')
    })

    it('deve filtrar isoladamente a categoria de Coleta Seletiva', () => {
      const resultado = filtrarPontos({ categoria: 'coleta-seletiva' })
      assert.equal(resultado.length, 1)
      assert.equal(resultado[0].id, 'lixeiras-publicas')
    })

    it('deve retornar todos os pontos ao selecionar a categoria "todos"', () => {
      const resultado = filtrarPontos({ categoria: 'todos' })
      assert.equal(resultado.length, 4)
    })
  })

  // =========================================================================
  // CENÁRIO 3: Caminho Feliz - Busca Textual por Tipo de Resíduo
  // =========================================================================
  describe('Cenário 3: Busca Textual Tolerante [RN-04]', () => {
    it('deve encontrar Ecopontos ao buscar por "sobra de poda"', () => {
      const resultado = filtrarPontos({ termoBusca: 'sobra de poda' })
      assert.equal(resultado.length, 1)
      assert.equal(resultado[0].id, 'ecopontos-municipais')
    })

    it('deve encontrar Postos Comerciais ao buscar por "PILHA" em maiúsculas', () => {
      const resultado = filtrarPontos({ termoBusca: 'PILHA' })
      assert.equal(resultado.length, 1)
      assert.equal(resultado[0].id, 'postos-comercio-farmacia')
    })

    it('deve tolerar acentuação gráfica na busca (ex: "remédio" e "remedio")', () => {
      const buscaComAcento = filtrarPontos({ termoBusca: 'remédio' })
      const buscaSemAcento = filtrarPontos({ termoBusca: 'remedio' })

      assert.equal(buscaComAcento.length, 1)
      assert.equal(buscaSemAcento.length, 1)
      assert.equal(buscaComAcento[0].id, 'postos-comercio-farmacia')
      assert.equal(buscaSemAcento[0].id, 'postos-comercio-farmacia')
    })

    it('deve encontrar Lixeira Domiciliar ao buscar por "resto de comida"', () => {
      const resultado = filtrarPontos({ termoBusca: 'resto de comida' })
      assert.equal(resultado.length, 1)
      assert.equal(resultado[0].id, 'lixeira-domiciliar')
    })
  })

  // =========================================================================
  // CENÁRIO 4: Caso de Borda - Busca sem Correspondência (Empty State)
  // =========================================================================
  describe('Cenário 4: Busca sem Correspondência e Resiliência [RN-05]', () => {
    it('deve retornar array vazio ao buscar por termo inexistente ("radioativo")', () => {
      const resultado = filtrarPontos({ termoBusca: 'radioativo' })
      assert.equal(Array.isArray(resultado), true)
      assert.equal(resultado.length, 0)
    })

    it('deve retornar array vazio para combinações impossíveis de filtro e busca', () => {
      const resultado = filtrarPontos({
        categoria: 'coleta-comum',
        termoBusca: 'garrafa pet',
      })
      assert.equal(resultado.length, 0)
    })

    it('deve ser resiliente contra entradas nulas ou vazias', () => {
      assert.equal(normalizarTexto(null), '')
      assert.equal(normalizarTexto(undefined), '')
      assert.equal(normalizarTexto(''), '')
      assert.equal(filtrarPontos(null).length, 4)
      assert.equal(filtrarPontos({}).length, 4)
    })
  })

  // =========================================================================
  // CENÁRIO 5: Categorias de Navegação [RN-06]
  // =========================================================================
  describe('Cenário 5: Categorias Disponíveis para Filtro', () => {
    it('deve exportar as 5 categorias de filtro esperadas', () => {
      const categorias = obterCategorias()
      assert.equal(categorias.length, 5)

      const ids = categorias.map((c) => c.id)
      assert.deepEqual(ids, [
        'todos',
        'coleta-seletiva',
        'ecopontos',
        'logistica-reversa',
        'coleta-comum',
      ])
    })
  })
})
