# Infraestrutura de Banco de Dados com Docker e MySQL — Especificação de Funcionalidade

## 1. História de Usuário Refinada
**Como** arquiteto de software e desenvolvedor da plataforma ReciclaFácil,  
**Quero** provisionar e orquestrar um contêiner MySQL 8.0 utilizando Docker Compose e scripts de migração automatizados,  
**Para que** a aplicação possua persistência de dados relacional isolada, segura, padronizada e pronta para armazenar usuários e novos pontos de coleta em ambiente local e de produção.

---

## 2. Dependências
- **Nenhuma dependência prévia:** Esta especificação define a fundação de infraestrutura e persistência de dados do sistema.
- **Serviços dependentes:** `specs/autenticacao-usuarios.md` e `specs/cadastro-pontos-coleta.md`.

---

## 3. Regras de Negócio e Casos de Borda

- **[RN-01] Configuração do Serviço Docker Compose:**
  O arquivo `docker-compose.yml` na raiz do projeto deve definir o serviço do banco de dados relacional com as seguintes diretrizes:
  - Imagem oficial: `mysql:8.0` (ou `mysql:8.0-debian`);
  - Nome do serviço: `db` ou `mysql`;
  - Mapeamento de portas: `${MYSQL_PORT:-3306}:3306`;
  - Volume persistente nomeado: `mysql_data` montado em `/var/lib/mysql`, garantindo que os dados não sejam perdidos ao recriar o contêiner;
  - Rede customizada: rede interna de contêineres para comunicação direta com o backend (`recicla-network`);
  - Política de reinicialização: `restart: unless-stopped`.

- **[RN-02] Isolamento de Credenciais e Segurança de Ambiente:**
  - Nenhuma senha ou credencial sensível deve ser fixada em código fonte;
  - O contêiner deve ser parametrizado pelas variáveis de ambiente:
    - `MYSQL_ROOT_PASSWORD`
    - `MYSQL_DATABASE` (ex.: `recicla_facil`)
    - `MYSQL_USER` (ex.: `recicla_user`)
    - `MYSQL_PASSWORD`
  - Um arquivo `.env.example` deve documentar todas as variáveis requeridas e seus valores padrão sugeridos;
  - O arquivo `.env` com as senhas reais deve estar registrado obrigatoriamente no `.gitignore`.

- **[RN-03] Script de Inicialização e Esquema DDL (Schema Inicial):**
  O diretório `docker/init/` (montado em `/docker-entrypoint-initdb.d` do contêiner) deve conter os scripts SQL de migração automática na primeira subida:
  - `Charset e Collation:` `utf8mb4` e `utf8mb4_unicode_ci` em todas as tabelas e colunas de texto para suportar acentuação e emojis.
  - `Tabela usuarios:`
    - `id` (INT AUTO_INCREMENT PRIMARY KEY);
    - `nome` (VARCHAR(120) NOT NULL);
    - `email` (VARCHAR(150) NOT NULL UNIQUE);
    - `senha_hash` (VARCHAR(255) NOT NULL);
    - `criado_em` (DATETIME DEFAULT CURRENT_TIMESTAMP);
    - `atualizado_em` (DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP).
  - `Tabela pontos_coleta:`
    - `id` (INT AUTO_INCREMENT PRIMARY KEY);
    - `usuario_id` (INT NOT NULL, FOREIGN KEY referenciando `usuarios(id)` ON DELETE RESTRICT);
    - `titulo` (VARCHAR(150) NOT NULL);
    - `categoria_id` (VARCHAR(50) NOT NULL);
    - `categoria_nome` (VARCHAR(80) NOT NULL);
    - `cor_borda` (VARCHAR(20) NOT NULL);
    - `icone` (VARCHAR(10) DEFAULT '📍');
    - `descricao` (TEXT NOT NULL);
    - `itens_permitidos` (JSON NOT NULL);
    - `itens_evitar` (JSON NOT NULL);
    - `dica_destino` (TEXT NOT NULL);
    - `palavras_chave` (JSON NOT NULL);
    - `status` (VARCHAR(20) DEFAULT 'ativo');
    - `criado_em` (DATETIME DEFAULT CURRENT_TIMESTAMP);
    - `atualizado_em` (DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP).

- **[RN-04] Healthcheck e Ordem de Inicialização:**
  - O serviço MySQL deve conter configuração de verificação de integridade (`healthcheck`):
    ```yaml
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost", "-u", "root", "-p${MYSQL_ROOT_PASSWORD}"]
      interval: 10s
      timeout: 5s
      retries: 5
    ```
  - A API do backend deverá aguardar a condição `service_healthy` antes de iniciar suas conexões e rotas.

- **[RN-05] Dados Seed Iniciais dos Pontos de Coleta Padrão:**
  - O script SQL inicial deve conter comando `INSERT IGNORE` semeando os 4 pontos urbanos fundamentais já existentes no protótipo (Lixeiras Públicas, Ecopontos, Postos Comerciais e Lixeira Domiciliar) com um usuário de sistema inicial (`sistema@reciclafacil.com`), garantindo paridade com a listagem atual.

---

## 4. Critérios de Aceite (BDD / Gherkin)

- **Cenário 1 (Caminho Feliz — Inicialização e Criação do Banco):**
  - **Dado** que o Docker e Docker Compose estão instalados no host e o arquivo `.env` foi criado a partir de `.env.example`,
  - **Quando** o comando `docker compose up -d` for executado,
  - **Então** o contêiner do MySQL deve inicializar com sucesso, responder como `healthy` e as tabelas `usuarios` e `pontos_coleta` devem estar criadas no banco `recicla_facil`.

- **Cenário 2 (Caminho Feliz — Persistência em Volume Nomeado):**
  - **Dado** que o banco de dados está rodando e contém registros inseridos,
  - **Quando** o contêiner for desligado via `docker compose down` e religado com `docker compose up -d`,
  - **Então** todos os dados previamente gravados devem permanecer íntegros sem perda de informação.

- **Cenário 3 (Caso de Borda — Porta 3306 em Uso no Host):**
  - **Dado** que o host local já possua outra instância de MySQL rodando na porta `3306`,
  - **Quando** o desenvolvedor configurar `MYSQL_PORT=3307` no arquivo `.env` e subir o contêiner,
  - **Então** o contêiner deve mapear para a porta externa 3307 sem conflito com o processo existente no host.

- **Cenário 4 (Tratamento de Erro — Conexão Recusada por Credenciais Inválidas):**
  - **Dado** que o contêiner está ativo e saudável,
  - **Quando** um cliente tentar autenticar com usuário ou senha incorretos,
  - **Então** o MySQL deve recusar a conexão com o código de erro padrão `ER_ACCESS_DENIED_ERROR` (1045) sem travar o serviço.

---

## 5. Fora de Escopo (Non-goals)

- Configuração de replicação Master-Slave ou cluster distribuído;
- Pipeline automatizado de backups para provedores de nuvem externos (ex.: AWS S3, Google Cloud Storage);
- Utilização de bancos NoSQL nesta fase do projeto.
