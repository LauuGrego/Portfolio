/* Renderizado de caso de estudio */
(function () {
  function initCaseStudy() {
    const projectsData = (window.PortfolioApp && window.PortfolioApp.projectsData) || {};
    const projectKeys = Object.keys(projectsData);
    if (projectKeys.length === 0) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('proyecto');
    const activeKey = requestedId && projectsData[requestedId] ? requestedId : projectKeys[0];
    const project = projectsData[activeKey];

    document.title = project.title + ' — Caso de Estudio | Lautaro Gregoraschuk Schmidt';

    const headerTitle = document.getElementById('case-header-title');
    const headerLive = document.getElementById('case-header-live');
    const categoryEl = document.getElementById('case-category');
    const titleEl = document.getElementById('case-title');
    const summaryEl = document.getElementById('case-summary');
    const stackEl = document.getElementById('case-stack');
    const heroLive = document.getElementById('case-hero-live');
    const heroLiveLabel = document.getElementById('case-hero-live-label');
    const imageEl = document.getElementById('case-image');
    const problemTitleEl = document.getElementById('case-problem-title');
    const problemEl = document.getElementById('case-problem');
    const objectiveTitleEl = document.getElementById('case-objective-title');
    const objectiveEl = document.getElementById('case-objective');
    const solutionTitleEl = document.getElementById('case-solution-title');
    const solutionEl = document.getElementById('case-solution');
    const mobileFlowEl = document.getElementById('case-diagram-mobile');
    const decisionsGridEl = document.getElementById('case-decisions-grid');
    const otherGridEl = document.getElementById('case-other-grid');

    const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== '[COMPLETAR]');

    if (headerTitle) headerTitle.textContent = project.shortTitle;
    if (headerLive) {
      headerLive.hidden = !hasLiveUrl;
      if (hasLiveUrl) headerLive.href = project.liveUrl;
    }
    if (categoryEl) categoryEl.textContent = 'CASO DE ESTUDIO · ' + project.category;
    if (titleEl) titleEl.textContent = project.title;
    if (summaryEl) summaryEl.textContent = project.summary;
    if (heroLive) {
      heroLive.hidden = !hasLiveUrl;
      if (hasLiveUrl) heroLive.href = project.liveUrl;
    }
    if (heroLiveLabel) heroLiveLabel.textContent = project.liveLabel;

    if (imageEl) {
      imageEl.src = project.image;
      imageEl.alt = project.imageAlt;
    }

    if (problemTitleEl) problemTitleEl.textContent = project.problemTitle;
    if (problemEl) problemEl.textContent = project.problem;
    if (objectiveTitleEl) objectiveTitleEl.textContent = project.objectiveTitle;
    if (objectiveEl) objectiveEl.textContent = project.objective;
    if (solutionTitleEl) solutionTitleEl.textContent = project.solutionTitle;
    if (solutionEl) solutionEl.textContent = project.solution;

    /* Stack tecnológico */
    if (stackEl) {
      stackEl.textContent = '';
      project.stack.forEach(function (tech) {
        const li = document.createElement('li');
        li.className = 'chip';
        li.textContent = tech;
        stackEl.appendChild(li);
      });
    }

    /* Diagrama de arquitectura */
    if (Array.isArray(project.architectureSteps)) {
      project.architectureSteps.forEach(function (step, index) {
        const svgTitle = document.getElementById('svg-step-title-' + index);
        const svgSub = document.getElementById('svg-step-sub-' + index);
        if (svgTitle) svgTitle.textContent = step.title;
        if (svgSub) svgSub.textContent = step.subtitle;
      });

      if (mobileFlowEl) {
        mobileFlowEl.textContent = '';
        project.architectureSteps.forEach(function (step, index) {
          const stepCard = document.createElement('div');
          let stepClass = 'case-flow-step';
          if (step.variant === 'primary') stepClass += ' case-flow-step--primary';
          if (step.variant === 'highlight') stepClass += ' case-flow-step--highlight';
          stepCard.className = stepClass;

          const stepTitle = document.createElement('span');
          stepTitle.className = 'case-flow-step__title';
          stepTitle.textContent = step.title;

          const stepSub = document.createElement('span');
          stepSub.className = 'type-body-sm case-flow-step__sub';
          stepSub.textContent = step.subtitle;

          stepCard.appendChild(stepTitle);
          stepCard.appendChild(stepSub);
          mobileFlowEl.appendChild(stepCard);

          if (index < project.architectureSteps.length - 1) {
            const connector = document.createElement('div');
            connector.className =
              index === 1
                ? 'case-flow-connector case-flow-connector--secondary'
                : 'case-flow-connector';
            connector.setAttribute('aria-hidden', 'true');
            mobileFlowEl.appendChild(connector);
          }
        });
      }
    }

    /* Decisiones técnicas */
    if (decisionsGridEl && Array.isArray(project.decisions)) {
      decisionsGridEl.textContent = '';
      project.decisions.forEach(function (decision) {
        const article = document.createElement('article');
        article.className = 'decision-card';

        const heading = document.createElement('h3');
        heading.className = 'type-title-headline';
        heading.textContent = decision.title;

        const desc = document.createElement('p');
        desc.className = 'type-body-sm';
        desc.textContent = decision.description;

        article.appendChild(heading);
        article.appendChild(desc);
        decisionsGridEl.appendChild(article);
      });
    }

    /* Otros proyectos */
    if (otherGridEl) {
      otherGridEl.textContent = '';
      projectKeys.forEach(function (key) {
        if (key === activeKey) return;
        const item = projectsData[key];
        const link = document.createElement('a');
        link.href = 'caso-estudio.html?proyecto=' + encodeURIComponent(item.id);
        link.className = 'case-other-card';

        const meta = document.createElement('div');
        meta.className = 'case-other-card__meta';

        const eyebrow = document.createElement('span');
        eyebrow.className = 'eyebrow';
        eyebrow.textContent = item.category;

        const heading = document.createElement('span');
        heading.className = 'type-headline-sm';
        heading.textContent = item.title;

        meta.appendChild(eyebrow);
        meta.appendChild(heading);

        const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        arrow.setAttribute('class', 'icon icon--primary');
        arrow.setAttribute('viewBox', '0 0 24 24');
        arrow.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M5 12h14M13 6l6 6-6 6');
        arrow.appendChild(path);

        link.appendChild(meta);
        link.appendChild(arrow);
        otherGridEl.appendChild(link);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initCaseStudy);
})();
