# SPEC — Reconstrução visual da homepage Ademicon

Versão: 1.0  
Data da análise: 2026-09-23  
Idioma de referência: pt-BR  
Tipo de página: homepage institucional/comercial de uma administradora de consórcios  
Fonte principal: https://www.ademicon.com.br/home

> Esta especificação descreve a página observada no site oficial e deve ser usada como contrato visual para uma futura implementação. A identidade, textos e imagens podem ser trocados pelo novo projeto, mas a composição, o ritmo, as proporções, a responsividade e os padrões de interação devem permanecer equivalentes.

## 0. Fontes de referência e evidências

### 0.1 Fonte A — site ao vivo

URL canônica:

```text
https://www.ademicon.com.br/home
```

O site foi percorrido do topo ao rodapé em 2026-09-23. Foram observados:

- header com menu hambúrguer e logotipo centralizado;
- hero visual de grande altura;
- blocos de categorias de consórcio;
- seção explicativa com cards de vídeo;
- lista de vantagens com ícones;
- seção de etapas em fundo escuro;
- tabs de planos/produtos;
- bloco comparativo de taxa administrativa versus juros;
- carrossel de histórias de conquista;
- FAQ com tabs e accordions;
- seção institucional, números, notícias, produtos, localização, CTA de carreira e rodapé.

A árvore de acessibilidade confirmou os textos, a hierarquia de headings, os tabs, accordions, pop-ups de vídeo, selects e links. A página observada na sessão de inspeção estava em viewport aproximado de 927×698 px; o conteúdo principal tinha aproximadamente 9.814 px de altura, sem contar toda a variação de conteúdo/footer carregado.

### 0.2 Fonte B — pasta local `referencia`

Status da segunda fonte na data da análise:

```text
NÃO ENCONTRADA
```

Não existe `referencia` dentro do workspace nem em `C:\Users\gabriel_alves164.EDU_FIESC\Documents\Codex`. Portanto, nenhum screenshot, vídeo ou imagem local pôde ser usado para validar os estados visuais. A implementação deve manter uma etapa de validação posterior: quando a pasta for disponibilizada, comparar cada arquivo com o `REFERENCE_MAPPING` desta spec e atualizar somente os pontos divergentes.

Não preencher a ausência com placeholders visuais permanentes. Os `IMAGE_SLOT_*` abaixo são contratos de asset, não imagens genéricas finais.

### 0.3 Nível de confiança

- Estrutura, textos, ordem das seções e interações: alta confiança, verificados no DOM e no conteúdo da página.
- Tipografia e alguns tokens de cor: alta confiança, verificados por estilos computados.
- Dimensões de desktop muito largo, estados de hover e animações de entrada: média confiança, pois não foi possível validar screenshots locais e a sessão visual carregou alguns assets de forma tardia.
- Imagens: alta confiança quanto ao papel e aos nomes dos assets observados; média confiança quanto ao enquadramento exato em todos os breakpoints.

## 1. Objetivo do produto

A página deve permitir que uma pessoa:

1. entenda rapidamente o que pode conquistar por meio de consórcio;
2. reconheça as principais categorias de produto;
3. compreenda como o consórcio funciona;
4. veja vantagens e etapas do processo;
5. compare modalidades e seja conduzida ao simulador;
6. veja histórias reais de clientes;
7. tire dúvidas;
8. conheça a empresa, seus números e produtos;
9. encontre uma loja;
10. acesse canais de atendimento e documentos institucionais.

O primeiro viewport não deve virar uma landing page genérica com um grande botão “começar”. O hero é visualmente dominante, mas a navegação e o acesso ao conteúdo de categorias devem permanecer claros imediatamente após ele.

## 2. Mapa da página

```text
PAGE_STRUCTURE
01 — HEADER / NAVBAR
02 — HERO / BANNER PRINCIPAL
03 — O QUE É POSSÍVEL CONQUISTAR COM O CONSÓRCIO
04 — SOBRE O SEGMENTO / VOCÊ SABE O QUE É CONSÓRCIO?
05 — CARDS DE VÍDEO EXPLICATIVOS
06 — CONFIRA AS VANTAGENS
07 — VOCÊ PLANEJA, A ADEMICON TE AJUDA
08 — PLANOS PARA VOCÊ APROVEITAR / TABS DE PRODUTO
09 — COMPARADOR DE TAXA ADMINISTRATIVA X JUROS
10 — HISTÓRIAS DE CONQUISTA
11 — PERGUNTAS FREQUENTES
12 — QUEM SOMOS / A ADEMICON
13 — NÚMEROS / PROVA INSTITUCIONAL
14 — A ADEMICON NA MÍDIA
15 — ESPECIALISTA EM CONSÓRCIO / NOSSOS PRODUTOS
16 — A ADEMICON ESTÁ EM TODO BRASIL / LOCALIZADOR DE LOJAS
17 — CTA ACELERE SEU FUTURO PROFISSIONAL
18 — FOOTER INSTITUCIONAL
```

## 3. Direção visual global

### 3.1 Tese visual

“Institucional financeiro humano, com precisão editorial e blocos de cor fortes.”

A interface alterna grandes superfícies claras, vermelho de marca usado como acento editorial e blocos escuros quase pretos. A página não deve parecer um dashboard nem uma coleção de cards arredondados. A sensação é de uma narrativa vertical longa, com grids amplos, carrosséis horizontais que podem ultrapassar o container e imagens fotográficas tratadas como parte da composição.

### 3.2 Regras de composição

