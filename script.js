/* ============================================
   Carta de Amor Gótica – JavaScript Puro
   ============================================ */

// ────────────────────────────────────────────
// CONFIGURAÇÃO FÁCIL – Altere aqui
// ────────────────────────────────────────────

/** Data de início do relacionamento (ano, mês-1, dia) */
const startDate = new Date(2023, 0, 15); // 15 de janeiro de 2023 – MUDE AQUI

/** Caminho da música (coloque o arquivo em /music/musica.mp3) */
const musicPath = 'music/musica.mp3';

// ────────────────────────────────────────────
// Texto da carta (typewriter)
// ────────────────────────────────────────────
const letterText = `Oi, meu amor.

Ontem foi um dos dias mais difíceis para mim.
A ideia de imaginar minha vida sem você fez eu perceber ainda mais o quanto você é importante.

Sei que palavras não apagam erros.
Mas quero que saiba que reconheço tudo aquilo que aconteceu.

Você merece alguém que cuide do seu coração.
E eu quero ser essa pessoa todos os dias.

Obrigado por permanecer na minha vida.

Eu te amo.`;

// ────────────────────────────────────────────
// Estado global
// ────────────────────────────────────────────
let musicPlaying = false;
let typewriterDone = false;
let envelopeOpened = false;

// ────────────────────────────────────────────
// Inicialização
// ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Aceita .jpeg ou .jpg automaticamente em todas as imagens
  resolveImageExtensions(document.querySelectorAll('img'));

  initBackgroundCanvas();
  initFloatingHearts();
  initCursorFx();
  initMusic();
  initHero();
  initTypewriter();
  initTimelineReveal();
  initQualities();
  initCarousel();
  initMotivosReveal();
  initCounter();
  initEnvelope();
  initFinalButton();
  initParallax();
});

