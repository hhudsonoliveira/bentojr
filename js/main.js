/* ==========================================================================
   G-CEC — JavaScript principal (vanilla ES6+)
   Responsabilidades:
     1. Menu hambúrguer (abrir/fechar) acessível
     2. Ano dinâmico no rodapé
     3. Validação do formulário de contato
   Sem frameworks, sem bibliotecas externas.
   ========================================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------------------
     1. MENU HAMBÚRGUER
     ---------------------------------------------------------------------- */
  const botaoMenu = document.getElementById('menuToggle');
  const menu = document.getElementById('menuPrincipal');

  if (botaoMenu && menu) {
    const alternarMenu = (forcarFechar = false) => {
      const abrindo = forcarFechar ? false : !menu.classList.contains('aberto');
      menu.classList.toggle('aberto', abrindo);
      botaoMenu.setAttribute('aria-expanded', String(abrindo));
      botaoMenu.setAttribute(
        'aria-label',
        abrindo ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
    };

    // Clique no botão hambúrguer
    botaoMenu.addEventListener('click', () => alternarMenu());

    // Fecha ao clicar em um link do menu (navegação por âncora)
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => alternarMenu(true));
    });

    // Fecha com a tecla ESC (acessibilidade por teclado)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('aberto')) {
        alternarMenu(true);
        botaoMenu.focus();
      }
    });

    // Garante estado correto ao redimensionar para desktop
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    mqDesktop.addEventListener('change', (e) => {
      if (e.matches) alternarMenu(true);
    });
  }

  /* ----------------------------------------------------------------------
     2. ANO DINÂMICO NO RODAPÉ
     ---------------------------------------------------------------------- */
  const anoAtual = document.getElementById('anoAtual');
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------------------
     3. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     ---------------------------------------------------------------------- */
  const form = document.getElementById('formContato');
  if (!form) return;

  const sucesso = document.getElementById('formSucesso');
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Regras de validação por campo (retornam string de erro ou '' se válido)
  const regras = {
    nome: (valor) =>
      valor.trim().length < 2 ? 'Informe seu nome (mínimo 2 caracteres).' : '',
    email: (valor) =>
      !regexEmail.test(valor.trim()) ? 'Informe um e-mail válido.' : '',
    assunto: (valor) =>
      valor === '' ? 'Selecione um assunto.' : '',
    mensagem: (valor) =>
      valor.trim().length < 10 ? 'Escreva uma mensagem com pelo menos 10 caracteres.' : '',
    politica: (_valor, campo) =>
      !campo.checked ? 'É necessário aceitar a política de privacidade.' : '',
  };

  // Exibe/limpa a mensagem de erro de um campo
  const definirErro = (campo, mensagem) => {
    const spanErro = document.getElementById('erro-' + campo.name);
    if (spanErro) spanErro.textContent = mensagem;
    if (mensagem) {
      campo.setAttribute('aria-invalid', 'true');
    } else {
      campo.removeAttribute('aria-invalid');
    }
    return mensagem === '';
  };

  // Valida um único campo
  const validarCampo = (campo) => {
    const regra = regras[campo.name];
    if (!regra) return true;
    const erro = regra(campo.value, campo);
    return definirErro(campo, erro);
  };

  // Validação em tempo real ao sair do campo (blur) e ao corrigir
  Object.keys(regras).forEach((nome) => {
    const campo = form.elements[nome];
    if (!campo) return;
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      if (campo.getAttribute('aria-invalid') === 'true') validarCampo(campo);
    });
  });

  // Validação no envio
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sucesso) sucesso.hidden = true;

    let valido = true;
    let primeiroInvalido = null;

    Object.keys(regras).forEach((nome) => {
      const campo = form.elements[nome];
      if (!campo) return;
      const campoOk = validarCampo(campo);
      if (!campoOk && !primeiroInvalido) primeiroInvalido = campo;
      valido = valido && campoOk;
    });

    if (!valido) {
      // Foca o primeiro campo com erro (acessibilidade)
      if (primeiroInvalido) primeiroInvalido.focus();
      return;
    }

    /* Formulário válido.
       TODO: integrar com back-end / serviço de e-mail (ex.: fetch para um endpoint,
       Formspree, ou geração de link "mailto"). Aqui apenas confirmamos a validação. */
    form.reset();
    if (sucesso) {
      sucesso.hidden = false;
      sucesso.focus?.();
      sucesso.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
});