- Usar muito espaço vertical entre capítulos.
- Preferir containers centralizados e alinhamentos por uma mesma coluna esquerda.
- Manter assimetria nos blocos institucionais e nos carrosséis.
- Não colocar sombra pesada em todos os cards.
- Usar bordas e divisores finos, principalmente em FAQ e rodapé.
- Preservar cards horizontais em trilhos que mostram parte do próximo item no desktop.
- As imagens devem ser fotográficas ou ilustrações fornecidas pelo novo projeto; não usar placeholders cinza.
- O vermelho é acento, não fundo universal. O fundo escuro aparece em etapas, produtos e rodapé.
- O logo fica centralizado no header; o menu fica à esquerda.

## 4. Design tokens

Os valores abaixo são tokens aproximados para a reprodução. Quando os novos assets ou a marca do projeto forem introduzidos, trocar o valor do token sem reestruturar o layout.

### 4.1 Cores

```text
COLORS
BRAND_RED: #EE3124
BRAND_RED_DARK: #C9221A
INK: #111111
INK_SOFT: #22252E
TEXT_PRIMARY: #101114
TEXT_SECONDARY: #53565C
TEXT_MUTED: #777A80
TEXT_INVERSE: #FFFFFF
BACKGROUND_PRIMARY: #FFFFFF
BACKGROUND_SOFT: #F5F7FB
BACKGROUND_DARK: #111111
BACKGROUND_DARK_ALT: #18191D
BORDER_LIGHT: #D9DCE2
BORDER_DARK: rgba(255,255,255,.22)
OVERLAY: rgba(0,0,0,.42)
```

O vermelho observado em headings de seção e CTAs é aproximadamente `rgb(238,49,36)`. A cor escura dos textos principais está próxima de `oklch(0.21 0.034 264.665)`.

### 4.2 Espaçamento

```text
SPACE_2XS: 4px
SPACE_XS: 8px
SPACE_SM: 12px
SPACE_MD: 16px
SPACE_LG: 24px
SPACE_XL: 32px
SPACE_2XL: 48px
SPACE_3XL: 64px
SPACE_4XL: 80px
SPACE_5XL: 112px
SPACE_SECTION_DESKTOP: 128px–176px
SPACE_SECTION_MOBILE: 72px–104px
```

### 4.3 Container e grid

```text
CONTAINER_MAX_DESKTOP: 1440px
CONTAINER_MAX_CONTENT: 1200px–1320px
PADDING_DESKTOP: 40px–64px
PADDING_TABLET: 32px
PADDING_MOBILE: 24px
GRID_DESKTOP: 12 colunas
GRID_GAP_DESKTOP: 24px–32px
GRID_TABLET: 8 colunas
GRID_GAP_TABLET: 20px–24px
GRID_MOBILE: 4 colunas ou fluxo vertical
GRID_GAP_MOBILE: 16px
```

Na largura observada de 927 px, os blocos de conteúdo usaram margem lateral de aproximadamente 24 px. Cards de 3 colunas usaram cerca de 352 px com gap aproximado de 16 px em um trilho horizontal; cards menores de 3 colunas usaram cerca de 260 px com gap de 18–20 px.

### 4.4 Raios, bordas e elevação

```text
RADIUS_SM: 4px
RADIUS_MD: 8px
RADIUS_LG: 12px
RADIUS_XL: 16px
RADIUS_FULL: 999px
```

Usar radius moderado em cards e botões. Evitar aparência de “pill” em todos os elementos; reservar `RADIUS_FULL` para controles compactos e tags.

## 5. Tipografia

### 5.1 Família

O site observado usa `axiformaFont`, com fallback `axiformaFont Fallback`. A futura implementação deve carregar a família equivalente fornecida pelo projeto. Se a fonte não estiver disponível, usar uma sans geométrica contemporânea próxima, com formas limpas e largura moderada; não substituir por uma serifada.

### 5.2 Escala

```text
DISPLAY_XL
font-family: Axiforma ou equivalente
font-size: 64px–88px desktop; 42px–56px mobile
font-weight: 400–600
line-height: 0.98–1.08
letter-spacing: -0.04em

H1
font-size: 48px–64px desktop; 36px–44px mobile
font-weight: 400–700 conforme o bloco
line-height: 1.05–1.15

H2
font-size: 32px–40px desktop; 28px–34px mobile
font-weight: 400–700
line-height: 1.15–1.25

H3
font-size: 24px–28px desktop; 20px–24px mobile
font-weight: 400–600
line-height: 1.25–1.35

H4 / CARD_TITLE
font-size: 16px–20px
font-weight: 600
line-height: 1.4

BODY_LARGE
font-size: 18px–20px
font-weight: 400
line-height: 1.5

BODY
font-size: 16px
font-weight: 400
line-height: 1.5–1.6

CAPTION
font-size: 12px–14px
font-weight: 400–600
line-height: 1.4
```

### 5.3 Valores medidos na página observada

- H2 “Você sabe o que é consórcio?”: 32 px, line-height 40 px, peso 400, vermelho.
- H2 “Confira as vantagens”: 20 px, line-height 28 px, peso 700, vermelho.
- H2 “Você planeja, a Ademicon te ajuda”: 32 px, line-height 48 px, peso 400, branco em fundo escuro.
- H4 das etapas: 16 px, line-height 24 px, peso 600.
- H2 “Perguntas frequentes”: 28 px, line-height 42 px, peso 400.
- H2 “Especialista em consórcio!”: 36 px, line-height 40 px, peso 700, branco.
- H3 dos produtos: 24 px, line-height 33 px, peso 600, vermelho.
- Labels de contato no footer: 14 px, line-height 20 px, peso 600, branco.

## 6. Elementos globais

### 6.1 Header / Navbar

```text
SECTION_ID: HEADER
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível — pasta referencia ausente
```

