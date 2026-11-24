# Cadastro e Gerenciamento de Pontos de Coleta — Especificação de Funcionalidade

## 1. História de Usuário Refinada
**Como** usuário autenticado na plataforma ReciclaFácil,  
**Quero** cadastrar novos pontos de coleta na minha cidade e gerenciar os pontos que eu criei,  
**Para que** outros cidadãos descubram novos locais adequados de descarte e o guia de coleta urbana se mantenha colaborativo, rico e atualizado.

---

## 2. Dependências
- **`specs/database-docker.md`:** Requer o banco de dados MySQL provisionado no Docker e a tabela `pontos_coleta` com integridade relacional.
- **`specs/autenticacao-usuarios.md`:** Requer a autenticação via token JWT para identificar e validar o autor do cadastro.
- **`specs/pontos-de-coleta.md`:** Mapeia a estrutura semântica dos cartões, categorias permitidas e regras de cores.

---

## 3. Regras de Negócio e Casos de Borda

- **[RN-01] Vínculo Obrigatório com Usuário Autenticado:**
  - A criação e exclusão de pontos de coleta são ações estritamente protegidas por autenticação.
  - O `usuario_id` nunca deve ser aceito pelo corpo da requisição; ele deve ser extraído com segurança a partir do token JWT validado pelo `authMiddleware`.
  - Se um visitante não autenticado tentar cadastrar um ponto pela interface, o sistema deve direcioná-lo para a tela/modal de login exibindo a mensagem: `"Faça login para cadastrar um ponto de coleta"`.

- **[RN-02] Validação Rigorosa dos Campos do Formulário (`POST /api/pontos`):**
  - `titulo`: obrigatório, de 3 a 150 caracteres.
  - `categoria_id`: obrigatório, deve pertencer estritamente a uma das categorias homologadas:
    - `coleta-seletiva` (Lixeiras Públicas / PEVs)
    - `ecopontos` (Ecopontos Municipais)
    - `logistica-reversa` (Postos em Comércios e Farmácias)
    - `coleta-comum` (Lixeiras Domiciliares / Rejeitos)
  - `categoria_nome`: atribuída automaticamente com base no `categoria_id`.
  - `cor_borda`: atribuída automaticamente com base na categoria (`#1565c0` para seletiva, `#2e7d32` para ecopontos, `#c62828` para logística reversa, `#4e342e` para comum).
  - `descricao`: obrigatória, de 10 a 500 caracteres, detalhando para que serve o ponto ou sua localização de referência.
  - `itens_permitidos`: obrigatório, lista contendo no mínimo 1 item válido.
  - `itens_evitar`: obrigatório, lista contendo no mínimo 1 item válido.
  - `dica_destino`: opcional. Se não informada pelo usuário, aplicar a dica padrão da categoria.
  - `palavras_chave`: geradas automaticamente combinando título, categoria e materiais informados para alimentar o mecanismo de busca textual `[RN-04]` de `specs/pontos-de-coleta.md`.

- **[RN-03] Política de Publicação Direta:**
  - Conforme alinhamento de produto, o novo ponto cadastrado recebe o status `'ativo'` por padrão no banco de dados e passa a ser retornado imediatamente na listagem pública da plataforma (`GET /api/pontos`).

- **[RN-04] Endpoints da API REST:**
  - `POST /api/pontos`: Cadastra um novo ponto (Requer token JWT). Retorna status HTTP `201 Created` com o objeto persistido.
  - `GET /api/pontos`: Consulta pública de todos os pontos ativos no banco MySQL, aceitando os parâmetros opcionais `?categoria=` e `?busca=`.
  - `GET /api/pontos/meus-pontos`: Retorna a lista de pontos criados exclusivamente pelo usuário autenticado (Requer token JWT).
  - `DELETE /api/pontos/:id`: Exclui um ponto cadastrado (Requer token JWT).
    - **Controle de Propriedade:** O usuário só pode excluir pontos que ele mesmo cadastrou (`ponto.usuario_id === req.usuario.id`).
    - Em caso de sucesso: status HTTP `204 No Content`.
    - Se um usuário tentar excluir um ponto de outro criador: status HTTP `403 Forbidden` com a mensagem `"Você não tem permissão para excluir este ponto"`.
    - Se o ponto não existir: status HTTP `404 Not Found`.

