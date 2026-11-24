# Listagem de Pontos de Coleta — Plano Técnico de Tarefas

- **Especificação:** `specs/pontos-de-coleta.md`
- **Status Geral:** `approved`

---

## Grafo de Dependências

```mermaid
graph TD
    TASK-01["TASK-01: Modelagem de Dados e Dataset dos Pontos (data_model)"] --> TASK-02["TASK-02: Serviço de Busca, Filtros e Normalização (service)"]
    TASK-01 --> TASK-03["TASK-03: Componentes Visuais PontoCard e PontosGrid (ui)"]
    TASK-02 --> TASK-04["TASK-04: Controles de Busca, Filtros e Empty State (ui)"]
    TASK-03 --> TASK-05["TASK-05: Tela Principal e Layout Responsivo (ui)"]
    TASK-04 --> TASK-05
    TASK-05 --> TASK-06["TASK-06: Suíte de Testes dos Cenários de Aceite BDD (test)"]
    TASK-06 --> TASK-07["TASK-07: Resolução Universal de Busca por Itens e Destinação de Resíduos (feature)"]
```

---

## Tarefas de Engenharia

### [TASK-01] Modelagem de Dados e Dataset Inicial dos Pontos de Coleta
- **Camada:** `data_model`
- **Status:** `approved`
- **Depende de:** `Nenhuma`
- **Arquivos Afetados:**
  - `src/data/pontosDeColeta.js`
- **Descrição Detalhada:**
  Definir a estrutura e o catálogo de dados estáticos para alimentar a listagem de pontos de coleta, contendo todas as 4 categorias fundamentais de descarte urbano extraídas da especificação e do protótipo:
  1. *Lixeiras Públicas / PEVs (Coleta Seletiva)*
  2. *Ecopontos Municipais*
  3. *Postos em Comércios e Farmácias (Logística Reversa)*
  4. *Lixeiras Domiciliares (Coleta Comum / Orgânica)*
  
  Cada registro deve possuir os atributos: `id`, `titulo`, `categoriaId`, `categoriaNome`, `corBorda`, `descricao`, `itensPermitidos` (array), `itensEvitar` (array), `dicaDestino` e `palavrasChave` (array para busca).
- **Definição de Conclusão (DoD):**
  - Módulo `src/data/pontosDeColeta.js` criado e exportando a lista estruturada com os 4 tipos de pontos e array de categorias disponíveis para filtro.
  - Cobertura obrigatória de `[RN-01]`, `[RN-02]` e das paletas de cores definidas em `[RN-03]`.
  - Arquivo validado sem advertências via `npm run lint`.
- **Critérios de Verificação:**
  - `npm run lint` executa com sucesso.
  - Teste de importação de `pontosDeColeta` em node confirma a presença dos 4 registros com todos os campos obrigatórios.
- **Notas de Revisão:** Nenhuma

---

### [TASK-02] Serviço de Busca, Filtragem e Normalização Textual
- **Camada:** `service`
- **Status:** `approved`
- **Depende de:** `TASK-01`
- **Arquivos Afetados:**
  - `src/services/pontosService.js`
- **Descrição Detalhada:**
  Implementar as funções puras de manipulação e filtragem dos pontos de coleta:
  - Função `normalizarTexto(str)`: converte para minúsculas, remove espaços excedentes e elimina acentos via `.normalize('NFD').replace(/[\u0300-\u036f]/g, '')`.
  - Função `filtrarPontos({ pontos, categoria, termoBusca })`:
    - Se `categoria` for diferente de `'todos'`, filtrar pela categoria selecionada.
    - Se `termoBusca` for fornecido, verificar ocorrência normalizada no título, descrição, itens permitidos ou palavras-chave de cada ponto.
    - Retornar o array filtrado resultante.
- **Definição de Conclusão (DoD):**
  - Módulo `src/services/pontosService.js` implementado com funções puras e exportadas `normalizarTexto`, `filtrarPontos` e `obterCategorias`.
  - Busca insensível a maiúsculas/minúsculas e tolerante a acentuação gráfica conforme exigido em `[RN-04]`.
  - Cobertura da lógica base dos cenários BDD 2, 3 e 4.
  - Código aprovado no `npm run lint`.
- **Critérios de Verificação:**
  - Teste automatizado com queries como `"sobra de poda"`, `"PILHA"`, `"remedio"` retornando os respectivos pontos correspondentes.
