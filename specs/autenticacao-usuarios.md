# Autenticação e Gestão de Usuários — Especificação de Funcionalidade

## 1. História de Usuário Refinada
**Como** cidadão ou voluntário interessado em contribuir com a sustentabilidade urbana,  
**Quero** me cadastrar com nome, e-mail e senha e realizar login seguro na plataforma ReciclaFácil,  
**Para que** eu tenha uma conta autenticada e possa cadastrar novos pontos de coleta na minha cidade.

---

## 2. Dependências
- **`specs/database-docker.md`:** Requer o banco de dados MySQL provisionado via Docker e a tabela `usuarios` ativa para persistência.

---

## 3. Regras de Negócio e Casos de Borda

- **[RN-01] Validação no Cadastro de Usuários (`POST /api/auth/register`):**
  - `nome`: obrigatório, mínimo de 3 caracteres e máximo de 120 caracteres, sem espaços em branco apenas.
  - `email`: obrigatório, formato de e-mail sintaticamente válido, normalizado para minúsculas.
  - `senha`: obrigatória, mínimo de 6 caracteres.
  - **Unicidade de E-mail:** Se o e-mail informado já estiver cadastrado no banco, o sistema deve abortar o cadastro retornando status HTTP `409 Conflict` com a mensagem `"Este e-mail já está em uso"`.

- **[RN-02] Segurança e Hash Criptográfico de Senhas:**
  - Sob nenhuma hipótese senhas podem ser armazenadas ou trafegadas em texto plano no banco de dados.
  - As senhas devem ser criptografadas utilizando o algoritmo `bcrypt` (ou `bcryptjs`) com fator de custo (*salt rounds*) no mínimo igual a 10.
  - As respostas da API nunca devem retornar o campo `senha_hash`.

- **[RN-03] Autenticação e Emissão de Token JWT (`POST /api/auth/login`):**
  - O endpoint de login deve receber `email` e `senha`.
  - Caso o e-mail não exista ou a senha não coincida com o hash armazenado, retornar status HTTP `401 Unauthorized` com mensagem genérica: `"E-mail ou senha incorretos"` (evitando ataques de enumeração de contas).
  - Em caso de autenticação válida:
    - Gerar um JSON Web Token (JWT) assinado com algoritmo HMAC-SHA256 utilizando a chave secreta `JWT_SECRET` (definida no `.env`).
    - O payload do JWT deve conter as claims: `{ id: usuario.id, nome: usuario.nome, email: usuario.email }`.
    - O token deve ter expiração configurável (padrão de 24 horas: `expiresIn: '24h'`).
    - A resposta deve retornar status HTTP `200 OK` com o token e os dados públicos do usuário:
      ```json
      {
        "token": "eyJhbGciOi...",
        "usuario": {
          "id": 1,
          "nome": "João Silva",
          "email": "joao@email.com"
        }
      }
      ```

- **[RN-04] Middleware de Proteção de Rotas (`authMiddleware`):**
  - Rotas autenticadas exigem o envio do cabeçalho HTTP:  
    `Authorization: Bearer <token_jwt>`.
  - Se o cabeçalho estiver ausente, malformado ou o token estiver expirado/inválido, a requisição deve ser interrompida imediatamente com status HTTP `401 Unauthorized` e mensagem descritiva em JSON.
  - Se válido, o middleware deve injetar `req.usuario` na requisição com as informações decodificadas do token.

- **[RN-05] Rota de Verificação de Sessão (`GET /api/auth/me`):**
  - Rota protegida que retorna os dados do usuário autenticado a partir do token recebido, permitindo que o frontend valide se a sessão atual ainda é válida ao recarregar a página.

- **[RN-06] Experiência no Frontend React (Mobile-First):**
  - Componente de modal ou tela responsiva para alternar entre "Entrar" e "Cadastrar-se";
  - Validação de campos em tempo real com mensagens de erro inline;
  - Estado de carregamento (*loading spinner/disable*) no botão de envio para impedir múltiplos cliques;
  - Armazenamento do token de forma persistente no `localStorage` do navegador e contexto global React (`AuthContext` / `useAuth`);
  - Botão de "Sair" (Logout) no cabeçalho da aplicação que limpa a sessão local.

---

## 4. Critérios de Aceite (BDD / Gherkin)

- **Cenário 1 (Caminho Feliz — Cadastro de Novo Usuário):**
  - **Dado** que um visitante não autenticado preenche o formulário de cadastro com nome válido, e-mail inédito e senha com mais de 6 caracteres,
  - **Quando** ele enviar a requisição `POST /api/auth/register`,
  - **Então** o sistema deve salvar o usuário no MySQL com a senha criptografada em hash, retornar HTTP `201 Created`, gerar o token JWT e iniciar a sessão automaticamente no frontend.

- **Cenário 2 (Tratamento de Erro — Tentativa de Cadastro com E-mail Duplicado):**
  - **Dado** que já existe um usuário cadastrado com o e-mail `"cidadao@recicla.com"`,
  - **Quando** outro usuário tentar se cadastrar com o mesmo e-mail `"cidadao@recicla.com"`,
  - **Então** o sistema deve rejeitar o cadastro com HTTP `409 Conflict` e exibir a mensagem `"Este e-mail já está em uso"`.

- **Cenário 3 (Caminho Feliz — Login com Credenciais Válidas):**
  - **Dado** que o usuário possui conta cadastrada e informa seu e-mail e senha corretos,
  - **Quando** enviar a requisição `POST /api/auth/login`,
  - **Então** o sistema deve retornar HTTP `200 OK`, devolver o token JWT válido e exibir o nome do usuário logado no cabeçalho da aplicação.

- **Cenário 4 (Tratamento de Erro — Falha no Login por Senha Incorreta):**
  - **Dado** que o usuário informa um e-mail existente, porém uma senha incorreta,
  - **Quando** enviar a requisição `POST /api/auth/login`,
  - **Então** o sistema deve retornar HTTP `401 Unauthorized` e exibir a mensagem `"E-mail ou senha incorretos"`.

- **Cenário 5 (Segurança — Acesso a Endpoint Protegido sem Token):**
  - **Dado** que um cliente HTTP realiza uma chamada para `GET /api/auth/me` sem o cabeçalho `Authorization`,
  - **Quando** a requisição for processada pelo backend,
  - **Então** o middleware deve barrar o acesso com HTTP `401 Unauthorized` e código de erro `"TOKEN_NOT_PROVIDED"`.

---

## 5. Fora de Escopo (Non-goals)

- Login social federado via OAuth 2.0 (Google, Facebook, Apple);
- Recuperação de senha por e-mail com envio de link transacional via SMTP;
- Autenticação em dois fatores (2FA / MFA);
- Bloqueio temporário de conta por limite de tentativas (Rate Limiting de força bruta pode ser adicionado em versão posterior).
