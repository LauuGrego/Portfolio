/* Navegación */
(function () {
  window.PortfolioApp = window.PortfolioApp || {};

  function initNavigation() {
    const toggleBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const openIcon = document.querySelector('[data-menu-icon="open"]');
    const closeIcon = document.querySelector('[data-menu-icon="close"]');
    const navLinks = document.querySelectorAll('[data-nav-link]');
    const sections = document.querySelectorAll('main section[id]');

    function setDrawerState(isOpen) {
      if (!toggleBtn || !drawer) return;
      drawer.hidden = !isOpen;
      drawer.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
      if (openIcon && closeIcon) {
        openIcon.hidden = isOpen;
        closeIcon.hidden = !isOpen;
      }
    }

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', function () {
        const isOpen = drawer.classList.contains('is-open');
        setDrawerState(!isOpen);
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setDrawerState(false);
        });
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawerState(false);
          toggleBtn.focus();
        }
      });

      document.addEventListener('click', function (event) {
        if (!drawer.classList.contains('is-open')) return;
        const header = toggleBtn.closest('header');
        if (header && !header.contains(event.target)) {
          setDrawerState(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024 && drawer.classList.contains('is-open')) {
          setDrawerState(false);
        }
      });
    }

    /* Sección activa */
    function setActiveLink(sectionId) {
      navLinks.forEach(function (link) {
        const isMatch = link.getAttribute('data-nav-link') === sectionId;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    if (sections.length > 0) {
      let ticking = false;

      function updateActiveSection() {
        ticking = false;
        if (window.scrollY < 100) {
          setActiveLink(sections[0].id);
          return;
        }

        const threshold = window.scrollY + 140;
        let currentId = sections[0].id;

        sections.forEach(function (section) {
          if (section.offsetTop <= threshold) {
            currentId = section.id;
          }
        });

        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          currentId = sections[sections.length - 1].id;
        }

        setActiveLink(currentId);
      }

      window.addEventListener(
        'scroll',
        function () {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateActiveSection);
          }
        },
        { passive: true }
      );

      updateActiveSection();
    }
  }

  window.PortfolioApp.initNavigation = initNavigation;
})();
