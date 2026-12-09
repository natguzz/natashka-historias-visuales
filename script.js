/* ==========================================================================
   NATASHKA — Historias Visuales
   Interacciones y comportamiento accesible (Sitio completo)
   ========================================================================== */

(() => {
  'use strict';

  // Activa estilos de aparición progresiva solo cuando JS está disponible
  document.documentElement.classList.add('js-ready');

  /**
   * Gestiona el menú adaptable en dispositivos móviles con soporte de teclado.
   */
  function initMobileMenu() {
    const toggleBtn = document.querySelector('.menu-toggle');
    const toggleLabel = document.querySelector('.menu-toggle__label');
    const nav = document.getElementById('navegacion-principal');
    if (!toggleBtn || !nav) return;

    const navLinks = nav.querySelectorAll('.site-nav__link');
    const desktopQuery = window.matchMedia('(min-width: 769px)');

    function setMenuState(isOpen) {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
      if (toggleLabel) {
        toggleLabel.textContent = isOpen ? 'Cerrar' : 'Menú';
      }
      nav.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
    }

    toggleBtn.addEventListener('click', () => {
      const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('is-open')) {
          setMenuState(false);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      const lightbox = document.getElementById('lightbox');
      if (lightbox && !lightbox.hidden) return;
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    // Cierra el cajón móvil si el usuario redimensiona a tablet/escritorio
    const handleViewportChange = (e) => {
      if (e.matches && nav.classList.contains('is-open')) {
        setMenuState(false);
      }
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleViewportChange);
    }
  }

  /**
   * Ajusta sutilmente el borde del header al hacer scroll.
   */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /**
   * Actualiza el enlace activo de navegación según la sección visible.
   */
  function initActiveNav() {
    const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return null;
        return document.querySelector(href);
      })
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    function setActiveLink(sectionId) {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute('href') === `#${sectionId}`;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /**
   * Revelado sutil de bloques editoriales al entrar en pantalla.
   */
  function initRevealAnimations() {
    const revealItems = document.querySelectorAll('[data-reveal]');
    if (!revealItems.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px'
      }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /**
   * Controla la transición limpia entre espacio provisional y fotografía real
   * cuando el usuario incorpora y habilita sus archivos en images/.
   */
  function initMediaSlots() {
    const slots = document.querySelectorAll('[data-photo-slot]');
    slots.forEach((slot) => {
      const img = slot.querySelector('.editorial-media__img');
      if (!img) return;

      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          slot.classList.add('has-loaded-image');
        }
      };

      const markFallback = () => {
        slot.classList.remove('has-loaded-image');
        img.style.display = 'none';
      };

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markFallback();
        }
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markFallback, { once: true });
      }
    });
  }

  /**
   * Gestiona los filtros por categoría en la página Portafolio.
   */
  function initPortfolioFilters() {
    const filterContainer = document.querySelector('.portfolio-filters');
    const galleryItems = Array.from(document.querySelectorAll('#portfolio-grid .gallery-item'));
    if (!filterContainer || !galleryItems.length) return;

    const grid = document.getElementById('portfolio-grid');
    const filterButtons = Array.from(filterContainer.querySelectorAll('[data-filter]'));
    const countEl = document.getElementById('portfolio-count');
    const categoryLabels = {
      all: 'Todas las categorías',
      pasarela: 'Pasarela',
      backstage: 'Backstage',
      editoriales: 'Editoriales'
    };

    function applyFilter(filterKey) {
      const validKey = Object.prototype.hasOwnProperty.call(categoryLabels, filterKey)
        ? filterKey
        : 'all';

      if (grid) {
        grid.classList.toggle('is-filtered', validKey !== 'all');
      }

      let visibleCount = 0;

      galleryItems.forEach((item) => {
        const matches = validKey === 'all' || item.dataset.category === validKey;
        item.hidden = !matches;
        if (matches) {
          visibleCount += 1;
          item.classList.add('is-visible');
        }
      });

      filterButtons.forEach((btn) => {
        const isCurrent = btn.dataset.filter === validKey;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      if (countEl) {
        const suffix = validKey === 'all' ? '' : ` · ${categoryLabels[validKey]}`;
        const noun = visibleCount === 1 ? 'lámina' : 'láminas';
        countEl.textContent = `Mostrando ${visibleCount} ${noun}${suffix}`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'all');
      });
    });

    // Permite llegar prefiltrado desde Inicio (ej. portafolio.html?categoria=pasarela)
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get('categoria');
    applyFilter(initialCategory || 'all');
  }

  /**
   * Gestiona el visor Lightbox accesible para ampliar láminas del portafolio.
   */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const grid = document.getElementById('portfolio-grid');
    if (!lightbox || !grid) return;

    const mediaContainer = document.getElementById('lightbox-media');
    const counterEl = document.getElementById('lightbox-counter');
    const categoryEl = document.getElementById('lightbox-category');
    const titleEl = document.getElementById('lightbox-title');
    const captionEl = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const backdrop = lightbox.querySelector('[data-lightbox-close]');

    if (!mediaContainer || !closeBtn || !prevBtn || !nextBtn) return;

    const categoryLabels = {
      pasarela: 'Pasarela',
      backstage: 'Backstage',
      editoriales: 'Editoriales'
    };

    let activeItems = [];
    let currentIndex = 0;
    let lastTrigger = null;

    function formatIndex(num) {
      return String(num).padStart(2, '0');
    }

    function getVisibleItems() {
      return Array.from(grid.querySelectorAll('.gallery-item')).filter((item) => !item.hidden);
    }

    function renderSlide() {
      const item = activeItems[currentIndex];
      if (!item) return;

      const figure = item.querySelector('[data-photo-slot]');
      const img = item.querySelector('.editorial-media__img');
      const placeholderFrame = item.querySelector('.placeholder-frame');
      const richTitle = item.querySelector('.gallery-caption__title');
      const richDesc = item.querySelector('.gallery-caption__desc');
      const captionSpan = item.querySelector('.editorial-media__caption span');
      const categoryKey = item.dataset.category || '';

      mediaContainer.replaceChildren();

      if (img && (img.naturalWidth > 0 || !placeholderFrame)) {
        const enlargedImg = document.createElement('img');
        enlargedImg.className = 'lightbox__img';
        enlargedImg.src = img.currentSrc || img.src;
        enlargedImg.alt = img.alt || '';
        mediaContainer.appendChild(enlargedImg);
      } else if (placeholderFrame) {
        const box = document.createElement('div');
        box.className = 'lightbox__placeholder';
        box.appendChild(placeholderFrame.cloneNode(true));
        mediaContainer.appendChild(box);
      }

      const itemTitle =
        (richTitle && richTitle.textContent) ||
        (figure && figure.dataset.lightboxTitle) ||
        (placeholderFrame
          ? placeholderFrame.querySelector('.placeholder-frame__title')?.textContent
          : '');

      if (counterEl) {
        counterEl.textContent = `${formatIndex(currentIndex + 1)} / ${formatIndex(activeItems.length)}`;
      }
      if (categoryEl) {
        categoryEl.textContent = categoryLabels[categoryKey] || categoryKey;
      }
      if (titleEl) {
        titleEl.textContent = itemTitle || (img ? img.alt : 'Fotografía de portafolio');
      }
      if (captionEl) {
        captionEl.textContent =
          (richDesc && richDesc.textContent) ||
          (captionSpan ? captionSpan.textContent : '');
      }

      const showNav = activeItems.length > 1;
      prevBtn.hidden = !showNav;
      nextBtn.hidden = !showNav;
    }

    function openLightbox(trigger) {
      const item = trigger.closest('.gallery-item');
      activeItems = getVisibleItems();
      const idx = activeItems.indexOf(item);
      if (idx === -1) return;

      currentIndex = idx;
      lastTrigger = trigger;
      renderSlide();

      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      closeBtn.focus();
    }

    function closeLightbox() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.classList.remove('lightbox-open');
      mediaContainer.replaceChildren();
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    function stepSlide(delta) {
      if (activeItems.length <= 1) return;
      currentIndex = (currentIndex + delta + activeItems.length) % activeItems.length;
      renderSlide();
    }

    grid.addEventListener('click', (event) => {
      const trigger = event.target.closest('.editorial-media__trigger');
      if (trigger) {
        openLightbox(trigger);
      }
    });

    closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) {
      backdrop.addEventListener('click', closeLightbox);
    }
    prevBtn.addEventListener('click', () => stepSlide(-1));
    nextBtn.addEventListener('click', () => stepSlide(1));

    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepSlide(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepSlide(1);
      } else if (event.key === 'Tab') {
        const focusables = [closeBtn, prevBtn, nextBtn].filter((el) => !el.hidden);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /**
   * Valida de forma accesible el formulario de consultas en Contacto.
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');
    if (!form || !statusEl) return;

    const fields = [
      {
        input: document.getElementById('nombre'),
        error: document.getElementById('error-nombre'),
        validate: (val) => (val.trim().length >= 2 ? '' : 'Por favor, escribe tu nombre o el de tu marca.')
      },
      {
        input: document.getElementById('correo'),
        error: document.getElementById('error-correo'),
        validate: (val) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
            ? ''
            : 'Ingresa un correo electrónico válido.'
      },
      {
        input: document.getElementById('tipo-proyecto'),
        error: document.getElementById('error-tipo-proyecto'),
        validate: (val) => (val.trim() !== '' ? '' : 'Selecciona el tipo de proyecto que te interesa.')
      },
      {
        input: document.getElementById('mensaje'),
        error: document.getElementById('error-mensaje'),
        validate: (val) =>
          val.trim().length >= 10
            ? ''
            : 'Cuéntanos brevemente tu idea o fecha tentativa (mínimo 10 caracteres).'
      }
    ];

    function validateField(field) {
      if (!field.input || !field.error) return true;
      const message = field.validate(field.input.value);
      field.error.textContent = message;
      field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
      return message === '';
    }

    fields.forEach((field) => {
      if (!field.input) return;
      field.input.addEventListener('blur', () => validateField(field));
      field.input.addEventListener('input', () => {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      statusEl.hidden = true;

      let firstInvalid = null;
      fields.forEach((field) => {
        const isValid = validateField(field);
        if (!isValid && !firstInvalid && field.input) {
          firstInvalid = field.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const nombre = fields[0].input.value.trim();
      const proyecto = fields[2].input.value;

      statusEl.textContent = `Gracias, ${nombre}. Tu consulta sobre "${proyecto}" pasó la validación local. Nota: este sitio aún no tiene un servicio de envío conectado; para recibir mensajes reales es necesario integrar un servicio de formularios o correo oficial.`;
      statusEl.hidden = false;
      form.reset();
      fields.forEach((field) => {
        if (field.input) field.input.removeAttribute('aria-invalid');
      });
    });
  }

  /**
   * Mantiene actualizado el año del pie de página.
   */
  function initCurrentYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initHeaderScroll();
    initActiveNav();
    initRevealAnimations();
    initMediaSlots();
    initPortfolioFilters();
    initLightbox();
    initContactForm();
    initCurrentYear();
  });
})();
