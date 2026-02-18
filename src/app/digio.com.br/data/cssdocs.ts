export interface DocTopic {
    id: string;
    title: string;
    category: string;
    content: string;
}

export const CSS_DOCS: DocTopic[] = [
    // --- SELETORES ---
    {
        id: "css-selectors",
        title: "Seletores Básicos",
        category: "Seletores",
        content: `▸ Elemento
  p { color: red; }      /* Todos <p> */
  div { ... }            /* Todos <div> */

▸ Classe (.class)
  .botao { ... }         /* Todo class="botao" */
  .azul.grande { ... }   /* Ambos "azul" E "grande" */

▸ ID (#id)
  #header { ... }        /* Único id="header" */

▸ Universal (*)
  * { box-sizing: border-box; }

▸ Atributo
  [type="text"] { ... }  /* Input text */
  [href^="https"] { ... } /* Começa com https */
  [src$=".png"] { ... }   /* Termina com .png */

▸ Agrupamento
  h1, h2, h3 { color: #333; }`
    },
    {
        id: "css-combinators",
        title: "Combinadores",
        category: "Seletores",
        content: `▸ Descendente (espaço)
  div p { ... }          /* p dentro de div (qualquer nível) */

▸ Filho direto (>)
  ul > li { ... }        /* li filho direto de ul */

▸ Irmão adjacente (+)
  h1 + p { ... }         /* p logo após h1 */

▸ Irmão geral (~)
  h1 ~ p { ... }         /* todos p após h1 (mesmo pai) */`
    },
    {
        id: "css-pseudo-classes",
        title: "Pseudo-Classes",
        category: "Seletores",
        content: `▸ Estado
  :hover        /* mouse over */
  :active       /* clicado */
  :focus        /* focado */
  :visited      /* link visitado */
  :checked      /* checkbox marcado */
  :disabled     /* desabilitado */

▸ Estrutura
  :first-child       /* primeiro filho */
  :last-child        /* último filho */
  :nth-child(2)      /* segundo filho */
  :nth-child(odd)    /* ímpares */
  :nth-child(even)   /* pares */
  :not(.classe)      /* negação */

▸ Conteúdo
  :empty             /* sem filhos */
  :has(img)          /* se tiver img dentro (pai) */`
    },
    {
        id: "css-pseudo-elements",
        title: "Pseudo-Elementos",
        category: "Seletores",
        content: `▸ Conteúdo (::before/::after)
  p::before {
    content: "★ ";
    color: gold;
  }
  
  .quote::after {
    content: "”";
    font-size: 2em;
  }

▸ Texto
  ::first-letter     /* Primeira letra */
  ::first-line       /* Primeira linha */
  ::selection        /* Texto selecionado pelo usuário */
  ::placeholder      /* Texto placeholder de input */

⚠ Requer content: "" (para before/after)`
    },

    // --- LAYOUT ---
    {
        id: "css-box-model",
        title: "Box Model & Display",
        category: "Layout",
        content: `▸ Box Model
  width + padding + border + margin
  
  box-sizing: content-box (padrão, soma padding)
  box-sizing: border-box  (recomendado, inclui padding no width)

▸ Display
  block           /* quebra linha, ocupa 100% */
  inline          /* segue texto, ignora w/h/margin-y */
  inline-block    /* segue texto, respeita w/h */
  none            /* remove da renderização */
  flex            /* flex container */
  grid            /* grid container */

▸ Visibilidade
  visibility: hidden  /* ocupa espaço, invisível */
  opacity: 0          /* ocupa espaço, invisível/interativo */
  display: none       /* remove do layout */`
    },
    {
        id: "css-flexbox",
        title: "Flexbox",
        category: "Layout",
        content: `▸ Container (display: flex)
  flex-direction: row | column | row-reverse
  flex-wrap: nowrap | wrap
  justify-content: flex-start | center | space-between | space-around
  align-items: stretch | flex-start | center | baseline

▸ Item
  flex-grow: 1    /* crescer para ocupar espaço */
  flex-shrink: 0  /* encolher se faltar espaço */
  flex-basis: auto /* tamanho base */
  align-self: center /* sobrescreve align-items */
  order: 1        /* altera ordem visual */
  
▸ Centralizar Tudo
  .center {
    display: flex;
    justify-content: center;
    align-items: center;
  }`
    },
    {
        id: "css-grid",
        title: "Grid Layout",
        category: "Layout",
        content: `▸ Container (display: grid)
  grid-template-columns: 100px 1fr 2fr;
  grid-template-rows: auto 1fr auto;
  gap: 20px;
  
  /* Repetição */
  grid-template-columns: repeat(3, 1fr);
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

▸ Áreas Nomeadas
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";

▸ Item
  grid-column: 1 / 3;  /* span 2 colunas */
  grid-row: 1 / -1;    /* span total row */
  grid-area: header;`
    },
    {
        id: "css-position",
        title: "Posicionamento",
        category: "Layout",
        content: `▸ static (padrão)
  Fluxo normal. Ignora top/left/z-index.

▸ relative
  Relativo a si mesmo no fluxo normal.
  top: 10px; move 10px para baixo sem afetar outros.
  Cria contexto para filhos absolute.

▸ absolute
  Remove do fluxo.
  Posicionado relativo ao ancestral não-static mais próximo.

▸ fixed
  Remove do fluxo.
  Relativo à viewport (tela). Não rola com a página.

▸ sticky
  Híbrido relative/fixed.
  Cola na tela ao rolar (requer top: 0).

▸ z-index
  Empilhamento. Requer position !== static.
  Valores maiores ficam por cima.`
    },

    // --- ESTILIZAÇÃO ---
    {
        id: "css-typography",
        title: "Tipografia",
        category: "Estilo",
        content: `▸ Fonte
  font-family: "Inter", sans-serif;
  font-size: 16px | 1.2rem | 1em;
  font-weight: 400 (normal) | 700 (bold);
  font-style: italic;

▸ Linha e Espaço
  line-height: 1.5;      /* altura linha relativa */
  letter-spacing: 0.5px; /* entrelinha */
  word-spacing: 2px;     /* entre palavras */

▸ Texto
  text-align: left | center | right | justify;
  text-decoration: none | underline | line-through;
  text-transform: uppercase | lowercase | capitalize;
  
▸ Sombra
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);

▸ Web Fonts (@font-face)
  @import url('...');`
    },
    {
        id: "css-colors",
        title: "Cores & Backgrounds",
        category: "Estilo",
        content: `▸ Definição
  color: red;                   /* Nome */
  color: #ff0000;               /* Hex */
  color: rgb(255, 0, 0);        /* RGB */
  color: rgba(255, 0, 0, 0.5);  /* RGB + Alpha */
  color: hsl(0, 100%, 50%);     /* Hue Saturation Lightness */
  
▸ Background
  background-color: #333;
  background-image: url("img.png");
  background-size: cover | contain;
  background-position: center;
  background-repeat: no-repeat;
  
▸ Gradiente
  background: linear-gradient(to right, red, blue);
  background: radial-gradient(circle, white, black);`
    },
    {
        id: "css-animations",
        title: "Animações & Transições",
        category: "Animação",
        content: `▸ Transition (suave)
  /* Propriedade | Duração | Timing | Delay */
  transition: all 0.3s ease-in-out;
  transition: color 200ms linear;

▸ Transform
  transform: translateX(50px);
  transform: scale(1.2);
  transform: rotate(45deg);
  transform: skewX(10deg);
  /* Múltiplos */
  transform: translate(-50%, -50%) scale(1);

▸ Animation (@keyframes)
  @keyframes slideIn {
    from { transform: translateX(-100%); opacity: 0; }
    to   { transform: translateX(0); opacity: 1; }
  }
  
  .box {
    animation-name: slideIn;
    animation-duration: 0.5s;
    animation-fill-mode: forwards; /* mantém estado final */
    animation-iteration-count: infinite;
  }`
    },

    // --- RESPONSIVIDADE ---
    {
        id: "css-media-queries",
        title: "Media Queries",
        category: "Responsivo",
        content: `▸ Mobile First (min-width)
  /* Estilo base móvel */
  .container { width: 100%; }
  
  /* Telas >= 768px (Tablet) */
  @media (min-width: 768px) {
    .container { width: 750px; }
  }
  
  /* Telas >= 1024px (Desktop) */
  @media (min-width: 1024px) {
    .container { width: 960px; }
  }

▸ Prefers Color Scheme
  @media (prefers-color-scheme: dark) {
    body { background: #111; color: #eee; }
  }

▸ Orientation
  @media (orientation: landscape) { ... }

▸ Print
  @media print { ... }`
    },
    {
        id: "css-variables",
        title: "Variáveis CSS",
        category: "Moderno",
        content: `▸ Definição Global
  :root {
    --primary-color: #3498db;
    --spacing-md: 16px;
    --shadow: 0 4px 6px rgba(0,0,0,0.1);
  }

▸ Uso
  .btn {
    background-color: var(--primary-color);
    padding: var(--spacing-md);
  }

▸ Fallback
  color: var(--text-color, black); /* usa black se não existir */

▸ Escopo de Componente
  .card {
    --card-bg: white; /* variável local */
    background: var(--card-bg);
  }

▸ Manipulação via JS
  element.style.setProperty('--primary-color', 'red');`
    }
];
