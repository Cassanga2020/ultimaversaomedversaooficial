// Perguntas fixas (modo 1)
const fixedQuestions = [
        { category: "Geral", question: "Mudança de um funcionário de um órgão, organismo ou serviço para outro, para o exercício da mesma função ou função diferente, dentro do mesmo departamento ministerial ou para serviço de outro departamento ministerial, órgaos, organismo ou serviço diferente", options: ["Transferência", "Mobilidade", "Quadro de Pessoal", "Permuta"], answer: 1 },
        { category: "Geral", question: "A lei de Bases da função pública é:", options: ["Lei nº 27/22 de 22 de Agosto", "Lei nº 24/22 de 22 de Agosto", "Lei nº 25/22 de 22 de Agosto", "Lei nº 26/22 de 22 de Agosto"], answer: 3 },
        {category: "Geral", question: "Conjunto de postos de trabalho, inseridos num determinado ôrgão, orgaismo ou serviço com objectivo idêntico ou semelhante no que dis respeito às suas principais actividades e responsabilidades, que exigem dos seus titulares um determinado perfil mínimo de qualificação, experiência e outros requisitos.", options: ["Carreira", "Função pública", "Função", "Carreira"], answer: 2 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 },
        { category: "Geral", question: "", options: ["", "", "", ""], answer: 3 }
];
        let allQuestions = [], current = 0, score = 0;
// Elementos
        const catSel = document.getElementById("category-select");
        const btnFixed = document.getElementById("start-fixed");
        const btnJSON = document.getElementById("start-json");
        const quizC = document.getElementById("quiz-container");
        const resC = document.getElementById("result-container");
        const qTxt = document.getElementById("question-text");
        const opts = document.getElementById("options");
        const qNum = document.getElementById("question-number");
        const nextBtn = document.getElementById("next-button");
        const prvBtn = document.getElementById("prevBtn");
// Carrega categorias de JSON
        fetch("data/questions.json")
        .then(r => r.json())
        .then(data => {
        data.categories.forEach(c =>
                catSel.innerHTML += `<option value="${c}">${c}</option>`
                );
        });
// Inicia com perguntas fixas
        btnFixed.onclick = () => {
allQuestions = fixedQuestions;
        startQuiz();
};
// Inicia com JSON + categoria
        btnJSON.onclick = () => {
const cat = catSel.value;
        if (!cat) return alert("Selecione uma categoria.");
        fetch("data/questions.json")
        .then(r => r.json())
        .then(data => {
        allQuestions = data.questions.filter(q => q.category === cat);
                if (allQuestions.length === 0) {
        alert("Sem perguntas nessa categoria.");
                return;
        }
        startQuiz();
        });
};
        function startQuiz() {
        current = 0; score = 0;
                document.getElementById("category-selection").classList.add("hidden");
                resC.classList.add("hidden");
                quizC.classList.remove("hidden");
                showQuestion();
        }

function showQuestion() {
const q = allQuestions[current];
        qNum.innerText = `Questão ${current + 1} de ${allQuestions.length}`;
        qTxt.innerText = q.question;
        opts.innerHTML = "";
        q.options.forEach((opt, i) => {
        opts.innerHTML += `<label class="option">
      <input type="radio" name="opt" value="${i}"> ${opt}
    </label>`;
        });
}
nextBtn.onclick = () => {
const sel = document.querySelector('input[name="opt"]:checked');
        if (!sel) return alert("Selecione uma resposta.");
        if (parseInt(sel.value) === allQuestions[current].answer) score++;
        current++;
        if (current < allQuestions.length) showQuestion();
        else showResult();
};
        prvBtn.onclick = () => {
console.log("Botão assionado");
        if (current > 0){
current--;
        showQuestion();
        }
}
function  ocultarBotao(){
const q = allQuestions[current];
        // Atualiza texto da pergunta e opções (uma vez que já está a ser executada)
        questionNumber.innerText = `Pergunta ${cureent + 1}`;
        qustionText.innerText = q.question;
        //Mostrar ou Ocultar o Botão Anterior
        if (current === 0){
prvBtn.sty.display = "none";
} else{
prvBtn.style.display = "inline-block";
}
}

function showResult() {
quizC.classList.add("hidden");
        resC.classList.remove("hidden");
        resC.innerHTML = `<h2>Resultado!</h2>
    <p>Sua pontuação: ${score} de ${allQuestions.length}</p>
    <button onclick="window.location.reload()">Refazer</button>`;
}
//Função que permite que a resposta selecionada seja comentada
function  checkAnswer(button, isCorrect) {
  const feedback = document.getElementById("feedback");
  
  // Desabilita todos os botões da mesma pergunta
//  const buttons = button.parentElement.querySelectorAll("button");
//  buttons.forEach(btn => btn.disabled = true);

  if (isCorrect) {
    feedback.innerHTML = '✅ Correto!. Resposta Certa.';
    feedback.style.color = "green";
  } else {
    feedback.textContent = "❌ Errado. A resposta correta Errada.";
    feedback.style.color = "red";
  }
}