- **[RN-05] Interface do Usuário no Frontend React (Mobile-First):**
  - **Botão de Ação no Topo:** Botão proeminente `+ Cadastrar Ponto` no cabeçalho ou seção de filtros.
  - **Formulário Dinâmico:**
    - Seletor visual da categoria com pré-visualização da cor correspondente;
    - Campos dinâmicos tipo "tag/chip" ou listas com botões `+ Adicionar item` e `✕ Remover` para "O que descartar" e "O que evitar";
    - Validação síncrona nos campos antes do envio;
    - Feedback de sucesso com fechamento do formulário e inserção reativa do novo ponto na grade sem necessidade de recarregar a página (F5).
  - **Painel "Meus Pontos":** Aba ou modal simples onde o usuário pode consultar e excluir os pontos de sua autoria.

---

## 4. Critérios de Aceite (BDD / Gherkin)

- **Cenário 1 (Caminho Feliz — Cadastro de Ponto por Usuário Autenticado):**
  - **Dado** que um usuário está autenticado com token JWT válido,
  - **Quando** ele preenche todos os campos obrigatórios no formulário e submete para `POST /api/pontos`,
  - **Então** o sistema grava o ponto no MySQL associado ao seu `usuario_id`, atribui a cor de borda correta, retorna HTTP `201 Created` e o ponto aparece imediatamente na listagem pública.

- **Cenário 2 (Tratamento de Erro — Tentativa de Cadastro sem Autenticação):**
  - **Dado** que um visitante não possui token de autenticação,
  - **Quando** ele tenta disparar uma requisição `POST /api/pontos`,
  - **Então** a API bloqueia a requisição retornando HTTP `401 Unauthorized` e a interface apresenta o modal de login.

- **Cenário 3 (Tratamento de Erro — Dados Inválidos ou Incompletos):**
  - **Dado** que o usuário autenticado tenta enviar o formulário com o título menor que 3 caracteres ou sem itens permitidos,
  - **Quando** a requisição for processada pela API,
  - **Então** o sistema rejeita a gravação com HTTP `400 Bad Request`, informando a lista de campos que falharam na validação.

- **Cenário 4 (Caminho Feliz — Exclusão do Próprio Ponto Cadastrado):**
  - **Dado** que o usuário autenticado visualiza um ponto cadastrado por ele mesmo (`ponto.usuario_id === usuario.id`),
  - **Quando** ele confirma a exclusão no endpoint `DELETE /api/pontos/:id`,
  - **Então** o ponto é removido do banco MySQL, a API retorna HTTP `204 No Content` e o cartão é removido imediatamente da grade.

- **Cenário 5 (Segurança / Permissão — Tentativa de Excluir Ponto de Outro Usuário):**
  - **Dado** que o usuário "A" tenta enviar uma requisição `DELETE /api/pontos/:id` referente a um ponto criado pelo usuário "B",
  - **Quando** o backend validar a propriedade do recurso,
  - **Então** a operação deve ser negada com HTTP `403 Forbidden` e o ponto permanece intacto no banco de dados.

---

## 5. Fora de Escopo (Non-goals)

- Upload de fotografias ou imagens de satélite dos pontos de coleta (armazenamento de arquivos / bucket S3);
- Geocodificação automática de endereço para coordenadas de latitude/longitude via API paga do Google Maps;
- Edição colaborativa de pontos por terceiros (estilo wiki aberta);
- Fila de moderação prévia com aprovação de administradores (política acordada: publicação direta imediata).
