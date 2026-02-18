export interface Snippet {
    id: string;
    name: string;
    category: string;
    description: string;
    code: string;
}

export const SNIPPETS: Snippet[] = [
    {
        id: "variaveis",
        name: "var / let / const",
        category: "Básico",
        description: "Declaração de variáveis e escopos",
        code: `// var - escopo de função, sofre hoisting
var nome = "Digio";

// let - escopo de bloco, sem hoisting
let idade = 25;

// const - escopo de bloco, referência imutável
const PI = 3.14159;

// Hoisting com var
console.log(x); // undefined
var x = 10;

// Bloco com let
{
  let y = 20;
  console.log("Dentro do bloco:", y);
}
// console.log(y); // ReferenceError

// const com objetos (referência imutável, conteúdo mutável)
const pessoa = { nome: "Ana" };
pessoa.nome = "Carlos"; // OK!
console.log(pessoa);
// pessoa = {}; // TypeError!
`
    },
    {
        id: "template-literals",
        name: "Template Literals",
        category: "Básico",
        description: "Strings com interpolação e multi-linha",
        code: `const nome = "Digio";
const idade = 25;

// Interpolação
const msg = \`Olá, meu nome é \${nome} e tenho \${idade} anos.\`;
console.log(msg);

// Expressões dentro de template literals
console.log(\`2 + 2 = \${2 + 2}\`);
console.log(\`Maiúsculo: \${nome.toUpperCase()}\`);

// Multi-linha
const html = \`
  <div>
    <h1>\${nome}</h1>
    <p>Idade: \${idade}</p>
  </div>
\`;
console.log(html);

// Tagged template literals
function destaque(strings, ...valores) {
  return strings.reduce((resultado, str, i) => {
    return resultado + str + (valores[i] ? \`**\${valores[i]}**\` : "");
  }, "");
}

const resultado = destaque\`Nome: \${nome}, Idade: \${idade}\`;
console.log(resultado);
`
    },
    {
        id: "arrow-functions",
        name: "Arrow Functions",
        category: "Funções",
        description: "Sintaxe curta para funções",
        code: `// Função tradicional
function somar(a, b) {
  return a + b;
}

// Arrow function
const somarArrow = (a, b) => a + b;

// Com corpo
const calcular = (a, b) => {
  const soma = a + b;
  const produto = a * b;
  return { soma, produto };
};

// Um parâmetro (parênteses opcionais)
const dobrar = n => n * 2;

// Sem parâmetros
const agora = () => new Date().toLocaleString();

console.log("Soma:", somarArrow(3, 5));
console.log("Cálculo:", calcular(4, 6));
console.log("Dobro:", dobrar(7));
console.log("Agora:", agora());

// Arrow functions e 'this'
const obj = {
  nome: "Digio",
  // Arrow captura o 'this' do contexto externo
  saudar: function() {
    const inner = () => console.log(\`Olá, \${this.nome}\`);
    inner();
  }
};
obj.saudar();
`
    },
    {
        id: "array-methods",
        name: "Array Methods",
        category: "Arrays",
        description: "map, filter, reduce, find, some, every",
        code: `const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map - transforma cada elemento
const dobros = numeros.map(n => n * 2);
console.log("map:", dobros);

// filter - filtra elementos
const pares = numeros.filter(n => n % 2 === 0);
console.log("filter:", pares);

// reduce - acumula em um valor
const soma = numeros.reduce((acc, n) => acc + n, 0);
console.log("reduce:", soma);

// find - encontra o primeiro que satisfaz
const maior5 = numeros.find(n => n > 5);
console.log("find:", maior5);

// some - algum satisfaz?
const temPar = numeros.some(n => n % 2 === 0);
console.log("some:", temPar);

// every - todos satisfazem?
const todosPositivos = numeros.every(n => n > 0);
console.log("every:", todosPositivos);

// Encadeamento
const resultado = numeros
  .filter(n => n % 2 === 0)
  .map(n => n * 3)
  .reduce((acc, n) => acc + n, 0);
console.log("Encadeado:", resultado);

// forEach - apenas itera (sem retorno)
numeros.forEach((n, i) => {
  if (i < 3) console.log(\`forEach[\${i}]: \${n}\`);
});
`
    },
    {
        id: "destructuring",
        name: "Destructuring",
        category: "ES6+",
        description: "Desestruturação de objetos e arrays",
        code: `// Destructuring de Objeto
const pessoa = { nome: "Ana", idade: 28, cidade: "SP" };
const { nome, idade, cidade } = pessoa;
console.log(nome, idade, cidade);

// Com renomeação
const { nome: firstName, idade: age } = pessoa;
console.log(firstName, age);

// Com valor padrão
const { profissao = "Não informada" } = pessoa;
console.log("Profissão:", profissao);

// Destructuring de Array
const cores = ["vermelho", "verde", "azul"];
const [primeira, segunda, terceira] = cores;
console.log(primeira, segunda, terceira);

// Pular elementos
const [, , ultima] = cores;
console.log("Última:", ultima);

// Rest em destructuring
const { nome: n, ...resto } = pessoa;
console.log("Nome:", n, "Resto:", resto);

const [head, ...tail] = [1, 2, 3, 4, 5];
console.log("Head:", head, "Tail:", tail);

// Em parâmetros de função
function saudar({ nome, idade }) {
  console.log(\`Olá \${nome}, você tem \${idade} anos\`);
}
saudar(pessoa);

// Nested destructuring
const empresa = { dados: { nome: "Digio", fundacao: 2020 } };
const { dados: { nome: nomeEmpresa } } = empresa;
console.log("Empresa:", nomeEmpresa);
`
    },
    {
        id: "spread-rest",
        name: "Spread & Rest",
        category: "ES6+",
        description: "Operadores spread e rest",
        code: `// SPREAD - "espalha" elementos

// Em arrays
const a = [1, 2, 3];
const b = [4, 5, 6];
const c = [...a, ...b];
console.log("Concat:", c);

// Copiar array
const copia = [...a];
copia.push(99);
console.log("Original:", a, "Cópia:", copia);

// Em objetos
const base = { cor: "azul", tamanho: "M" };
const produto = { ...base, preco: 29.90, cor: "vermelho" };
console.log("Produto:", produto);

// Em chamadas de função
const nums = [5, 3, 8, 1, 9];
console.log("Máximo:", Math.max(...nums));

// REST - "coleta" argumentos

// Em funções
function somar(...numeros) {
  return numeros.reduce((acc, n) => acc + n, 0);
}
console.log("Soma:", somar(1, 2, 3, 4, 5));

// Combinando parâmetros normais e rest
function log(primeiro, ...outros) {
  console.log("Primeiro:", primeiro);
  console.log("Outros:", outros);
}
log("a", "b", "c", "d");
`
    },
    {
        id: "promises",
        name: "Promises",
        category: "Async",
        description: "Criação e uso de Promises",
        code: `// Criando uma Promise
function buscarDados(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, nome: "Usuário " + id });
      } else {
        reject(new Error("ID inválido"));
      }
    }, 1000);
  });
}

// Usando .then / .catch
buscarDados(1)
  .then(dados => {
    console.log("Sucesso:", dados);
    return buscarDados(2);
  })
  .then(dados => console.log("Segundo:", dados))
  .catch(erro => console.error("Erro:", erro.message))
  .finally(() => console.log("Finalizado!"));

// Promise.all - todas em paralelo
Promise.all([
  buscarDados(1),
  buscarDados(2),
  buscarDados(3)
]).then(resultados => {
  console.log("Todos:", resultados);
});

// Promise.race - primeira a resolver
Promise.race([
  buscarDados(1),
  buscarDados(2)
]).then(primeiro => {
  console.log("Primeiro a resolver:", primeiro);
});
`
    },
    {
        id: "async-await",
        name: "Async / Await",
        category: "Async",
        description: "Sintaxe moderna para código assíncrono",
        code: `// Função assíncrona simula uma API
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function buscarUsuario(id) {
  await delay(500);
  return { id, nome: "User" + id, email: "user" + id + "@digio.com" };
}

// Usando async/await
async function main() {
  try {
    console.log("Buscando...");
    const usuario = await buscarUsuario(1);
    console.log("Usuário:", usuario);

    // Sequencial
    const u1 = await buscarUsuario(1);
    const u2 = await buscarUsuario(2);
    console.log("Sequencial:", u1.nome, u2.nome);

    // Paralelo com Promise.all
    const [a, b, c] = await Promise.all([
      buscarUsuario(3),
      buscarUsuario(4),
      buscarUsuario(5)
    ]);
    console.log("Paralelo:", a.nome, b.nome, c.nome);

  } catch (erro) {
    console.error("Erro:", erro.message);
  } finally {
    console.log("Concluído!");
  }
}

main();
`
    },
    {
        id: "classes",
        name: "Classes",
        category: "OOP",
        description: "Classes, herança e encapsulamento",
        code: `class Animal {
  #som; // campo privado

  constructor(nome, som) {
    this.nome = nome;
    this.#som = som;
  }

  falar() {
    console.log(\`\${this.nome} faz \${this.#som}\`);
  }

  // Getter
  get info() {
    return \`\${this.nome} (\${this.constructor.name})\`;
  }

  // Método estático
  static criar(nome, som) {
    return new Animal(nome, som);
  }
}

// Herança
class Cachorro extends Animal {
  constructor(nome, raca) {
    super(nome, "Au au!");
    this.raca = raca;
  }

  // Sobrescrita
  falar() {
    super.falar();
    console.log(\`(Raça: \${this.raca})\`);
  }
}

const rex = new Cachorro("Rex", "Labrador");
rex.falar();
console.log(rex.info);

const gato = Animal.criar("Miau", "Miau!");
gato.falar();

console.log(rex instanceof Cachorro); // true
console.log(rex instanceof Animal);   // true
`
    },
    {
        id: "closures",
        name: "Closures",
        category: "Funções",
        description: "Funções que capturam variáveis do escopo externo",
        code: `// Closure básica
function criarContador() {
  let count = 0;
  return {
    incrementar: () => ++count,
    decrementar: () => --count,
    valor: () => count
  };
}

const contador = criarContador();
console.log(contador.incrementar()); // 1
console.log(contador.incrementar()); // 2
console.log(contador.decrementar()); // 1
console.log(contador.valor());       // 1

// Closure em loop (armadilha clássica)
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 100); // 3, 3, 3
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 200); // 0, 1, 2
}

// Factory function com closure
function criarSaudacao(prefixo) {
  return function(nome) {
    return \`\${prefixo}, \${nome}!\`;
  };
}

const ola = criarSaudacao("Olá");
const bomDia = criarSaudacao("Bom dia");
console.log(ola("Ana"));
console.log(bomDia("Carlos"));

// Memoização com closure
function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache[key] === undefined) {
      cache[key] = fn(...args);
      console.log("Calculando:", key);
    } else {
      console.log("Cache hit:", key);
    }
    return cache[key];
  };
}

const fatorial = memoize(function f(n) {
  return n <= 1 ? 1 : n * f(n - 1);
});

console.log(fatorial(5));
console.log(fatorial(5)); // cache hit
`
    },
    {
        id: "dom",
        name: "DOM Manipulation",
        category: "DOM",
        description: "Manipulação do Document Object Model",
        code: `// Selecionar elementos
const app = document.getElementById("app");

// Criar elementos
const titulo = document.createElement("h1");
titulo.textContent = "DOM Manipulation";
titulo.style.cssText = "color: white; font-family: sans-serif;";
app.appendChild(titulo);

// Criar lista dinâmica
const items = ["JavaScript", "HTML", "CSS", "React", "Node.js"];
const lista = document.createElement("ul");
lista.style.cssText = "color: #ccc; font-family: sans-serif;";

items.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  li.style.cssText = "padding: 4px 0; cursor: pointer;";
  li.addEventListener("click", () => {
    li.style.color = li.style.color === "white" ? "#ccc" : "white";
    li.style.fontWeight = li.style.fontWeight === "bold" ? "normal" : "bold";
  });
  lista.appendChild(li);
});

app.appendChild(lista);

// Input dinâmico
const input = document.createElement("input");
input.placeholder = "Digite algo...";
input.style.cssText = "padding: 8px; margin-top: 12px; background: #333; color: white; border: 1px solid #555; border-radius: 4px; outline: none;";
const output = document.createElement("p");
output.style.cssText = "color: #888; font-family: sans-serif;";

input.addEventListener("input", (e) => {
  output.textContent = "Você digitou: " + e.target.value;
});

app.appendChild(input);
app.appendChild(output);
`
    },
    {
        id: "fetch-api",
        name: "Fetch API",
        category: "Async",
        description: "Requisições HTTP com fetch",
        code: `// GET request
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("HTTP " + response.status);

    const users = await response.json();
    console.log("Usuários:", users.slice(0, 3).map(u => u.name));
  } catch (error) {
    console.error("Erro GET:", error.message);
  }
}

// POST request
async function createPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Digio Study",
        body: "Aprendendo Fetch API",
        userId: 1
      })
    });

    const data = await response.json();
    console.log("Criado:", data);
  } catch (error) {
    console.error("Erro POST:", error.message);
  }
}

// Executar
getUsers();
createPost();
`
    },
    {
        id: "error-handling",
        name: "Error Handling",
        category: "Básico",
        description: "try/catch, erros customizados",
        code: `// try / catch / finally
try {
  const data = JSON.parse('{"nome": "Digio"}');
  console.log("Parsed:", data);

  const bad = JSON.parse("isso não é JSON");
} catch (error) {
  console.error("Tipo:", error.constructor.name);
  console.error("Mensagem:", error.message);
} finally {
  console.log("Sempre executa");
}

// Erro customizado
class ValidationError extends Error {
  constructor(campo, mensagem) {
    super(mensagem);
    this.name = "ValidationError";
    this.campo = campo;
  }
}

function validarIdade(idade) {
  if (typeof idade !== "number") {
    throw new TypeError("Idade deve ser um número");
  }
  if (idade < 0 || idade > 150) {
    throw new ValidationError("idade", "Idade deve ser entre 0 e 150");
  }
  return true;
}

// Testando
try {
  validarIdade(25);
  console.log("25: válido");

  validarIdade(-5);
} catch (e) {
  if (e instanceof ValidationError) {
    console.error(\`Validação [\${e.campo}]: \${e.message}\`);
  } else if (e instanceof TypeError) {
    console.error("Tipo inválido:", e.message);
  } else {
    throw e; // re-throw erros desconhecidos
  }
}
`
    },
    {
        id: "map-set",
        name: "Map & Set",
        category: "ES6+",
        description: "Estruturas de dados Map e Set",
        code: `// MAP - chave/valor (qualquer tipo de chave)
const mapa = new Map();
mapa.set("nome", "Digio");
mapa.set(42, "resposta");
mapa.set(true, "sim");

console.log("Map size:", mapa.size);
console.log("Get nome:", mapa.get("nome"));
console.log("Has 42:", mapa.has(42));

// Iterar Map
for (const [chave, valor] of mapa) {
  console.log(\`  \${chave} => \${valor}\`);
}

// Map de objeto como chave
const obj = { id: 1 };
const metadados = new Map();
metadados.set(obj, { criado: new Date() });
console.log("Meta:", metadados.get(obj));

// SET - valores únicos
const numeros = new Set([1, 2, 3, 3, 4, 4, 5]);
console.log("\\nSet:", [...numeros]); // [1,2,3,4,5]

numeros.add(6);
numeros.delete(1);
console.log("Has 3:", numeros.has(3));
console.log("Size:", numeros.size);

// Remover duplicatas de array
const arr = [1, 1, 2, 3, 3, 4];
const unicos = [...new Set(arr)];
console.log("Únicos:", unicos);

// Operações de conjunto
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);

const uniao = new Set([...a, ...b]);
const intersecao = new Set([...a].filter(x => b.has(x)));
const diferenca = new Set([...a].filter(x => !b.has(x)));

console.log("União:", [...uniao]);
console.log("Interseção:", [...intersecao]);
console.log("Diferença:", [...diferenca]);
`
    },
    {
        id: "localstorage",
        name: "LocalStorage",
        category: "DOM",
        description: "Armazenamento local no navegador",
        code: `// Salvar dados
localStorage.setItem("nome", "Digio");
localStorage.setItem("config", JSON.stringify({
  tema: "escuro",
  idioma: "pt-BR",
  fontSize: 14
}));

// Ler dados
const nome = localStorage.getItem("nome");
console.log("Nome:", nome);

const config = JSON.parse(localStorage.getItem("config"));
console.log("Config:", config);

// Verificar se existe
if (localStorage.getItem("contador") === null) {
  localStorage.setItem("contador", "0");
}

// Incrementar contador de visitas
let visitas = parseInt(localStorage.getItem("contador")) + 1;
localStorage.setItem("contador", visitas.toString());
console.log("Visitas:", visitas);

// Listar todas as chaves
console.log("\\nTodas as chaves:");
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  console.log(\`  \${key}: \${localStorage.getItem(key)}\`);
}

// Remover item específico
// localStorage.removeItem("nome");

// Limpar tudo
// localStorage.clear();
`
    }
];
