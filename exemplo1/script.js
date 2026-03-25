let nome = prompt('Digite o seu nome');

//setItem armazena a chave do item 
localStorage.setItem('nome', nome);

//Salva a chave 
const nomeSalvo = localStorage.getItem('nome');
console.log(`Nome armazenadp no localStorage: ${nomeSalvo}`);

const textNome = document.querySelector('p');
textNome.innerHTML = nomeSalvo; 

//======== Armazenando objetos no localstorage ===========

const usuario={
    nome: 'MariaA',
    idade: 17
}
//stringfy converte o objeto para string
localStorage.setItem('usuario', JSON.stringify(usuario));
const usuarioSalvo = JSON.parse(localStorage.getItem('usuario'));
console.log(usuarioSalvo)

const textUsuario = document.getElementById('Usuario');
textUsuario.innerHTML = `Nome de usuario : ${usuario.nome} | Idade do usuario: ${usuario.idade}`
;