Estrutura:

```text
header.site-header
├── button.menu-toggle
├── a.brand-logo
└── nav.desktop-nav / aside.mobile-menu
```

Layout observado:

- barra branca, aproximadamente 76 px de altura no viewport observado;
- menu hambúrguer no lado esquerdo, com três linhas pretas e área de toque mínima de 44×44 px;
- logotipo centralizado, largura aproximada de 200 px no desktop observado;
- navegação desktop pode permanecer recolhida atrás do menu, pois a árvore acessível expõe apenas “Abrir menu”;
- linha inferior ou sombra extremamente discreta;
- header deve permanecer no topo durante o scroll se o comportamento final confirmar sticky; caso seja sticky, reduzir levemente sua altura após scroll sem trocar a posição do logo.

Estados:

- default: branco, menu fechado;
- hover/focus: linhas ou ícone mudam de vermelho ou recebem outline visível;
- open: drawer/painel lateral com links Início, Blog, A Ademicon, Produtos, Área do cliente e Simular agora;
- mobile: menu ocupa largura total ou drawer lateral; preservar foco e permitir Escape para fechar.

### 6.2 Botões

`ButtonPrimary`: fundo vermelho, texto branco, raio pequeno/médio, altura 44–52 px, padding horizontal 20–28 px. Hover com vermelho mais escuro e deslocamento de no máximo 1 px.

`ButtonSecondary`: fundo transparente ou branco, borda 1 px, texto escuro/vermelho conforme a superfície. Em fundo escuro, usar borda branca e texto branco.

`ButtonText`: texto com seta/ícone discreto, sem container pesado; usado em “Saiba mais”, “Confira a transcrição” e links de produto.

Todos os botões devem ter estado focus-visible, área de toque de no mínimo 44 px e não depender só de cor para indicar estado.

## 7. Especificação das seções

### 7.1 Hero / banner principal

```text
SECTION_ID: HERO
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível — usar screenshot futuro da pasta referencia quando existir
IMAGE_SLOTS: IMAGE_SLOT_HERO_01_DESKTOP, IMAGE_SLOT_HERO_02_MOBILE
```

Estrutura:

```text
section.hero
├── picture.hero-media
│   ├── source[desktop]
│   └── source[mobile]
├── hero-overlay opcional conforme a imagem
└── hero-content
    ├── eyebrow opcional
    ├── heading
    ├── supporting-copy
    └── primary-cta
```

Observação: o DOM textual atual não expôs o headline do banner, enquanto os assets observados apontam para `AP_MKT_003326_BANNER_HOME_SITE_ADEMICON_desktop-1.png` e uma variante mobile. Isso indica um banner predominantemente imagético ou com texto incorporado/oculto no carregamento. O clone deve preservar a predominância visual, não inventar uma headline grande se ela não existir no asset validado.

Layout:

- largura total do viewport;
- altura hero desktop sugerida: 560–720 px;
- mobile: 420–560 px, com crop vertical próprio;
- `object-fit: cover` ou background cover;
- conteúdo, se presente, alinhado conforme a região limpa da imagem original;
- não usar a mesma imagem desktop simplesmente reduzida no mobile;
- preservar `object-position` específico por breakpoint.

### 7.2 O que é possível conquistar com o consórcio

```text
SECTION_ID: CONSORTIUM_CATEGORIES
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_CATEGORY_01 a IMAGE_SLOT_CATEGORY_05
```

Conteúdo observado:

- título: “O que é possível conquistar com o consórcio”;
- descrição sobre carta de crédito;
- cinco categorias: Imóveis, Veículos, Serviços, Bens móveis e Motos;
- CTA: “Simular consórcio”.

Estrutura:

```text
section.categories
├── section-intro
│   ├── heading
│   └── paragraph
├── category-track
│   ├── category-card.real-estate
│   ├── category-card.vehicles
│   ├── category-card.services
│   ├── category-card.movable-goods
│   └── category-card.motorcycles
└── primary-cta
```

Layout observado em viewport de 927 px:

- título/descrição alinhados ao grid esquerdo;
- primeiro par de cards maior, com títulos de aproximadamente 24 px;
- segundo conjunto com três cards de aproximadamente 260 px de largura e imagens de aproximadamente 192×140 px;
- o trilho horizontal pode exceder a largura visível; não comprimir todos os cards em uma única linha estreita;
- imagens aparecem acima ou ao lado dos títulos, com crop limpo e pouca moldura;
- CTA abaixo do conjunto, alinhado ao container.

Interação: cards são links ou âncoras para o produto/modalidade. No hover, usar leve escala da imagem ou mudança de sublinhado, sem efeitos exuberantes.

### 7.3 Sobre o segmento / Você sabe o que é consórcio?

```text
SECTION_ID: ABOUT_CONSORTIUM
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_EXPLAINER_01, IMAGE_SLOT_EXPLAINER_02, IMAGE_SLOT_EXPLAINER_03
```

Conteúdo:

- eyebrow: “Sobre o segmento”;
- H2: “Você sabe o que é consórcio?” em vermelho;
- texto explicativo sobre conquistar bens sem juros e sem entrada;
- três cards de vídeo: “O que é consórcio”, “Entenda como funciona o consórcio”, “Descubra o que dá pra comprar com um consórcio”.

Layout:

- seção clara, com introdução no topo e trilho de cards abaixo;
- cards de vídeo observados com aproximadamente 352×200 px em largura equivalente;
- proporção aproximada 16:9;
- imagem ocupa o topo do card, com ícone de play sobreposto;
- título e resumo abaixo;
- link “Confira a transcrição” como ação acessível associada a cada vídeo;
- setas Previous/Next ficam nas extremidades do trilho; em estado inicial podem aparecer desabilitadas.

