/* ═══════════════════════════════════════════════
   BRUNO TONELLI — PORTFÓLIO JURÍDICO
   script.js
═══════════════════════════════════════════════ */

'use strict';

// ── 1. NAVBAR: efeito ao rolar + link ativo ─────────────────────────────
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  // Sombra ao rolar
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Link ativo
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });


// ── 2. MENU MOBILE ──────────────────────────────────────────────────────
const hamburger  = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger?.addEventListener('click', () => {
  const isOpen = !mobileMenu.hidden;
  mobileMenu.hidden = isOpen;
  hamburger.classList.toggle('open', !isOpen);
  hamburger.setAttribute('aria-expanded', String(!isOpen));
});

// Fechar ao clicar em link
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Fechar com Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !mobileMenu.hidden) {
    mobileMenu.hidden = true;
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.focus();
  }
});


// ── 3. REVEAL AO ROLAR (Intersection Observer) ─────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// Hero: revelar imediatamente ao carregar
window.addEventListener('load', () => {
  const heroEls = document.querySelectorAll('.hero .reveal');
  heroEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 80 + i * 130);
  });
});


// ── 4. SKILL BARS (animar ao entrar na viewport) ───────────────────────
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

skillFills.forEach(bar => skillObserver.observe(bar));


// ── 5. SMOOTH SCROLL para links âncora ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


// ── 6. FORMULÁRIO DE CONTATO ────────────────────────────────────────────
const form    = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

form?.addEventListener('submit', e => {
  e.preventDefault();
  formMsg.className = 'form-msg';
  formMsg.textContent = '';

  const nome     = form.querySelector('#f-nome').value.trim();
  const email    = form.querySelector('#f-email').value.trim();
  const mensagem = form.querySelector('#f-mensagem').value.trim();

  // Validação
  if (!nome) {
    return showMsg('Por favor, informe seu nome.', 'error');
  }
  if (!isEmail(email)) {
    return showMsg('Por favor, insira um e-mail válido.', 'error');
  }
  if (!mensagem) {
    return showMsg('Por favor, escreva sua mensagem.', 'error');
  }

  // Simular envio (substitua pela integração real abaixo)
  const btn = form.querySelector('.submit-btn');
  btn.disabled = true;
  btn.textContent = 'Enviando…';

  setTimeout(() => {
    showMsg('✅ Mensagem enviada! Responderei em breve.', 'success');
    form.reset();
    btn.disabled = false;
    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
      </svg>
      Enviar Mensagem`;
  }, 1400);

  /*
  ══════════════════════════════════════════════════════════
  INTEGRAÇÃO COM EMAILJS (envio real de e-mails):

  1. Acesse https://www.emailjs.com/ e crie uma conta gratuita.
  2. Crie um serviço de e-mail e um template.
  3. Adicione no <head> do index.html, antes de script.js:
       <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
       <script>emailjs.init("SEU_PUBLIC_KEY");</script>
  4. Substitua o setTimeout acima por:

  emailjs.sendForm('SEU_SERVICE_ID', 'SEU_TEMPLATE_ID', form)
    .then(() => {
      showMsg('✅ Mensagem enviada! Responderei em breve.', 'success');
      form.reset();
    })
    .catch(err => {
      console.error(err);
      showMsg('❌ Erro ao enviar. Tente novamente ou envie por e-mail.', 'error');
    })
    .finally(() => {
      btn.disabled = false;
      btn.textContent = 'Enviar Mensagem';
    });
  ══════════════════════════════════════════════════════════
  */
});

function showMsg(text, type) {
  formMsg.textContent = text;
  formMsg.className   = `form-msg ${type}`;
}
function isEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}


// ── 7. ANO AUTOMÁTICO NO FOOTER ─────────────────────────────────────────
// (Já fixado como 2026 no HTML — descomente abaixo se quiser dinâmico)
// const copyEl = document.querySelector('.footer-copy');
// if (copyEl) copyEl.textContent = copyEl.textContent.replace('2026', new Date().getFullYear());