- **Notas de Revisão:** Nenhuma

---

### [TASK-03] Componentes Visuais dos Cartões de Descarte (PontoCard e PontosGrid)
- **Camada:** `ui`
- **Status:** `approved`
- **Depende de:** `TASK-01`
- **Arquivos Afetados:**
  - `src/components/PontoCard.jsx`
  - `src/components/PontoCard.css`
  - `src/components/PontosGrid.jsx`
  - `src/components/PontosGrid.css`
- **Descrição Detalhada:**
  Desenvolver os componentes reutilizáveis de apresentação dos pontos de coleta:
  - `PontoCard.jsx`: exibe o cabeçalho do cartão com borda superior colorida dinâmica (`borderTopColor: ponto.corBorda`), título `h3`, descrição, bloco com lista "O que descartar" (com marcadores estilizados), bloco "O que evitar" e rodapé estilizado com a dica de destinação pedagógica.
  - `PontosGrid.jsx`: container que renderiza a grade dos cartões recebidos via props.
  - Adotar marcação semântica com tags HTML5 e acessibilidade (`aria-label`, foco navegável).
- **Definição de Conclusão (DoD):**
  - Componentes `PontoCard` e `PontosGrid` criados com estilos dedicados e isolados.
  - Exibição de todos os campos previstos em `[RN-02]` e aplicação das cores semânticas em `[RN-03]`.
  - Acessibilidade visual com alto contraste e marcação semântica segundo `[RN-06]`.
  - Validado via `npm run lint`.
- **Critérios de Verificação:**
  - Renderização dos 4 cartões com suas respectivas cores de borda (`#1565c0`, `#2e7d32`, `#c62828`, `#4e342e`).
- **Notas de Revisão:** Nenhuma

---

### [TASK-04] Controles de Busca, Filtros por Categoria e Estado Vazio (EmptyState)
- **Camada:** `ui`
- **Status:** `approved`
- **Depende de:** `TASK-02`
- **Arquivos Afetados:**
  - `src/components/FiltrosPontos.jsx`
  - `src/components/FiltrosPontos.css`
  - `src/components/EmptyState.jsx`
  - `src/components/EmptyState.css`
- **Descrição Detalhada:**
  Construir os componentes de interação do usuário:
  - `FiltrosPontos.jsx`:
    - Campo de busca textual com ícone, input com placeholder explicativo e botão de limpeza rápida.
    - Grupo de botões/chips de categorias com indicação clara do filtro ativo (*Todos*, *Coleta Seletiva*, *Ecopontos*, *Logística Reversa*, *Coleta Comum*).
  - `EmptyState.jsx`:
    - Mensagem explicativa amigável (ex.: *"Nenhum ponto de coleta encontrado para o termo pesquisado."*).
    - Botão de ação *"Limpar filtros"* que reseta o estado de busca e categoria ativa.
- **Definição de Conclusão (DoD):**
  - Componentes criados com suporte a eventos de digitação (`onChange`), submissão e clique de filtro.
  - Comportamento de Empty State implementado em conformidade estrita com `[RN-05]`.
  - Botão de reset de filtros funcional.
  - Zero erros no `npm run lint`.
- **Critérios de Verificação:**
  - Simulação de termo sem resultado exibe o `EmptyState`.
  - Clique em "Limpar filtros" dispara o reset com sucesso.
- **Notas de Revisão:** Nenhuma

---

### [TASK-05] Integração da Tela Principal de Pontos e Layout Responsivo
- **Camada:** `ui`
- **Status:** `approved`
- **Depende de:** `TASK-03`, `TASK-04`
- **Arquivos Afetados:**
  - `src/pages/PontosPage.jsx`
  - `src/pages/PontosPage.css`
  - `src/App.jsx`
  - `src/App.css`
- **Descrição Detalhada:**
  Integrar todos os componentes na aplicação React:
  - Montar a página `PontosPage.jsx` contendo Cabeçalho da plataforma (`🌱 ReciclaFácil`), Seção Hero/Intro com título e subtítulo da página, Bloco de Filtros, Grade de Pontos (ou EmptyState quando vazio) e Rodapé institucional.
  - Conectar o estado reativo (`termoBusca`, `categoriaAtiva`) com a filtragem de `pontosService.js`.
  - Configurar CSS responsivo via Grid/Flexbox: layout em 1 coluna para dispositivos móveis (< 600px), 2 colunas para tablets (600px a 1024px) e 3 a 4 colunas em telas amplas (> 1024px).
