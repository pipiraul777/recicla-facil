import { useState, useMemo } from 'react'
import { pontosDeColeta } from '../data/pontosDeColeta.js'
import { filtrarPontos, identificarDestinoItem } from '../services/pontosService.js'
import { FiltrosPontos } from '../components/FiltrosPontos.jsx'
import { PontosGrid } from '../components/PontosGrid.jsx'
import { EmptyState } from '../components/EmptyState.jsx'
import { GuiaItensDescarte } from '../components/GuiaItensDescarte.jsx'
import { ResultadoDestinacao } from '../components/ResultadoDestinacao.jsx'
import './PontosPage.css'

/**
 * Página principal de Listagem de Pontos de Coleta.
 * Exibe tanto o guia detalhado por item quanto a grade de pontos de coleta urbana.
 */
export function PontosPage() {
  const [termoBusca, setTermoBusca] = useState('')
  const [categoriaAtiva, setCategoriaAtiva] = useState('todos')
  const [itemFocadoId, setItemFocadoId] = useState(null)

  // Filtra os pontos com base na categoria e no termo pesquisado
  const pontosFiltrados = useMemo(() => {
    return filtrarPontos({
      pontos: pontosDeColeta,
      categoria: categoriaAtiva,
      termoBusca,
    })
  }, [categoriaAtiva, termoBusca])

  // Identifica o destino específico do item quando o usuário realiza uma busca
  const destinoIdentificado = useMemo(() => {
    return identificarDestinoItem(termoBusca)
  }, [termoBusca])

  const handleLimparFiltros = () => {
    setTermoBusca('')
    setCategoriaAtiva('todos')
  }

  const handleSelecionarItem = (nomeItem) => {
    setTermoBusca(nomeItem)
    setCategoriaAtiva('todos')
  }

  const handleAbrirGuiaItem = (itemId) => {
    setItemFocadoId(itemId)
    const secaoItens = document.getElementById('itens')
    if (secaoItens) {
      secaoItens.scrollIntoView({ behavior: 'smooth' })
    }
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
            <a href="#itens" className="nav-link">Pontos por Item</a>
            <a href="#busca-pontos" className="nav-link active" aria-current="page">Guia de Pontos</a>
            <a href="#cores" className="nav-link">Cores da Reciclagem</a>
          </nav>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="main-container" id="inicio">
        {/* Hero Introdutório */}
        <header className="page-intro-header">
          <span className="page-intro-tag">Coleta Urbana & Sustentabilidade</span>
          <h1 className="page-intro-title">Guia de Onde Descartar</h1>
          <p className="page-intro-subtitle">
            Consulte o ponto de coleta correto para cada item do seu dia a dia,
            evitando a contaminação do meio ambiente e promovendo o descarte consciente.
          </p>
        </header>

        {/* 1. SEÇÃO DE PONTOS DE COLETA POR ITEM (DESTAQUE VISÍVEL) */}
        <div id="itens">
          <GuiaItensDescarte
            onSelecionarItem={handleSelecionarItem}
            itemFocadoId={itemFocadoId}
          />
        </div>

        {/* 2. SEÇÃO DE BUSCA E FILTROS DE PONTOS URBANOS */}
        <section id="busca-pontos" className="secao-pontos-gerais" aria-label="Busca de pontos de coleta">
          <div className="secao-pontos-header">
            <span className="secao-pontos-badge">Categorias Urbanas</span>
            <h2 className="secao-pontos-title">Pontos de Coleta Cadastrados</h2>
            <p className="secao-pontos-desc">
              Utilize a barra de pesquisa ou os filtros de categoria para localizar
              informações completas sobre cada tipo de instalação de descarte:
            </p>
          </div>

          <FiltrosPontos
            termoBusca={termoBusca}
            onTermoChange={setTermoBusca}
            categoriaAtiva={categoriaAtiva}
            onCategoriaChange={setCategoriaAtiva}
            onLimpar={handleLimparFiltros}
            totalResultados={pontosFiltrados.length}
          />

          {/* Destinação em Destaque para o Item Pesquisado */}
          {destinoIdentificado && (
            <ResultadoDestinacao
              destino={destinoIdentificado}
              termoPesquisado={termoBusca}
              onVerGuiaItem={handleAbrirGuiaItem}
            />
          )}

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
        </section>

        {/* 3. GUIA RÁPIDO POR CÓDIGO DE CORES OFICIAL */}
        <section id="cores" className="guia-cores-section" aria-label="Código de cores da reciclagem">
          <h2 className="guia-cores-title">Código de Cores da Coleta Seletiva</h2>
          <p className="guia-cores-desc">
            Para descartes em lixeiras públicas e postos parceiros, memorize as cores padrão:
          </p>
          <div className="guia-cores-grid">
            <div className="cor-card cor-papel">
              <span className="cor-badge">Azul</span>
              <strong>Papel & Papelão</strong>
              <p>Jornais, caixas secas, cadernos e embalagens limpas.</p>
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
              <p>Latinhas de alumínio, tampas e ferragens limpas.</p>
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
          Consulte o ponto de coleta ideal para cada item e ajude a preservar o nosso planeta.
        </p>
      </footer>
    </div>
  )
}
