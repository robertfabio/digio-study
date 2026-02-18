export interface DocTopic {
  id: string;
  title: string;
  category: string;
  content: string;
}

export const JS_DOCS: DocTopic[] = [
  // --- FUNDAMENTOS ---
  {
    id: "variaveis",
    title: "Variáveis & Escopos",
    category: "Fundamentos",
    content: `▸ var
  - Escopo de FUNÇÃO
  - Sofre hoisting (elevação)
  - Pode ser redeclarada

▸ let
  - Escopo de BLOCO { }
  - Não sofre hoisting
  - Não pode ser redeclarada no mesmo escopo

▸ const
  - Escopo de BLOCO { }
  - Referência IMUTÁVEL
  - Objetos/arrays: conteúdo pode mudar

┌──────────────────────────────────────┐
│  var x = 1;   // função              │
│  let y = 2;   // bloco               │
│  const z = 3; // bloco, imutável     │
│                                      │
│  {                                   │
│    var a = 10;  // vaza do bloco     │
│    let b = 20;  // fica no bloco     │
│  }                                   │
│  console.log(a); // 10               │
│  console.log(b); // ReferenceError   │
└──────────────────────────────────────┘

⚠ Sempre prefira const > let > var`
  },
  {
    id: "tipos",
    title: "Tipos de Dados",
    category: "Fundamentos",
    content: `▸ Primitivos (imutáveis)
  string    "texto"  'texto'  \`texto\`
  number    42  3.14  NaN  Infinity
  bigint    9007199254740991n
  boolean   true  false
  undefined (variável declarada sem valor)
  null      (ausência intencional de valor)
  symbol    Symbol("descrição")

▸ Referência
  object    { chave: valor }
  array     [1, 2, 3]
  function  function() {}

▸ typeof
  typeof "abc"       // "string"
  typeof 42          // "number"
  typeof true        // "boolean"
  typeof undefined   // "undefined"
  typeof null        // "object" ← bug histórico!
  typeof []          // "object"
  typeof {}          // "object"
  typeof function(){} // "function"

▸ Verificações corretas
  Array.isArray([])       // true
  valor === null          // null check
  valor instanceof Date   // tipo check`
  },
  {
    id: "json",
    title: "JSON",
    category: "Fundamentos",
    content: `▸ Parse (string → objeto)
  const obj = JSON.parse('{"nome":"Ana"}');

▸ Stringify (objeto → string)
  const str = JSON.stringify(obj);

▸ Stringify formatado
  JSON.stringify(obj, null, 2);

▸ Stringify com replacer
  JSON.stringify(obj, (key, value) => {
    if (key === "senha") return undefined;
    return value;
  });

▸ Parse com reviver
  JSON.parse(str, (key, value) => {
    if (key === "data") return new Date(value);
    return value;
  });

▸ Cópia profunda
  const copia = JSON.parse(JSON.stringify(obj));
  // ⚠ Não copia: functions, undefined, Symbol, Date
  // Alternativa moderna:
  const copia2 = structuredClone(obj);`
  },
  {
    id: "console",
    title: "Console API",
    category: "Fundamentos",
    content: `▸ Logs básicos
  console.log("msg");
  console.info("info");
  console.warn("aviso");
  console.error("erro");

▸ Formatação
  console.table([{a:1}, {a:2}]); // tabela
  console.dir(obj);              // estrutura interativa

▸ Agrupamento
  console.group("Título");
  console.log("detalhe");
  console.groupEnd();

▸ Tempo
  console.time("timer");
  // ... código
  console.timeEnd("timer");

▸ Assert e Trace
  console.assert(x > 0, "x deve ser positivo");
  console.trace(); // mostra stack trace

▸ Limpar
  console.clear();`
  },

  // --- OBJETOS NATIVOS (Standard Built-in Objects) ---
  {
    id: "math",
    title: "Math",
    category: "Libs Nativas",
    content: `▸ Constantes
  Math.PI       // 3.14159...
  Math.E        // 2.718...

▸ Arredondamento
  Math.round(4.6)  // 5 (arredonda)
  Math.ceil(4.1)   // 5 (teto)
  Math.floor(4.9)  // 4 (piso)
  Math.trunc(4.9)  // 4 (remove decimal)

▸ Operações
  Math.abs(-5)     // 5 (absoluto)
  Math.pow(2, 3)   // 8 (potência) ou 2**3
  Math.sqrt(16)    // 4 (raiz quadrada)
  Math.cbrt(27)    // 3 (raiz cúbica)
  Math.max(1, 5, 2) // 5
  Math.min(1, 5, 2) // 1

▸ Random
  Math.random()    // 0.0 a <1.0
  
  // Inteiro aleatório entre min e max (inclusivo)
  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }`
  },
  {
    id: "date",
    title: "Date",
    category: "Libs Nativas",
    content: `▸ Criação
  new Date()               // agora
  new Date(timestamp)      // ms desde 1970
  new Date("2024-12-25")   // string ISO
  new Date(2024, 11, 25)   // ano, mês(0-11), dia

▸ Getters (local)
  d.getFullYear()    // ano (2024)
  d.getMonth()       // mês (0-11) ⚠
  d.getDate()        // dia do mês (1-31)
  d.getDay()         // dia da semana (0-6)
  d.getHours()       // 0-23
  d.getMinutes()     // 0-59
  d.getTime()        // timestamp (ms)

▸ Setters
  d.setFullYear(2025)
  d.setMonth(0)

▸ Formatação (tostring)
  d.toISOString()    // "2024-12-25T..."
  d.toLocaleDateString("pt-BR") // "25/12/2024"
  d.toLocaleTimeString("pt-BR") // "14:30:00"

▸ Operações
  const diff = d2 - d1; // diferença em ms
  const agora = Date.now(); // timestamp atual`
  },
  {
    id: "intl",
    title: "Intl (Internacionalização)",
    category: "Libs Nativas",
    content: `▸ Moeda
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(1234.56); 
  // "R$ 1.234,56"

▸ Números e Decimais
  new Intl.NumberFormat('en-US').format(1234.56);
  // "1,234.56"

▸ Datas
  new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'full',
    timeStyle: 'short'
  }).format(new Date());
  // "terça-feira, 25 de dezembro de 2024 15:30"

▸ Tempo Relativo
  const rtf = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });
  rtf.format(-1, 'day'); // "ontem"
  rtf.format(2, 'day');  // "daqui a 2 dias"
  rtf.format(-5, 'minute'); // "há 5 minutos"

▸ Lista
  new Intl.ListFormat('pt-BR', { style: 'long', type: 'conjunction' })
    .format(['Ana', 'Bia', 'Carol']);
  // "Ana, Bia e Carol"`
  },
  {
    id: "regex",
    title: "RegExp",
    category: "Libs Nativas",
    content: `▸ Criação
  const re = /padrão/flags;
  const re = new RegExp("padrão", "flags");

▸ Flags
  g  global (todas as ocorrências)
  i  case insensitive
  m  multiline

▸ Métodos RegExp
  re.test("string")   // true/false
  re.exec("string")   // retorna detalhes do match

▸ Métodos String com Regex
  str.match(/abc/)    // array de matches
  str.replace(/a/g, "b") // substituir
  str.split(/[,;]/)   // dividir
  str.search(/abc/)   // índice

▸ Sintaxe Básica
  ^ $        Início / Fim da string
  .          Qualquer caractere
  * + ?      0+, 1+, 0 ou 1 vez
  \\d \\D     Dígito / Não-dígito
  \\w \\W     Alfanumérico / Não-alfanumérico
  \\s \\S     Espaço/tab / Não-espaço
  [abc]      A, B ou C
  [^abc]     Tudo exceto A, B ou C
  (abc)      Grupo de captura`
  },

  // --- WEB APIs ---
  {
    id: "timers",
    title: "Timers & Animation",
    category: "Web APIs",
    content: `▸ Timeout (executa uma vez)
  const id = setTimeout(() => {
    console.log("Passou 1s");
  }, 1000);
  
  clearTimeout(id); // cancela

▸ Interval (executa repetidamente)
  const id = setInterval(() => {
    console.log("Tic Tac");
  }, 1000);
  
  clearInterval(id); // cancela

▸ RequestAnimationFrame (animação)
  // Sincronizado com a taxa de atualização da tela
  function loop() {
    // atualizar animação
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);`
  },
  {
    id: "url-api",
    title: "URL API",
    category: "Web APIs",
    content: `▸ Parsear URL
  const url = new URL("https://site.com/pag?q=busca#hash");
  
  url.href      // URL completa
  url.origin    // https://site.com
  url.pathname  // /pag
  url.search    // ?q=busca
  url.hash      // #hash

▸ Query Params (URLSearchParams)
  const params = url.searchParams;
  
  params.get("q")        // "busca"
  params.has("id")       // false
  params.set("page", 2)  // define
  params.append("tag", "js") // adiciona (pode ter repetidos)
  params.delete("q")     // remove
  
  params.toString()      // "page=2&tag=js"
  
  // Iterar
  for (const [key, val] of params) { ... }`
  },
  {
    id: "storage",
    title: "Web Storage",
    category: "Web APIs",
    content: `▸ LocalStorage (persiste após fechar)
  localStorage.setItem("user", "Digio");
  localStorage.getItem("user");
  localStorage.removeItem("user");
  localStorage.clear();

▸ SessionStorage (limpa ao fechar aba)
  sessionStorage.setItem("token", "123");

▸ Armazenar Objetos
  // Storage só aceita strings!
  const dados = { id: 1, ativo: true };
  localStorage.setItem("dados", JSON.stringify(dados));
  
  const recuperado = JSON.parse(localStorage.getItem("dados"));

▸ Evento de Storage
  // Disparado em OUTRAS abas/janelas do mesmo site
  window.addEventListener("storage", (e) => {
    console.log(\`Mudou \${e.key} de \${e.oldValue} para \${e.newValue}\`);
  });`
  },
  {
    id: "fetch-api",
    title: "Fetch API",
    category: "Web APIs",
    content: `▸ GET Simples
  fetch('/api/dados')
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));

▸ Async / Await
  async function carregar() {
    try {
      const res = await fetch('/api/dados');
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
    } catch (err) {
      console.error(err);
    }
  }

▸ POST com JSON
  fetch('/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nome: 'Ana' })
  });

▸ Opções úteis
  mode: 'cors',       // ou 'no-cors', 'same-origin'
  cache: 'no-cache',  // ou 'default', 'reload'
  credentials: 'include' // envia cookies`
  },
  {
    id: "geolocation",
    title: "Geolocation API",
    category: "Web APIs",
    content: `▸ Obter posição atual
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      console.log(\`Lat: \${latitude}, Lon: \${longitude}\`);
    },
    (err) => {
      console.error("Erro:", err.message);
    },
    { enableHighAccuracy: true }
  );

▸ Monitorar posição (Watch)
  const id = navigator.geolocation.watchPosition((pos) => {
    console.log("Movimento:", pos.coords);
  });
  
  navigator.geolocation.clearWatch(id);

⚠ Requer HTTPS
⚠ Requer permissão do usuário`
  },

  // --- ESTRUTURAS ES6+ ---
  {
    id: "es6-map-set",
    title: "Map & Set",
    category: "Estruturas",
    content: `▸ Map (Chave-Valor)
  const mapa = new Map();
  mapa.set("chave", "valor");
  mapa.set(123, "número"); // Chave pode ser qualquer tipo
  
  mapa.get("chave");  // "valor"
  mapa.has(123);      // true
  mapa.size;          // tamanho
  
  // Iterar
  for (const [k, v] of mapa) console.log(k, v);

▸ Set (Valores Únicos)
  const set = new Set([1, 2, 2, 3]); // [1, 2, 3]
  set.add(4);
  set.has(2); // true
  set.delete(1);
  
  // Converter para Array
  const array = [...set];

▸ WeakMap / WeakSet
  // Apenas objetos como chaves
  // Não impede Garbage Collection (bom para cache/metadados)
  // Não são iteráveis`
  },
  {
    id: "es6-promises",
    title: "Promises & Async",
    category: "Estruturas",
    content: `▸ Estados
  Pending → Fulfilled (resolve) ou Rejected (reject)

▸ Criar
  const p = new Promise((resolve, reject) => {
    if (ok) resolve("Sucesso");
    else reject(new Error("Falha"));
  });

▸ Async / Await
  // Syntax sugar para Promises
  async function getUser() {
    const user = await db.find();
    return user; // retorna Promise<User>
  }

▸ Métodos Estáticos
  Promise.all([p1, p2])     // Espera TODOS (falha se um falhar)
  Promise.allSettled([p1])  // Espera TODOS (nunca falha)
  Promise.race([p1, p2])    // Retorna o PRIMEIRO a terminar
  Promise.any([p1, p2])     // Retorna o PRIMEIRO SUCESSO`
  },
  {
    id: "modulos",
    title: "Módulos (ESM)",
    category: "Estruturas",
    content: `▸ Export
  export const PI = 3.14;        // Named export
  export default function() {}   // Default export

▸ Import
  import { PI } from './math.js';
  import func from './app.js';
  import * as App from './app.js';

▸ Dynamic Import
  const modulo = await import('./rota.js');

▸ No Browser
  <script type="module" src="app.js"></script>`
  },

  // --- DOM ---
  {
    id: "dom-select",
    title: "DOM: Seleção e Manipulação",
    category: "DOM",
    content: `▸ Selecionar
  document.getElementById("id")
  document.querySelector(".classe")
  document.querySelectorAll("div > p") // NodeList

▸ Classes
  el.classList.add("ativo")
  el.classList.remove("oculto")
  el.classList.toggle("dark")
  el.classList.contains("ativo")

▸ Conteúdo
  el.textContent = "Texto puro";
  el.innerHTML = "<span>HTML</span>";
  input.value = "Valor";

▸ Atributos
  el.setAttribute("src", "img.png");
  el.getAttribute("data-id");
  el.removeAttribute("disabled");

▸ Estilo
  el.style.backgroundColor = "red";
  el.style.display = "none";`
  },
  {
    id: "dom-events",
    title: "DOM: Eventos",
    category: "DOM",
    content: `▸ Adicionar Listener
  el.addEventListener("click", handleClick);
  
  function handleClick(event) {
    event.preventDefault();  // previne link/submit
    event.stopPropagation(); // para borbulhamento
    console.log(event.target);
  }

▸ Remover Listener
  el.removeEventListener("click", handleClick);

▸ Eventos Comuns
  Mouse: click, dbclick, mouseenter, mouseleave, mousemove
  Teclado: keydown, keyup, keypress (deprecated)
  Form: submit, change, input, focus, blur
  Document: DOMContentLoaded, load, scroll, resize

▸ Event Delegation
  // Colocar evento no pai para pegar filhos dinâmicos
  lista.addEventListener("click", (e) => {
    if (e.target.matches("li.item")) {
      console.log("Item clicado:", e.target);
    }
  });`
  }
];