- **Definição de Conclusão (DoD):**
  - Aplicação executa localmente exibindo a tela de Pontos de Coleta funcional e completa.
  - Atendimento aos Cenários de Aceite 1, 2, 3, 4 e 5 de `specs/pontos-de-coleta.md`.
  - Layout testado e validado em larguras de 320px, 768px e 1200px sem quebras ou rolagem horizontal indesejada (`[RN-06]`).
  - `npm run build` e `npm run lint` executando com 100% de sucesso.
- **Critérios de Verificação:**
  - `npm run build` conclui sem erros de empacotamento ou dependências ausentes.
- **Notas de Revisão:** Nenhuma

---

### [TASK-06] Suíte de Testes dos Cenários de Aceite BDD
- **Camada:** `test`
- **Status:** `approved`
- **Depende de:** `TASK-05`
- **Arquivos Afetados:**
  - `src/services/pontosService.test.js`
  - `package.json`
- **Descrição Detalhada:**
  Criar e configurar a suíte de testes automatizados para validar formalmente todos os critérios de aceite BDD especificados em `specs/pontos-de-coleta.md`:
  - **Cenário 1:** Carga e contagem completa dos 4 pontos padrão no estado inicial.
  - **Cenário 2:** Filtragem isolada da categoria "Logística Reversa" retornando apenas os postos em comércios/farmácias.
  - **Cenário 3:** Busca por `"sobra de poda"` retornando o card de Ecopontos Municipais.
  - **Cenário 4:** Busca por `"radioativo"` resultando em lista vazia (Empty State).
  - **Cenário 5:** Normalização de strings com acentuação e maiúsculas (ex.: `"FARMÁCIA"`, `"eletrônico"`, `"baterias"`).
- **Definição de Conclusão (DoD):**
  - Script de teste configurado no `package.json` (`npm test` ou runner de testes do projeto).
  - 100% dos testes cobrindo os 5 cenários BDD implementados e passando com sucesso.
  - Relatório de execução limpo sem falhas.
- **Critérios de Verificação:**
  - Execução de `npm test` finaliza com código de saída 0 e todas as asserções validadas.
- **Notas de Revisão:** Nenhuma

---

### [TASK-07] Resolução Universal de Busca por Itens e Destinação Precisa de Resíduos
- **Camada:** `feature`
- **Status:** `approved`
- **Depende de:** `TASK-06`
- **Arquivos Afetados:**
  - `src/data/dicionarioResiduos.js`
  - `src/data/pontosDeColeta.js`
  - `src/services/pontosService.js`
  - `src/components/ResultadoDestinacao.jsx`
  - `src/components/ResultadoDestinacao.css`
  - `src/components/GuiaItensDescarte.jsx`
  - `src/pages/PontosPage.jsx`
  - `src/services/pontosService.test.js`
- **Descrição Detalhada:**
  Expandir o sistema de busca para que qualquer resíduo, material ou objeto cotidiano pesquisado (vidro, óleo de cozinha, espelho, caixa de pizza, sofá, pilhas, remédios, eletrônicos, etc.) seja prontamente identificado e destinado ao ponto de descarte correto:
  - Criar catálogo abrangente em `src/data/dicionarioResiduos.js`.
  - Enriquecer `pontosDeColeta.js` com vidros, óleo, eletrônicos volumosos e rejeitos de difícil reciclagem.
  - Criar função `identificarDestinoItem(termo)` em `src/services/pontosService.js`.
  - Criar componente visual `ResultadoDestinacao.jsx` para apresentar o destino imediato com badge colorido, orientações de preparo e dica de sustentabilidade.
  - Integrar com `PontosPage.jsx` e `GuiaItensDescarte.jsx`, sincronizando chips e buscas.
  - Adicionar testes de aceitação BDD (Cenário 7) com 100% de cobertura.
- **Definição de Conclusão (DoD):**
  - Módulos criados e integrados sem erros de lint (`oxlint`) e com build bem-sucedido.
  - Testes cobrindo vidros, óleo de cozinha, espelhos, caixas de pizza, eletrônicos e pilhas.
- **Critérios de Verificação:**
  - `npm test && npm run lint && npm run build` passando limpo.
- **Notas de Revisão:** Nenhuma
