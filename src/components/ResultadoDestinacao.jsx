import './ResultadoDestinacao.css'

/**
 * Componente que exibe a destinação recomendada imediata para um item pesquisado.
 * Segue a abordagem Mobile-First e microinterações táteis sutis via CSS.
 * 
 * @param {Object} props
 * @param {Object} props.destino - Dados de destinação retornados por identificarDestinoItem()
 * @param {string} props.termoPesquisado - Termo digitado pelo usuário
 * @param {Function} props.onVerGuiaItem - Callback para abrir o guia de itens correspondente
 */
export function ResultadoDestinacao({ destino, termoPesquisado, onVerGuiaItem }) {
  if (!destino) {
    return null
  }

  return (
    <article
      className="resultado-destinacao-card"
      style={{ borderLeftColor: destino.cor || '#2e7d32' }}
      aria-live="polite"
      aria-label={`Destinação recomendada para ${destino.termo}`}
    >
      <div className="destinacao-header">
        <div className="destinacao-icon-wrapper" aria-hidden="true">
          <span className="destinacao-icon">{destino.icone || '♻️'}</span>
        </div>
        <div className="destinacao-titles">
          <div className="destinacao-tag-busca">
            Resultado para: <strong>"{termoPesquisado}"</strong>
          </div>
          <h3 className="destinacao-termo-title">{destino.termo}</h3>
        </div>
      </div>

      <div className="destinacao-body">
        {/* Ponto e Destino Principal */}
        <div className="destinacao-bloco-destino">
          <span className="destinacao-label">Destino Correto de Descarte:</span>
          <div
            className="destinacao-ponto-badge"
            style={{ backgroundColor: `${destino.cor}18`, color: destino.cor }}
          >
            <span className="badge-bullet" style={{ backgroundColor: destino.cor }} />
            <strong>{destino.pontoDestinoNome}</strong>
          </div>
        </div>

        {/* Como Descartar / Instruções */}
        <div className="destinacao-instrucoes">
          <span className="destinacao-label">Como Descartar com Segurança:</span>
          <p className="destinacao-instrucoes-texto">{destino.comoDescartar}</p>
        </div>

        {/* Alerta de Cuidado ou Dica Pedagógica */}
        {destino.alerta && (
          <div className="destinacao-alerta-box">
            <span className="destinacao-alerta-texto">{destino.alerta}</span>
          </div>
        )}
      </div>

      {/* Ação Rápida */}
      {destino.itemId && onVerGuiaItem && (
        <div className="destinacao-footer">
          <button
            type="button"
            className="btn-ver-guia"
            onClick={() => onVerGuiaItem(destino.itemId)}
          >
            <span>Ver regras completas no Guia por Item</span>
            <span aria-hidden="true"> 📖</span>
          </button>
        </div>
      )}
    </article>
  )
}
