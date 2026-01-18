let perguntas = [];
let categoriaSelecionada = "";
let nivelSelecionado = "";
let indice = 0;
let respostaSelecionada = null;
let pontuacao = 0;

const app = document.getElementById("app");

// Carrega as perguntas do JSON
fetch("perguntas.json")
  .then(response => response.json())
  .then(data => {
    perguntas = data;
    renderCategorias();
  })
  .catch(error => {
    app.innerHTML = `<p class="text-red-500">Erro ao carregar perguntas: ${error.message}</p>`;
  });

function renderCategorias() {
  const categorias = [...new Set(perguntas.map(q => q.categoria))];
  app.innerHTML = `
    <h1 class="text-3xl font-bold mb-4">Plataforma de Estudos</h1>
    <h2 class="text-xl mb-2">Escolha a Categoria</h2>
    <div class="grid grid-cols-2 gap-2">
      ${categorias.map(cat => `
        <button class="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition" onclick="selecionarCategoria('${cat}')">${cat}</button>
      `).join("")}
    </div>
  `;
}

function selecionarCategoria(cat) {
  categoriaSelecionada = cat;
  renderNiveis();
}

function renderNiveis() {
  app.innerHTML = `
    <h2 class="text-xl font-semibold mb-2">Escolha o Nível</h2>
    <div class="flex gap-3">
      ${["Iniciante", "Intermediário", "Avançado"].map(nivel => `
        <button class="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition" onclick="iniciarQuiz('${nivel}')">${nivel}</button>
      `).join("")}
    </div>
  `;
}

function iniciarQuiz(nivel) {
  nivelSelecionado = nivel;
  indice = 0;
  pontuacao = 0;
  respostaSelecionada = null;
  renderPergunta();
}

function renderPergunta() {
  const filtradas = perguntas.filter(q =>
    q.categoria === categoriaSelecionada &&
    q.nivel === nivelSelecionado
  );

  const pergunta = filtradas[indice];

  if (!pergunta) {
    app.innerHTML = `
      <h2 class="text-2xl font-bold">Fim das perguntas!</h2>
      <p class="text-lg mb-4">Pontuação final: <strong>${pontuacao}</strong></p>
      <button class="mt-4 bg-gray-700 text-white py-2 px-4 rounded hover:bg-gray-800" onclick="renderCategorias()">Voltar ao Início</button>
    `;
    return;
  }

  app.innerHTML = `
    <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-md">
      <h3 class="text-lg font-semibold mb-4">${pergunta.pergunta}</h3>
      <div class="space-y-2">
        ${pergunta.opcoes.map((opcao, i) => `
          <button class="w-full text-left border p-3 rounded
            ${respostaSelecionada !== null 
              ? (i === pergunta.resposta_correta 
                  ? 'bg-green-300 dark:bg-green-700' 
                  : i === respostaSelecionada 
                    ? 'bg-red-300 dark:bg-red-700' 
                    : '') 
              : 'hover:bg-gray-100 dark:hover:bg-gray-700'}"
            ${respostaSelecionada !== null ? 'disabled' : ''}
            onclick="selecionarResposta(${i})">
            ${opcao}
          </button>
        `).join("")}
      </div>
      ${respostaSelecionada !== null ? `
        <button class="mt-6 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition" onclick="proximaPergunta()">Próxima Pergunta</button>
      ` : ""}
    </div>
  `;
}

function selecionarResposta(i) {
  const perguntaAtual = perguntas.filter(q =>
    q.categoria === categoriaSelecionada &&
    q.nivel === nivelSelecionado
  )[indice];

  respostaSelecionada = i;

  if (i === perguntaAtual.resposta_correta) {
    pontuacao++;
  }

  renderPergunta();
}

function proximaPergunta() {
  respostaSelecionada = null;
  indice++;
  renderPergunta();
}

// Alternância de modo escuro com localStorage
function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
}

(function () {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
  }
})();

