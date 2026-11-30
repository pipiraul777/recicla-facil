# Deploy Contínuo do Frontend na Vercel — Especificação de Funcionalidade

## 1. História de Usuário Refinada
**Como** mantenedor da plataforma **ReciclaFácil**,  
**Quero** configurar e publicar todo o site frontend (React + Vite) na **Vercel** com integração contínua via GitHub e suporte operacional pelo **Vercel MCP**,  
**Para que** qualquer cidadão possa acessar o guia de pontos de coleta publicamente em HTTPS via domínio `*.vercel.app`, com atualizações automáticas a cada merge na `main` e URLs de preview seguras para testes antes de ir para produção.

---

## 2. Dependências
- **`specs/pontos-de-coleta.md`:** A aplicação frontend React 19 + Vite 8 (`src/`) deve estar íntegra, passando em `npm test`, `npm run lint` e `npm run build`.
- **Plugin / Servidor Vercel MCP:** O servidor `vercel-plugin_vercel` (`https://mcp.vercel.com`) deve estar habilitado e autenticado na conta Vercel do mantenedor.
- **Repositório GitHub:** O código-fonte local deve estar sincronizado com um repositório remoto no GitHub conectado à conta Vercel para habilitar o fluxo CI/CD.

---

## 3. Regras de Negócio e Casos de Borda

- **[RN-01] Configuração de Build Vite e Roteamento SPA (`vercel.json`):**
  - O projeto deve ser configurado na Vercel com o preset **Vite** (`buildCommand: "npm run build"`, `outputDirectory: "dist"`).
  - Deve existir um arquivo `vercel.json` na raiz do projeto contendo:
    - Regra de *rewrite* SPA redirecionando rotas não-estáticas para `/index.html`, garantindo que recarregamentos diretos no navegador não retornem `HTTP 404`.
    - Cabeçalhos HTTP básicos de segurança para todas as rotas (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`).

- **[RN-02] Fluxo de Deploy Contínuo via GitHub (Preview e Produção):**
  - A branch `main` é definida como **Production Branch** na Vercel.
  - Todo push ou Pull Request em branches secundárias (ex.: `feature/*`) deve gerar automaticamente um **Preview Deployment** isolado com URL própria `*.vercel.app`.
  - Todo merge na branch `main` deve disparar automaticamente o build e a promoção para o domínio de **Produção** gratuito padrão `*.vercel.app` com certificado TLS/HTTPS automático.

- **[RN-03] Operação e Inspeção via Vercel MCP:**
  - A vinculação do projeto, criação/configuração via Git, monitoramento de status de deploy, inspeção de eventos de build e validação da URL publicada devem ser orquestrados pelas ferramentas oficiais do **Vercel MCP** (ex.: `get_git_deployment_context`, `create_git_project`, `list_deployments`, `get_deployment`, `list_deployment_events`, `web_fetch_vercel_url`).

- **[RN-04] Quality Gate Pré-Deploy:**
  - Antes da publicação em produção, o código deve atender integralmente aos critérios locais de qualidade:
    - `npm test` com 100% de aprovação;
    - `npm run lint` (`oxlint`) com 0 erros e 0 avisos;
    - `npm run build` gerando o bundle em `dist/` sem falhas.

- **[RN-05] Higiene de Repositório e Segurança:**
  - O diretório `.vercel` (gerado por vínculo local da CLI) e arquivos `.env*` locais devem constar no `.gitignore` para impedir vazamento de tokens ou metadados de sessão.
  - Caso URLs de Preview possuam *Deployment Protection*, a validação automatizada deve utilizar os mecanismos oficiais do Vercel MCP, sem desabilitar controles de acesso.

- **[RN-06] Tratamento de Falhas de Build e Rollback:**
  - Se o comando `vite build` falhar durante um deploy (código de saída diferente de `0`), a Vercel deve abortar a promoção e manter a última versão estável no ar sem indisponibilidade (`HTTP 200`).
  - Em caso de regressão funcional detectada após publicação em produção, deve ser possível realizar *rollback* imediato para o deployment anterior saudável via Vercel MCP (`request_rollback`) ou painel Vercel.

---

## 4. Critérios de Aceite (BDD / Gherkin)

- **Cenário 1 (Caminho Feliz — Configuração e Build Local Compatível):**
  - **Dado** que o arquivo `vercel.json` está configurado na raiz do repositório com rewrite SPA e headers de segurança,
  - **Quando** os comandos `npm test`, `npm run lint` e `npm run build` são executados,
  - **Então** todos finalizam com código de saída `0` e os arquivos estáticos são gerados corretamente em `dist/`.

- **Cenário 2 (Caminho Feliz — Deploy de Preview em Branch de Feature):**
  - **Dado** que o repositório GitHub está vinculado ao projeto na Vercel,
  - **Quando** um commit é enviado para uma branch diferente de `main` (ex.: `feature/pontos-de-coleta`),
  - **Então** a Vercel gera um Preview Deployment com status `READY` em uma URL `*.vercel.app` exclusiva, sem alterar o site de produção.

- **Cenário 3 (Caminho Feliz — Publicação Automática em Produção na `main`):**
  - **Dado** que o código validado é mesclado na branch `main` e enviado ao GitHub,
  - **Quando** o pipeline da Vercel conclui o build com status `READY`,
  - **Então** o site ReciclaFácil responde com `HTTP 200` em HTTPS no domínio `*.vercel.app`, renderizando o Guia de Pontos de Coleta, o Guia por Item e a Busca Inteligente sem erros no console.

- **Cenário 4 (Caminho Feliz — Resiliência de Rotas SPA):**
  - **Dado** que o site está publicado em produção na Vercel,
  - **Quando** um usuário acessa diretamente ou recarrega uma subrota inexistente no servidor estático (ex.: `/pontos`),
  - **Então** a regra de rewrite em `vercel.json` serve `/index.html` com status `HTTP 200` em vez de uma página `404` da plataforma.

- **Cenário 5 (Tratamento de Erro — Falha de Build Protege Produção):**
  - **Dado** que existe uma versão saudável publicada em produção,
  - **Quando** um novo commit com erro de compilação é enviado para o repositório,
  - **Então** o deployment falha com status `ERROR`, os logs de erro ficam inspecionáveis via Vercel MCP (`list_deployment_events`) e a URL de produção continua servindo a versão anterior íntegra.

---

## 5. Fora de Escopo (Non-goals)
- Publicação do backend Express, autenticação JWT e banco de dados MySQL/Docker (serão tratados em especificação futura dedicada à camada de servidor/banco em nuvem).
- Compra, transferência ou configuração de DNS para domínio próprio customizado (`.com.br` / `.com`).
- Configuração de Vercel Analytics pago, Edge Config ou Firewall WAF customizado.
- Provisionamento de pipelines externos alternativos (GitHub Actions customizado para build duplicado) além da integração nativa GitHub ↔ Vercel.
