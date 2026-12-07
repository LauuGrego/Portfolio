/* Formulario de contacto */
(function () {
  window.PortfolioApp = window.PortfolioApp || {};

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit');
    const submitLabel = document.getElementById('contact-submit-label');
    const statusBox = document.getElementById('contact-status');

    if (!form || !nameInput || !emailInput || !messageInput || !submitBtn || !statusBox) {
      return;
    }

    let isSubmitting = false;

    /* Validaciones */
    function setFieldError(input, message) {
      const errorId = input.getAttribute('aria-describedby');
      const errorEl = errorId ? document.getElementById(errorId) : null;
      const hasError = Boolean(message);

      input.setAttribute('aria-invalid', String(hasError));
      if (errorEl) {
        errorEl.textContent = message || '';
      }
      return !hasError;
    }

    function validateName() {
      const value = nameInput.value.trim();
      if (!value) {
        return setFieldError(nameInput, 'Ingresá tu nombre.');
      }
      if (value.length < 2) {
        return setFieldError(nameInput, 'El nombre debe tener al menos 2 caracteres.');
      }
      return setFieldError(nameInput, '');
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      if (!value) {
        return setFieldError(emailInput, 'Ingresá tu correo electrónico.');
      }
      if (!EMAIL_REGEX.test(value)) {
        return setFieldError(emailInput, 'Ingresá un correo electrónico válido.');
      }
      return setFieldError(emailInput, '');
    }

    function validateMessage() {
      const value = messageInput.value.trim();
      if (!value) {
        return setFieldError(messageInput, 'Contame brevemente en qué puedo ayudarte.');
      }
      if (value.length < 10) {
        return setFieldError(messageInput, 'El mensaje debe tener al menos 10 caracteres.');
      }
      return setFieldError(messageInput, '');
    }

    /* Estados de envío */
    function setStatus(type, text, includeEmailFallback) {
      statusBox.className = 'form-feedback';
      statusBox.textContent = '';

      if (!type) return;

      statusBox.classList.add('is-visible', 'form-feedback--' + type);
      const messageSpan = document.createElement('span');
      messageSpan.textContent = text;
      statusBox.appendChild(messageSpan);

      if (includeEmailFallback) {
        const spacer = document.createTextNode(' ');
        const mailLink = document.createElement('a');
        mailLink.href = 'mailto:lautarogrego@gmail.com';
        mailLink.textContent = 'lautarogrego@gmail.com';
        statusBox.appendChild(spacer);
        statusBox.appendChild(mailLink);
      }
    }

    function setLoadingState(loading) {
      isSubmitting = loading;
      submitBtn.disabled = loading;
      submitBtn.setAttribute('aria-busy', String(loading));
      if (submitLabel) {
        submitLabel.textContent = loading ? 'Enviando...' : 'Contactarme';
      }
    }

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);

    nameInput.addEventListener('input', function () {
      if (nameInput.getAttribute('aria-invalid') === 'true') validateName();
    });

    emailInput.addEventListener('input', function () {
      if (emailInput.getAttribute('aria-invalid') === 'true') validateEmail();
    });

    messageInput.addEventListener('input', function () {
      if (messageInput.getAttribute('aria-invalid') === 'true') validateMessage();
    });

    /* Envío */
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (isSubmitting) return;

      setStatus(null, '', false);

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (!isNameValid) {
        nameInput.focus();
        return;
      }
      if (!isEmailValid) {
        emailInput.focus();
        return;
      }
      if (!isMessageValid) {
        messageInput.focus();
        return;
      }

      setLoadingState(true);

      const controller = new AbortController();
      const timeoutId = setTimeout(function () {
        controller.abort();
      }, 12000);

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: new FormData(form),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          form.reset();
          setFieldError(nameInput, '');
          setFieldError(emailInput, '');
          setFieldError(messageInput, '');
          setStatus(
            'success',
            'Mensaje enviado correctamente. Gracias por escribir, te responderé a la brevedad.',
            false
          );
        } else {
          setStatus(
            'error',
            'No se pudo enviar el mensaje en este momento. Podés intentarlo nuevamente o escribir directamente a',
            true
          );
        }
      } catch (_error) {
        clearTimeout(timeoutId);
        setStatus(
          'error',
          'Hubo un problema de conexión al enviar el formulario. Podés reintentar o escribir directamente a',
          true
        );
      } finally {
        setLoadingState(false);
      }
    });
  }

  window.PortfolioApp.initContactForm = initContactForm;
})();
