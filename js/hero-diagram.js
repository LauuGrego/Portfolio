/* Diagrama interactivo */
(function () {
  window.PortfolioApp = window.PortfolioApp || {};

  const nodeDetails = {
    procesos: {
      title: 'Análisis y Optimización de Procesos',
      desc: 'Mapeo de flujos actuales, detección de fricciones y definición de mejoras antes de escribir código.'
    },
    ia: {
      title: 'Automatización e Inteligencia Artificial',
      desc: 'Conexión de tareas repetitivas y uso práctico de herramientas de IA para potenciar resultados.'
    },
    software: {
      title: 'Software y Soluciones Digitales',
      desc: 'Interfaces claras, aplicaciones web y arquitectura pensada para resolver necesidades reales.'
    },
    integracion: {
      title: 'Integración de Sistemas y Datos',
      desc: 'APIs REST, bases de datos relacionales y no relacionales conectadas en un ecosistema coherente.'
    }
  };

  function initHeroDiagram() {
    const titleEl = document.getElementById('hero-node-title');
    const descEl = document.getElementById('hero-node-desc');
    const interactiveNodes = document.querySelectorAll('[data-node]');

    if (!titleEl || !descEl || interactiveNodes.length === 0) return;

    function selectNode(nodeKey) {
      const detail = nodeDetails[nodeKey];
      if (!detail) return;

      titleEl.textContent = detail.title;
      descEl.textContent = detail.desc;

      interactiveNodes.forEach(function (node) {
        const isCurrent = node.getAttribute('data-node') === nodeKey;
        node.classList.toggle('is-selected', isCurrent);
        node.setAttribute('aria-pressed', String(isCurrent));
      });
    }

    interactiveNodes.forEach(function (node) {
      node.addEventListener('click', function () {
        selectNode(node.getAttribute('data-node'));
      });

      node.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectNode(node.getAttribute('data-node'));
        }
      });
    });
  }

  window.PortfolioApp.initHeroDiagram = initHeroDiagram;
})();
