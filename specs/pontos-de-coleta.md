# Listagem de Pontos de Coleta — Especificação de Funcionalidade

## 1. História de Usuário Refinada
**Como** cidadão ou estudante interessado em sustentabilidade e descarte correto de materiais,  
**Quero** consultar, filtrar e visualizar os pontos de coleta e categorias de descarte disponíveis,  
**Para que** eu saiba exatamente onde e como descartar cada tipo de resíduo (recicláveis secos, ecopontos, logística reversa/pilhas e rejeitos orgânicos) de forma simples, rápida e consciente.

---

## 2. Dependências
- **Nenhuma dependência funcional prévia:** Esta é uma funcionalidade inicial e nuclear da plataforma ReciclaFácil.
- **Relacionamentos futuros:** Poderá integrar-se futuramente à busca de resíduos (`specs/busca-residuos.md`) e guias educativos por material (`specs/guia-materiais.md`).

---

## 3. Regras de Negócio e Casos de Borda

- **[RN-01] Tipologia e Classificação dos Pontos de Coleta:**
  O sistema deve catalogar e exibir os pontos distribuídos nas 4 categorias fundamentais de descarte urbano mapeadas no protótipo:
  1. *Lixeiras Públicas / PEVs (Coleta Seletiva):* Focadas no descarte rápido de resíduos secos urbanos (papel, plástico, vidro e metal).
  2. *Ecopontos Municipais:* Instalações públicas voltadas ao recolhimento de materiais volumosos (móveis, restos de poda, entulho de pequenas reformas).
  3. *Postos em Comércios e Farmácias (Logística Reversa):* Locais parceiros autorizados a receber resíduos perigosos ou especiais (pilhas, baterias, eletrônicos de pequeno porte, lâmpadas, medicamentos vencidos).
  4. *Lixeiras Domiciliares (Coleta Comum / Orgânica):* Destinadas a rejeitos sanitários e restos alimentares que não podem ser reciclados.

- **[RN-02] Estrutura e Atributos de Cada Ponto de Coleta:**
  Cada cartão ou item listado deve conter obrigatoriamente:
  - `Nome / Título do Ponto` (ex.: *Ecoponto Municipal*, *Postos em Comércios e Farmácias*);
  - `Categoria / Tipo de Instalação`;
  - `Descrição do Ponto` (explicando para quem ou para qual situação aquele local serve);
  - `O que descartar` (lista de itens permitidos e aceitos);
  - `O que evitar` (lista de itens proibidos para evitar contaminação ou descarte irregular);
  - `Dica / Nota de Destinação` (informação pedagógica em destaque, ex.: *Destino correto para evitar a contaminação do solo por metais pesados*).

- **[RN-03] Identidade Visual Semântica por Categoria e Material:**
  Os cartões e indicadores visuais devem respeitar a paleta de cores padrão da reciclagem e do design do protótipo:
  - Papel: Azul (`#1565c0`)
  - Plástico: Vermelho (`#c62828`)
  - Vidro / Ecopontos: Verde (`#2e7d32`)
  - Metal: Amarelo (`#f9a825`)
  - Logística Reversa / Atenção: Vermelho Carmim / Alerta (`#c62828`)
  - Rejeitos / Coleta Comum: Marrom / Neutro escuro (`#4e342e` / `#37474f`)

- **[RN-04] Mecanismo de Filtragem e Busca Dinâmica:**
  - O usuário deve conseguir filtrar a visualização por categoria de descarte (*Todos*, *Coleta Seletiva*, *Ecopontos*, *Logística Reversa*, *Coleta Comum*).
  - O usuário deve conseguir realizar buscas por palavras-chave (ex.: "pilha", "entulho", "papelão", "remédio"), filtrando os pontos que aceitam o termo pesquisado.
  - A busca deve ser case-insensitive e tolerante a acentos (normalização Unicode).

- **[RN-05] Tratamento de Falhas e Lista Vazia (Empty State):**
  - Caso a busca textual ou o filtro aplicado não retorne nenhum ponto correspondente, a interface deve exibir uma mensagem amigável de estado vazio (*empty state*):
    - Texto explicativo (ex.: *"Nenhum ponto de coleta encontrado para o termo pesquisado."*);
    - Botão de ação para *"Limpar filtros"* ou redirecionamento para o *"Guia de Dicas"*.

- **[RN-06] Responsividade e Acessibilidade:**
  - A listagem em grid deve se adaptar a telas móveis (320px+) em coluna única e expandir para múltiplas colunas em telas médias e grandes (tablets e desktops até 1200px+).
  - Elementos interativos devem ser navegáveis via teclado (`Tab` e `Enter`) e possuir tags semânticas para leitores de tela (`aria-label`, headings `h1`-`h3`).

