/**
 * Main Entry Point
 */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  if (window.PortfolioScroll) {
    window.PortfolioScroll.init();
  }
  if (window.PortfolioAnimations) {
    window.PortfolioAnimations.init();
  }
  if (window.PortfolioInteractions) {
    window.PortfolioInteractions.init();
  }
});
