import { CATEGORIAS_PONTOS } from '../data/pontosDeColeta.js'
import './FiltrosPontos.css'

/**
 * Componente de filtros dinâmicos e busca textual para os pontos de coleta.
 * Atende aos requisitos [RN-04] e [RN-06] (Mobile-first, touch targets >= 44px).
 *
 * @param {Object} props
 * @param {string} props.termoBusca - Termo atual do input de busca
 * @param {Function} props.onTermoChange - Callback disparado ao alterar o termo
 * @param {string} props.categoriaAtiva - ID da categoria selecionada
 * @param {Function} props.onCategoriaChange - Callback disparado ao clicar em categoria
 * @param {Function} props.onLimpar - Callback para resetar filtros
 * @param {number} props.totalResultados - Quantidade de pontos encontrados
 */
export function FiltrosPontos({
  termoBusca = '',
  onTermoChange,
  categoriaAtiva = 'todos',
  onCategoriaChange,
  onLimpar,
  totalResultados = 0,
}) {
  return (
    <div className="filtros-container" role="search" aria-label="Filtros de pontos de coleta">
      {/* Barra de Busca Textual */}
      <div className="busca-wrapper">
        <label htmlFor="input-busca-pontos" className="busca-label">
          Buscar resíduo ou ponto
        </label>
        <div className="busca-input-box">
          <span className="busca-icon" aria-hidden="true">
            🔍
          </span>
          <input
            id="input-busca-pontos"
            type="text"
            className="busca-input"
            placeholder="Ex: garrafa PET, poda, pilha, remédio, entulho..."
            value={termoBusca}
            onChange={(e) => onTermoChange && onTermoChange(e.target.value)}
            aria-label="Buscar resíduo ou ponto de coleta"
          />
          {termoBusca && (
            <button
              type="button"
              className="busca-btn-limpar"
              onClick={() => onTermoChange && onTermoChange('')}
              aria-label="Limpar termo de busca"
              title="Limpar busca"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Chips de Categorias (Mobile-First) */}
      <div
        className="categorias-group"
        role="group"
        aria-label="Filtrar por categoria de descarte"
      >
        {CATEGORIAS_PONTOS.map((cat) => {
          const isActive = categoriaAtiva === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              className={`categoria-chip ${isActive ? 'active' : ''}`}
              onClick={() => onCategoriaChange && onCategoriaChange(cat.id)}
              aria-pressed={isActive}
            >
              <span className="categoria-chip-icon" aria-hidden="true">
                {cat.icone}
              </span>
              <span className="categoria-chip-text">{cat.nome}</span>
            </button>
          )
        })}
      </div>

      {/* Indicador de Status e Ação Rápida */}
      {(termoBusca || categoriaAtiva !== 'todos') && (
        <div className="filtros-status">
          <span className="filtros-status-count">
            {totalResultados === 1
              ? '1 ponto de coleta encontrado'
              : `${totalResultados} pontos de coleta encontrados`}
          </span>
          <button
            type="button"
            className="filtros-btn-reset"
            onClick={onLimpar}
          >
            Limpar todos os filtros
          </button>
        </div>
      )}
    </div>
  )
}