### 7.4 Confira as vantagens

```text
SECTION_ID: BENEFITS
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
```

Quatro benefícios em grid:

1. Invista com segurança — processo regulamentado pelo Banco Central.
2. Sem intermediários — pagamentos exclusivamente à administradora.
3. Apoio de especialistas — consultores em todas as etapas.
4. Lojas exclusivas — produtos em lojas licenciadas.

Layout:

- título de seção em vermelho, menor que os grandes H2;
- grid 4 colunas em desktop, 2×2 em tablet, stack em mobile;
- cada item começa com ícone linear de 20 px (`ShieldCheck`, `FilePen`, `Users`, `Store` foram observados);
- título curto e parágrafo compacto;
- sem card pesado: preferir bloco com espaçamento e divisor sutil.

### 7.5 Você planeja, a Ademicon te ajuda

```text
SECTION_ID: JOURNEY_STEPS
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_STEP_01 a IMAGE_SLOT_STEP_04
```

Esta é uma das superfícies de maior contraste: fundo escuro, título branco e quatro etapas em cards claros.

Etapas observadas:

1. Defina seu objetivo.
2. Contribua mensalmente.
3. Participe das Assembleias.
4. Na hora da contemplação.

Layout:

- fundo `BACKGROUND_DARK`;
- heading branco de 32 px no desktop;
- quatro cards de aproximadamente 260 px de largura em desktop, com imagem de aproximadamente 260×146 px;
- card com imagem no topo, título, texto e CTA “Saiba mais”;
- em largura intermediária, 3 cards na primeira linha e o quarto na linha seguinte, conforme métrica observada;
- mobile: stack vertical ou trilho horizontal com snap; não reduzir o texto a tamanhos ilegíveis.

### 7.6 Planos para você aproveitar / tabs de produto

```text
SECTION_ID: PRODUCT_PLANS_TABS
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
```

Tabs observados: Imóveis, Veículos, Serviços, Motos.

Requisitos:

- usar tabs semânticos com teclado;
- tab ativo com texto/underline/acento vermelho;
- painel de conteúdo muda sem recarregar a página;
- subcategorias do painel de imóveis incluem Casa, Apartamento, Sala comercial e Aposentadoria;
- carrossel interno pode exibir cards ou imagens da modalidade;
- setas Previous/Next devem ter disabled real quando não há itens anteriores/próximos;
- a mudança de tab deve preservar altura estável o suficiente para não gerar salto excessivo.

### 7.7 Comparador de taxa administrativa x juros

```text
SECTION_ID: RATE_COMPARISON
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_COMPARISON_01
```

Conteúdo observado:

- rótulo: “Taxa Administrativa Consórcio (Ademicon) x Juros Financiamento (Bancos)”;
- ação “Compare”;
- headline: “Você nunca mais vai pagar juros para o banco!”;
- texto de apoio e fonte baseada no Banco Central;
- CTA “Simule agora”.

Layout:

- bloco visual com gráfico/ilustração ou composição comparativa, sem transformar em tabela financeira genérica;
- título em vermelho;
- desktop: visual de comparação em uma coluna e copy/CTA na outra;
- mobile: copy primeiro, visual depois ou visual primeiro conforme a referência futura confirmar;
- deixar fonte metodológica visível em tamanho de caption, sem esconder atrás de tooltip.

### 7.8 Histórias de conquista

```text
SECTION_ID: SUCCESS_STORIES
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_STORY_01 a IMAGE_SLOT_STORY_06
```

Conteúdo:

- eyebrow: “Histórias de Conquista”;
- título: “Veja os clientes que já realizaram com a Ademicon”;
- seis histórias com thumbnail de vídeo, texto curto e ação “Assista”.

Layout:

- carrossel horizontal de cards de vídeo;
- imagens observadas em aproximadamente 350×263 px, proporção perto de 4:3;
- card pode ser exibido parcialmente fora da viewport para sugerir continuidade;
- botão de play central sobre thumbnail;
- descrição em corpo 16 px e CTA textual;
- usar rolagem por gesto no mobile e setas/teclas no desktop.

### 7.9 Perguntas frequentes

```text
SECTION_ID: FAQ
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
```

Estrutura:

```text
section.faq
├── eyebrow “Tire suas dúvidas”
├── heading “Perguntas frequentes”
├── faq-tabs
│   ├── Contemplação
│   ├── Documentação
│   ├── Formas de Utilização
│   └── Produtos
└── accordion-list
```

Perguntas observadas no tab de Contemplação:

- O que é lance?
- O que faço para ser contemplado?
- A Ademicon é confiável?
- Após a contemplação, existe um tempo máximo para a utilização do crédito?
- Em quanto tempo a cota pode ser contemplada?
- Como são feitos os sorteios?
- O que é contemplação?
- Há cobrança de juros nas parcelas do consórcio?
- O que acontece se cancelar o consórcio?

Layout:

- fundo claro;
- tabs compactos com estado ativo evidente;
- linhas de accordion com altura mínima de aproximadamente 52 px na largura observada;
- bordas/divisores discretos;
- ícone de expandir à direita;
- somente uma resposta aberta por vez se isso corresponder ao comportamento observado; caso não seja possível validar, permitir múltiplas sem alterar a composição;
- resposta deve ser anunciada por `aria-expanded` e `aria-controls`.

### 7.10 Quem somos / A Ademicon

```text
SECTION_ID: ABOUT_COMPANY
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_COMPANY_01
```

Conteúdo observado:

