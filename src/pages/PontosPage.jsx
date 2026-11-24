import { useState, useMemo } from 'react'
import { pontosDeColeta } from '../data/pontosDeColeta.js'
import { filtrarPontos } from '../services/pontosService.js'
import { FiltrosPontos } from '../components/FiltrosPontos.jsx'
import { PontosGrid } from '../components/PontosGrid.jsx'
import { EmptyState } from '../components/EmptyState.jsx'
import './PontosPage.css'

/**
 * Página principal de Listagem de Pontos de Coleta.
 * Atende aos requisitos funcionais e BDD de specs/pontos-de-coleta.md.
 */
export function PontosPage() {
  const [termoBusca, setTermoBusca] = useState('')
  const [categoriaAtiva, setCategoriaAtiva] = useState('todos')

  // Filtra os pontos com base na categoria e no termo pesquisado
  const pontosFiltrados = useMemo(() => {
    return filtrarPontos({
      pontos: pontosDeColeta,
      categoria: categoriaAtiva,
      termoBusca,
    })
  }, [categoriaAtiva, termoBusca])

  const handleLimparFiltros = () => {
    setTermoBusca('')
    setCategoriaAtiva('todos')
  }

  return (
    <div className="pontos-page-layout">
      {/* Cabeçalho da Aplicação */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#inicio" className="site-logo">
            <span className="logo-icon" aria-hidden="true">🌱</span>
            <span className="logo-text">ReciclaFácil</span>
          </a>
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#inicio" className="nav-link">Início</a>
            <a href="#pontos" className="nav-link active" aria-current="page">Pontos de Coleta</a>
            <a href="#dicas" className="nav-link">Dicas</a>
          </nav>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="main-container" id="pontos">
        <header className="page-intro-header">
          <span className="page-intro-tag">Coleta Urbana & Sustentabilidade</span>
          <h1 className="page-intro-title">Guia de Onde Descartar</h1>
          <p className="page-intro-subtitle">
            Entenda qual é a destinação correta para cada categoria de lixo urbano,
            identificando o local ideal de descarte e prevenindo a poluição ambiental.
          </p>
        </header>

        {/* Barra de Filtros e Busca Interativa */}
        <FiltrosPontos
          termoBusca={termoBusca}
          onTermoChange={setTermoBusca}
          categoriaAtiva={categoriaAtiva}
          onCategoriaChange={setCategoriaAtiva}
          onLimpar={handleLimparFiltros}
          totalResultados={pontosFiltrados.length}
        />

        {/* Exibição da Grade de Pontos ou Estado Vazio */}
        {pontosFiltrados.length > 0 ? (
          <PontosGrid pontos={pontosFiltrados} />
        ) : (
          <EmptyState
            termoBusca={termoBusca}
            categoriaAtiva={categoriaAtiva}
            onLimpar={handleLimparFiltros}
          />
        )}

        {/* Guia Rápido por Código de Cores Oficial */}
        <section className="guia-cores-section" aria-label="Código de cores da reciclagem">
          <h2 className="guia-cores-title">Código de Cores da Coleta Seletiva</h2>
          <p className="guia-cores-desc">
            Para descartes em lixeiras públicas e postos parceiros, memorize as cores padrão:
          </p>
          <div className="guia-cores-grid">
            <div className="cor-card cor-papel">
              <span className="cor-badge">Azul</span>
              <strong>Papel & Papelão</strong>
              <p>Jornais, caixas secas, cadernos e embalagens.</p>
            </div>
            <div className="cor-card cor-plastico">
              <span className="cor-badge">Vermelho</span>
              <strong>Plásticos</strong>
              <p>Garrafas PET, potes, tampas e sacolas limpas.</p>
            </div>
            <div className="cor-card cor-vidro">
              <span className="cor-badge">Verde</span>
              <strong>Vidros</strong>
              <p>Frascos, potes de conserva e garrafas inteiras.</p>
            </div>
            <div className="cor-card cor-metal">
              <span className="cor-badge">Amarelo</span>
              <strong>Metais</strong>
              <p>Latinhas de alumínio, tampas e ferragens.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé da Aplicação */}
      <footer className="site-footer">
        <p className="footer-copyright">
          &copy; 2026 <strong>ReciclaFácil</strong> — Conscientização e tecnologia para cidades mais limpas.
        </p>
        <p className="footer-subtext">
          Projeto desenvolvido para descarte consciente e reciclagem inteligente.
        </p>
      </footer>
    </div>
  )
}
