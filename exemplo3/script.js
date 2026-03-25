// Você está criando um gerenciador de tarefas onde os(as) usuários(as) podem adicionar e remover tarefas. No entanto, como o localStorage só aceita strings, precisamos converter os dados antes de salvar e recuperar.

// Crie um script que:

// Tenha um input e um botão para adicionar tarefas.
//Salve as tarefas no localStorage como um array de strings usando JSON.stringify().


const input = document.getElementById('task-input');
const botao = document.getElementById('add-task');
const listaTarefa = document.getElementById('task-list');

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function atualizarLista() {
    listaTarefa.innerHTML = '';
    tarefas.forEach(tarefa => {
        let itemTarefa = document.createElement('li');
        itemTarefa.innerHTML = tarefa;

        listaTarefa.appendChild(itemTarefa);
    })
}

botao.addEventListener('click', () => {
    const tarefa = input.value;
    if(tarefa){
    tarefas.push(tarefa);
    localStorage.setItem('tarefas', JSON.stringify.tarefas)
    atualizarLista();
    }
})
