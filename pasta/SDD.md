# Documento de Design de Software (SDD)
## Landing Page de Academia Premium — Ares Fitness Club

Este documento detalha o planejamento de arquitetura, design, funcionalidades e cronograma de implementação para a criação de uma landing page premium voltada para a captação de clientes e apresentação de diferenciais da academia **Ares Fitness Club**.

---

## 1. Visão Geral e Objetivos do Projeto

### 1.1. Contexto e Objetivo
O objetivo principal deste projeto é criar uma landing page altamente atrativa, moderna e performática que converta visitantes casuais em novos membros da academia. A página funcionará como o principal canal digital de marketing da Ares Fitness Club, apresentando instalações, modalidades de treino, planos de adesão e depoimentos de sucesso.

### 1.2. Metas de Conversão (KPIs)
*   Aumento na taxa de conversão de cliques para contatos via formulário ou WhatsApp.
*   Agendamento direto de aulas experimentais gratuitas.
*   Tempo médio de permanência na página elevado através de interatividade e apelo visual.

### 1.3. Público-Alvo
*   Pessoas que buscam melhorar a saúde física e mental.
*   Atletas experientes e entusiastas de fisiculturismo ou Crossfit.
*   Iniciantes que procuram um ambiente motivador e suporte profissional.

---

## 2. Requisitos de Negócio e Funcionalidades

A landing page será composta por uma página única (Single Page Application conceitual) estruturada de forma lógica para conduzir o usuário pelo funil de conversão.

### 2.1. Estrutura de Seções (Layout)

```mermaid
graph TD
    A[Cabeçalho/Menu de Navegação] --> B[Hero Section: Banner Principal & CTA]
    B --> C[Benefícios & Instalações]
    C --> D[Modalidades e Programas]
    D --> E[Tabela de Preços Dinâmica]
    E --> F[Depoimentos e Prova Social]
    F --> G[Formulário de Contato e Captação de Leads]
    G --> H[Rodapé e Localização]
```

#### Seção 1: Cabeçalho (Header)
*   **Logotipo**: Alinhado à esquerda.
*   **Navegação**: Links com scroll suave para *Instalações*, *Modalidades*, *Preços*, *Depoimentos* e *Contato*.
*   **Botão CTA de Ação Rápida**: "Começar Agora" destacado à direita.

#### Seção 2: Hero Section (Banner Principal)
*   **Visual**: Imagem ou vídeo de fundo em alta definição (tema esportivo escuro, iluminação dramática) com máscara preta translúcida.
*   **Headline**: Texto impactante (ex: *"DESPERTE A SUA MELHOR VERSÃO"*).
*   **Subheadline**: Frase motivadora e explicativa sobre a proposta de valor.
*   **CTA Primário**: Botão "Garantir Aula Experimental Grátis" com micro-animação de brilho no hover.

#### Seção 3: Benefícios & Instalações (Features)
*   **Diferenciais**: Grid contendo 3 a 4 diferenciais da academia com ícones customizados (ex: Atendimento 24/7, Treinadores Certificados, Equipamentos Importados, Espaço de Recuperação/Recovery).
*   **Efeito Visual**: Cards com efeito de *Glassmorphism* (fundo levemente translúcido e bordas sutis).

#### Seção 4: Modalidades e Programas (Programs)
*   **Modalidades**: Cards interativos para cada categoria de treino (Musculação, CrossFit, Boxe/Artes Marciais, Yoga/Pilates).
*   **Interatividade**: Hover animado que revela detalhes de cada modalidade com overlay colorido e mudança suave de escala.

#### Seção 5: Tabela de Preços Dinâmica (Pricing)
*   **Seletor Dinâmico**: Toggle interativo (Mensal vs. Anual) alterando dinamicamente os valores exibidos e aplicando desconto na opção anual.
*   **Cards de Planos**:
    *   *Plano Ares Light* (Acesso básico)
    *   *Plano Ares VIP* (Recomendado, destaque visual com borda brilhante e tag "Mais Popular")
    *   *Plano Ares Ultimate* (Acesso total + personal trainer + spa)

