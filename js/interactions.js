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
    const dialog = document.getElementById('contact-dialog');
    const openBtn = document.getElementById('lets-connect-btn');
    const closeBtn = document.getElementById('contact-dialog-close');
    const message = document.getElementById('c-message');
    const messageCount = document.getElementById('message-count');
    if (!form || !dialog || !openBtn) return;

    message?.addEventListener('input', () => {
      if (messageCount) messageCount.textContent = `${message.value.length} / 500`;
    });

    openBtn.addEventListener('click', () => {
      status.textContent = '';
      status.style.color = '';
      dialog.showModal();
      setTimeout(() => document.getElementById('c-name')?.focus(), 50);
    });

    closeBtn?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const replyTo = document.getElementById('contact-reply-to');
      const senderEmail = document.getElementById('c-email');
      if (replyTo && senderEmail) replyTo.value = senderEmail.value.trim();

      submitBtn.disabled = true;
      status.textContent = 'Sending your message...';
      status.style.color = '#38BDF8';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        const result = await response.json();

        if (!response.ok || result.success !== true) {
          throw new Error(result.message || 'The message could not be sent.');
        }

        status.textContent = 'Message sent successfully. Thank you!';
        status.style.color = '#34D399';
        form.reset();
      } catch (error) {
        status.textContent = error.message || 'Unable to send right now. Please try again.';
        status.style.color = '#F97316';
      } finally {
        submitBtn.disabled = false;
      }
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