- eyebrow “Quem somos”;
- heading “A Ademicon”;
- quatro afirmações institucionais sobre liderança, 35 anos, CaaS e 300 lojas;
- imagem da sede (`sede-ademicon.webp` na fonte original);
- elemento gráfico vertical identificado como `line.svg`.

Layout:

- composição editorial em duas colunas no desktop;
- texto e lista de bullets de um lado; imagem grande do outro;
- imagem observada em largura aproximada de 864 px na largura de inspeção quando o bloco entra em modo empilhado;
- a linha decorativa deve permanecer fina, alongada e não competir com o conteúdo;
- mobile: imagem pode vir antes ou depois da lista, mas a ordem deve ser consistente com a referência futura.

### 7.11 Números / prova institucional

```text
SECTION_ID: COMPANY_STATS
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
```

Quatro métricas observadas:

- 675 Mil+ — CLIENTES ATENDIDOS
- R$ 145,8 Bi+ — CRÉDITOS COMERCIALIZADOS
- 945 Mil+ — COTAS COMERCIALIZADAS
- 20 marcas+ — ADMINISTRADAS

Layout:

- faixa de destaque com números grandes e labels em uppercase;
- 4 colunas desktop, 2×2 tablet, stack ou 2 colunas mobile;
- números devem ter hierarquia dominante, mas não usar animação de contagem se não for confirmada;
- preservar alinhamento e espaçamento homogêneos.

### 7.12 A Ademicon na mídia

```text
SECTION_ID: MEDIA_NEWS
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
```

Conteúdo observado: seis links de notícias de Estadão, Exame, Folha, Pipeline Valor, E-Investidor e Globo Rural.

Layout:

- eyebrow “Notícias”;
- H2 “A Ademicon na mídia”;
- cards/link cards em carrossel horizontal;
- títulos dos veículos devem ser links acessíveis;
- hover muda cor ou sublinha, sem deslocar layout;
- setas do carrossel devem seguir o mesmo sistema das histórias.

### 7.13 Nossos produtos / Especialista em consórcio

```text
SECTION_ID: PRODUCTS
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_PRODUCT_01 a IMAGE_SLOT_PRODUCT_06
```

Superfície escura com heading branco “Especialista em consórcio!”. Cards/tópicos em vermelho:

- Consórcio de Imóveis;
- Consórcio de Veículos;
- Consórcio de Serviços;
- CaaS Ademicon;
- CaaS Digital;
- Multicanais e Plataformas.

Layout:

- fundo escuro;
- heading central ou alinhado ao container conforme o asset local futuro;
- cards distribuídos em trilho horizontal, com títulos vermelhos de aproximadamente 24 px;
- textos em branco ou cinza claro;
- links “Saiba mais” para os três produtos com rota observada;
- os três últimos itens podem ser institucionais sem CTA, preservando o padrão visual;
- não transformar a seção em seis cards iguais se a referência manter a divisão entre produtos e soluções B2B.

### 7.14 Localizador de lojas

```text
SECTION_ID: STORE_LOCATOR
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
IMAGE_SLOTS: IMAGE_SLOT_MAP_01, IMAGE_SLOT_STORE_01
```

Conteúdo observado:

- “A Ademicon está em todo Brasil”;
- “São 300 lojas localizadas em 24 Estados e o Distrito Federal”;
- selects Estado e Cidade;
- lista de lojas com ação “ver endereço”;
- mapa/ilustração identificado como `mapa.svg` na fonte.

Layout:

- bloco claro com heading editorial;
- desktop: copy e mapa em colunas; filtros acima ou ao lado da lista;
- selects com altura 48–52 px, borda clara e chevron;
- resultados como lista vertical ou grid compacto, cada loja com botão de endereço;
- estado vazio antes da seleção, estado carregando após seleção e estado sem resultados devem ser previstos;
- mobile: filtros full-width, lista abaixo, mapa reduzido ou movido após resultados;
- interação não deve exigir geolocalização.

### 7.15 CTA de carreira

```text
SECTION_ID: CAREER_CTA
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
```

Faixa curta com a mensagem “Acelere seu futuro profissional empreendendo com a Ademicon.” e link “Saiba mais”. Deve funcionar como transição entre localizador e footer, com alto contraste e CTA único.

### 7.16 Footer institucional

```text
SECTION_ID: FOOTER
REFERENCE_URL: https://www.ademicon.com.br/home
REFERENCE_IMAGE: não disponível
```

Estrutura observada:

```text
footer
├── logo branco
├── redes sociais: Instagram, Facebook, YouTube, LinkedIn
├── contato: telefone, horário, e-mail
├── coluna Regulamentos
├── coluna Produtos
├── coluna Links Úteis
├── downloads App Store / Google Play
├── Projetos Sociais
├── Parcerias Homologadas
├── Membro / Regulado / Auditado
└── texto legal, CNPJ e observação regulatória
```

Layout:

- fundo quase preto;
- texto branco, links em branco com opacidade menor;
- logo central ou alinhado conforme composição observada; não usar logo colorido em fundo escuro;
- desktop com múltiplas colunas; mobile com colunas empilhadas e listas potencialmente colapsáveis;
- logos de parceiros mantêm proporção original e têm `object-fit: contain`;
- texto legal final com tamanho 12–13 px, line-height confortável e largura máxima do container;
- não ocultar documentos obrigatórios atrás de hover.

## 8. Image slots e prompts de IA

Os prompts abaixo são para recriar a lógica visual, não para copiar pessoas, logos ou imagens protegidas. Todos devem ser gerados sem texto, marcas d’água ou logotipos, salvo quando o novo projeto fornecer o logo separadamente.

### IMAGE_SLOT_HERO_01_DESKTOP

