import './EmptyState.css'

/**
 * Componente amigável de estado vazio para buscas ou filtros sem retorno.
 * Atende com precisão ao requisito [RN-05] e Cenário BDD 4.
 *
 * @param {Object} props
 * @param {string} props.termoBusca - Termo pesquisado que não teve retorno
 * @param {Function} props.onLimpar - Ação para restaurar todos os pontos
 */
export function EmptyState({ termoBusca = '', onLimpar }) {
  return (
    <div
      className="empty-state-card"
      role="status"
      aria-live="polite"
      aria-label="Nenhum ponto de coleta encontrado"
    >
      <div className="empty-state-icon" aria-hidden="true">
        🍃
      </div>

      <h3 className="empty-state-title">Nenhum ponto de coleta encontrado</h3>

      <p className="empty-state-description">
        {termoBusca ? (
          <>
            Não encontramos nenhum ponto ou resíduo compatível com o termo{' '}
            <strong>&ldquo;{termoBusca}&rdquo;</strong>.
          </>
        ) : (
          <>Não há pontos de coleta cadastrados para a categoria selecionada.</>
        )}
      </p>

      <div className="empty-state-tips">
        <p className="empty-state-tips-title">💡 Dicas para encontrar o descarte certo:</p>
        <ul className="empty-state-tips-list">
          <li>Tente buscar por termos mais genéricos (ex.: <em>garrafa</em>, <em>poda</em>, <em>pilha</em>, <em>móvel</em>).</li>
          <li>Confira se as palavras foram digitadas corretamente.</li>
          <li>Lembre-se que resíduos perigosos e volumosos geralmente vão para Ecopontos ou Logística Reversa.</li>
        </ul>
      </div>

      {onLimpar && (
        <button
          type="button"
          className="empty-state-btn-action"
          onClick={onLimpar}
        >
          Limpar filtros e ver todos os pontos
        </button>
      )}
    </div>
  )
}
