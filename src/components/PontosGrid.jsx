import { PontoCard } from './PontoCard.jsx'
import './PontosGrid.css'

/**
 * Grid flexível e responsivo para exibição dos cartões de pontos de coleta.
 * Atende ao requisito [RN-06] (Mobile-first, adaptável de 320px a 1200px+).
 *
 * @param {Object} props
 * @param {Array} props.pontos - Lista de pontos a renderizar
 */
export function PontosGrid({ pontos = [] }) {
  if (!Array.isArray(pontos) || pontos.length === 0) {
    return null
  }

  return (
    <section
      className="pontos-grid"
      aria-label="Grade de pontos de coleta e descarte urbano"
    >
      {pontos.map((ponto) => (
        <PontoCard key={ponto.id} ponto={ponto} />
      ))}
    </section>
  )
}