Uso: banner principal desktop, full-bleed, 16:7 aproximado ou proporção equivalente ao asset original.  
Composição: reservar área limpa para texto na região em que a referência posicionar o conteúdo; sujeito/ação deslocado para o lado oposto.  
Prompt: “Fotografia publicitária premium, extremamente realista, relacionada a planejamento financeiro e conquista de objetivos, ambiente brasileiro contemporâneo e sofisticado, composição horizontal panorâmica para banner de homepage, sujeito principal posicionado no terço direito, grande espaço negativo limpo no terço esquerdo para headline e CTA, luz natural lateral suave, contraste elegante, paleta neutra com acentos vermelhos discretos, profundidade de campo moderada, lente equivalente a 35mm, enquadramento amplo, sensação de confiança, progresso e conquista, textura fotográfica editorial corporativa, sem texto, sem logotipos, sem marcas d’água.”

### IMAGE_SLOT_HERO_02_MOBILE

Uso: variante mobile do hero, aproximadamente 4:5 ou 9:14.  
Prompt: “Fotografia publicitária premium e realista para mobile, mesma narrativa de planejamento e conquista, enquadramento vertical, sujeito posicionado no terço superior ou lateral conforme espaço para texto, crop seguro para tela estreita, iluminação natural suave, fundo contemporâneo desfocado, tons neutros e vermelho sutil, contraste suficiente para sobreposição de texto, lente 35mm, perspectiva levemente frontal, sem elementos cortados no rosto ou mãos, sem texto, sem logos, sem marcas d’água.”

### IMAGE_SLOT_CATEGORY_01 a 05

Usos: Imóveis, Veículos, Serviços, Bens móveis, Motos. Cada slot deve ter assunto correspondente e crop de aproximadamente 3:2 ou 4:3.  
Prompt-base: “Imagem editorial fotográfica, realista, [SUBSTITUIR PELA CATEGORIA], composição limpa com o assunto ocupando o centro-direita e área negativa discreta no lado oposto para título, iluminação suave de estúdio com luz natural, fundo integrado ao tema sem poluição visual, cores sofisticadas e alto nível de detalhe, enquadramento horizontal médio, profundidade moderada, sem texto, sem logotipos, sem marcas d’água.”

Substituições: imóvel residencial contemporâneo; carro familiar novo; serviço/experiência de bem-estar; equipamento ou bem móvel premium; motocicleta moderna em ambiente urbano. Não gerar colagem com cinco categorias na mesma imagem.

### IMAGE_SLOT_EXPLAINER_01 a 03

Uso: thumbnails de vídeos explicativos, proporção 16:9, com área de leitura limpa para ícone de play.  
Prompt: “Cena fotográfica editorial realista explicando visualmente [O QUE É CONSÓRCIO / COMO FUNCIONA / O QUE É POSSÍVEL COMPRAR], composição horizontal 16:9, elementos principais afastados do centro para permitir sobreposição de um ícone de play, iluminação macia, paleta clara, sensação didática e premium, fundo com profundidade, poucos elementos, sem texto, sem logos, sem marcas d’água.”

### IMAGE_SLOT_STEP_01 a 04

Uso: cards das etapas, aproximadamente 260×146 px, proporção 16:9.  
Prompt: “Fotografia publicitária realista mostrando [OBJETIVO / PAGAMENTO MENSAL / ASSEMBLEIA / CONTEMPLAÇÃO], enquadramento horizontal compacto, sujeito principal bem legível em tamanho pequeno, composição com um ponto focal, iluminação natural, fundo simplificado, contraste alto, cores coerentes com uma seção escura, sem texto e sem logotipos, espaço seguro nas bordas para crop responsivo.”

### IMAGE_SLOT_COMPARISON_01

Uso: visual do comparador.  
Prompt: “Ilustração editorial abstrata e sofisticada sobre comparação entre planejamento financeiro e juros bancários, formas geométricas limpas, barras ou linhas ascendentes discretas, paleta preto, branco e vermelho, composição horizontal com espaço negativo para copy, aparência de infográfico premium sem números fictícios, sem texto, sem logotipos.”

### IMAGE_SLOT_STORY_01 a 06

Uso: thumbnails de histórias reais, aproximadamente 4:3.  
Prompt: “Retrato documental publicitário de uma pessoa ou família brasileira em contexto de conquista de [CARRO / TERRENO / CASA / PATRIMÔNIO], enquadramento médio, expressão natural e confiante, ambiente real relacionado ao objetivo, luz natural, tratamento editorial humano, fundo com profundidade, composição 4:3, sem texto, sem logos, sem marcas d’água.”

### IMAGE_SLOT_COMPANY_01

Uso: imagem institucional da empresa/sede.  
Prompt: “Fotografia arquitetônica editorial premium de sede corporativa contemporânea, linhas limpas, perspectiva levemente angular, luz de fim de tarde suave, sensação de solidez e transparência, composição vertical ou quadrada com área negativa para texto, cores neutras e contraste refinado, sem placas legíveis, sem logotipos e sem marcas d’água.”

### IMAGE_SLOT_PRODUCT_01 a 06

Uso: soluções da seção de produtos.  
Prompt: “Imagem conceitual editorial para [IMÓVEIS / VEÍCULOS / SERVIÇOS / CAAS / CAAS DIGITAL / MULTICANAIS], composição ampla com um único foco visual, estética corporativa premium, fundo escuro ou neutro conforme o card, luz recortada com acento vermelho, profundidade moderada, espaço negativo para título, sem texto, sem logotipos, sem marcas d’água.”

### IMAGE_SLOT_MAP_01

