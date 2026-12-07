/* Inicialización */
document.addEventListener('DOMContentLoaded', function () {
  const app = window.PortfolioApp || {};

  if (typeof app.initNavigation === 'function') {
    app.initNavigation();
  }

  if (typeof app.initHeroDiagram === 'function') {
    app.initHeroDiagram();
  }

  if (typeof app.initContactForm === 'function') {
    app.initContactForm();
  }
});
