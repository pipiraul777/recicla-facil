import './PontoCard.css'

/**
 * Componente visual de exibição de um ponto de coleta urbano.
 * Cumpre os requisitos [RN-02], [RN-03] e [RN-06].
 *
 * @param {Object} props
 * @param {Object} props.ponto - Objeto contendo os dados do ponto de coleta
 */
export function PontoCard({ ponto }) {
  if (!ponto) {
    return null
  }

  return (
    <article
      className="ponto-card"
      style={{ borderTopColor: ponto.corBorda }}
      aria-label={`Ponto de coleta: ${ponto.titulo}`}
    >
      <div className="ponto-card-header">
        <div
          className="ponto-card-badge"
          style={{
            backgroundColor: `${ponto.corBorda}15`,
            color: ponto.corBorda,
          }}
        >
          <span className="ponto-card-icon" aria-hidden="true">
            {ponto.icone}
          </span>
          <span className="ponto-card-category-name">{ponto.categoriaNome}</span>
        </div>

        <h3 className="ponto-card-title">{ponto.titulo}</h3>
        <p className="ponto-card-description">{ponto.descricao}</p>
      </div>

      <div className="ponto-card-body">
        <section className="ponto-section allowed" aria-label="Itens permitidos">
          <h4 className="ponto-section-title">
            <span className="section-bullet allowed-bullet" aria-hidden="true">
              ✓
            </span>
            O que descartar:
          </h4>
          <ul className="ponto-list">
            {ponto.itensPermitidos?.map((item, idx) => (
              <li key={idx} className="ponto-list-item allowed-item">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="ponto-section denied" aria-label="Itens proibidos">
          <h4 className="ponto-section-title">
            <span className="section-bullet denied-bullet" aria-hidden="true">
              ✕
            </span>
            O que evitar:
          </h4>
          <ul className="ponto-list">
            {ponto.itensEvitar?.map((item, idx) => (
              <li key={idx} className="ponto-list-item denied-item">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer
        className="ponto-card-footer"
        style={{ borderLeftColor: ponto.corBorda }}
      >
        <span className="footer-bulb" aria-hidden="true">
          💡
        </span>
        <p className="footer-text">{ponto.dicaDestino}</p>
      </footer>
    </article>
  )
}
