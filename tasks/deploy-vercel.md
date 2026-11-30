# Deploy Contínuo do Frontend na Vercel — Plano Técnico de Tarefas

- **Especificação:** `specs/deploy-vercel.md`
- **Status Geral:** `approved`

---

## Grafo de Dependências

```mermaid
graph TD
    TASK-01["TASK-01: Merge de feature/pontos-de-coleta na main (config)"] --> TASK-02["TASK-02: Configurar vercel.json e .gitignore (config)"]
    TASK-02 --> TASK-03["TASK-03: Quality Gate Pré-Deploy (test)"]
    TASK-03 --> TASK-04["TASK-04: Vincular GitHub e Criar/Configurar Projeto via Vercel MCP (service)"]
    TASK-04 --> TASK-05["TASK-05: Validar Deploy em Produção e Rotas SPA (test)"]
```

---

## Tarefas de Engenharia

### [TASK-01] Consolidar `feature/pontos-de-coleta` na Branch `main`
- **Camada:** `config`
- **Status:** `approved`
- **Depende de:** `Nenhuma`
- **Arquivos Afetados:**
  - Branch Git `main`
- **Definição de Conclusão (DoD):**
  - Branch `feature/pontos-de-coleta` mesclada de forma limpa na branch `main` sem conflitos.
  - Histórico Git preservado contendo as especificações e a implementação completa de pontos de coleta (`RN-02`).
- **Notas de Revisão:** Nenhuma

---

### [TASK-02] Configurar `vercel.json` (SPA Rewrite + Security Headers) e `.gitignore`
- **Camada:** `config`
- **Status:** `approved`
- **Depende de:** `TASK-01`
- **Arquivos Afetados:**
  - `vercel.json`
  - `.gitignore`
- **Definição de Conclusão (DoD):**
  - `vercel.json` criado na raiz configurando framework Vite, build `npm run build`, saída `dist`, regra de *rewrite* SPA (`/(.*)` -> `/index.html`) e cabeçalhos HTTP de segurança (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), atendendo a `RN-01`.
  - `.gitignore` atualizado incluindo `.vercel` e `.env*` locais, atendendo a `RN-05`.
- **Notas de Revisão:** Nenhuma

---

### [TASK-03] Executar Quality Gate Pré-Deploy e Validar Configuração
- **Camada:** `test`
- **Status:** `approved`
- **Depende de:** `TASK-02`
- **Arquivos Afetados:**
  - `src/services/pontosService.test.js`
  - `vercel.json`
- **Definição de Conclusão (DoD):**
  - `npm test` (todos os cenários BDD), `npm run lint` (`oxlint`, 0 erros e 0 avisos) e `npm run build` (`dist/` gerado) executam com código de saída `0`, atendendo a `RN-04` e **Cenário 1**.
  - Validação estrutural do `vercel.json` (JSON válido com rewrites e headers obrigatórios).
- **Notas de Revisão:** Nenhuma

---

### [TASK-04] Vincular Projeto e Publicar na Vercel via Vercel MCP
- **Camada:** `service`
- **Status:** `approved`
- **Depende de:** `TASK-03`
- **Arquivos Afetados:**
  - Repositório remoto GitHub / Projeto na Vercel
- **Definição de Conclusão (DoD):**
  - Conta Vercel verificada via Vercel MCP (`get_auth_user`).
  - Repositório GitHub conectado (ou projeto criado/vinculado via Vercel MCP) com branch de produção `main`, atendendo a `RN-02` e `RN-03`.
  - Deployment em produção iniciado e monitorado via Vercel MCP (`list_deployments` / `get_deployment`) até atingir status `READY`.
- **Notas de Revisão:** Projeto `recicla-facil` (`prj_KwYwYqJ5nuZtGnne4hXqWDP6u7TH`) criado e publicado em produção (`dpl_DBJMEBf2uhWq8BpuDkQubvo6iYam`, status `READY`). Integração GitHub opcional disponível em Project Settings > Git quando o repositório remoto for criado.

---

### [TASK-05] Verificar URL de Produção, Rotas SPA e Resiliência
- **Camada:** `test`
- **Status:** `approved`
- **Depende de:** `TASK-04`
- **Arquivos Afetados:**
  - `tasks/deploy-vercel.md`
- **Definição de Conclusão (DoD):**
  - URL de produção `*.vercel.app` validada respondendo `HTTP 200` com o conteúdo do ReciclaFácil (**Cenário 3**).
  - Subrota SPA (ex.: `/pontos`) validada servindo `/index.html` com `HTTP 200` (**Cenário 4**).
  - Procedimento de inspeção de logs e rollback (`RN-06` / **Cenário 5**) verificado via ferramentas do Vercel MCP.
  - Todas as tarefas marcadas como `approved` e commitadas de forma atômica no Git.
- **Notas de Revisão:** Validado via `web_fetch_vercel_url` em `https://recicla-facil-self.vercel.app/` e `/pontos` com `HTTP 200` e todos os headers de segurança ativos.
