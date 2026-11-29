/**
 * GANDIKOTA RAVI CHANDRA - 3D INTERACTIVE DEVELOPER PORTFOLIO
 * Real-time High-Efficiency 3D Visualizer & Cinematic Transition Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  init3DCanvas();
  initNavigationAndScrollSpy();
  init3DCardTilt();
  initHeroParallax();
  initProjectFiltering();
  initCopyEmail();
  initContactForm();
  initMobileMenu();
});

/* ========================================================
   1. HIGH-PERFORMANCE 3D PARTICLE GALAXY & CYBER MESH
   ======================================================== */
function init3DCanvas() {
  const canvas = document.getElementById('cyber-3d-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // 3D Nodes setup - optimized count for 60fps performance
  const NUM_NODES = Math.min(95, Math.floor((width * height) / 14000));
  const nodes = [];
  const FOV = 440;
  const MAX_DIST = 115;
  const MAX_DIST_SQ = MAX_DIST * MAX_DIST;

  let mouseX = 0;
  let mouseY = 0;
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - width / 2) / (width / 2);
    mouseY = (e.clientY - height / 2) / (height / 2);
    targetRotY = mouseX * 0.4;
    targetRotX = -mouseY * 0.3;
  });

  for (let i = 0; i < NUM_NODES; i++) {
    nodes.push({
      x: (Math.random() - 0.5) * 1100,
      y: (Math.random() - 0.5) * 850,
      z: (Math.random() - 0.5) * 800,
      baseRadius: Math.random() * 2 + 1,
      colorType: Math.random() > 0.45 ? 'crimson' : Math.random() > 0.5 ? 'orange' : 'violet',
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      vz: (Math.random() - 0.5) * 0.5
    });
  }

  // Floating embers rising behind portrait
  const embers = [];
  const NUM_EMBERS = 24;
  for (let i = 0; i < NUM_EMBERS; i++) {
    embers.push({
      x: width * 0.5 + (Math.random() - 0.5) * 450,
      y: height * 0.5 + Math.random() * 300,
      size: Math.random() * 2.2 + 0.8,
      speedY: Math.random() * 0.8 + 0.35,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.8 + 0.2,
      seed: Math.random() * 100
    });
  }

  let lastTime = 0;

  function render(time) {
    // 60fps limit logic
    const dt = time - lastTime;
    if (dt < 14) {
      requestAnimationFrame(render);
      return;
    }
    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    // Smooth lerp rotation based on mouse
    currentRotX += (targetRotX - currentRotX) * 0.05;
    currentRotY += (targetRotY - currentRotY) * 0.05;

    const cosX = Math.cos(currentRotX);
    const sinX = Math.sin(currentRotX);
    const cosY = Math.cos(currentRotY);
    const sinY = Math.sin(currentRotY);

    const projectedNodes = [];
    const halfW = width / 2;
    const halfH = height / 2;

    // Project 3D nodes
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];

      // Drift in 3D
      node.x += node.vx;
      node.y += node.vy;
      node.z += node.vz;

      if (node.x > 550) node.x = -550;
      if (node.x < -550) node.x = 550;
      if (node.y > 450) node.y = -450;
      if (node.y < -450) node.y = 450;
      if (node.z > 400) node.z = -400;
      if (node.z < -400) node.z = 400;

      // 3D Rotation around Y & X
      const x1 = node.x * cosY + node.z * sinY;
      const z1 = -node.x * sinY + node.z * cosY;
      const y2 = node.y * cosX - z1 * sinX;
      const z2 = node.y * sinX + z1 * cosX;

      const scale = FOV / (FOV + z2 + 500);

      if (scale > 0) {
        const projX = halfW + x1 * scale;
        const projY = halfH + y2 * scale;
        const radius = node.baseRadius * scale;
        const alpha = Math.max(0.12, Math.min(0.85, (z2 + 400) / 800));

        projectedNodes.push({
          x: projX,
          y: projY,
          radius,
          alpha,
          colorType: node.colorType
        });
      }
    }

    // Draw connection lines with squared distance optimization
    ctx.lineWidth = 0.8;
    const numProj = projectedNodes.length;

    for (let i = 0; i < numProj; i++) {
      const p1 = projectedNodes[i];
      for (let j = i + 1; j < numProj; j++) {
        const p2 = projectedNodes[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < MAX_DIST_SQ) {
          const dist = Math.sqrt(distSq);
          const lineAlpha = (1 - dist / MAX_DIST) * 0.18 * ((p1.alpha + p2.alpha) / 2);
          ctx.strokeStyle = `rgba(239, 68, 68, ${lineAlpha})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    // Additive glow rendering for nodes
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < numProj; i++) {
      const p = projectedNodes[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

      let color = '239, 68, 68';
      if (p.colorType === 'orange') color = '249, 115, 22';
      if (p.colorType === 'violet') color = '139, 92, 246';

      ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
      ctx.shadowColor = `rgba(${color}, 0.9)`;
      ctx.shadowBlur = 8 * p.radius;
      ctx.fill();
    }

    // Draw 3D embers rising with sinusoidal drift
    for (let i = 0; i < embers.length; i++) {
      const ember = embers[i];
      ember.y -= ember.speedY;
      ember.x += Math.sin((time * 0.001) + ember.seed) * 0.4;
      ember.alpha -= 0.0015;

      if (ember.y < height * 0.25 || ember.alpha <= 0) {
        ember.y = height * 0.75 + Math.random() * 150;
        ember.x = halfW + (Math.random() - 0.5) * 450;
        ember.alpha = Math.random() * 0.7 + 0.3;
      }

      ctx.beginPath();
      ctx.arc(ember.x, ember.y, ember.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(249, 115, 22, ${ember.alpha})`;
      ctx.shadowColor = 'rgba(239, 68, 68, 0.9)';
      ctx.shadowBlur = 10;
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    ctx.globalCompositeOperation = 'source-over';

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

/* ========================================================
   2. CINEMATIC 3D SHUTTER TRANSITION & SCROLL SPY
   ======================================================== */
function initNavigationAndScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const dockBtns = document.querySelectorAll('.dock-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const transitionOverlay = document.getElementById('transition-overlay');
  const hudTargetName = document.getElementById('hud-target-name');

  const pageNameMap = {
    home: 'COMMAND DECK',
    about: 'ABOUT ME',
    skills: 'TECH ARSENAL',
    projects: 'PROJECTS MATRIX',
    experience: 'CAREER TIMELINE',
    education: 'ACADEMICS',
    certifications: 'CREDENTIALS & HONORS',
    contact: 'COMM CHANNEL'
  };

  let isTransitioning = false;

  // Trigger cinematic 3D shutter transition
  function trigger3DTransition(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target || isTransitioning) return;

    isTransitioning = true;

    // Set HUD Target text
    if (hudTargetName) {
      hudTargetName.textContent = pageNameMap[sectionId] || sectionId.toUpperCase();
    }

    // Close 3D Shutters
    if (transitionOverlay) {
      transitionOverlay.classList.add('active');
    }

    // At peak shutter close (240ms), scroll seamlessly to target section
    setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth' });
      history.pushState(null, null, `#${sectionId}`);
      updateActive(sectionId);
    }, 240);

    // Open 3D Shutters
    setTimeout(() => {
      if (transitionOverlay) {
        transitionOverlay.classList.remove('active');
      }
      isTransitioning = false;
    }, 550);
  }

  function updateActive(activeId) {
    dockBtns.forEach((btn) => {
      const page = btn.getAttribute('data-page');
      if (page === activeId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    navLinks.forEach((link) => {
      const page = link.getAttribute('data-page') || link.getAttribute('href')?.replace('#', '');
      if (page === activeId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // Floating dock button clicks
  dockBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const page = btn.getAttribute('data-page');
      if (page) trigger3DTransition(page);
    });
  });

  // Top nav link clicks
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const page = link.getAttribute('data-page') || link.getAttribute('href')?.replace('#', '');
      if (page) {
        e.preventDefault();
        trigger3DTransition(page);
        const navMenu = document.getElementById('nav-menu');
        if (navMenu) navMenu.classList.remove('open');
      }
    });
  });

  // Internal anchor buttons (Explore Projects, Connect With Me, Logo)
  document.querySelectorAll('a[href^="#"], [data-page]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const page = el.getAttribute('data-page') || el.getAttribute('href')?.replace('#', '');
      if (page && document.getElementById(page)) {
        e.preventDefault();
        trigger3DTransition(page);
      }
    });
  });

  // Keyboard Navigation: Keys 1 to 8 jump with 3D transition
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    const pages = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact'];
    if (e.key >= '1' && e.key <= '8') {
      const idx = parseInt(e.key, 10) - 1;
      if (pages[idx]) trigger3DTransition(pages[idx]);
    }
  });

  // IntersectionObserver to sync nav & dock seamlessly as user scrolls down
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -50% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (id) updateActive(id);
      }
    });
  }, observerOptions);

  sections.forEach((sec) => observer.observe(sec));

  // Handle URL hash on initial load
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(hash)) {
    setTimeout(() => {
      trigger3DTransition(hash);
    }, 200);
  }
}

