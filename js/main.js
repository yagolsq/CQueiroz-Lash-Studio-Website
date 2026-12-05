document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* ------------------------------------------------------------------------
     2. Appointment Request Form + Confirmation Pop-up
     ------------------------------------------------------------------------ */
  const appointmentForm = document.getElementById('appointmentForm');
  const confirmModal = document.getElementById('confirmModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal(title, message) {
    if (!confirmModal) return;
    if (modalTitle) modalTitle.textContent = title;
    if (modalMessage) modalMessage.textContent = message;
    confirmModal.hidden = false;
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeModal() {
    if (!confirmModal) return;
    confirmModal.hidden = true;
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (confirmModal) {
    confirmModal.addEventListener('click', (e) => {
      if (e.target === confirmModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && confirmModal && !confirmModal.hidden) {
      closeModal();
    }
  });

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = document.getElementById('clientName')?.value.trim() || '';
      const emailVal = document.getElementById('clientEmail')?.value.trim() || '';

      if (!nameVal || !emailVal) {
        openModal(
          'Just one more thing',
          'Add your name and email, then try again.'
        );
        return;
      }

      openModal(
        'Your Request Preview',
        `Thanks, ${nameVal}! This is a preview for the project, so your request hasn’t been sent. Message me on WhatsApp to book for real.`
      );
      appointmentForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     3. Organic Blob Cursor Reveal, Velocity Trails, Waves & Color Inversion
     ------------------------------------------------------------------------ */
  const hero = document.getElementById('hero');
  const revealLayer = document.getElementById('revealLayer');
  const canvas = document.getElementById('blobCanvas');
  const parallaxEl = document.querySelector('[data-parallax]');
  const waves = document.querySelectorAll('.wave-line');

  const invertibleElements = [
    document.querySelector('.brand-mark'),
    document.querySelector('.main-nav'),
    document.querySelector('.hero-content'),
    ...document.querySelectorAll('.hero-socials a')
  ].filter(Boolean);

  if (!hero || !revealLayer || !canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = hero.offsetWidth);
  let height = (canvas.height = hero.offsetHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = hero.offsetWidth;
    height = canvas.height = hero.offsetHeight;
  });

  let mouseX = width / 2;
  let mouseY = height / 2;
  let blobX = mouseX;
  let blobY = mouseY;
  let prevX = mouseX;
  let prevY = mouseY;
  let isHovering = false;
  let currentRadius = 0;
  const maxRadius = 135;

  const trails = [];

  hero.addEventListener('mouseenter', (e) => {
    const rect = hero.getBoundingClientRect();
    mouseX = blobX = prevX = e.clientX - rect.left;
    mouseY = blobY = prevY = e.clientY - rect.top;
    isHovering = true;
  });

  hero.addEventListener('mouseleave', () => {
    isHovering = false;
  });

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    isHovering = true;

    const normX = (mouseX / width - 0.5) * 2;
    const normY = (mouseY / height - 0.5) * 2;

    if (parallaxEl) {
      const strength = Number(parallaxEl.dataset.parallax) || 16;
      parallaxEl.style.transform = `translate3d(${-normX * strength}px, ${-normY * strength}px, 0)`;
    }

    waves.forEach((wave, index) => {
      const factor = (index + 1) * 6;
      wave.style.transform = `translate3d(${-normX * factor}px, ${-normY * factor}px, 0)`;
    });
  });

  function checkElementOverlap(cx, cy, radius) {
    invertibleElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const heroRect = hero.getBoundingClientRect();

      const closestX = Math.max(rect.left - heroRect.left, Math.min(cx, rect.right - heroRect.left));
      const closestY = Math.max(rect.top - heroRect.top, Math.min(cy, rect.bottom - heroRect.top));

      const dist = Math.hypot(cx - closestX, cy - closestY);
      const isOverlapping = isHovering && radius > 20 && dist < radius * 0.85;

      el.classList.toggle('is-inverted', isOverlapping);
    });
  }

  function animate() {
    blobX += (mouseX - blobX) * 0.14;
    blobY += (mouseY - blobY) * 0.14;

    const targetRadius = isHovering ? maxRadius : 0;
    currentRadius += (targetRadius - currentRadius) * 0.12;

    const vx = blobX - prevX;
    const vy = blobY - prevY;
    const speed = Math.hypot(vx, vy);
    prevX = blobX;
    prevY = blobY;

    if (isHovering && speed > 1.8) {
      const count = Math.min(3, Math.floor(speed / 6) + 1);
      for (let i = 0; i < count; i++) {
        trails.push({
          x: blobX + (Math.random() - 0.5) * 18,
          y: blobY + (Math.random() - 0.5) * 18,
          r: Math.min(55, 18 + speed * 1.4),
          alpha: 0.9
        });
      }
    }

    revealLayer.style.clipPath = `circle(${currentRadius.toFixed(1)}px at ${blobX.toFixed(1)}px ${blobY.toFixed(1)}px)`;

    ctx.clearRect(0, 0, width, height);

    if (currentRadius > 1) {
      ctx.fillStyle = '#8c6d53';
      ctx.beginPath();
      ctx.arc(blobX, blobY, currentRadius * 0.92, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = trails.length - 1; i >= 0; i--) {
      const t = trails[i];
      t.r *= 0.92;
      t.alpha *= 0.88;

      if (t.r < 2 || t.alpha < 0.04) {
        trails.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = t.alpha;
      ctx.fillStyle = '#8c6d53';
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    checkElementOverlap(blobX, blobY, currentRadius);

    requestAnimationFrame(animate);
  }

  

  animate();
});
/* ==========================================================================
   InsidePOV 3D Carousel — Drag to Rotate Only
   ========================================================================== */
(function initInsidePovCarousels() {
  const carousels = document.querySelectorAll("[data-pov-carousel]");
  if (!carousels.length) return;

  const DRAG_SENSITIVITY = 0.28;
  const INERTIA_FRICTION = 0.94;
  const MIN_VELOCITY = 0.01;

  carousels.forEach((carousel) => {
    const cards = carousel.querySelectorAll(".pov-card");
    if (!cards.length) return;

    let rotation = 0;
    let velocity = 0;
    let lastX = 0;
    let isDragging = false;
    let rafId = null;

    const step = 360 / cards.length;
    carousel.style.setProperty("--pov-step", `${step}deg`);
    carousel.style.setProperty("--pov-rotation", "0deg");
    carousel.classList.add("is-paused");

    function setRotation(nextDeg) {
      rotation = nextDeg;
      carousel.style.setProperty("--pov-rotation", `${rotation}deg`);
    }

    function tick() {
      if (!isDragging && Math.abs(velocity) > MIN_VELOCITY) {
        rotation += velocity;
        velocity *= INERTIA_FRICTION;
        setRotation(rotation);
      }
      rafId = window.requestAnimationFrame(tick);
    }

    carousel.addEventListener("pointerdown", (event) => {
      isDragging = true;
      lastX = event.clientX;
      velocity = 0;
      carousel.classList.add("is-dragging");
      carousel.classList.remove("is-paused");
      try {
        carousel.setPointerCapture(event.pointerId);
      } catch (_) {}
    });

    carousel.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const dx = event.clientX - lastX;
      const deltaDeg = dx * DRAG_SENSITIVITY;
      velocity = deltaDeg;
      lastX = event.clientX;
      setRotation(rotation + deltaDeg);
    });

    const endDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      carousel.classList.remove("is-dragging");
      carousel.classList.add("is-paused");
      if (event && typeof event.pointerId === "number") {
        try {
          carousel.releasePointerCapture(event.pointerId);
        } catch (_) {}
      }
    };

    carousel.addEventListener("pointerup", endDrag);
    carousel.addEventListener("pointercancel", endDrag);

    rafId = window.requestAnimationFrame(tick);
  });
})();