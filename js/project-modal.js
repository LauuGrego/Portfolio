/* Modal de proyectos */
(function () {
  window.PortfolioApp = window.PortfolioApp || {};

  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const dismissButtons = document.querySelectorAll('[data-modal-dismiss]');
    const triggers = document.querySelectorAll('[data-project-detail]');
    const projectsData = window.PortfolioApp.projectsData || {};

    if (!modal || triggers.length === 0) return;

    const categoryEl = document.getElementById('modal-project-category');
    const titleEl = document.getElementById('modal-project-title');
    const imgEl = document.getElementById('modal-project-img');
    const summaryEl = document.getElementById('modal-project-summary');
    const problemEl = document.getElementById('modal-project-problem');
    const solutionEl = document.getElementById('modal-project-solution');
    const decisionsList = document.getElementById('modal-project-decisions');
    const stackList = document.getElementById('modal-project-stack');
    const liveLink = document.getElementById('modal-live-link');
    const liveLabel = document.getElementById('modal-live-label');
    const repoLink = document.getElementById('modal-repo-link');

    let lastFocusedTrigger = null;

    function renderProject(projectKey) {
      const project = projectsData[projectKey];
      if (!project) return false;

      categoryEl.textContent = project.category;
      titleEl.textContent = project.title;
      imgEl.src = project.image;
      imgEl.alt = project.imageAlt;
      summaryEl.textContent = project.summary;
      problemEl.textContent = project.problem;
      solutionEl.textContent = project.solution;

      decisionsList.textContent = '';
      project.decisions.forEach(function (item) {
        const li = document.createElement('li');
        li.className = 'project-modal__decision-item';
        li.textContent = item;
        decisionsList.appendChild(li);
      });

      stackList.textContent = '';
      project.stack.forEach(function (tech) {
        const li = document.createElement('li');
        li.className = 'chip chip--muted';
        li.textContent = tech;
        stackList.appendChild(li);
      });

      liveLink.href = project.liveUrl;
      liveLabel.textContent = project.liveLabel;
      repoLink.href = project.repoUrl;

      return true;
    }

    function openModal(projectKey, triggerEl) {
      if (!renderProject(projectKey)) return;
      lastFocusedTrigger = triggerEl;
      if (typeof modal.showModal === 'function') {
        modal.showModal();
      } else {
        modal.setAttribute('open', '');
      }
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeModal() {
      if (typeof modal.close === 'function') {
        modal.close();
      } else {
        modal.removeAttribute('open');
      }
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
        lastFocusedTrigger = null;
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const key = trigger.getAttribute('data-project-detail');
        openModal(key, trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    dismissButtons.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    modal.addEventListener('cancel', function () {
      if (lastFocusedTrigger) {
        const restoreTarget = lastFocusedTrigger;
        lastFocusedTrigger = null;
        requestAnimationFrame(function () {
          restoreTarget.focus();
        });
      }
    });
  }

  window.PortfolioApp.initProjectModal = initProjectModal;
})();