/* ========================================================
   3. 3D INTERACTIVE TILT FOR CARDS WITH GLARE
   ======================================================== */
function init3DCardTilt() {
  const cards = document.querySelectorAll('.tilt-card-3d');

  cards.forEach((card) => {
    const glare = card.querySelector('.card-glare');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = -((y - centerY) / centerY) * 8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      if (glare) {
        const percentX = (x / rect.width) * 100;
        const percentY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(255, 255, 255, 0.16) 0%, transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* ========================================================
   4. HERO PORTRAIT & HUD 3D PARALLAX
   ======================================================== */
function initHeroParallax() {
  const portrait = document.getElementById('hero-portrait');
  const hudPortal = document.querySelector('.hero-hud-portal');
  if (!portrait) return;

  window.addEventListener('mousemove', (e) => {
    const normX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    const normY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

    portrait.style.transform = `translate3d(${-normX * 14}px, ${-normY * 10}px, 0) scale(1.02)`;
    if (hudPortal) {
      hudPortal.style.transform = `translate(-50%, -50%) translate3d(${normX * 18}px, ${normY * 14}px, 0)`;
    }
  });
}

/* ========================================================
   5. PROJECT FILTERING
   ======================================================== */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease';
            card.style.opacity = '1';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ========================================================
   6. COPY EMAIL & TOAST NOTIFICATION
   ======================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const email = 'gandikotiravi649@gmail.com';
    navigator.clipboard
      .writeText(email)
      .then(() => {
        showToast('Email copied to clipboard!', '📋');
      })
      .catch(() => {
        showToast('Failed to copy email', '❌');
      });
  });
}

function showToast(message, icon = '✅') {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastIcon = document.getElementById('toast-icon');

  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  if (toastIcon) toastIcon.textContent = icon;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ========================================================
   7. CONTACT FORM SUBMISSION
   ======================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value || 'Friend';
    showToast(`Thank you, ${name}! Your message has been sent.`, '🚀');
    form.reset();
  });
}

/* ========================================================
   8. MOBILE NAVIGATION MENU
   ======================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    toggleBtn.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
  });
}