Uso: mapa estilizado do Brasil ou rede de lojas.  
Prompt: “Mapa vetorial editorial minimalista do Brasil representando presença nacional e rede de lojas, linhas finas e pontos discretos, paleta preto, branco e vermelho, fundo transparente ou claro, alto contraste, sem rótulos inventados, sem texto, sem logotipos.”

### IMAGE_SLOT_STORE_01

Uso: apoio visual do localizador.  
Prompt: “Fotografia realista e editorial de uma loja corporativa contemporânea em rua urbana brasileira, fachada limpa e acolhedora, perspectiva frontal levemente angular, luz natural de dia, sem placas legíveis, sem marcas, sem pessoas identificáveis em primeiro plano, composição horizontal para apoio ao localizador.”

## 9. Animações e comportamento

Não inventar motion ornamental. Implementar apenas os comportamentos compatíveis com o que foi observado ou com a semântica dos componentes.

### 9.1 Header

```text
TRIGGER: scroll
ELEMENT: header
INITIAL_STATE: barra branca em tamanho normal
FINAL_STATE: sticky compacto ou com sombra sutil, caso confirmado no screenshot de referência
DURATION: 180–240ms
EASING: ease-out
DELAY: 0
IMPLEMENTATION_SUGGESTION: CSS position: sticky + transition
```

Se a validação futura não confirmar alteração no scroll, manter apenas `position: sticky` sem mudança visual.

### 9.2 Menu

```text
TRIGGER: click / keyboard
ELEMENT: drawer de navegação
INITIAL_STATE: fechado, opacity 0, translateX(-8px)
FINAL_STATE: aberto, opacity 1, translateX(0)
DURATION: 220ms
EASING: cubic-bezier(.2,.8,.2,1)
DELAY: 0
IMPLEMENTATION_SUGGESTION: CSS transition; focus trap
```

### 9.3 Carrosséis

```text
TRIGGER: drag / swipe / click arrow / keyboard
ELEMENT: category-track, explainer-track, story-track, news-track, product-track
INITIAL_STATE: posição atual
FINAL_STATE: próximo snap point
DURATION: 320–420ms
EASING: cubic-bezier(.22,.61,.36,1)
DELAY: 0
IMPLEMENTATION_SUGGESTION: CSS scroll-snap + transform/overflow control
```

Não usar autoplay para vídeos ou notícias sem confirmação; autoplay pode prejudicar acessibilidade e não foi comprovado.

### 9.4 FAQ e tabs

```text
TRIGGER: click / keyboard
ELEMENT: tab panel / accordion answer
INITIAL_STATE: panel oculto; accordion fechado
FINAL_STATE: conteúdo visível, altura natural
DURATION: 180–240ms
EASING: ease-out
DELAY: 0
IMPLEMENTATION_SUGGESTION: componente acessível com aria-selected, aria-expanded e CSS grid-template-rows
```

### 9.5 Reveal no scroll

Só implementar se a pasta `referencia` confirmar entrada progressiva. Se confirmado: opacity 0 + translateY(16–24 px) para cards, duration 500–700 ms, stagger de 60–100 ms, respeitando `prefers-reduced-motion`.

## 10. Responsividade

### 10.1 Desktop — >= 1280 px

- container máximo 1200–1440 px;
- header com logo central e menu à esquerda;
- hero full-bleed com altura generosa;
- grids de 4 cards quando a seção pede 4 itens;
- trilhos horizontais deixam o próximo card parcialmente visível;
- etapas em 4 colunas;
- tabs em linha única;
- comparador em duas colunas;
- FAQ ocupa largura confortável e não fica excessivamente estreito;
- seção institucional e mapa usam composição assimétrica;
- footer em múltiplas colunas.

### 10.2 Tablet — 768–1279 px

- container com 32 px de padding;
- categorias podem usar 2–3 colunas ou trilho horizontal;
- etapas em 2×2 ou trilho;
- comparador pode continuar em duas colunas se houver pelo menos 960 px; abaixo disso empilhar;
- tabs continuam horizontais, com overflow controlado se necessário;
- FAQ reduz largura, mas mantém linhas com área de toque completa;
- footer passa a 2 colunas antes de empilhar.

### 10.3 Mobile — < 768 px

- padding lateral de 20–24 px;
- header compacto, logo reduzido proporcionalmente, menu com área de toque mínima de 44 px;
- hero usa asset mobile e crop vertical próprio;
- títulos reduzem, mas corpo continua no mínimo 16 px;
- cards ficam em stack ou trilho com snap, nunca em miniaturas ilegíveis;
- tabs permitem rolagem horizontal sem quebra de layout;
- FAQ vira uma coluna;
- estatísticas em 2×2 quando couber, caso contrário uma coluna;
- mapa e localizador empilham filtros, resultados e mapa;
- footer usa accordions para grupos longos, se isso preservar a leitura;
- evitar qualquer overflow horizontal causado pelo container; somente trilhos intencionais podem rolar horizontalmente.

## 11. Componentes reutilizáveis

```text
SiteHeader
MobileMenuDrawer
BrandLogo
PrimaryButton
SecondaryButton
TextLink
SectionEyebrow
SectionHeading
CategoryCard
VideoCard
CarouselControls
BenefitItem
JourneyStepCard
ProductTabs
ComparisonBlock
StoryCard
FaqTabs
FaqAccordion
CompanyIntro
StatBlock
NewsCard
ProductSolutionCard
StoreLocator
StoreFilter
StoreResult
CareerCta
FooterColumn
PartnerLogoGroup
LegalDisclosure
```

Cada componente deve documentar estados `default`, `hover`, `focus-visible`, `disabled`, `active/selected` e `mobile` quando aplicável. Não duplicar markup de cards para cada seção; parametrizar conteúdo e variações de superfície.

