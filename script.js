/**
 * Barbearia Império — Script Principal
 * Demonstração de JavaScript para interatividade web
 * Funcionalidades: navbar, menu mobile, scroll animations,
 * botão voltar ao topo, validação de formulário e integração WhatsApp
 */

'use strict';

/* ============================================================
   SELEÇÃO DE ELEMENTOS DO DOM
   ============================================================ */
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const backToTopBtn = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const fadeElements = document.querySelectorAll('.fade-in');

/* ============================================================
   NAVBAR: EFEITO AO ROLAR A PÁGINA
   Adiciona sombra e destaque quando o usuário rola para baixo
   ============================================================ */
function handleHeaderScroll() {
  if (window.scrollY > 50) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll);

/* ============================================================
   MENU MOBILE (HAMBÚRGUER)
   Abre/fecha o menu de navegação em dispositivos móveis
   ============================================================ */
function toggleMobileMenu() {
  const isOpen = navMenu.classList.toggle('nav__menu--open');
  navToggle.classList.toggle('nav__toggle--active');

  // Atualiza atributos ARIA para acessibilidade
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');

  // Impede scroll do body quando menu está aberto
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

navToggle.addEventListener('click', toggleMobileMenu);

/* Fecha o menu ao clicar em um link de navegação */
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    if (navMenu.classList.contains('nav__menu--open')) {
      toggleMobileMenu();
    }
  });
});

/* ============================================================
   LINK ATIVO NA NAVBAR
   Destaca o link correspondente à seção visível na tela
   ============================================================ */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPosition = window.scrollY + 100;

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(function (link) {
        link.classList.remove('nav__link--active');
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('nav__link--active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);

/* ============================================================
   BOTÃO VOLTAR AO TOPO
   Exibe o botão após rolar 400px e retorna ao topo ao clicar
   ============================================================ */
function handleBackToTopVisibility() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('back-to-top--visible');
  } else {
    backToTopBtn.classList.remove('back-to-top--visible');
  }
}

window.addEventListener('scroll', handleBackToTopVisibility);

backToTopBtn.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

/* ============================================================
   ANIMAÇÕES AO ROLAR (Intersection Observer)
   Observa elementos e adiciona classe quando entram na viewport
   Mais performático que escutar eventos de scroll constantemente
   ============================================================ */
function initScrollAnimations() {
  // Verifica se o usuário prefere movimento reduzido
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Se sim, mostra todos os elementos imediatamente
    fadeElements.forEach(function (el) {
      el.classList.add('fade-in--visible');
    });
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in--visible');
        // Para de observar após animar (melhora performance)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(function (el) {
    observer.observe(el);
  });
}

initScrollAnimations();

/* ============================================================
   VALIDAÇÃO DO FORMULÁRIO DE CONTATO
   Valida campos antes do envio e redireciona para WhatsApp
   ============================================================ */

/**
 * Exibe mensagem de erro abaixo do campo
 * @param {string} fieldId - ID do campo
 * @param {string} message - Mensagem de erro
 */
function showError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorSpan = document.getElementById(fieldId + '-erro');

  input.classList.add('form__input--error');
  input.setAttribute('aria-invalid', 'true');
  errorSpan.textContent = message;
}

/**
 * Remove mensagem de erro do campo
 * @param {string} fieldId - ID do campo
 */
function clearError(fieldId) {
  const input = document.getElementById(fieldId);
  const errorSpan = document.getElementById(fieldId + '-erro');

  input.classList.remove('form__input--error');
  input.setAttribute('aria-invalid', 'false');
  errorSpan.textContent = '';
}

/**
 * Valida um campo individual
 * @param {string} fieldId - ID do campo
 * @returns {boolean} - true se válido
 */
function validateField(fieldId) {
  const input = document.getElementById(fieldId);
  const value = input.value.trim();

  switch (fieldId) {
    case 'nome':
      if (value.length < 3) {
        showError(fieldId, 'Informe seu nome completo (mínimo 3 caracteres).');
        return false;
      }
      break;

    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        showError(fieldId, 'Informe um e-mail válido.');
        return false;
      }
      break;

    case 'telefone':
      const phoneRegex = /^[\d\s\-()+]{10,}$/;
      if (!phoneRegex.test(value)) {
        showError(fieldId, 'Informe um telefone válido.');
        return false;
      }
      break;

    case 'servico':
      if (!value) {
        showError(fieldId, 'Selecione um serviço.');
        return false;
      }
      break;
  }

  clearError(fieldId);
  return true;
}

/* Validação em tempo real: limpa erro ao digitar */
['nome', 'email', 'telefone', 'servico'].forEach(function (fieldId) {
  const input = document.getElementById(fieldId);
  input.addEventListener('input', function () {
    if (input.classList.contains('form__input--error')) {
      validateField(fieldId);
    }
  });
});

/**
 * Manipula o envio do formulário
 * Monta mensagem e abre WhatsApp com os dados preenchidos
 */
contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const fields = ['nome', 'email', 'telefone', 'servico'];
  let isValid = true;

  // Valida todos os campos obrigatórios
  fields.forEach(function (fieldId) {
    if (!validateField(fieldId)) {
      isValid = false;
    }
  });

  if (!isValid) {
    // Foca no primeiro campo com erro (acessibilidade)
    const firstError = contactForm.querySelector('.form__input--error');
    if (firstError) {
      firstError.focus();
    }
    return;
  }

  // Coleta os dados do formulário
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const servico = document.getElementById('servico').value;
  const mensagem = document.getElementById('mensagem').value.trim();

  // Monta a mensagem para o WhatsApp
  let whatsappMessage = 'Olá! Gostaria de agendar um horário.\n\n';
  whatsappMessage += '*Nome:* ' + nome + '\n';
  whatsappMessage += '*E-mail:* ' + email + '\n';
  whatsappMessage += '*Telefone:* ' + telefone + '\n';
  whatsappMessage += '*Serviço:* ' + servico + '\n';

  if (mensagem) {
    whatsappMessage += '*Mensagem:* ' + mensagem + '\n';
  }

  // Codifica a mensagem para URL e abre WhatsApp
  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappURL = 'https://wa.me/5546999313442?text=' + encodedMessage;

  // Exibe mensagem de sucesso
  const successMsg = document.getElementById('form-success');
  successMsg.textContent = 'Redirecionando para o WhatsApp...';

  // Abre WhatsApp em nova aba
  window.open(whatsappURL, '_blank', 'noopener,noreferrer');

  // Limpa o formulário após 2 segundos
  setTimeout(function () {
    contactForm.reset();
    successMsg.textContent = 'Mensagem enviada! Entraremos em contato em breve.';
  }, 2000);
});

/* ============================================================
   INICIALIZAÇÃO
   Executa funções na carga da página
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  handleHeaderScroll();
  handleBackToTopVisibility();
  updateActiveNavLink();
});