// ────────────────────────────────────────────
// Canvas – céu noturno, estrelas, partículas
// ────────────────────────────────────────────
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    createStars();
    createParticles();
  }

  function createStars() {
    stars = [];
    const count = Math.min(100, Math.floor((w * h) / 10000));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.25,
        alpha: Math.random() * 0.55 + 0.12,
        twinkle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.018 + 0.004
      });
    }
  }

  function createParticles() {
    particles = [];
    const count = Math.min(45, Math.floor((w * h) / 22000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        alpha: Math.random() * 0.28 + 0.08
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    stars.forEach(s => {
      s.twinkle += s.speed;
      const a = s.alpha * (0.55 + 0.45 * Math.sin(s.twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 245, 245, ${a})`;
      ctx.fill();
    });

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(196, 92, 116, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

// ────────────────────────────────────────────
// Corações flutuantes de fundo
// ────────────────────────────────────────────
function initFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  if (!container) return;

  function spawn() {
    const heart = document.createElement('span');
    heart.className = 'float-heart';
    heart.textContent = Math.random() > 0.5 ? '♥' : '♡';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '-20px';
    heart.style.fontSize = (9 + Math.random() * 12) + 'px';
    heart.style.animationDuration = (14 + Math.random() * 16) + 's';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 32000);
  }

  setInterval(spawn, 3200);
  for (let i = 0; i < 3; i++) setTimeout(spawn, i * 900);
}

// ────────────────────────────────────────────
// Cursor: corações + pétalas + glow
// ────────────────────────────────────────────
function initCursorFx() {
  const container = document.getElementById('cursor-fx');
  if (!container) return;

  let lastTime = 0;
  const throttle = 55;

  document.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768) return;

    const now = Date.now();
    if (now - lastTime < throttle) return;
    lastTime = now;

    // Glow suave
    const glow = document.createElement('span');
    glow.className = 'cursor-glow';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
    container.appendChild(glow);
    setTimeout(() => glow.remove(), 600);

    // Coração ou pétala
    const isPetal = Math.random() > 0.65;
    const particle = document.createElement('span');
    particle.className = 'cursor-particle ' + (isPetal ? 'petal' : 'heart');
    particle.textContent = isPetal ? '❀' : '♥';
    particle.style.left = e.clientX + (Math.random() * 18 - 9) + 'px';
    particle.style.top = e.clientY + (Math.random() * 18 - 9) + 'px';
    particle.style.fontSize = (9 + Math.random() * 9) + 'px';
    container.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
  });
}

// ────────────────────────────────────────────
// Música
// ────────────────────────────────────────────
function initMusic() {
  const btn = document.getElementById('music-btn');
  const audio = document.getElementById('bg-music');
  if (!btn || !audio) return;

  const source = audio.querySelector('source');
  if (source) source.src = musicPath;

  btn.addEventListener('click', () => {
    if (musicPlaying) {
      audio.pause();
      btn.classList.remove('playing');
      musicPlaying = false;
    } else {
      audio.play().then(() => {
        btn.classList.add('playing');
        musicPlaying = true;
      }).catch(() => {
        console.info('Adicione o arquivo music/musica.mp3 para ativar a música.');
      });
    }
  });
}

// ────────────────────────────────────────────
// Hero
// ────────────────────────────────────────────
function initHero() {
  const btn = document.getElementById('start-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = document.getElementById('carta');
    if (next) next.scrollIntoView({ behavior: 'smooth' });
  });
}

// ────────────────────────────────────────────
// Typewriter
// ────────────────────────────────────────────
function initTypewriter() {
  const el = document.getElementById('typewriter');
  const card = document.getElementById('letter-card');
  if (!el || !card) return;

  let started = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        card.classList.add('visible');
        setTimeout(() => typeWriter(el, letterText, 28), 500);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(card);
}

function typeWriter(element, text, speed = 30) {
  let i = 0;
  element.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor-blink';
  element.appendChild(cursor);

  function type() {
    if (i < text.length) {
      const char = text.charAt(i);
      if (char === '\n') {
        element.insertBefore(document.createElement('br'), cursor);
      } else {
        element.insertBefore(document.createTextNode(char), cursor);
      }
      i++;
      setTimeout(type, speed);
    } else {
      typewriterDone = true;
      setTimeout(() => cursor.remove(), 2000);
    }
  }
  type();
}

// ────────────────────────────────────────────
// Scroll Reveal
// ────────────────────────────────────────────
function observeReveal(selector) {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay, 10));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => observer.observe(el));
}

function initTimelineReveal() {
  observeReveal('.timeline-item');
}

function initMotivosReveal() {
  observeReveal('.motivo-card');
}

// ────────────────────────────────────────────
// Qualidades + Modal
// ────────────────────────────────────────────
function initQualities() {
  observeReveal('.quality-card');

  const modal = document.getElementById('quality-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalText = document.getElementById('modal-text');
  const imgWrap = modal?.querySelector('.modal-img-wrap');

  if (!modal) return;

  function openModal(card) {
    const title = card.dataset.title || '';
    const img = card.dataset.img || '';
    const text = card.dataset.text || '';

    modalTitle.textContent = title;
    modalText.textContent = text;
    modalImg.alt = title;
    imgWrap?.classList.remove('placeholder-img');

    // Tenta jpeg → jpg (ou o contrário)
    modalImg.onerror = function () {
      const current = modalImg.getAttribute('src') || '';
      let alt = null;
      if (/\.jpeg$/i.test(current)) alt = current.replace(/\.jpeg$/i, '.jpg');
      else if (/\.jpg$/i.test(current)) alt = current.replace(/\.jpg$/i, '.jpeg');
      if (alt && alt !== current) {
        modalImg.onerror = () => imgWrap?.classList.add('placeholder-img');
        modalImg.src = alt;
      } else {
        imgWrap?.classList.add('placeholder-img');
      }
    };
    modalImg.src = img;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.quality-card').forEach(card => {
    card.addEventListener('click', () => openModal(card));
  });

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

// ────────────────────────────────────────────
// Carrossel
// ────────────────────────────────────────────
function initCarousel() {
  const carousel = document.getElementById('carousel');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const dotsContainer = document.getElementById('carousel-dots');
  if (!carousel) return;

  // Tenta .jpeg e .jpg automaticamente
  resolveImageExtensions(carousel.querySelectorAll('img'));

  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  const total = slides.length;
  let current = 0;
  let autoTimer = null;
  let isAnimating = false;

  // Garante largura correta de cada slide
  slides.forEach(slide => {
    slide.style.flex = '0 0 100%';
    slide.style.width = '100%';
    slide.style.minWidth = '100%';
  });

  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Foto ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function update() {
    // Usa % em relação ao próprio track (cada slide = 100% da viewport do carrossel)
    carousel.style.transform = `translate3d(-${current * 100}%, 0, 0)`;
    const dots = dotsContainer?.querySelectorAll('.carousel-dot');
    dots?.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function goTo(index) {
    if (isAnimating) return;
    current = ((index % total) + total) % total;
    update();
    resetAuto();
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 4500);
  }

  prevBtn?.addEventListener('click', (e) => { e.preventDefault(); prev(); });
  nextBtn?.addEventListener('click', (e) => { e.preventDefault(); next(); });

  let touchStartX = 0;
  carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    clearInterval(autoTimer);
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) next();
      else prev();
    } else {
      resetAuto();
    }
  }, { passive: true });

  // Pausar autoplay ao passar o mouse
  const wrapper = carousel.closest('.carousel-wrapper');
  wrapper?.addEventListener('mouseenter', () => clearInterval(autoTimer));
  wrapper?.addEventListener('mouseleave', resetAuto);

  update();
  resetAuto();
}

/** Tenta carregar .jpeg; se falhar, tenta .jpg (e vice-versa) */
function resolveImageExtensions(imgNodes) {
  imgNodes.forEach(img => {
    const src = img.getAttribute('src') || '';
    if (!src) return;

    img.addEventListener('error', function onErr() {
      img.removeEventListener('error', onErr);
      let alt = null;
      if (/\.jpeg$/i.test(src)) alt = src.replace(/\.jpeg$/i, '.jpg');
      else if (/\.jpg$/i.test(src)) alt = src.replace(/\.jpg$/i, '.jpeg');

      if (alt && alt !== src) {
        img.addEventListener('error', () => {
          img.parentElement?.classList.add('placeholder');
        }, { once: true });
        img.src = alt;
      } else {
        img.parentElement?.classList.add('placeholder');
      }
    }, { once: true });
  });
}

// ────────────────────────────────────────────
// Contador
// ────────────────────────────────────────────
function initCounter() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  if (!daysEl || !hoursEl || !minutesEl) return;

  function update() {
    const now = new Date();
    const diff = now - startDate;
    if (diff < 0) {
      daysEl.textContent = '0';
      hoursEl.textContent = '0';
      minutesEl.textContent = '0';
      return;
    }
    const totalMinutes = Math.floor(diff / 60000);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const minutes = totalMinutes % 60;
    daysEl.textContent = days.toLocaleString('pt-BR');
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
  }

  update();
  setInterval(update, 30000);
}

// ────────────────────────────────────────────
// Envelope
// ────────────────────────────────────────────
function initEnvelope() {
  const envelope = document.getElementById('envelope');
  const hint = document.getElementById('envelope-hint');
  const letter = document.getElementById('letter-inside');
  if (!envelope) return;

  // Clicar na carta aberta não fecha o envelope
  letter?.addEventListener('click', (e) => e.stopPropagation());

  envelope.addEventListener('click', () => {
    envelopeOpened = !envelopeOpened;
    envelope.classList.toggle('open', envelopeOpened);

    if (hint) {
      if (envelopeOpened) {
        hint.textContent = 'Clique novamente no envelope para fechar';
        hint.style.opacity = '0.7';
        hint.style.display = '';
      } else {
        hint.textContent = 'Clique no envelope para abrir';
        hint.style.opacity = '1';
        hint.style.display = '';
      }
    }
  });
}

// ────────────────────────────────────────────
// Voltar ao início
// ────────────────────────────────────────────
function initFinalButton() {
  const btn = document.getElementById('back-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ────────────────────────────────────────────
// Parallax
// ────────────────────────────────────────────
function initParallax() {
  const heroHeart = document.querySelector('.hero-heart');
  const heroTitle = document.querySelector('.hero-title');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      if (heroHeart) heroHeart.style.transform = `translateY(${scrollY * 0.12}px)`;
      if (heroTitle) heroTitle.style.transform = `translateY(${scrollY * 0.06}px)`;
    }
  }, { passive: true });
}
