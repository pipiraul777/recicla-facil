import { useState } from 'react'
import { PONTOS_POR_ITEM } from '../data/pontosPorItem.js'
import './GuiaItensDescarte.css'

/**
 * Componente visual interativo que apresenta o ponto de coleta exato para cada item/material.
 * Permite ao usuário clicar em qualquer item para ver o ponto correto, locais onde encontrar,
 * instruções de preparo e itens proibidos.
 *
 * @param {Object} props
 * @param {Function} [props.onSelecionarItem] - Callback opcional para sincronizar busca com a lista principal
 * @param {string} [props.itemFocadoId] - ID de item forçado externamente (ex.: vindo de busca)
 */
export function GuiaItensDescarte({ onSelecionarItem, itemFocadoId }) {
  const [itemManualId, setItemManualId] = useState('papel')
  const [prevFocado, setPrevFocado] = useState(itemFocadoId)

  // Ajusta o item ativo quando uma seleção externa ocorre (padrão React oficial)
  if (itemFocadoId !== prevFocado) {
    setPrevFocado(itemFocadoId)
    if (itemFocadoId && PONTOS_POR_ITEM.some((i) => i.id === itemFocadoId)) {
      setItemManualId(itemFocadoId)
    }
  }

  const itemAtivoId = itemManualId
  const itemAtivo = PONTOS_POR_ITEM.find((i) => i.id === itemAtivoId) || PONTOS_POR_ITEM[0]

  const handleItemClick = (id) => {
    setItemManualId(id)
  }

  const handleFiltrarNosPontos = () => {
    if (onSelecionarItem && itemAtivo) {
      onSelecionarItem(itemAtivo.nome)
      // Rolagem suave até a seção dos pontos
      const elementoPontos = document.getElementById('busca-pontos')
      if (elementoPontos) {
        elementoPontos.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section
      className="guia-itens-container"
      aria-label="Pontos de coleta para cada item"
    >
      <div className="guia-itens-header">
        <span className="guia-itens-badge">Consulta Rápida por Item</span>
        <h2 className="guia-itens-title">Onde Descartar Cada Item?</h2>
        <p className="guia-itens-subtitle">
          Clique no material ou objeto que você deseja reciclar para ver instantaneamente
          o ponto de coleta certo, onde encontrá-lo e como preparar o descarte:
        </p>
      </div>

      {/* Grid de Seleção de Itens (Mobile-First) */}
      <div
        className="itens-chips-grid"
        role="tablist"
        aria-label="Lista de materiais recicláveis"
      >
        {PONTOS_POR_ITEM.map((item) => {
          const isSelected = item.id === itemAtivoId
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`item-chip-btn ${isSelected ? 'selected' : ''}`}
              style={{
                borderColor: isSelected ? item.cor : undefined,
                backgroundColor: isSelected ? `${item.cor}12` : undefined,
              }}
              onClick={() => handleItemClick(item.id)}
            >
              <span className="item-chip-icon" aria-hidden="true">
                {item.icone}
              </span>
              <span className="item-chip-name">{item.nome}</span>
            </button>
          )
        })}
      </div>

      {/* Painel de Detalhes do Ponto de Coleta do Item Selecionado */}
      {itemAtivo && (
        <article
          className="item-detalhe-card"
          style={{ borderTopColor: itemAtivo.cor }}
          role="tabpanel"
          aria-label={`Detalhes de descarte para ${itemAtivo.nome}`}
        >
          <div className="item-detalhe-topo">
            <div className="item-detalhe-identificacao">
              <span className="item-detalhe-emoji" aria-hidden="true">
                {itemAtivo.icone}
              </span>
              <div>
                <span
                  className="item-detalhe-tag"
                  style={{ backgroundColor: `${itemAtivo.cor}18`, color: itemAtivo.cor }}
                >
                  {itemAtivo.lixeiraCor}
                </span>
                <h3 className="item-detalhe-nome">{itemAtivo.nome}</h3>
              </div>
            </div>

            <button
              type="button"
              className="btn-filtrar-pontos"
              onClick={handleFiltrarNosPontos}
              title="Filtrar pontos de coleta para este item"
            >
              Filtrar na busca 🔍
            </button>
          </div>

          <div className="item-detalhe-info-grid">
            <div className="info-bloco">
              <span className="info-label">📍 Ponto de Coleta Indicado:</span>
              <p className="info-valor-destaque">{itemAtivo.pontoColeta}</p>
            </div>

            <div className="info-bloco">
              <span className="info-label">📌 Onde Encontrar na Cidade:</span>
              <p className="info-valor">{itemAtivo.locaisOndeEncontrar}</p>
            </div>

            <div className="info-bloco dica">
              <span className="info-label">💡 Como Preparar o Descarte:</span>
              <p className="info-valor-dica">{itemAtivo.comoDescartar}</p>
            </div>
          </div>

          <div className="item-listas-grid">
            <div className="lista-box permitidos">
              <h4 className="lista-titulo permitidos-titulo">
                <span aria-hidden="true">✓</span> O que PODE descartar:
              </h4>
              <ul className="lista-itens">
                {itemAtivo.itensAceitos.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="lista-box proibidos">
              <h4 className="lista-titulo proibidos-titulo">
                <span aria-hidden="true">✕</span> O que NÃO PODE descartar aqui:
              </h4>
              <ul className="lista-itens">
                {itemAtivo.itensProibidos.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="item-detalhe-rodape">
            <span className="rodape-icone" aria-hidden="true">⭐</span>
            <p className="rodape-dica-ouro">
              <strong>Dica de Ouro:</strong> {itemAtivo.dicaOuro}
            </p>
          </div>
        </article>
      )}
    </section>
  )
}
