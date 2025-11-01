// === SPA ===
const homeSection = document.getElementById('home');
const sobreSection = document.getElementById('sobre');
const contatoSection = document.getElementById('contato');

function mostrarSecao(secao) {
  document.querySelectorAll('.secao').forEach(s => s.style.display = 'none');
  secao.style.display = 'block';
  localStorage.setItem('ultimaSecao', secao.id);
}

document.getElementById('linkHome').addEventListener('click', () => mostrarSecao(homeSection));
document.getElementById('linkSobre').addEventListener('click', () => mostrarSecao(sobreSection));
document.getElementById('linkContato').addEventListener('click', () => mostrarSecao(contatoSection));

// Carrega a última seção visitada
window.addEventListener('load', () => {
  const ultimaSecao = localStorage.getItem('ultimaSecao');
  if (ultimaSecao) {
    mostrarSecao(document.getElementById(ultimaSecao));
  } else {
    mostrarSecao(homeSection);
  }
  carregarNome();
});

// === LocalStorage ===
const btnSalvar = document.getElementById('btnSalvar');
btnSalvar.addEventListener('click', salvarNome);

function salvarNome() {
  const nomeInput = document.getElementById('nome');
  const nome = nomeInput.value;
  if (nome.trim() !== '') {
    localStorage.setItem('nomeUsuario', nome);
    carregarNome();
    alert('Nome salvo!');
    nomeInput.value = '';
  }
}

function carregarNome() {
  const nome = localStorage.getItem('nomeUsuario');
  if (nome) {
    document.getElementById('nomeSalvo').textContent = `Olá, ${nome}!`;
  } else {
    document.getElementById('nomeSalvo').textContent = '';
  }
}
// Função para salvar o nome do usuário
function salvarNome() {
  const nomeInput = document.getElementById('nome');
  const nome = nomeInput.value;
  localStorage.setItem('nomeUsuario', nome);
  alert('Nome salvo!');
}

// Função para carregar o nome salvo
function carregarNome() {
  const nome = localStorage.getItem('nomeUsuario');
  if (nome) {
    document.getElementById('nomeSalvo').textContent = `Olá, ${nome}!`;
  }
}

// Carrega o nome quando a página inicia
window.addEventListener('load', carregarNome);
