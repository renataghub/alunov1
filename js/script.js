// script.js
document.getElementById('searchForm').addEventListener('submit', function(e) {
  e.preventDefault();
  buscarDocumentos();
});

document.getElementById('searchIconBtn').addEventListener('click', function() {
  buscarDocumentos();
});

function buscarDocumentos() {
  const query = document.getElementById('searchInput').value.trim();
  const results = document.getElementById('results');
  results.innerHTML = '';

  if (query === '') {
    results.innerHTML = '<p>Digite um termo para buscar publicações.</p>';
    return;
  }

  // Exemplo de resultados simulados
  const items = [
    { titulo: 'Documento 01', descricao: 'Descrição do documento 01.' },
    { titulo: 'Documento 02', descricao: 'Descrição do documento 02.' }
  ].filter(item => item.titulo.toLowerCase().includes(query.toLowerCase()));

  if (items.length === 0) {
    results.innerHTML = '<p>Nenhum documento encontrado.</p>';
  } else {
    results.innerHTML = items.map(item =>
      `<div class="result-item">
         <strong>${item.titulo}</strong><br>
         <span>${item.descricao}</span>
       </div>`
    ).join('');
  }
}


// Controle do menu lateral
const menuToggle = document.getElementById('menuToggle');
const sideMenu = document.getElementById('sideMenu');

//Redirecionameto do menu sanduiche
const menuLinks = document.querySelectorAll('#sideMenu ul li a');

menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    sideMenu.classList.remove('active');
    document.body.classList.remove('menu-open');
  });
});

menuToggle.addEventListener('click', () => {
  sideMenu.classList.toggle('active');
  // Opcional: adicionar classe no body para bloquear scroll horizontal
  document.body.classList.toggle('menu-open');
});

// Controle para fechar o menu lateral pela logo
const menuLogo = document.querySelector('.menulogo');

menuLogo.addEventListener('click', () => {
  sideMenu.classList.remove('active');
  document.body.classList.remove('menu-open');
});






// Função de busca (mantida igual) - Tela de consulta
document.getElementById('searchForm').addEventListener('submit', function (e) {
  e.preventDefault();
  buscarDocumentos();
});

document.getElementById('searchIconBtn').addEventListener('click', function () {
  buscarDocumentos();
});

function buscarDocumentos() {
  const query = document.getElementById('searchInput').value.trim();
  const results = document.getElementById('results');
  results.innerHTML = '';

  if (query === '') {
    results.innerHTML = '<p>Digite um termo para buscar publicações.</p>';
    return;
  }

  // Exemplo de resultados simulados
  const items = [
    { titulo: 'Documento 01', descricao: 'Descrição do documento 01.' },
    { titulo: 'Documento 02', descricao: 'Descrição do documento 02.' },
  ].filter((item) => item.titulo.toLowerCase().includes(query.toLowerCase()));

  if (items.length === 0) {
    results.innerHTML = '<p>Nenhum documento encontrado.</p>';
  } else {
    results.innerHTML = items
      .map(
        (item) => `<div class="result-item">
         <strong>${item.titulo}</strong><br>
         <span>${item.descricao}</span>
       </div>`
      )
      .join('');
  }
}




// Tela de publicações
// Botões de anexar - exemplo funcionalidade básica
document.getElementById('attachContent').addEventListener('click', function() {
  alert('Função para anexar conteúdo!');
  // Aqui pode abrir um input file, modal, etc.
});
document.getElementById('attachAuthorization').addEventListener('click', function() {
  alert('Função para anexar termo de autoautorização!');
  // Aqui pode abrir um input file, modal, etc.
});

// Botão salvar formulário de publicação
document.getElementById('publicationForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Publicação salva!');
  // Aqui pode adicionar lógica para salvar, validar ou enviar o formulário via AJAX.
});

// Funcionalidade de seleção de opções das publicações
const tipoSelecionado = document.getElementById('tipo').value;
const autorSelecionado = document.getElementById('autor').value;
const cursoSelecionado = document.getElementById('curso').value;

// Usar para validações ou envio para backend

// Botões anexar conteúdo
document.getElementById('attachContent').addEventListener('click', function() {
  alert('Função para anexar conteúdo!');
  // Insira a lógica de anexar arquivo/modal aqui
});

document.getElementById('attachAuthorization').addEventListener('click', function() {
  alert('Função para anexar termo de autoautorização!');
  // Insira a lógica de anexar arquivo/modal aqui
});

// Salvar formulário
document.getElementById('publicationForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Publicação salva!');
  // Insira validações/form sending aqui
});



// Pesquisa simples nas FAQs
    const faqSearchForm = document.getElementById('faqSearchForm');
    const faqSearchInput = document.getElementById('faqSearchInput');
    const faqResults = document.getElementById('faqResults');

    const faqs = [
      {
        question: "Como fazer login no sistema?",
        answer: "Para fazer login, clique no botão \"Login\" e insira seu usuário e senha."
      },
      {
        question: "Como recuperar minha senha?",
        answer: "Use o link \"Esqueci a senha\" na tela de login para receber instruções por e-mail."
      },
      {
        question: "Como anexar documentos às publicações?",
        answer: "Na tela de publicações, utilize os botões \"Anexar conteúdo\" e \"Anexar termo de autoautorização\"."
      }
    ];

    faqSearchForm.addEventListener('submit', e => {
      e.preventDefault();
      const query = faqSearchInput.value.trim().toLowerCase();
      faqResults.innerHTML = "";

      if (!query) {
        faqResults.innerHTML = "<p>Digite um termo para buscar dúvidas frequentes.</p>";
        return;
      }

      const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
      );

      if (filteredFaqs.length === 0) {
        faqResults.innerHTML = "<p>Nenhuma dúvida encontrada.</p>";
      } else {
        faqResults.innerHTML = filteredFaqs.map(faq => `
          <div class="faq-item">
            <h4>${faq.question}</h4>
            <p>${faq.answer}</p>
          </div>
        `).join("");
      }
    });