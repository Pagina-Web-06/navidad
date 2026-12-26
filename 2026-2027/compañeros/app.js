/* ==========================================================================
   Navidad · Compañeros de Clase
   Lógica de la aplicación · Datos → módulos → interfaz
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATOS (capa de negocio)
     ------------------------------------------------------------------------ */
  const GROUP_PHOTOS = [
    {
      id: 'g1', folder: 'grupo', folderLabel: 'Grupo', category: 'grupo', categoryLabel: 'Foto de grupo',
      title: 'El grupo que se volvió equipo',
      caption: 'Todos juntos, como mejor nos sale.',
      alt: 'Grupo de compañeros posa dentro del salón frente al pizarrón.',
      thumb: 'assets/img/grupo/g1-thumb.webp', full: 'assets/img/grupo/g1-full.webp',
      width: 1486, height: 672, cardRatio: 2.03
    },
    {
      id: 'g2', folder: 'grupo', folderLabel: 'Grupo', category: 'grupo', categoryLabel: 'Foto de grupo',
      title: 'Risas que no caben en la foto',
      caption: 'La clase completa, en su mejor versión.',
      alt: 'Gran grupo de compañeros posa sonriente alrededor de las mesas del aula.',
      thumb: 'assets/img/grupo/g2-thumb.webp', full: 'assets/img/grupo/g2-full.webp',
      width: 1344, height: 766, cardRatio: 1.72
    },
    {
      id: 'g3', folder: 'grupo', folderLabel: 'Grupo', category: 'grupo', categoryLabel: 'Foto de grupo',
      title: 'Con esfuerzo y diploma',
      caption: 'El resultado de meses compartiendo salón.',
      alt: 'Gran grupo de compañeros posa con sus certificados durante una celebración.',
      thumb: 'assets/img/grupo/g3-thumb.webp', full: 'assets/img/grupo/g3-full.webp',
      width: 1363, height: 704, cardRatio: 1.85
    },
    {
      id: 'g4', folder: 'grupo', folderLabel: 'Grupo', category: 'grupo', categoryLabel: 'Foto de grupo',
      title: 'Nuestro gran recuerdo',
      caption: 'Porque hay momentos que merecen quedarse para siempre.',
      alt: 'Grupo numeroso de compañeros posa con certificados frente a un mural.',
      thumb: 'assets/img/grupo/g4-thumb.webp', full: 'assets/img/grupo/g4-full.webp',
      width: 1241, height: 800, cardRatio: 1.55
    },
    {
      id: 'g5', folder: 'grupo', folderLabel: 'Grupo', category: 'grupo', categoryLabel: 'Foto de grupo',
      title: 'Con la camiseta bien puesta',
      caption: 'Representando a nuestra clase en cada reto.',
      alt: 'Compañeros con uniforme azul posan en varias filas durante un evento.',
      thumb: 'assets/img/grupo/g5-thumb.webp', full: 'assets/img/grupo/g5-full.webp',
      width: 1243, height: 832, cardRatio: 1.5
    },
    {
      id: 'g6', folder: 'grupo', folderLabel: 'Grupo', category: 'grupo', categoryLabel: 'Foto de grupo',
      title: 'Equipo, equipo, equipo',
      caption: 'Los que siempre sumaron.',
      alt: 'Grupo de compañeros con uniforme azul posa sonriente durante un evento.',
      thumb: 'assets/img/grupo/g6-thumb.webp', full: 'assets/img/grupo/g6-full.webp',
      width: 1152, height: 883, cardRatio: 1.3
    },
    {
      id: 'g7', folder: 'grupo', folderLabel: 'Grupo', category: 'grupo', categoryLabel: 'Foto de grupo',
      title: 'Tarde de patio, tarde de risas',
      caption: 'Los recreos también se extrañan.',
      alt: 'Compañeros sentados alrededor de una mesa conversan y posan en el patio.',
      thumb: 'assets/img/grupo/g7-thumb.webp', full: 'assets/img/grupo/g7-full.webp',
      width: 1177, height: 864, cardRatio: 1.38
    }
  ];

  const CLASS_PHOTOS = [
    {
      id: 'c01', catalog: 1, folder: 'clase', folderLabel: 'Compañeros', category: 'exposiciones', categoryLabel: 'Exposiciones',
      title: 'Proceso de desarrollo de software',
      caption: 'Siete mentes, una lámina y muchas horas de trabajo en equipo.',
      alt: 'Siete compañeros posan frente al pizarrón con una lámina sobre el desarrollo de software.',
      thumb: 'assets/img/clase/c01-thumb.webp', full: 'assets/img/clase/c01-full.webp', width: 1225, height: 800
    },
    {
      id: 'c02', catalog: 2, folder: 'clase', folderLabel: 'Compañeros', category: 'exposiciones', categoryLabel: 'Exposiciones',
      title: 'Del aula al proyecto',
      caption: 'Presentando ideas y defendiendo el esfuerzo de todo el equipo.',
      alt: 'Cinco compañeros con uniforme azul presentan una lámina sobre desarrollo de software.',
      thumb: 'assets/img/clase/c02-thumb.webp', full: 'assets/img/clase/c02-full.webp', width: 1273, height: 768
    },
    {
      id: 'c03', catalog: 3, folder: 'clase', folderLabel: 'Compañeros', category: 'exposiciones', categoryLabel: 'Exposiciones',
      title: 'Análisis y diseño de sistemas',
      caption: 'Una exposición que nos costó sudor... y nos dejó orgullo.',
      alt: 'Seis compañeros posan alrededor de una lámina grande sobre el proceso de desarrollo de software.',
      thumb: 'assets/img/clase/c03-thumb.webp', full: 'assets/img/clase/c03-full.webp', width: 1344, height: 761
    },
    {
      id: 'c04', catalog: 4, folder: 'clase', folderLabel: 'Compañeros', category: 'exposiciones', categoryLabel: 'Exposiciones',
      title: 'Ideas que tomaron forma',
      caption: 'Cada lámina guardaba semanas de trabajo, pruebas y risas.',
      alt: 'Compañeros sostienen varias láminas de proyectos de software frente al pizarrón.',
      thumb: 'assets/img/clase/c04-thumb.webp', full: 'assets/img/clase/c04-full.webp', width: 1254, height: 800
    },
    {
      id: 'c05', catalog: 5, folder: 'clase', folderLabel: 'Compañeros', category: 'exposiciones', categoryLabel: 'Exposiciones',
      title: 'El proceso, paso a paso',
      caption: 'Tres compañeros y una explicación que valía su peso en oro.',
      alt: 'Tres compañeros presentan una lámina titulada Proceso del Desarrollo del Software.',
      thumb: 'assets/img/clase/c05-thumb.webp', full: 'assets/img/clase/c05-full.webp', width: 1216, height: 822
    },
    {
      id: 'c06', catalog: 6, folder: 'clase', folderLabel: 'Compañeros', category: 'comunidad', categoryLabel: 'Nuestro equipo',
      title: 'Nuestro equipo',
      caption: 'Con el uniforme puesto y el corazón contento.',
      alt: 'Grupo de compañeros con uniforme azul posa sonriente frente al mural de un evento.',
      thumb: 'assets/img/clase/c06-thumb.webp', full: 'assets/img/clase/c06-full.webp', width: 1184, height: 845
    },
    {
      id: 'c07', catalog: 7, folder: 'clase', folderLabel: 'Compañeros', category: 'comunidad', categoryLabel: 'Nuestro equipo',
      title: 'Certificados en mano',
      caption: 'El esfuerzo siempre encuentra su recompensa.',
      alt: 'Compañeros con uniforme azul muestran sus certificados durante un evento.',
      thumb: 'assets/img/clase/c07-thumb.webp', full: 'assets/img/clase/c07-full.webp', width: 1056, height: 941
    },
    {
      id: 'c08', catalog: 8, folder: 'clase', folderLabel: 'Compañeros', category: 'comunidad', categoryLabel: 'Nuestro equipo',
      title: 'Recreo, sol y risas',
      caption: 'Los mejores momentos casi nunca salen en el pizarrón.',
      alt: 'Grupo de compañeros conversa y posa en el patio del centro de estudios.',
      thumb: 'assets/img/clase/c08-thumb.webp', full: 'assets/img/clase/c08-full.webp', width: 1248, height: 830
    },
    {
      id: 'c09', catalog: 9, folder: 'clase', folderLabel: 'Compañeros', category: 'comunidad', categoryLabel: 'Nuestro equipo',
      title: 'Los que suman',
      caption: 'Un equipo que aprendió a levantarse junto.',
      alt: 'Compañeros con uniforme azul posan frente al mural de un evento académico.',
      thumb: 'assets/img/clase/c09-thumb.webp', full: 'assets/img/clase/c09-full.webp', width: 1158, height: 864
    },
    {
      id: 'c10', catalog: 10, folder: 'clase', folderLabel: 'Compañeros', category: 'graduacion', categoryLabel: 'Graduación',
      title: 'Graduadas y orgullosas',
      caption: 'Cuatro amigas, una misma meta cumplida.',
      alt: 'Cuatro compañeras graduadas con birrete y estola azul sonríen frente a un fondo floral.',
      thumb: 'assets/img/clase/c10-thumb.webp', full: 'assets/img/clase/c10-full.webp', width: 1056, height: 953
    },
    {
      id: 'c11', catalog: 11, folder: 'clase', folderLabel: 'Compañeros', category: 'graduacion', categoryLabel: 'Graduación',
      title: 'Dos que llegaron lejos',
      caption: 'Compañeras de camino, ahora con birrete y estola.',
      alt: 'Dos compañeras graduadas con birrete y estola azul posan de pie.',
      thumb: 'assets/img/clase/c11-thumb.webp', full: 'assets/img/clase/c11-full.webp', width: 826, height: 1216
    },
    {
      id: 'c12', catalog: 12, folder: 'clase', folderLabel: 'Compañeros', category: 'graduacion', categoryLabel: 'Graduación',
      title: 'Orgullo que se comparte',
      caption: 'Cuatro compañeros, una misma estola y miles de recuerdos.',
      alt: 'Cuatro compañeros graduados con estolas azules posan en las escaleras del recinto.',
      thumb: 'assets/img/clase/c12-thumb.webp', full: 'assets/img/clase/c12-full.webp', width: 1056, height: 945
    },
    {
      id: 'c13', catalog: 13, folder: 'clase', folderLabel: 'Compañeros', category: 'equipo', categoryLabel: 'Trabajo en equipo',
      title: 'Manos a la obra',
      caption: 'Probando, fallando y volviendo a intentar.',
      alt: 'Tres compañeros manipulan cables y componentes electrónicos en una mesa del aula.',
      thumb: 'assets/img/clase/c13-thumb.webp', full: 'assets/img/clase/c13-full.webp', width: 1152, height: 892
    },
    {
      id: 'c14', catalog: 14, folder: 'clase', folderLabel: 'Compañeros', category: 'equipo', categoryLabel: 'Trabajo en equipo',
      title: 'Ideas en ronda',
      caption: 'Cuando el equipo se sienta junto, todo fluye.',
      alt: 'Compañeros alrededor de una mesa trabajan con cables y piezas de electrónica.',
      thumb: 'assets/img/clase/c14-thumb.webp', full: 'assets/img/clase/c14-full.webp', width: 960, height: 1052
    },
    {
      id: 'c15', catalog: 15, folder: 'clase', folderLabel: 'Compañeros', category: 'equipo', categoryLabel: 'Trabajo en equipo',
      title: 'Práctica en el aula',
      caption: 'Aprender haciendo, siempre juntos.',
      alt: 'Compañeros de pie alrededor de las mesas durante una práctica en el aula.',
      thumb: 'assets/img/clase/c15-thumb.webp', full: 'assets/img/clase/c15-full.webp', width: 1152, height: 864
    },
    {
      id: 'c16', catalog: 16, folder: 'clase', folderLabel: 'Compañeros', category: 'equipo', categoryLabel: 'Trabajo en equipo',
      title: 'Cabeza en el proyecto',
      caption: 'Todos aportando su granito de arena.',
      alt: 'Varios compañeros inclinados sobre una mesa colaboran en una actividad de clase.',
      thumb: 'assets/img/clase/c16-thumb.webp', full: 'assets/img/clase/c16-full.webp', width: 1152, height: 883
    },
    {
      id: 'c17', catalog: 17, folder: 'clase', folderLabel: 'Compañeros', category: 'equipo', categoryLabel: 'Trabajo en equipo',
      title: 'Conectados',
      caption: 'Cables, risas y una que otra chispa de genialidad.',
      alt: 'Cuatro compañeros trabajan con cables y componentes electrónicos alrededor de una mesa.',
      thumb: 'assets/img/clase/c17-thumb.webp', full: 'assets/img/clase/c17-full.webp', width: 1102, height: 896
    }
  ];

  /* ------------------------------------------------------------------------
     2. UTILIDADES
     ------------------------------------------------------------------------ */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const pad2 = value => String(value).padStart(2, '0');
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReduced = () => motionQuery.matches;

  const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = value => String(value).replace(/[&<>"']/g, char => ESCAPES[char]);

  // Cada consumidor tiene su propio temporizador para que ningún resize cancele a otro.
  const onDebouncedResize = callback => {
    let timer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(callback, 140);
    }, { passive: true });
  };

  // Las imágenes del HTML generado se muestran con un fundido suave al cargar.
  const hydrateImages = container => {
    $$('img[data-fade]', container).forEach(img => {
      if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');
    });
  };
  document.addEventListener('load', event => {
    const target = event.target;
    if (target && target.tagName === 'IMG' && target.hasAttribute('data-fade')) {
      target.classList.add('is-loaded');
    }
  }, true);

  /* ------------------------------------------------------------------------
     3. REVELADO AL SCROLL
     ------------------------------------------------------------------------ */
  const Reveal = (() => {
    let observer = null;

    function init() {
      if (prefersReduced() || !('IntersectionObserver' in window)) {
        $$('[data-reveal]').forEach(el => el.classList.add('is-visible'));
        observer = null;
        return;
      }
      observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });
      $$('[data-reveal]').forEach(el => observer.observe(el));
    }

    function observe(element) {
      if (!observer) {
        element.classList.add('is-visible');
        return;
      }
      observer.observe(element);
    }

    return { init, observe };
  })();

  /* ------------------------------------------------------------------------
     4. INTERFAZ GENERAL: cabecera, menú, anclas y scrollspy
     ------------------------------------------------------------------------ */
  const UI = (() => {
    let header, menuDialog, menuToggle, menuClose;
    let lastProgress = -1;
    let docMax = 1;

    function setActive(id) {
      $$('[data-nav]').forEach(link => {
        const active = link.dataset.nav === id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function scrollToTarget(target) {
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - (target.id === 'inicio' ? 0 : headerH + 8);
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? 'auto' : 'smooth' });
    }

    function closeMenu() {
      if (!menuDialog || !menuDialog.open) return;
      if (typeof menuDialog.close === 'function') menuDialog.close();
      // El evento «close» puede llegar en el siguiente turno; liberamos el scroll ya
      // para que el desplazamiento al ancla funcione en todos los navegadores.
      document.body.classList.remove('menu-open');
    }

    function initMenu() {
      menuDialog = $('#menu-dialog');
      menuToggle = $('#menu-toggle');
      menuClose = $('#menu-close');
      if (!menuDialog || !menuToggle || typeof menuDialog.showModal !== 'function') return;

      menuToggle.addEventListener('click', () => {
        menuDialog.showModal();
        document.body.classList.add('menu-open');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Cerrar menú');
      });

      menuClose.addEventListener('click', closeMenu);

      menuDialog.addEventListener('click', event => {
        if (event.target.closest('[data-menu-link]')) closeMenu();
      });

      menuDialog.addEventListener('close', () => {
        document.body.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
      });

      let wasDesktop = window.innerWidth > 980;
      window.addEventListener('resize', () => {
        const isDesktop = window.innerWidth > 980;
        if (isDesktop && !wasDesktop) closeMenu();
        wasDesktop = isDesktop;
      }, { passive: true });
    }

    function initAnchors() {
      document.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;
        const hash = link.getAttribute('href');
        if (!hash || hash.length < 2) return;
        const target = document.getElementById(hash.slice(1));
        if (!target) return;
        event.preventDefault();
        closeMenu();
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
        scrollToTarget(target);
      });

      window.addEventListener('popstate', () => {
        const hash = window.location.hash;
        if (!hash || hash.length < 2) return;
        const target = document.getElementById(hash.slice(1));
        if (target) scrollToTarget(target);
      });
    }

    function initScrollSpy() {
      if (!('IntersectionObserver' in window)) return;
      const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.dataset.spy);
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      $$('[data-spy]').forEach(section => spy.observe(section));
    }

    function initHeroSpotlight() {
      const hero = $('.hero');
      if (!hero) return;
      let queued = false;
      let x = 78;
      let y = 28;
      hero.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        const rect = hero.getBoundingClientRect();
        x = ((event.clientX - rect.left) / rect.width) * 100;
        y = ((event.clientY - rect.top) / rect.height) * 100;
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          hero.style.setProperty('--mx', x.toFixed(1) + '%');
          hero.style.setProperty('--my', y.toFixed(1) + '%');
        });
      }, { passive: true });
    }

    function refreshMetrics() {
      docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }

    function updateScroll(y) {
      if (!header) return;
      const scrolled = y > 18;
      if (scrolled !== header.classList.contains('is-scrolled')) header.classList.toggle('is-scrolled', scrolled);
      const progress = clamp(y / docMax, 0, 1);
      if (Math.abs(progress - lastProgress) > 0.0008 || progress === 0 || progress === 1) {
        lastProgress = progress;
        header.style.setProperty('--progress', progress.toFixed(4));
      }
    }

    function init() {
      header = $('#site-header');
      initMenu();
      initAnchors();
      initHeroSpotlight();
      refreshMetrics();
      onDebouncedResize(refreshMetrics);
      window.addEventListener('load', refreshMetrics, { once: true });
    }

    return { init, initScrollSpy, updateScroll, refreshMetrics, setActive, closeMenu, scrollToTarget };
  })();

  /* ------------------------------------------------------------------------
     5. MÚSICA
     ------------------------------------------------------------------------ */
  const AudioPlayer = (() => {
    let audio;
    let buttons = [];
    let labels = [];
    let failed = false;

    function sync(playing) {
      buttons.forEach(button => {
        button.classList.toggle('is-playing', playing);
        button.setAttribute('aria-pressed', String(playing));
        button.setAttribute('aria-label', playing ? 'Pausar música navideña' : 'Reproducir música navideña');
      });
      labels.forEach(label => {
        const text = playing ? label.dataset.playing : (failed ? 'Sin audio' : label.dataset.idle);
        label.textContent = text;
      });
    }

    function fail() {
      failed = true;
      sync(false);
    }

    function start() {
      if (!audio) return;
      if (failed) {
        failed = false;
        audio.load();
        sync(false);
      }
      if (!audio.paused) return;
      const promise = audio.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(error => {
          // AbortError: el usuario pausó antes de que arrancara; no es un fallo real.
          if (error && error.name === 'AbortError') return;
          fail();
        });
      }
    }

    function toggle() {
      if (!audio) return;
      if (audio.paused) {
        start();
      } else {
        audio.pause();
      }
    }

    function init() {
      audio = $('#navidad-audio');
      buttons = $$('[data-music-toggle]');
      labels = $$('[data-music-label]');
      if (!audio) return;

      audio.volume = 0.85;
      if (buttons.length) buttons.forEach(button => button.addEventListener('click', toggle));
      audio.addEventListener('play', () => { failed = false; sync(true); });
      audio.addEventListener('pause', () => sync(false));
      audio.addEventListener('ended', () => sync(false));
      audio.addEventListener('error', fail);

      if ('mediaSession' in navigator) {
        try {
          if (typeof MediaMetadata === 'function') {
            navigator.mediaSession.metadata = new MediaMetadata({
              title: 'Ambiente navideño',
              artist: 'Para mis compañeros de clase',
              album: 'Navidad 2026'
            });
          }
          navigator.mediaSession.setActionHandler('play', () => { audio.play().catch(() => {}); });
          navigator.mediaSession.setActionHandler('pause', () => audio.pause());
        } catch (error) { /* Media Session es opcional */ }
      }
    }

    return { init, start };
  })();

  /* ------------------------------------------------------------------------
     5b. PORTADA DE ENTRADA
     ------------------------------------------------------------------------ */
  const Intro = (() => {
    function init() {
      const intro = $('#intro');
      const enterBtn = $('#intro-enter');
      if (!intro) {
        document.documentElement.classList.remove('intro-open');
        return;
      }

      const background = ['.skip-link', '.site-header', '#contenido', '.site-footer']
        .map(selector => $(selector))
        .filter(Boolean);
      background.forEach(el => { try { el.inert = true; } catch (error) {} });
      if (enterBtn && typeof enterBtn.focus === 'function') enterBtn.focus();

      let done = false;
      // La animación de la estrella dura 5 segundos; la música arranca justo al pulsar.
      const STAR_MS = 5000;
      const LEAVE_MS = 650;
      function enter() {
        if (done) return;
        done = true;
        AudioPlayer.start();
        if (enterBtn && typeof enterBtn.blur === 'function') enterBtn.blur();
        const finish = () => {
          intro.hidden = true;
          document.documentElement.classList.remove('intro-open');
          background.forEach(el => { try { el.inert = false; } catch (error) {} });
          UI.refreshMetrics();
        };
        if (prefersReduced()) {
          finish();
          return;
        }
        intro.classList.add('is-entering');
        window.setTimeout(() => {
          intro.classList.add('is-leaving');
          window.setTimeout(finish, LEAVE_MS);
        }, STAR_MS);
      }

      intro.addEventListener('click', event => {
        event.preventDefault();
        enter();
      });
      intro.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Escape') {
          event.preventDefault();
          enter();
        }
      });
    }

    return { init };
  })();

  /* ------------------------------------------------------------------------
     6. VISOR DE FOTOS (lightbox)
     ------------------------------------------------------------------------ */
  const Lightbox = (() => {
    let dialog, bodyEl, img, frame, titleEl, descEl, countEl, folderEl, categoryEl, errorEl, closeBtn, prevBtn, nextBtn;
    let list = [];
    let index = 0;
    let token = 0;
    let touchStart = null;

    function preloadNeighbors() {
      if (list.length < 2) return;
      [index - 1, index + 1].forEach(offset => {
        const photo = list[(offset + list.length) % list.length];
        const preload = new Image();
        preload.src = photo.full;
      });
    }

    function settleImage(currentToken) {
      if (currentToken !== token) return;
      frame.classList.remove('is-loading');
      frame.classList.remove('is-error');
      img.classList.add('is-loaded');
      preloadNeighbors();
    }

    function failImage(currentToken) {
      if (currentToken !== token) return;
      frame.classList.remove('is-loading');
      frame.classList.add('is-error');
      errorEl.hidden = false;
    }

    function render() {
      const photo = list[index];
      if (!photo) return;
      token += 1;
      const currentToken = token;

      frame.classList.add('is-loading');
      frame.classList.remove('is-error');
      img.classList.remove('is-loaded');
      errorEl.hidden = true;

      img.alt = photo.alt;
      img.width = photo.width;
      img.height = photo.height;
      img.dataset.token = String(currentToken);
      img.src = photo.full;

      titleEl.textContent = photo.title;
      descEl.textContent = photo.caption;
      folderEl.textContent = photo.folderLabel;
      categoryEl.textContent = photo.categoryLabel;
      countEl.textContent = pad2(index + 1) + ' / ' + pad2(list.length);
      dialog.dataset.category = photo.category;

      // Si la imagen ya estaba en caché, el evento load puede no volver a dispararse.
      if (img.complete && img.naturalWidth > 0) {
        settleImage(currentToken);
      }
    }

    function open(items, startIndex) {
      if (!items || !items.length) return;
      if (!dialog || typeof dialog.showModal !== 'function') {
        const fallback = items[startIndex] || items[0];
        window.open(fallback.full, '_blank', 'noopener');
        return;
      }
      list = items;
      index = clamp(startIndex, 0, items.length - 1);
      if (!dialog.open) {
        dialog.showModal();
        document.documentElement.classList.add('is-lightbox-open');
      }
      render();
    }

    function close() {
      if (dialog && dialog.open) dialog.close();
    }

    function go(delta) {
      if (list.length < 2) return;
      index = (index + delta + list.length) % list.length;
      render();
    }

    function init() {
      dialog = $('#lightbox');
      if (!dialog) return;
      bodyEl = $('#lightbox-body');
      img = $('#lightbox-img');
      frame = $('#lightbox-frame');
      titleEl = $('#lightbox-title');
      descEl = $('#lightbox-desc');
      countEl = $('#lightbox-count');
      folderEl = $('#lightbox-folder');
      categoryEl = $('#lightbox-category');
      errorEl = $('#lightbox-error');
      closeBtn = $('#lightbox-close');
      prevBtn = $('#lightbox-prev');
      nextBtn = $('#lightbox-next');

      closeBtn.addEventListener('click', close);
      prevBtn.addEventListener('click', () => go(-1));
      nextBtn.addEventListener('click', () => go(1));

      img.addEventListener('load', () => settleImage(Number(img.dataset.token)));
      img.addEventListener('error', () => failImage(Number(img.dataset.token)));

      dialog.addEventListener('click', event => {
        if (event.target === dialog || event.target === bodyEl) close();
      });

      dialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
        else if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
      });

      dialog.addEventListener('close', () => {
        document.documentElement.classList.remove('is-lightbox-open');
        token += 1;
        img.removeAttribute('src');
        img.classList.remove('is-loaded');
        frame.classList.remove('is-loading', 'is-error');
        list = [];
      });

      bodyEl.addEventListener('touchstart', event => {
        if (event.touches.length !== 1) return;
        touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      }, { passive: true });

      bodyEl.addEventListener('touchend', event => {
        if (!touchStart) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - touchStart.x;
        const dy = touch.clientY - touchStart.y;
        touchStart = null;
        if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.35) go(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    return { init, open, close };
  })();

  /* ------------------------------------------------------------------------
     7. GALERÍAS: fila del grupo + galería de fotos de la clase
     ------------------------------------------------------------------------ */
  const Gallery = (() => {
    let carouselEl, trackEl, gridEl;

    function groupCardHTML(photo, index) {
      return (
        '<button class="group-card" type="button" data-hscroll-focus data-photo-id="' + photo.id + '" data-index="' + index + '" ' +
        'aria-label="Ampliar foto: ' + esc(photo.title) + '">' +
          '<span class="group-card__media">' +
            '<img class="group-card__img" data-fade src="' + photo.thumb + '" width="' + photo.width + '" height="' + photo.height + '" loading="eager" fetchpriority="low" decoding="async" alt="' + esc(photo.alt) + '">' +
            '<span class="group-card__shade" aria-hidden="true"></span>' +
            '<span class="group-card__open" aria-hidden="true"><svg class="icon"><use href="#i-expand"></use></svg></span>' +
          '</span>' +
          '<span class="group-card__caption">' +
            '<span class="group-card__caption-text">' +
              '<span class="group-card__title">' + esc(photo.title) + '</span>' +
              '<span class="group-card__text">' + esc(photo.caption) + '</span>' +
            '</span>' +
          '</span>' +
        '</button>'
      );
    }

    function photoCardHTML(photo, itemIndex) {
      return (
        '<button class="photo-card" type="button" data-reveal data-photo-id="' + photo.id + '" ' +
        'style="--d:' + Math.min(itemIndex, 5) * 55 + 'ms" aria-label="Ampliar foto: ' + esc(photo.title) + '">' +
          '<span class="photo-card__media">' +
            '<img class="photo-card__img" data-fade src="' + photo.thumb + '" width="' + photo.width + '" height="' + photo.height + '" loading="lazy" decoding="async" alt="' + esc(photo.alt) + '">' +
            '<span class="photo-card__shade" aria-hidden="true"></span>' +
            '<span class="photo-card__zoom" aria-hidden="true"><svg class="icon"><use href="#i-expand"></use></svg></span>' +
          '</span>' +
          '<span class="photo-card__body">' +
            '<span class="photo-card__title">' + esc(photo.title) + '</span>' +
            '<span class="photo-card__text">' + esc(photo.caption) + '</span>' +
          '</span>' +
        '</button>'
      );
    }

    /* ---- Fila del grupo: solo pinta las tarjetas; el avance lo conduce HScroll ---- */
    function initGroup() {
      carouselEl = $('#group-carousel');
      trackEl = $('#group-track');
      if (!carouselEl || !trackEl) return;

      trackEl.innerHTML = GROUP_PHOTOS.map((photo, index) => groupCardHTML(photo, index)).join('');
      hydrateImages(trackEl);

      carouselEl.addEventListener('click', event => {
        const card = event.target.closest('.group-card');
        if (!card) return;
        Lightbox.open(GROUP_PHOTOS, Number(card.dataset.index));
      });
    }

    /* ---- Galería de clase: las 17 fotos, sin filtros ---- */
    function initClassGallery() {
      gridEl = $('#class-grid');
      if (!gridEl) return;

      gridEl.innerHTML = CLASS_PHOTOS.map((photo, index) => photoCardHTML(photo, index)).join('');
      hydrateImages(gridEl);
      $$('.photo-card', gridEl).forEach(card => Reveal.observe(card));

      gridEl.addEventListener('click', event => {
        const card = event.target.closest('.photo-card');
        if (!card) return;
        const index = CLASS_PHOTOS.findIndex(photo => photo.id === card.dataset.photoId);
        if (index < 0) return;
        Lightbox.open(CLASS_PHOTOS, index);
      });
    }

    function init() {
      initGroup();
      initClassGallery();
    }

    return { init };
  })();

  /* ------------------------------------------------------------------------
     8. ACORDEÓN DE LA CARTA
     ------------------------------------------------------------------------ */
  const Accordion = (() => {
    let root, items, triggers;

    function setPanel(item, open) {
      const trigger = $('.accordion__trigger', item);
      const panel = $('.accordion__panel', item);
      if (!trigger || !panel) return;
      trigger.setAttribute('aria-expanded', String(open));
      if (open) {
        panel.removeAttribute('inert');
        panel.setAttribute('aria-hidden', 'false');
      } else {
        panel.setAttribute('inert', '');
        panel.setAttribute('aria-hidden', 'true');
      }
    }

    function openItem(item) {
      item.classList.add('is-open');
      setPanel(item, true);
    }

    function closeItem(item) {
      item.classList.remove('is-open');
      setPanel(item, false);
    }

    function init() {
      root = $('[data-accordion]');
      if (!root) return;
      items = $$('.accordion__item', root);
      triggers = $$('.accordion__trigger', root);

      items.forEach(item => setPanel(item, item.classList.contains('is-open')));

      root.addEventListener('click', event => {
        const trigger = event.target.closest('.accordion__trigger');
        if (!trigger) return;
        const item = trigger.closest('.accordion__item');
        if (!item) return;
        const isOpen = item.classList.contains('is-open');
        if (isOpen) {
          closeItem(item);
          return;
        }
        items.forEach(other => { if (other !== item) closeItem(other); });
        openItem(item);
      });

      root.addEventListener('keydown', event => {
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        const current = triggers.indexOf(document.activeElement);
        if (current === -1) return;
        event.preventDefault();
        let next = current;
        if (event.key === 'ArrowDown') next = (current + 1) % triggers.length;
        else if (event.key === 'ArrowUp') next = (current - 1 + triggers.length) % triggers.length;
        else if (event.key === 'Home') next = 0;
        else next = triggers.length - 1;
        triggers[next].focus();
      });
    }

    return { init };
  })();

  /* ------------------------------------------------------------------------
     9. REGALO 3D (rotación e inclinación según scroll y puntero)
     ------------------------------------------------------------------------ */
  const Gift = (() => {
    const HINTS = {
      'pin-open': 'Toca de nuevo para cerrar el regalo',
      'pin-closed': 'Toca para abrir el regalo',
      'scroll-open': 'Regalo abierto · toca para cerrar',
      'scroll-closed': 'Desliza o toca para abrir el regalo'
    };
    let scene, hintText;
    // null = sigue al scroll; true = abierto a mano; false = cerrado a mano
    let pinned = null;
    let open = 0;
    let ry = -26;
    let lastHint = '';
    let lastPressed = null;

    // 0 arriba del todo · 1 cuando el regalo ya se abrió con el scroll
    function scrollAmount() {
      return clamp((window.scrollY - 8) / ((window.innerHeight || 1) * 0.55), 0, 1);
    }

    function isOpenNow() {
      return pinned === null ? scrollAmount() > 0.5 : pinned;
    }

    function init() {
      scene = $('#gift-scene');
      hintText = $('#gift-hint-text');
      if (!scene) return;
      scene.addEventListener('click', () => {
        pinned = !isOpenNow();
      });
    }

    function tick(now, dt, pointer, reduced) {
      if (!scene) return;
      const scrollOpen = scrollAmount();
      // Si se cerró a mano y volvemos arriba, el regalo vuelve a seguir al scroll.
      if (pinned === false && scrollOpen < 0.04) pinned = null;
      const target = pinned === null ? scrollOpen : (pinned ? 1 : 0);

      const idle = reduced ? 0 : Math.sin(now * 0.00032) * 9;
      const targetRy = -26 + idle + window.scrollY * 0.11 + pointer.nx * 9;

      if (reduced) {
        open = target;
        ry = targetRy;
      } else {
        const ease = 1 - Math.exp(-dt / 130);
        open += (target - open) * ease;
        if (Math.abs(target - open) < 0.001) open = target;
        ry += (targetRy - ry) * (1 - Math.exp(-dt / 220));
      }

      const tilt = pointer.ny * 5 + open * 4;
      scene.style.setProperty('--open', open.toFixed(3));
      scene.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      scene.style.setProperty('--tilt-x', tilt.toFixed(2) + 'deg');

      const pressed = target > 0.5;
      if (pressed !== lastPressed) {
        lastPressed = pressed;
        scene.setAttribute('aria-pressed', String(pressed));
      }
      const hintKey = pinned === true
        ? 'pin-open'
        : pinned === false
          ? 'pin-closed'
          : scrollOpen > 0.5 ? 'scroll-open' : 'scroll-closed';
      if (hintKey !== lastHint) {
        lastHint = hintKey;
        if (hintText) hintText.textContent = HINTS[hintKey];
      }
    }

    return { init, tick };
  })();

  /* ------------------------------------------------------------------------
     10. SECCIONES HORIZONTALES CONDUCIDAS POR EL SCROLL
         La cinta de mensajes y la fila de fotos del grupo se quedan fijas en
         pantalla: al bajar avanzan en horizontal y al subir retroceden. Cuando
         se termina el recorrido, la página continúa con normalidad.
     ------------------------------------------------------------------------ */
  const HScroll = (() => {
    const rails = [];
    let lastReduced = prefersReduced();

    function update(rail) {
      if (!rail.ready) return;
      const rect = rail.stage.getBoundingClientRect();
      const p = clamp(-rect.top / rail.scrollTravel, 0, 1);
      const x = rail.startX + (rail.endX - rail.startX) * p;

      if (!(Math.abs(x - rail.lastX) < 0.05)) {
        rail.lastX = x;
        rail.track.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
      }

      const done = p >= 0.985;
      if (done !== rail.done) {
        rail.done = done;
        rail.stage.classList.toggle('is-done', done);
      }

      // En la cinta, resaltamos la descripción del mensaje que queda centrado.
      if (rail.mode === 'center' && rail.centers) {
        const centerInTrack = rail.viewWidth / 2 - x;
        let active = 0;
        let best = Infinity;
        for (let i = 0; i < rail.centers.length; i += 1) {
          const dist = Math.abs(rail.centers[i] - centerInTrack);
          if (dist < best) {
            best = dist;
            active = i;
          }
        }
        if (active !== rail.active) {
          if (rail.active >= 0 && rail.spots[rail.active]) rail.spots[rail.active].classList.remove('is-active');
          rail.spots[active].classList.add('is-active');
          rail.active = active;
        }
      }
    }

    function measure(rail) {
      const { stage, viewport, track, mode, spots } = rail;

      stage.classList.remove('is-pinned', 'is-done');
      stage.style.removeProperty('--travel');
      track.style.transform = 'none';
      rail.ready = false;
      rail.visible = true;
      rail.done = false;
      rail.lastX = NaN;
      rail.centers = null;
      rail.viewWidth = 0;
      rail.active = -1;
      spots.forEach(spot => spot.classList.remove('is-active'));

      if (prefersReduced()) return;

      const viewWidth = viewport.clientWidth;
      const trackRect = track.getBoundingClientRect();
      let startX = 0;
      let endX = 0;

      if (mode === 'center') {
        // La cinta se centra en el primer mensaje y termina centrada en el último.
        if (trackRect.width <= viewWidth) return;
        rail.centers = spots.map(spot => {
          const rect = spot.getBoundingClientRect();
          return (rect.left - trackRect.left) + rect.width / 2;
        });
        rail.viewWidth = viewWidth;
        const first = spots[0].getBoundingClientRect();
        const last = spots[spots.length - 1].getBoundingClientRect();
        startX = viewWidth / 2 - ((first.left - trackRect.left) + first.width / 2);
        endX = viewWidth / 2 - ((last.left - trackRect.left) + last.width / 2);
      } else {
        // La fila arranca alineada al contenedor y acaba con la última foto a la derecha.
        endX = Math.min(0, -(trackRect.width - viewWidth));
      }

      const travelX = startX - endX;
      if (travelX <= 1) return;

      rail.startX = startX;
      rail.endX = endX;
      rail.scrollTravel = travelX;
      rail.ready = true;
      stage.style.setProperty('--travel', Math.ceil(travelX) + 'px');
      stage.classList.add('is-pinned');
      update(rail);
    }

    // Al tabular hasta una tarjeta que queda fuera de la fila, acompañamos el scroll.
    function revealFocused(rail, focusTarget) {
      if (!rail.ready || prefersReduced()) return;
      let keyboardFocus = true;
      try { keyboardFocus = focusTarget.matches(':focus-visible'); } catch (error) { keyboardFocus = true; }
      if (!keyboardFocus) return;

      const viewRect = rail.viewport.getBoundingClientRect();
      const cardRect = focusTarget.getBoundingClientRect();
      const margin = 18;
      if (cardRect.left >= viewRect.left + margin && cardRect.right <= viewRect.right - margin) return;

      const trackLeft = rail.track.getBoundingClientRect().left;
      const centerInTrack = (cardRect.left - trackLeft) + cardRect.width / 2;
      const span = rail.endX - rail.startX;
      if (!span) return;
      const p = clamp((viewRect.width / 2 - centerInTrack - rail.startX) / span, 0, 1);
      const stageTop = rail.stage.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: Math.max(0, stageTop + p * rail.scrollTravel), behavior: 'smooth' });
    }

    function refresh() {
      lastReduced = prefersReduced();
      rails.forEach(measure);
      UI.refreshMetrics();
    }

    function init() {
      $$('[data-hscroll]').forEach(stage => {
        const rail = {
          stage,
          sticky: $('[data-hscroll-sticky]', stage),
          viewport: $('[data-hscroll-viewport]', stage),
          track: $('[data-hscroll-track]', stage),
          mode: stage.dataset.hscroll === 'center' ? 'center' : 'edges',
          spots: [],
          ready: false,
          visible: true,
          done: false,
          lastX: NaN,
          startX: 0,
          endX: 0,
          scrollTravel: 0,
          centers: null,
          viewWidth: 0,
          active: -1
        };
        if (!rail.sticky || !rail.viewport || !rail.track) return;

        if (rail.mode === 'center') {
          rail.spots = $$('.ticker__item', rail.track);
          if (rail.spots.length < 2) return;
        }

        rails.push(rail);

        if ('IntersectionObserver' in window) {
          new IntersectionObserver(entries => {
            rail.visible = entries[0].isIntersecting;
            if (rail.visible) update(rail);
          }, { rootMargin: '30% 0px' }).observe(stage);
        }

        rail.track.addEventListener('focusin', event => {
          const target = event.target.closest ? event.target.closest('[data-hscroll-focus]') : null;
          if (target) revealFocused(rail, target);
        });

        measure(rail);
      });

      if (!rails.length) return;

      UI.refreshMetrics();
      onDebouncedResize(refresh);
      window.addEventListener('load', refresh, { once: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
      if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', refresh);
      else if (typeof motionQuery.addListener === 'function') motionQuery.addListener(refresh);
    }

    function tick() {
      // Red de seguridad: si el sistema cambia "movimiento reducido" en caliente,
      // recolocamos las secciones aunque el navegador no emita el evento change.
      if (rails.length && prefersReduced() !== lastReduced) refresh();

      for (let i = 0; i < rails.length; i += 1) {
        const rail = rails[i];
        if (rail.ready && rail.visible) update(rail);
      }
    }

    return { init, tick };
  })();

  /* ------------------------------------------------------------------------
     11. FONDO INTERACTIVO: nieve en canvas con reacción al puntero
     ------------------------------------------------------------------------ */
  const Ambient = (() => {
    const PALETTE = {
      ivory: '247, 242, 232',
      gold: '244, 201, 122',
      coral: '255, 138, 115',
      mint: '121, 231, 192'
    };
    const COLOR_KEYS = ['ivory', 'ivory', 'ivory', 'gold', 'gold', 'coral', 'mint'];
    const SPRITE_SIZE = 32;

    let canvas, ctx;
    let width = 0, height = 0, dpr = 1;
    let particles = [];
    let bursts = [];
    let sprites = {};
    let staticDrawn = false;
    let pointer = { x: -9999, y: -9999, active: false };

    function makeSprite(rgb) {
      const sprite = document.createElement('canvas');
      sprite.width = SPRITE_SIZE;
      sprite.height = SPRITE_SIZE;
      const sctx = sprite.getContext('2d');
      const gradient = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(' + rgb + ', 0.98)');
      gradient.addColorStop(0.3, 'rgba(' + rgb + ', 0.88)');
      gradient.addColorStop(0.6, 'rgba(' + rgb + ', 0.32)');
      gradient.addColorStop(1, 'rgba(' + rgb + ', 0)');
      sctx.fillStyle = gradient;
      sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
      return sprite;
    }

    function makeParticle(initial) {
      const layer = Math.random();
      const radius = 0.85 + layer * 1.75;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -16,
        vx: (Math.random() - 0.5) * 12,
        vy: 13 + layer * 30,
        r: radius,
        color: COLOR_KEYS[Math.floor(Math.random() * COLOR_KEYS.length)],
        alpha: 0.34 + Math.random() * 0.46,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.5 + Math.random() * 1.1,
        sway: 7 + Math.random() * 17,
        swaySpeed: 0.4 + Math.random() * 0.8
      };
    }

    function createParticles() {
      const count = Math.round(clamp((width * height) / 25000, 26, 56));
      particles = Array.from({ length: count }, () => makeParticle(true));
      bursts = bursts.slice(0, 12);
      staticDrawn = false;
    }

    function resize(force) {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (force || !particles.length) createParticles();
      staticDrawn = false;
    }

    function spawnBurst(x, y) {
      const count = 10;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 115;
        bursts.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 22,
          life: 0.6 + Math.random() * 0.55,
          maxLife: 1.15,
          size: 5 + Math.random() * 7,
          color: COLOR_KEYS[Math.floor(Math.random() * COLOR_KEYS.length)]
        });
      }
      if (bursts.length > 70) bursts = bursts.slice(bursts.length - 70);
    }

    function draw(now, staticMode) {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active && !staticMode) {
        ctx.globalAlpha = 0.16;
        ctx.drawImage(sprites.gold, pointer.x - 150, pointer.y - 150, 300, 300);
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const twinkle = staticMode ? 0.85 : 0.68 + 0.32 * Math.sin(now * 0.001 * p.twinkleSpeed + p.twinkle);
        const size = p.r * 5.2;
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.drawImage(sprites[p.color], p.x - size / 2, p.y - size / 2, size, size);
      }

      if (pointer.active && !staticMode) {
        ctx.beginPath();
        const limit = 165 * 165;
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          if (dx * dx + dy * dy < limit) {
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(244, 201, 122, 0.12)';
        ctx.stroke();
      }

      for (let i = 0; i < bursts.length; i += 1) {
        const b = bursts[i];
        ctx.globalAlpha = clamp(b.life / 0.5, 0, 1) * 0.92;
        ctx.drawImage(sprites[b.color], b.x - b.size / 2, b.y - b.size / 2, b.size, b.size);
      }
      ctx.globalAlpha = 1;
    }

    function tick(now, dt, reduced, active) {
      if (!ctx) return;
      if (reduced) {
        if (!staticDrawn) {
          draw(now, true);
          staticDrawn = true;
        }
        return;
      }
      staticDrawn = false;
      if (!active) return;

      const sec = Math.min(dt, 50) / 1000;
      const time = now * 0.001;
      const radius = 155;
      const radiusSq = radius * radius;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += (p.vx + Math.sin(time * p.swaySpeed + p.twinkle) * p.sway) * sec;
        p.y += p.vy * sec;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 16) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 135 * sec;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force - force * 0.25;
          }
        }

        if (p.y > height + 22) {
          p.y = -18;
          p.x = Math.random() * width;
        } else if (p.x < -28) {
          p.x = width + 24;
        } else if (p.x > width + 28) {
          p.x = -24;
        }
      }

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.life -= sec;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        b.x += b.vx * sec;
        b.y += b.vy * sec;
        b.vy += 48 * sec;
        b.vx *= 1 - 1.4 * sec;
        b.vy *= 1 - 0.9 * sec;
      }

      draw(now, false);
    }

    function init() {
      canvas = $('#ambient-canvas');
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      if (!ctx) return;

      Object.keys(PALETTE).forEach(key => { sprites[key] = makeSprite(PALETTE[key]); });
      resize(true);

      window.addEventListener('pointermove', event => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      }, { passive: true });

      document.addEventListener('pointerleave', () => { pointer.active = false; });
      window.addEventListener('blur', () => { pointer.active = false; });

      window.addEventListener('pointerdown', event => {
        if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return;
        const target = event.target;
        if (target && target.closest && target.closest('a, button, dialog, input, label, .letter, .wishes')) return;
        spawnBurst(event.clientX, event.clientY);
      }, { passive: true });

      onDebouncedResize(() => resize(false));
    }

    return { init, tick };
  })();

  /* ------------------------------------------------------------------------
     12. BUCLE DE ANIMACIÓN COMPARTIDO E INICIALIZACIÓN
     ------------------------------------------------------------------------ */
  const Ticker = (() => {
    const tasks = [];
    let rafId = 0;
    let last = 0;

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      if (document.hidden) return;
      const dt = Math.min(50, Math.max(1, now - last || 16));
      last = now;
      for (let i = 0; i < tasks.length; i += 1) tasks[i](now, dt);
    }

    function add(task) { tasks.push(task); }
    function start() {
      if (rafId) return;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    }
    return { add, start };
  })();

  function init() {
    UI.init();
    AudioPlayer.init();
    Intro.init();
    Reveal.init();
    Lightbox.init();
    Accordion.init();
    Gallery.init();
    HScroll.init();
    Gift.init();
    Ambient.init();
    UI.initScrollSpy();

    // Enlaces profundos (p. ej. /#carta): recolocamos tras montar galerías y fuentes.
    if (window.location.hash.length > 1) {
      const initialTarget = document.getElementById(window.location.hash.slice(1));
      if (initialTarget) {
        requestAnimationFrame(() => {
          UI.scrollToTarget(initialTarget);
          UI.refreshMetrics();
        });
      }
    }

    const scroll = { y: window.scrollY };
    const pointer = { x: 0, y: 0, nx: 0, ny: 0 };

    window.addEventListener('scroll', () => { scroll.y = window.scrollY; }, { passive: true });
    window.addEventListener('pointermove', event => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.nx = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ny = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }, { passive: true });

    const letter = $('.letter');

    Ticker.add((now, dt) => {
      const reduced = prefersReduced();

      HScroll.tick();
      Gift.tick(now, dt, pointer, reduced);
      UI.updateScroll(scroll.y);

      // El canvas queda oculto tras la sección clara (carta) y los deseos: pausamos su dibujo.
      const ambientVisible = letter ? letter.getBoundingClientRect().top > 20 : true;
      Ambient.tick(now, dt, reduced, ambientVisible);
    });

    Ticker.start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