#### Seção 6: Depoimentos e Prova Social (Testimonials)
*   **Carrossel Interativo**: Carrossel dinâmico em JavaScript apresentando depoimentos de alunos com foto, progresso alcançado (antes/depois opcional ou conquistas) e nota em estrelas.
*   **Navegação**: Setas laterais personalizadas e pontos indicadores no rodapé do carrossel.

#### Seção 7: Formulário de Contato e Leads (Contact)
*   **Formulário Intuitivo**: Campos para Nome, E-mail, Telefone e seleção de Objetivo (Emagrecimento, Ganho de Massa, Condicionamento).
*   **Feedback ao Usuário**: Validação visual dos campos em tempo real com mensagens de erro ou sucesso e animações sutis de envio.

#### Seção 8: Rodapé e Localização (Footer)
*   **Localização**: Mapa interativo embutido (Google Maps estilizado para dark mode via filtros CSS) ou endereço com atalho para aplicativos de mapas.
*   **Contatos e Redes Sociais**: Links para Instagram, WhatsApp, e-mail institucional e horário de funcionamento.

---

## 3. Design Visual e Experiência do Usuário (UI/UX)

O visual será desenvolvido com estética **Premium, Energética e Moderna**, visando impressionar o usuário logo no primeiro carregamento.

### 3.1. Identidade Visual e Paleta de Cores
A paleta de cores adota o conceito dark mode para criar um ar sofisticado, utilizando cores de destaque neon para trazer dinamismo e energia.

| Cor | Código Hex | Aplicação principal |
| :--- | :--- | :--- |
| **Fundo Primário** | `#0B0C10` | Fundo principal da página (Preto profundo) |
| **Fundo Secundário** | `#1F2833` | Cards, menus e elementos flutuantes (Cinza escuro) |
| **Realce Principal** | `#00FF66` | CTAs, botões, bordas ativas e ícones (Verde Neon Energético) |
| **Realce Secundário** | `#00E5FF` | Elementos selecionados e toggles (Ciano Elétrico) |
| **Texto Primário** | `#FFFFFF` | Títulos e headlines de alta relevância |
| **Texto Secundário** | `#C5C6C7` | Parágrafos e descrições secundárias |

### 3.2. Tipografia
As fontes serão carregadas via Google Fonts para garantir legibilidade e uma estética premium:
*   **Títulos (`<h1>` a `<h6>`)**: **"Syne"** ou **"Montserrat"** em negrito (`700`/`800`), conferindo um aspecto forte, robusto e moderno.
*   **Corpo de Texto (`p`, `span`, `input`)**: **"Inter"** ou **"Plus Jakarta Sans"** (`400`/`500`), otimizadas para excelente legibilidade em telas de qualquer tamanho.

### 3.3. Micro-animações e Transições
*   **Efeito Hover**: Transições suaves (`transition: all 0.3s ease`) nos botões de CTA, expandindo ligeiramente o tamanho e intensificando a sombra neon (`box-shadow`).
*   **Reveal on Scroll**: Elementos das seções deslizam suavemente para cima (`fade-in-up`) conforme o usuário rola a página, utilizando um script leve com `IntersectionObserver`.
*   **Active Pricing**: A troca entre mensal/anual atualiza os preços com animação de contagem numérica ou fade rápido para maior fluidez.

---

## 4. Arquitetura Técnica e Stack Tecnológica

O desenvolvimento prioriza a velocidade de carregamento, responsividade máxima e ausência de dependências inchadas (bloatware).

### 4.1. Stack Tecnológica
1.  **Estrutura**: HTML5 Semântico para máxima acessibilidade e estrutura de dados otimizada.
2.  **Estilização**: Vanilla CSS3, organizando o código com Variáveis Customizadas (`--primary-color`, etc.), CSS Grid para as seções estruturais e Flexbox para componentes de alinhamento.
3.  **Lógica e Interações**: Vanilla JavaScript (ES6) puro para controle do toggle de preços, animações ao rolar a página (Scroll Reveal) e o carrossel de depoimentos.

