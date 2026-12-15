/* =========================================================
   script.js - Portfólio Julia Sunmy
   JavaScript puro (sem frameworks ou bibliotecas).
   Funções: menu responsivo, tema claro/escuro,
   destaque do menu, validação e simulação de envio do formulário.
   ========================================================= */


/* ---------- 1. MENU RESPONSIVO (celular) ---------- */
const botaoMenu = document.getElementById("botaoMenu");
const menu = document.getElementById("menu");

// Ao clicar no hambúrguer, abre ou fecha o menu
botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
  // Informa a leitores de tela se o menu está aberto
  const aberto = menu.classList.contains("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});

// Ao escolher uma seção no menu, fecha o menu no celular
document.querySelectorAll(".menu-link").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  });
});


/* ---------- 2. TEMA CLARO / ESCURO ---------- */
const botaoTema = document.getElementById("botaoTema");

// Aplica o tema e troca o texto do botão
function aplicarTema(tema) {
  if (tema === "escuro") {
    document.body.classList.add("tema-escuro");
    botaoTema.textContent = "Tema claro";
  } else {
    document.body.classList.remove("tema-escuro");
    botaoTema.textContent = "Tema escuro";
  }
}

// Recupera o tema escolhido na última visita (se houver).
// O try/catch evita erro caso o navegador bloqueie o armazenamento.
let temaSalvo = "claro";
try {
  temaSalvo = localStorage.getItem("tema") || "claro";
} catch (e) {}
aplicarTema(temaSalvo);

// Alterna o tema a cada clique e guarda a escolha
botaoTema.addEventListener("click", function () {
  const novoTema = document.body.classList.contains("tema-escuro") ? "claro" : "escuro";
  aplicarTema(novoTema);
  try {
    localStorage.setItem("tema", novoTema);
  } catch (e) {}
});


/* ---------- 3. DESTACAR NO MENU A SEÇÃO VISÍVEL ---------- */
const secoes = document.querySelectorAll("main section");
const linksMenu = document.querySelectorAll(".menu-link");

// IntersectionObserver avisa quando uma seção entra na tela
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      linksMenu.forEach(function (link) {
        // Marca como "ativo" apenas o link que aponta para a seção visível
        const corresponde = link.getAttribute("href") === "#" + entrada.target.id;
        link.classList.toggle("ativo", corresponde);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });

secoes.forEach(function (secao) {
  observador.observe(secao);
});


/* ---------- 4. VALIDAÇÃO DO FORMULÁRIO DE CONTATO ---------- */
const formulario = document.getElementById("formContato");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoMensagem = document.getElementById("mensagem");

// Expressão regular que confere o formato usuario@dominio.com
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mostra a mensagem de erro embaixo do campo e pinta a borda de vermelho
function mostrarErro(campo, idErro, texto) {
  document.getElementById(idErro).textContent = texto;
  campo.parentElement.classList.add("invalido");
}

// Remove o erro do campo
function limparErro(campo, idErro) {
  document.getElementById(idErro).textContent = "";
  campo.parentElement.classList.remove("invalido");
}

// Confere todos os campos e devolve true se estiver tudo certo
function validarFormulario() {
  let valido = true;

  // trim() remove espaços, assim "   " não conta como preenchido
  if (campoNome.value.trim() === "") {
    mostrarErro(campoNome, "erroNome", "Por favor, preencha seu nome.");
    valido = false;
  } else {
    limparErro(campoNome, "erroNome");
  }

  if (campoEmail.value.trim() === "") {
    mostrarErro(campoEmail, "erroEmail", "Por favor, preencha seu e-mail.");
    valido = false;
  } else if (!formatoEmail.test(campoEmail.value.trim())) {
    mostrarErro(campoEmail, "erroEmail", "Digite um e-mail válido (ex.: usuario@dominio.com).");
    valido = false;
  } else {
    limparErro(campoEmail, "erroEmail");
  }

  if (campoMensagem.value.trim() === "") {
    mostrarErro(campoMensagem, "erroMensagem", "Por favor, escreva sua mensagem.");
    valido = false;
  } else {
    limparErro(campoMensagem, "erroMensagem");
  }

  return valido;
}

// Remove o erro assim que a pessoa começa a corrigir o campo
[[campoNome, "erroNome"], [campoEmail, "erroEmail"], [campoMensagem, "erroMensagem"]].forEach(function (par) {
  par[0].addEventListener("input", function () {
    limparErro(par[0], par[1]);
  });
});


/* ---------- 5. SIMULAÇÃO DO ENVIO + MODAL ---------- */
const modal = document.getElementById("modal");
const fecharModal = document.getElementById("fecharModal");

formulario.addEventListener("submit", function (evento) {
  // Impede o envio real (o site não tem servidor) e o recarregamento da página
  evento.preventDefault();

  if (validarFormulario()) {
    formulario.reset();          // limpa os campos
    modal.classList.add("aberto"); // mostra "Mensagem enviada com sucesso!"
  }
});

// Fecha o modal pelo botão, clicando fora da caixa ou com a tecla Esc
fecharModal.addEventListener("click", function () {
  modal.classList.remove("aberto");
});
modal.addEventListener("click", function (evento) {
  if (evento.target === modal) modal.classList.remove("aberto");
});
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") modal.classList.remove("aberto");
});
