/* ════════════════════════════════════════════
   PORTFOLIO — SCRIPT.JS
   Interactivity & Animations
════════════════════════════════════════════ */

// ─── Typed Text Effect ───
const roles = [
  'Geógrafo Aplicado · UNAM',
  'Analista SIG & Territorio',
  'Investigador Socioterritorial',
  'Analista de Vulnerabilidad Social',
  'Experto en Trabajo de Campo',
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeWriter() {
  if (!typedEl) return;
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.slice(0, --charIndex);
  } else {
    typedEl.textContent = current.slice(0, ++charIndex);
  }
  let speed = isDeleting ? 45 : 80;
  if (!isDeleting && charIndex === current.length) {
    speed = 2000; isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }
  setTimeout(typeWriter, speed);
}
typeWriter();

// ─── Particle Canvas ───
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function Particle() {
  this.x = Math.random() * canvas.width;
  this.y = Math.random() * canvas.height;
  this.size  = Math.random() * 1.5 + 0.3;
  this.speedX = (Math.random() - 0.5) * 0.4;
  this.speedY = (Math.random() - 0.5) * 0.4;
  this.opacity = Math.random() * 0.5 + 0.1;
  this.color = Math.random() > 0.5 ? '0,212,255' : '124,58,237';
}
Particle.prototype.update = function() {
  this.x += this.speedX;
  this.y += this.speedY;
  if (this.x < 0 || this.x > canvas.width)  this.speedX *= -1;
  if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
};
Particle.prototype.draw = function() {
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
  ctx.fill();
};

function initParticles() {
  particles = [];
  const count = Math.min(80, Math.floor(canvas.width / 15));
  for (let i = 0; i < count; i++) particles.push(new Particle());
}
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  animFrame = requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

// Stop animation when hero is not visible (performance)
const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      if (!animFrame) { initParticles(); animateParticles(); }
    } else {
      cancelAnimationFrame(animFrame);
      animFrame = null;
    }
  });
}, { threshold: 0.1 });
const heroSection = document.getElementById('hero');
if (heroSection) heroObserver.observe(heroSection);

// ─── Navbar Scroll Effect ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ─── Mobile Menu ───
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ─── Scroll Reveal ───
const revealElements = document.querySelectorAll(
  '.section-header, .about-grid, .skills-grid, .timeline-item, .edu-card, .project-card, .contact-cards-centered'
);
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger effect for groups
      const delay = Array.from(revealElements).indexOf(entry.target) % 5 * 100;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ─── Skill Bar Animation ───
const skillFills = document.querySelectorAll('.skill-bar-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('animated'), 300);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
skillFills.forEach(fill => skillObserver.observe(fill));

// ─── Active Nav Link on Scroll ───
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navLinksAll.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}, { passive: true });

// ─── Contact Form ───
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn   = document.getElementById('submitBtn');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  // Simulate sending
  submitBtn.disabled = true;
  submitBtn.querySelector('span').textContent = 'Enviando...';
  setTimeout(() => {
    formSuccess.classList.add('visible');
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.querySelector('span').textContent = 'Enviar mensaje';
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1500);
});

// ─── Smooth cursor glow on hero ───
document.addEventListener('mousemove', (e) => {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const rect = hero.getBoundingClientRect();
  if (e.clientY < rect.bottom) {
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top)  / rect.height) * 100;
    hero.style.setProperty('--mx', `${xPct}%`);
    hero.style.setProperty('--my', `${yPct}%`);
  }
}, { passive: true });