### 4.2. Estrutura de Arquivos Recomendada
```text
/pasta/
│
├── index.html        # Página principal com tags HTML5 e conteúdo semântico
├── index.css         # Reset, variáveis, design system e estilos das seções
├── index.js          # Lógica do toggle de preços, carrossel e animações de scroll
└── assets/           # Pasta para armazenamento de mídias (otimizadas em WebP)
    ├── logo.svg
    ├── gym-hero.webp
    ├── trainer-1.webp
    └── testimonial-1.webp
```

---

## 5. Práticas de SEO e Requisitos Não-Funcionais

### 5.1. Otimização para Mecanismos de Busca (SEO)
*   **Meta Tags**: Configuração adequada de `<title>`, `<meta name="description">` atraente, tags para mídias sociais (Open Graph para Facebook/Instagram/LinkedIn e Twitter Cards).
*   **Hierarquia de Títulos**: Apenas um `<h1>` na página, com `<h2>` dividindo as seções lógicas e `<h3>` para subitens dos cards de benefícios.
*   **Atributos HTML**: Imagens com atributo `alt` descritivo, links com descrição clara para acessibilidade e leitores de tela.

### 5.2. Acessibilidade (WCAG Compliance)
*   **Contraste de Cores**: Garantir que o texto sobre fundos escuros passe nos testes de contraste AAA.
*   **Navegação**: Elementos focáveis (links e botões) marcados com estados claros (`:focus-visible`) permitindo navegação completa via teclado (Tab).

### 5.3. Performance
*   **Otimização de Imagens**: Compactar todas as imagens em formato moderno WebP com dimensões exatas para evitar retrabalho de renderização do navegador.
*   **Carregamento Assíncrono**: Carregar scripts JS no final do corpo do documento com a tag `defer` para não bloquear a renderização inicial da página.

---

## 6. Plano de Execução e Roadmap de Desenvolvimento

A implementação será conduzida de forma modular em 5 fases sequenciais:

```mermaid
gantt
    title Cronograma de Desenvolvimento - Landing Page Ares
    dateFormat  YYYY-MM-DD
    section Planejamento
    Preparação de Assets & Estrutura      :a1, 2026-06-09, 1d
    section Implementação
    Estrutura HTML5 Semântico             :a2, after a1, 1d
    CSS Styling & Sistema de Cores        :a3, after a2, 2d
    Interações Dinâmicas (JS)             :a4, after a3, 1d
    section Validação e Entrega
    Otimização de Performance e SEO      :a5, after a4, 1d
    Validação e Testes                    :a6, after a5, 1d
```

### Detalhamento das Etapas:

1.  **Fase 1: Preparação de Assets e Setup Inicial**
    *   Coleta e compressão de imagens ambientais de alta qualidade (convertidas para `.webp`).
    *   Criação da estrutura de pastas do projeto no diretório local.
2.  **Fase 2: Estrutura Base HTML**
    *   Escrita do código semântico (`<header>`, `<main>`, `<section>`, `<footer`>) no arquivo `index.html`.
    *   Inclusão de IDs únicos em todos os elementos principais para facilidade de ancoragem e testes.
3.  **Fase 3: Estilização Visual (CSS)**
    *   Definição de variáveis customizadas (paleta de cores dark mode + neon).
    *   Estilização responsiva utilizando `clamp()` para fontes dinâmicas e layouts flexíveis adaptáveis de smartphones a telas ultrawide.
4.  **Fase 4: Funcionalidades JavaScript**
    *   Construção do carrossel nativo de depoimentos.
    *   Programação do switch dinâmico para a tabela de preços.
    *   Integração do efeito Scroll Reveal para animação de surgimento gradual dos cards.
5.  **Fase 5: Otimização, SEO e Testes**
    *   Auditoria via Lighthouse para monitorar SEO, acessibilidade e velocidade.
    *   Testes de compatibilidade cross-browser (Chrome, Firefox, Safari, Edge).
