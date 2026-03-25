const input = document.getElementById("color-input");
const botao = document.getElementById("add-color");
const listaCores = document.getElementById("color-list");

let cores = JSON.parse(localStorage.getItem("cores")) || [];

const removerCor = (index) => {
  cores.splice(index, 1);
  localStorage.removeItem("cores");
  localStorage.setItem("cores", JSON.stringify(cores));
  atualizarLista();
};

function atualizarLista() {
  listaCores.innerHTML = "";
  cores.forEach((cor, index) => {
    let itemCor = document.createElement("li");
    itemCor.innerHTML = cor;

    const btnRemover = document.createElement("button");
    btnRemover.classList.add("remove");
    btnRemover.innerHTML = "Remover";
    btnRemover.addEventListener("click", () => removerCor(index));
    itemCor.appendChild(btnRemover);
    listaCores.appendChild(itemCor);
  });
}

botao.addEventListener("click", () => {
  const cor = input.value;
  if (cor) {
    cores.push(cor);
    localStorage.setItem("cores", JSON.stringify(cores));
    input.value = "";
    atualizarLista();
  }
});

atualizarLista();