- **[RN-07] Resolução e Destinação Direta por Item Pesquisado (Destinômetro de Resíduos):**
  - O sistema deve manter um vocabulário ampliado de materiais e resíduos domésticos frequentes (ex.: vidros em geral, garrafas PET, embalagens plásticas, óleo usado, espelhos, caixas de pizza engorduradas, móveis, eletrônicos, pilhas, lâmpadas, medicamentos, restos alimentares).
  - Toda busca realizada por um item ou material específico deve identificar e retornar:
    1. Nome do item ou grupo correspondente;
    2. Ponto de Coleta e Descarte de Destino recomendado com indicação visual de cor e ícone;
    3. Instrução prática de como acondicionar e descartar com segurança (ex.: proteção para perfurocortantes, armazenamento de óleo em garrafa PET);
    4. Filtragem automática dos pontos urbanos que recebem aquele tipo de resíduo.

---

## 4. Critérios de Aceite (BDD / Gherkin)

- **Cenário 1 (Caminho Feliz — Exibição Inicial dos Pontos de Coleta):**
  - **Dado** que o usuário acessa a página de Pontos de Coleta (`/pontos`),
  - **Quando** a página carregar,
  - **Então** o sistema deve exibir os cartões dos pontos de coleta catalogados, contendo título, descrição, lista de itens permitidos, lista de itens a evitar e nota explicativa de destinação.

- **Cenário 2 (Caminho Feliz — Filtragem por Categoria de Ponto):**
  - **Dado** que a listagem de pontos está visível com todas as categorias,
  - **Quando** o usuário clica no filtro "Logística Reversa (Pilhas e Eletrônicos)",
  - **Então** o sistema deve exibir apenas os postos comerciais parceiros que coletam pilhas, baterias e eletrônicos, ocultando as demais categorias.

- **Cenário 3 (Caminho Feliz — Busca Textual por Tipo de Resíduo):**
  - **Dado** que o usuário está na tela de pontos de coleta,
  - **Quando** ele digita "sobra de poda" no campo de busca,
  - **Então** o cartão de "Ecopontos Municipais" deve permanecer visível e em destaque, pois atende a restos de poda e resíduos volumosos.

- **Cenário 4 (Caso de Borda — Busca sem Correspondência / Empty State):**
  - **Dado** que o usuário está na tela de pontos de coleta,
  - **Quando** ele pesquisa por um termo inexistente (ex.: "radioativo"),
  - **Então** o sistema deve apresentar uma mensagem clara de que nenhum ponto foi encontrado para aquele termo e fornecer um botão para restaurar a lista completa.

- **Cenário 5 (Caminho Feliz — Responsividade Mobile):**
  - **Dado** que o usuário acessa o aplicativo em um dispositivo com largura de tela menor que 600px,
  - **Quando** a página de pontos é renderizada,
  - **Então** os cartões devem ser dispostos verticalmente em coluna única com padding adequado, mantendo os textos legíveis sem estouro horizontal da tela.

- **Cenário 6 (Caminho Feliz — Guia Educativo por Item):**
  - **Dado** que o usuário navega pelo guia de itens,
  - **Quando** ele visualiza as 11 categorias de materiais mapeadas,
  - **Então** o sistema deve exibir detalhes completos de aceitação, proibições e dicas para cada material.

- **Cenário 7 (Caminho Feliz — Destinação Precisa por Item Pesquisado):**
  - **Dado** que o usuário digita um item específico no campo de busca (ex.: "espelho", "garrafa pet", "óleo de cozinha", "caixa de pizza"),
  - **Quando** a busca for processada,
  - **Então** o sistema deve exibir o card de destinação direta indicando o ponto de descarte correto (ex.: "Lixeira Domiciliar" para espelhos/caixa engordurada, "Ecopontos" para óleo, "Coleta Seletiva" para garrafa PET), acompanhado de instruções de preparo seguro e da lista de locais pertinentes.

---

## 5. Fora de Escopo (Non-goals)

- Rastreamento por GPS em tempo real de caminhões coletores da prefeitura;
- Agendamento de coleta domiciliar paga ou particular;
- Cadastro e edição pública de novos pontos por usuários anônimos (painel administrativo reservado para etapas futuras);
- Integração com APIs externas pagas de mapas (ex.: Google Maps Platform cobrado por chamada), priorizando inicialmente listagem semântica estruturada e dados locais estáticos/abertos.
