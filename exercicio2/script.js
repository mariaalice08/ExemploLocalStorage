
let nome = prompt('Digite o seu nome');

if(nome == ""){
    alert('Usuario inválido');
    nome = prompt('Digite o seu nome');
}
localStorage.setItem('nome', nome);

const nomeSalvo = localStorage.getItem('nome');

const textNome = document.getElementById("nomeUsuario");
textNome.innerHTML = `Oiiii ${nomeSalvo}`;

const input = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizar(filtro = "todas") {
  lista.innerHTML = "";

  let tarefasFiltradas = tarefas;

  if (filtro === "pendentes") {
    tarefasFiltradas = tarefas.filter(t => !t.concluida);
  }

  if (filtro === "concluidas") {
    tarefasFiltradas = tarefas.filter(t => t.concluida);
  }

  tarefasFiltradas.forEach((tarefa, index) => {
    const li = document.createElement("li");
    li.textContent = tarefa.texto;

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    li.addEventListener("click", () => {
      tarefa.concluida = !tarefa.concluida;
      salvarTarefas();
      renderizar(filtro);
    });
// botao que remove
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "❌";

    btnRemover.addEventListener("click", (e) => {
      e.stopPropagation();
      tarefas.splice(index, 1);
      salvarTarefas();
      renderizar(filtro);
    });

    li.appendChild(btnRemover);
    lista.appendChild(li);
  });
}

// adiciona a tarefa
btnAdicionar.addEventListener("click", () => {
  const texto = input.value;

  if (texto.trim() === "") return;

  tarefas.push({
    texto: texto,
    concluida: false
  });

  salvarTarefas();
  renderizar();

  input.value = "";
});

const btnTema = document.getElementById("tema");

let tema = localStorage.getItem("tema");

if (tema === "dark") {
  document.body.classList.add("dark");
  btnTema.textContent = "☀️";
} else {
  btnTema.textContent = "🌙";
}

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("tema", "dark");
    btnTema.textContent = "☀️";
  } else {
    localStorage.setItem("tema", "light");
    btnTema.textContent = "🌙";
  }
});

renderizar();