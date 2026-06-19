/* ═══════════════════════════════════════════════════════
   AceAI — Bootstrap 5 Rebuild · Custom JS
   Week 3 Task 2 — Frontend Internship Assignment
═══════════════════════════════════════════════════════ */

/* ── 1. Navbar scroll effect ─────────────────────── */
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── 2. Active nav link on scroll ────────────────── */
const sections  = document.querySelectorAll('section[id], footer[id]');
const navLinks  = document.querySelectorAll('.navbar-nav .nav-link');

const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.navbar-nav a[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => spy.observe(s));

/* ── 3. Scroll reveal ─────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // Stagger siblings in the same row
      const delay = (i % 3) * 100;
      setTimeout(() => e.target.classList.add('in-view'), delay);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

/* ── 4. Particle canvas background ──────────────── */
(function () {
  const canvas = document.getElementById('cvs');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  const COLORS = ['#6366F1', '#8B5CF6', '#06B6D4'];
  const COUNT  = window.innerWidth < 768 ? 40 : 80;

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  draw();
})();

/* ── 5. Bootstrap Form validation — Contact ──────── */
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  this.classList.add('was-validated');
  if (this.checkValidity()) {
    showToast('Message sent! We\'ll reply within 2 hours. 🎉');
    this.reset();
    this.classList.remove('was-validated');
  }
});

/* ── 6. Bootstrap Form validation — Sign Up Modal ── */
document.getElementById('signupForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  this.classList.add('was-validated');
  if (this.checkValidity()) {
    // Hide modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
    modal?.hide();
    showToast('Account created! Welcome to AceAI 🚀');
    this.reset();
    this.classList.remove('was-validated');
  }
});

/* ── 7. Password toggle in modal ─────────────────── */
document.getElementById('togglePass')?.addEventListener('click', function () {
  const input = document.getElementById('sPass');
  const icon  = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'bi bi-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'bi bi-eye';
  }
});

/* ── 8. Smooth scroll for all anchor links ───────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Close mobile navbar if open
    const toggler = document.querySelector('.navbar-toggler');
    const menu    = document.getElementById('navMenu');
    if (menu?.classList.contains('show')) {
      bootstrap.Collapse.getInstance(menu)?.hide();
    }
  });
});

/* ── 9. Toast notification ───────────────────────── */
function showToast(msg) {
  // Remove any existing toast
  document.getElementById('aceToast')?.remove();

  const toast = document.createElement('div');
  toast.id = 'aceToast';
  toast.style.cssText = `
    position:fixed; bottom:28px; left:50%; transform:translateX(-50%);
    background:linear-gradient(135deg,#6366F1,#06B6D4);
    color:#fff; padding:14px 28px; border-radius:14px;
    font-size:.9rem; font-weight:600; z-index:9999;
    box-shadow:0 8px 32px rgba(99,102,241,0.4);
    animation: toastIn .3s ease;
  `;
  toast.textContent = msg;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(20px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
  `;
  document.head.appendChild(style);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity .4s';
    toast.style.opacity    = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}
