/**
 * Horizontal Scroll Controller using GSAP & ScrollTrigger
 * Pins the main container on desktop and translates the 9-panel track horizontally.
 */
window.PortfolioScroll = (function () {
  const TOTAL_PANELS = 9;
  let scrollTween = null;
  let currentPanel = 0;

  const track = document.getElementById('panels-track');
  const container = document.getElementById('main-wrapper');
  const progressFill = document.getElementById('progress-fill');
  const progressTrack = document.querySelector('.progress-track');
  const panelNumEl = document.getElementById('current-panel-num');
  const navDots = document.querySelectorAll('.nav-dot');
  const prevBtn = document.getElementById('arrow-prev');
  const nextBtn = document.getElementById('arrow-next');
  const exploreBtn = document.getElementById('explore-work-btn');

  function isDesktop() {
    return window.innerWidth > 900;
  }

  function updateUI(progress) {
    const pct = Math.min(100, Math.max(0, progress * 100));
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', Math.round(pct));

    const idx = Math.min(TOTAL_PANELS - 1, Math.max(0, Math.round(progress * (TOTAL_PANELS - 1))));
    currentPanel = idx;

    if (panelNumEl) {
      panelNumEl.textContent = String(idx + 1).padStart(2, '0');
    }

    navDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === idx);
    });

    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === TOTAL_PANELS - 1;
  }

  function goToPanel(index) {
    const targetIdx = Math.min(TOTAL_PANELS - 1, Math.max(0, index));
    if (!isDesktop()) {
      const targetEl = document.getElementById(`panel-${targetIdx}`);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (scrollTween && scrollTween.scrollTrigger) {
      const st = scrollTween.scrollTrigger;
      const targetScroll = st.start + (st.end - st.start) * (targetIdx / (TOTAL_PANELS - 1));
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  }

  function initHorizontalScroll() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Kill existing instance on resize
    if (scrollTween) {
      if (scrollTween.scrollTrigger) scrollTween.scrollTrigger.kill();
      scrollTween.kill();
      scrollTween = null;
    }

    if (!isDesktop() || !track || !container) {
      gsap.set(track, { clearProps: 'transform' });
      return;
    }

    scrollTween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 0.8,
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateUI(self.progress)
      }
    });
  }

  function bindEvents() {
    navDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.panel, 10);
        goToPanel(idx);
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goToPanel(currentPanel - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToPanel(currentPanel + 1));
    if (exploreBtn) exploreBtn.addEventListener('click', () => goToPanel(3)); // Jump to Projects

    // Keyboard Left / Right Arrow Navigation
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToPanel(currentPanel + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPanel(currentPanel - 1);
      }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initHorizontalScroll();
        ScrollTrigger.refresh();
      }, 200);
    });
  }

  function init() {
    initHorizontalScroll();
    bindEvents();
    updateUI(0);
  }

  return { init, goToPanel };
})();
