# 🌱 ReciclaFácil — Plataforma de Conscientização e Coleta Seletiva Urbana

> **Projeto:** ReciclaFácil  
> **Tema:** Sustentabilidade, Descarte Correto e Pontos de Coleta Urbana  
> **Protótipo de Referência:** [igoor2905/novo-projeto-s17multi](https://github.com/igoor2905/novo-projeto-s17multi.git)  

---

## 📌 Visão Geral do Projeto

O **ReciclaFácil** é uma plataforma web desenvolvida para conscientizar, orientar e facilitar o descarte sustentável de resíduos no dia a dia urbano. A proposta é sanar uma das maiores dores dos cidadãos: **não saber a destinação correta de cada tipo de lixo** ou **onde encontrar o ponto de coleta adequado**.

Através de uma interface limpa, intuitiva e acessível, o usuário pode consultar rapidamente onde descartar resíduos domésticos, materiais recicláveis comuns, entulhos e itens perigosos de logística reversa.

---

## 🎯 Funcionalidades Principais

1. **📍 Listagem e Guia de Pontos de Coleta (Principal Funcionalidade):**
   * Classificação por categorias: *Lixeiras Públicas / PEVs*, *Ecopontos Municipais*, *Postos Comerciais (Logística Reversa)* e *Coleta Domiciliar Regular*;
   * Detalhamento claro de **"O que descartar"** vs. **"O que evitar"** em cada ponto;
   * Orientações para evitar contaminação de materiais e danos ambientais (ex.: descarte correto de pilhas, baterias e lâmpadas).
   * Especificação formal: [`specs/pontos-de-coleta.md`](specs/pontos-de-coleta.md).

2. **🔍 Busca e Orientação de Resíduos:**
   * Campo de busca interativa onde o usuário digita o objeto (ex.: garrafa PET, caixa de leite, lâmpada, restos de comida) e recebe a indicação da lixeira ou ponto correto.

3. **🎨 Guia Rápido por Código de Cores:**
   * Visualização padronizada nas cores da reciclagem:
     * 🔵 **Azul:** Papel e Papelão
     * 🔴 **Vermelho:** Plástico
     * 🟢 **Verde:** Vidro
     * 🟡 **Amarelo:** Metal

4. **💡 Dicas Práticas de Reciclagem:**
   * Boas práticas como lavagem de embalagens com água de reúso e redução de volume de caixas e garrafas.

---

## 🛠️ Stack Tecnológica

* **Frontend:** [React 19](https://react.dev/)
* **Build Tooling:** [Vite](https://vite.dev/)
* **Qualidade e Linting:** [Oxlint](https://oxc.rs/)
* **Linguagens:** JavaScript (ES Modules), HTML5, CSS3

---

## 🤖 Ecossistema de Skills e Engenharia de IA

O repositório possui instaladas e ativas as seguintes skills de automação em [`.agents/skills/`](.agents/skills/) (espelhadas em [`.agent/skills/`](.agent/skills/)):

| Skill | Papel | Função no Projeto |
| :--- | :--- | :--- |
| **`spec-builder`** | Analista de Requisitos | Transforma ideias em especificações funcionais com BDD em [`specs/`](specs/). |
| **`task-planner`** | Arquiteto de Software | Decompõe as especificações em tarefas de engenharia atômicas em [`tasks/`](tasks/). |
| **`orchestrator`** | Orquestrador | Coordena o ciclo com segregação de papéis (*four-eyes principle*). |
| **`spec-verifier`** | QA / Auditoria | Valida a implementação do código contra as especificações e tarefas. |
| **`git-commit`** | Padronização Git | Mensagens de commit atômicas alinhadas às [7 Regras de Chris Beams](https://cbea.ms/git-commit). |
| **`release-manager`** | Release & Deploy | Gestão de branches, changelogs e deploys contínuos. |
| **`react-developer`** | Especialista Frontend React | Desenvolvimento web com abordagem Mobile-First, filosofia "Menos é Mais" e microinterações táteis de hover e clique em CSS. |
| **`flutter-developer`** | Especialista Mobile | Diretrizes para versão mobile multiplataforma caso expandido para aplicativo nativo. |

---

## 📂 Estrutura do Repositório

```text
recicla-facil/
├── .agents/skills/            # Skills de agentes instaladas e ativas
├── .agent/                    # Symlink para .agents/ (compatibilidade dual)
├── docs/                      # Documentação de apoio
├── public/                    # Ativos estáticos e ícones
├── specs/                     # Especificações funcionais em BDD
│   └── pontos-de-coleta.md    # Especificação da listagem de pontos de coleta
├── src/                       # Código-fonte da aplicação React
│   ├── assets/                # Recursos de imagem e logotipos
│   ├── App.css                # Estilização dos componentes
│   ├── App.jsx                # Componente principal
│   ├── index.css              # Estilos globais
│   └── main.jsx               # Ponto de inicialização do React
├── tasks/                     # Tarefas técnicas planejadas
├── package.json               # Dependências e scripts do projeto
├── vite.config.js             # Configurações do Vite
└── README.md                  # Documentação principal
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
* [Node.js](https://nodejs.org/) (versão 18 ou superior)
* Gerenciador de pacotes `npm`

### Passos

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Executar verificação estática (Lint):**
   ```bash
   npm run lint
   ```

4. **Gerar pacote de produção:**
   ```bash
   npm run build
   ```