## 12. Acessibilidade e comportamento

- usar headings em ordem sem saltos arbitrários;
- usar `nav`, `main`, `section`, `aside`, `footer` e landmarks reais;
- toda imagem informativa recebe alt específico; imagens decorativas recebem alt vazio;
- tabs e accordions seguem ARIA e são operáveis por teclado;
- carrosséis anunciam posição e permitem foco nos cards;
- não usar apenas vermelho/verde para estados;
- manter contraste suficiente entre vermelho, branco e preto;
- respeitar `prefers-reduced-motion`;
- focus-visible deve ser perceptível em fundo claro e escuro;
- selects devem ter labels visíveis;
- links externos e documentos devem indicar destino quando isso for relevante;
- vídeos devem oferecer transcrição, como a referência sugere.

## 13. REFERENCE_MAPPING

```text
Ademicon Header / Abrir menu
→ HEADER

Ademicon logo central
→ BRAND_LOGO

Banner AP_MKT_003326 desktop/mobile
→ HERO / IMAGE_SLOT_HERO_01_DESKTOP / IMAGE_SLOT_HERO_02_MOBILE

“O que é possível conquistar com o consórcio”
→ CONSORTIUM_CATEGORIES

Imóveis, Veículos, Serviços, Bens móveis, Motos
→ IMAGE_SLOT_CATEGORY_01 a 05

“Você sabe o que é consórcio?”
→ ABOUT_CONSORTIUM

Sobre-1, Sobre-2, Sobre-3
→ IMAGE_SLOT_EXPLAINER_01 a 03

ShieldCheck, FilePen, Users, Store
→ BENEFIT_ITEM icons

“Você planeja, a Ademicon te ajuda”
→ JOURNEY_STEPS

help-objective, help-monthly, help-assemblies, help-contemplation
→ IMAGE_SLOT_STEP_01 a 04

Tabs Imóveis, Veículos, Serviços, Motos
→ PRODUCT_PLANS_TABS

Taxa Administrativa x Juros
→ RATE_COMPARISON / IMAGE_SLOT_COMPARISON_01

video-historia-1 a 6
→ SUCCESS_STORIES / IMAGE_SLOT_STORY_01 a 06

“Perguntas frequentes” e tab Contemplação
→ FAQ

line.svg + sede-ademicon.webp
→ ABOUT_COMPANY / IMAGE_SLOT_COMPANY_01

675 Mil+, R$ 145,8 Bi+, 945 Mil+, 20 marcas+
→ COMPANY_STATS

Seis links de mídia
→ MEDIA_NEWS

“Especialista em consórcio!” e seis soluções
→ PRODUCTS / IMAGE_SLOT_PRODUCT_01 a 06

mapa.svg + selects Estado/Cidade + lista de lojas
→ STORE_LOCATOR / IMAGE_SLOT_MAP_01 / IMAGE_SLOT_STORE_01

“Acelere seu futuro profissional…”
→ CAREER_CTA

Ademicon white, app stores, logos institucionais e texto legal
→ FOOTER
```

## 14. Implementação recomendada

1. Criar a estrutura semântica da página com todas as seções na ordem acima.
2. Aplicar tokens globais e tipografia antes do refinamento de cada seção.
3. Implementar o header e o hero com assets desktop/mobile independentes.
4. Implementar primeiro o bloco de categorias e o bloco explicativo; são a referência para grid, card, tipografia e carrossel.
5. Reutilizar os mesmos controles de carrossel em histórias, notícias e produtos.
6. Implementar tabs de planos e FAQ com componentes acessíveis.
7. Implementar seções escuras preservando contraste e padding; não copiar apenas a cor, copiar também a cadência vertical.
8. Integrar os assets finais por slot e verificar `object-position` em cada breakpoint.
9. Validar a página em 1440 px, 1024 px, 768 px, 390 px e 320 px.
10. Quando a pasta `referencia` estiver disponível, comparar screenshots na mesma largura e ajustar nesta ordem: estrutura, composição, proporções, grid, espaçamento, tipografia, imagens, cores, componentes, motion.

## 15. Critérios de aceite visual

- A ordem das 18 áreas está preservada.
- O header mantém menu à esquerda e marca centralizada.
- O hero usa composição full-bleed e variantes desktop/mobile.
- A página alterna superfícies claras e escuras nos mesmos capítulos.
- Categorias, vídeos, histórias, notícias e produtos mantêm trilhos horizontais quando a referência exigir.
- Tabs e accordions são funcionais e acessíveis.
- O bloco de etapas apresenta quatro cards com imagens próprias.
- O comparador, números e localizador não são substituídos por blocos genéricos de marketing.
- O footer contém contatos, documentos, produtos, links úteis, downloads, parceiros e texto legal.
- Nenhum placeholder genérico aparece no resultado final.
- Não existe overflow horizontal acidental em mobile.
- A hierarquia visual é reconhecível mesmo quando textos e identidade são substituídos.

## 16. Pendências de validação

Antes da implementação final, repetir a análise quando `referencia/` for entregue e preencher:

- screenshot de cada seção;
- dimensões reais de desktop e mobile;
- estados abertos de menu, FAQ, tabs e vídeo;
- comportamento exato do header no scroll;
- hover e transições observados;
- crops e `object-position` de cada imagem;
- cores amostradas diretamente das capturas;
- ordem dos elementos no mobile;
- confirmação de quaisquer animações de reveal/parallax.

Até essa validação, qualquer decisão marcada como “caso confirmado” deve ser implementada de forma conservadora e facilmente ajustável por token ou prop, sem alterar a arquitetura.
