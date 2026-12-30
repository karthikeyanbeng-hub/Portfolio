/**
 * Interactive Elements: Magnetic Buttons & Contact Form
 */
window.PortfolioInteractions = (function () {
  function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!cursor || !dot || !ring || !window.matchMedia('(pointer: fine)').matches) return;

    cursor.style.display = 'block';
    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let dotX = ringX;
    let dotY = ringY;
    const trail = [];
    for (let i = 0; i < 10; i++) {
      const particle = document.createElement('span');
      particle.className = 'cursor-trail';
      document.body.appendChild(particle);
      trail.push({ element: particle, x: dotX, y: dotY });
    }

    document.addEventListener('mousemove', (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
      dot.style.left = `${dotX}px`;
      dot.style.top = `${dotY}px`;
    });

    function moveRing() {
      ringX += (dotX - ringX) * 0.18;
      ringY += (dotY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(moveRing);
    }
    moveRing();

    function animateTrail() {
      let x = dotX;
      let y = dotY;
      trail.forEach((particle, index) => {
        particle.x += (x - particle.x) * 0.28;
        particle.y += (y - particle.y) * 0.28;
        particle.element.style.left = `${particle.x}px`;
        particle.element.style.top = `${particle.y}px`;
        particle.element.style.opacity = String((trail.length - index) / trail.length * 0.38);
        particle.element.style.transform = `translate(-50%, -50%) scale(${(trail.length - index) / trail.length})`;
        x = particle.x;
        y = particle.y;
      });
      requestAnimationFrame(animateTrail);
    }
    animateTrail();

    document.addEventListener('mousedown', () => {
      cursor.classList.add('cursor-click');
      setTimeout(() => cursor.classList.remove('cursor-click'), 180);
    });

    document.addEventListener('mouseover', (e) => {
      cursor.classList.toggle('cursor-hover', Boolean(e.target.closest('a, button, .project-card, .interest-card, .skill-world-card')));
    });
  }

  function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const subject = document.getElementById('c-subject').value.trim();
      const message = document.getElementById('c-message').value.trim();

      if (!name || !email || !subject || !message) {
        status.textContent = 'Please fill in all fields before sending.';
        status.style.color = '#F97316';
        return;
      }

      const mailto = `mailto:hello@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      status.textContent = 'Opening your email client...';
      status.style.color = '#38BDF8';
      window.location.href = mailto;
      form.reset();
    });
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    const emailEl = document.getElementById('contact-email-text');
    const feedback = document.getElementById('copy-feedback');
    if (!copyBtn || !emailEl) return;

    copyBtn.addEventListener('click', async () => {
      const email = emailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        if (feedback) {
          feedback.textContent = 'Copied!';
          setTimeout(() => { feedback.textContent = ''; }, 2000);
        }
      } catch {
        if (feedback) feedback.textContent = email;
      }
    });
  }

  function init() {
    initCustomCursor();
    initMagneticButtons();
    initContactForm();
    initCopyEmail();
  }

  return { init };
})();
