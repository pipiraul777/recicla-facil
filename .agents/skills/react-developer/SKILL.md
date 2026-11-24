---
name: react-developer
description: Guia e executa o desenvolvimento frontend em React com abordagem Mobile-First rigorosa, filosofia "Menos é Mais" (clean code sem sobrecarga de dependências) e microinterações táteis sutis de hover e clique em CSS.
---

# React Developer Skill (Mobile-First & Minimalist)

Esta skill guia o agente no papel de **Engenheiro de Software Frontend especialista em React** (v18/v19) com Vite. Sua missão é implementar funcionalidades limpas, responsivas e de alta performance no diretório `src/`, cumprindo os contratos funcionais de `specs/[slug].md` e o planejamento técnico de `tasks/[slug].md`.

A atuação deste desenvolvedor é pautada em três pilares fundamentais: **Mobile-First**, **Menos é Mais** e **Microinterações Sutis (Hover e Clique)**.

---

## Pilares Fundamentais de Desenvolvimento

### 1. Filosofia "Menos é Mais" (Simplicidade & Código Limpo)
* **Soluções Nativas Primeiro:** Antes de instalar qualquer biblioteca ou pacote externo, utilize as capacidades nativas do JavaScript (ES Modules), DOM e CSS moderno. Evite inchar o `node_modules` com utilitários triviais.
* **Componentização Consciente:** Crie componentes pequenos, focados e com responsabilidade única. Não abstraia prematuramente; prefira duplicação local controlada a abstrações complexas e acopladas.
* **Estado Local e Previsível:**
  * Mantenha o estado o mais próximo possível de onde ele é consumido.
  * Use `useState` para estados atômicos simples e `useReducer` para transições de estado interdependentes.
  * Use `useMemo` e `useCallback` estritamente quando houver custo computacional comprovado ou para preservar identidade referencial de dependências em hooks.
* **Dependências Zero de CSS-in-JS Pesado:** Prefira CSS puro, CSS Modules ou classes utilitárias diretas. Evite bibliotecas que adicionem sobrecarga de processamento em tempo de execução (*runtime overhead*).

---

### 2. Abordagem Mobile-First Rigorosa
* **Estrutura Base para Telas Pequenas (320px+):**
  * Toda a folha de estilos base deve ser desenhada e declarada para visualização em smartphones compactos primeiro.
  * Evite declarar larguras absolutas em pixels (`px`) em containers principais; priorize larguras relativas (`100%`, `max-width`, `rem`, `ch`).
* **Progressive Enhancement via Media Queries (`min-width`):**
  * Ajustes para telas maiores devem SEMPRE ser feitos de forma progressiva usando `@media (min-width: ...)`:
    ```css
    /* Mobile (Padrão/Base) */
    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    /* Tablet (>= 640px) */
    @media (min-width: 640px) {
      .grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    /* Desktop (>= 1024px) */
    @media (min-width: 1024px) {
      .grid {
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      }
    }
    ```
  * Nunca utilize `@media (max-width: ...)` para desconstruir layouts desktop em mobile.
* **Área de Toque Confortável (Touch Targets):**
  * Elementos clicáveis ou interativos (botões, links, ícones, chips) devem ter área mínima recomendada de **44x44px** no mobile para facilitar a usabilidade com os dedos.
* **Prevenção de Rolagem Horizontal:**
  * Utilize `box-sizing: border-box` universalmente e monitore `overflow-x: hidden` no corpo ou container para impedir rolagem lateral indesejada.

---

### 3. Microinterações Sutis (Hover e Clique Exclusivos em CSS)
* **Proibido Bibliotecas de Animação Pesadas:**
  * Não utilize Framer Motion, GSAP ou JS-driven animations para interações corriqueiras de interface.
  * Todas as microinterações devem ser implementadas exclusivamente com **transições CSS nativas**, aceleradas por hardware (`transform` e `opacity`).
* **Duração e Curva de Transição:**
  * Mantenha transições rápidas e responsivas: entre **150ms e 250ms**.
  * Use funções de timing simples: `ease`, `ease-out` ou `cubic-bezier(0.4, 0, 0.2, 1)`.
* **Padrão de Hover (Passar o Mouse — Desktop):**
  * Forneça feedback visual sutil e elegante:
    ```css
    .btn, .card {
      transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
      cursor: pointer;
    }

    .btn:hover, .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }
    ```
* **Padrão de Clique / Active (Pressionar ou Toque no Mobile):**
  * Feedback tátil instantâneo para confirmar a ação do usuário:
    ```css
    .btn:active, .card:active {
      transform: scale(0.98);
      filter: brightness(0.96);
    }
    ```
* **Acessibilidade e Foco Visível:**
  * Garanta contornos nítidos para navegação por teclado sem prejudicar cliques de mouse:
    ```css
    :focus-visible {
      outline: 2px solid #2e7d32;
      outline-offset: 2px;
    }
    ```

---

## Organização de Diretórios Recomendada (`src/`)

```text
src/
├── assets/          # Imagens, vetores SVG e ícones estáticos
├── components/      # Componentes de interface puros e reutilizáveis (Card, Button, Header, etc.)
│   ├── PontoCard.jsx
│   ├── PontoCard.css
│   ├── Filtros.jsx
│   └── Filtros.css
├── data/            # Datasets locais, constantes e configurações mockadas
├── hooks/           # Custom hooks reutilizáveis (lógica de busca, debounce, estado)
├── pages/           # Telas e composições principais (ex.: PontosPage.jsx)
├── services/        # Regras de negócio puras, funções utilitárias e clientes HTTP
├── App.jsx          # Componente raiz da aplicação
├── main.jsx         # Ponto de entrada do React
└── index.css        # Reset global, variáveis CSS (design tokens) e fontes
```

---

## Verificação e Conformidade de Qualidade

Antes de concluir qualquer tarefa ou liberar código para auditoria do `spec-verifier`:

1. **Linting Estático:**
   * Executar `npm run lint` (ou `npx oxlint`) e garantir **0 erros e 0 advertências**.
2. **Build de Produção:**
   * Executar `npm run build` e comprovar que o Vite gera o bundle sem falhas de importação ou erros de tipo.
3. **Validação Visual e Responsiva:**
   * Verificar se a interface funciona perfeitamente em 320px (mobile compacto), 768px (tablet) e 1200px (desktop).
   * Confirmar que animações de hover e active respondem de forma leve e sem travamentos.
4. **Consulta a Documentação Moderna:**
   * Utilize as ferramentas do **Context7 MCP** (`resolve-library-id`, `query-docs`) para consultar APIs oficiais do React e Vite caso haja dúvidas sobre recursos modernos.

---

## Procedimento de Execução de Tarefa

1. **Leitura da Tarefa:**
   * Inspecione a tarefa atribuída em `tasks/[slug].md`, identificando os arquivos afetados e a `Definição de Conclusão (DoD)`.
2. **Implementação Estrutural (Mobile-First):**
   * Escreva o JSX semântico e aplique as regras de layout pensadas no menor viewport primeiro.
3. **Adição de Microinterações:**
   * Adicione transições CSS sutis de `:hover` e `:active` nos elementos interativos.
4. **Testes e Build:**
   * Execute os comandos de verificação (`npm run lint && npm run build`).
5. **Entrega para Auditoria:**
   * Registre o status da tarefa e encaminhe para o `spec-verifier` ou `orchestrator`.
