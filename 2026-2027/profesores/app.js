/* ==========================================================================
   NAVIDATA · Lógica de la tarjeta de Navidad
   --------------------------------------------------------------------------
   Organización del archivo:
   01. Datos (fotografías y textos alternativos)
   02. Utilidades del DOM
   03. Avisos efímeros (Toast)
   04. Reproductor de música (MusicPlayer)
   05. Cabecera y menú plegable (HeaderController)
   06. Progreso de lectura (ScrollChrome)
   07. Sección activa (SectionSpy)
   08. Aparición de contenido (RevealObserver)
   09. Fondo interactivo (AmbientBackground)
   10. Galería de fotografías (PhotoGallery)
   11. Visor accesible (Lightbox)
   12. Brindis (Celebration)
   13. Arranque de la aplicación (App)
   ========================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.replace('no-js', 'js');

  /* 01. DATOS
     ------------------------------------------------------------------------
     Las fotografías están mezcladas a propósito: no siguen el orden original
     de los archivos. La secuencia de formas (tall, wide, square) está pensada
     para que el mosaico de escritorio, tablet y teléfono cierre sin huecos.
     ---------------------------------------------------------------------- */
  const PROFESSOR_LABEL = 'Profesores del PNF en Informática';

  const PROFESSOR_PHOTOS = [
    {
      id: 12,
      src: 'img/12.jpeg',
      shape: 'tall',
      position: '50% 11%',
      alt: 'Docente con camisa roja y cabello largo, sonriendo frente a un fondo azul.',
      caption: 'Una sonrisa que se queda después de la clase.'
    },
    {
      id: 6,
      src: 'img/6.jpeg',
      shape: 'tall',
      position: '50% 32%',
      alt: 'Tres docentes posando en una oficina, junto a una mesa de trabajo.',
      caption: 'Entre papeles y buenas conversaciones, la jornada se vuelve más ligera.'
    },
    {
      id: 17,
      src: 'img/17.jpeg',
      shape: 'tall',
      position: '50% 14%',
      alt: 'Docente con camisa amarilla a rayas, de pie en un pasillo.',
      caption: 'Alegría sin protocolo, de esas que acercan a cualquiera.'
    },
    {
      id: 7,
      src: 'img/7.jpeg',
      shape: 'tall',
      position: '50% 22%',
      alt: 'Tres docentes sonriendo en una selfie dentro de una oficina.',
      caption: 'Tres pausas que valen la pena las risas, anécdotas y un rato compartido.'
    },
    {
      id: 10,
      src: 'img/10.jpeg',
      shape: 'tall',
      position: '50% 12%',
      alt: 'Docente con chaqueta de jean y pantalón blanco, sonriendo de pie.',
      caption: 'De pie y con calma, lista para recibir a sus estudiantes.'
    },
    {
      id: 4,
      src: 'img/4.jpeg',
      shape: 'tall',
      position: '50% 32%',
      alt: 'Selfie de tres docentes: un hombre con gorra roja y dos mujeres sonrientes.',
      caption: 'La complicidad también se contagia; aquí, en versión selfie.'
    },
    {
      id: 18,
      src: 'img/18.jpeg',
      shape: 'tall',
      position: '50% 12%',
      alt: 'Docente con suéter blanco y lentes, posando de pie frente a un logotipo.',
      caption: 'Pose de despedida, con la promesa de volver a encontrarnos.'
    },
    {
      id: 16,
      src: 'img/16.jpeg',
      shape: 'tall',
      position: '50% 12%',
      alt: 'Docente con suéter azul marino y lentes, sonriendo frente a una cortina azul.',
      caption: 'La mirada tranquila de quien sabe escuchar antes de explicar.'
    },
    {
      id: 1,
      src: 'img/1.jpeg',
      shape: 'wide',
      position: '50% 38%',
      alt: 'Grupo de nueve profesores posando juntos frente a la cámara.',
      caption: 'Todo un equipo reunido, el respaldo que sentimos en cada clase.'
    },
    {
      id: 14,
      src: 'img/14.jpeg',
      shape: 'tall',
      position: '50% 12%',
      alt: 'Docente con chaqueta beige posando junto a globos azules, blancos y dorados.',
      caption: 'Un alto en la celebración, con globos y buen ánimo alrededor.'
    },
    {
      id: 8,
      src: 'img/8.jpeg',
      shape: 'tall',
      position: '50% 26%',
      alt: 'Selfie grupal al aire libre: varias docentes posan sonrientes bajo el cielo.',
      caption: 'Al aire libre, con la ciudad de fondo, la conversación continúa.'
    },
    {
      id: 5,
      src: 'img/5.jpeg',
      shape: 'wide',
      position: '50% 18%',
      alt: 'Dos docentes con camisas azules durante una entrega de reconocimientos.',
      caption: 'Reconocer el esfuerzo ajeno también es una forma de enseñar.'
    },
    {
      id: 13,
      src: 'img/13.jpeg',
      shape: 'tall',
      position: '50% 14%',
      alt: 'Docente con blusa estampada en tonos azules y verdes, sonriendo de pie.',
      caption: 'Alegría de compartir, la foto habla por sí sola.'
    },
    {
      id: 11,
      src: 'img/11.jpeg',
      shape: 'tall',
      position: '50% 10%',
      alt: 'Docente con camisa azul claro, jeans y lentes, posando de pie.',
      caption: 'Presencia y estilo propio, así se distingue quien disfruta lo que hace.'
    },
    {
      id: 3,
      src: 'img/3.jpeg',
      shape: 'square',
      position: '50% 26%',
      alt: 'Cuatro docentes posando juntas frente a un mural azul y violeta.',
      caption: 'Cuatro sonrisas que resumen la calidez del equipo docente.'
    },
    {
      id: 15,
      src: 'img/15.jpeg',
      shape: 'square',
      position: '50% 24%',
      alt: 'Dos docentes posando junto a globos azules y dorados en una celebración.',
      caption: 'Dos complicidades y un fondo de fiesta que lo dice todo.'
    },
    {
      id: 2,
      src: 'img/2.jpeg',
      shape: 'square',
      position: '50% 45%',
      alt: 'Grupo de docentes reunidos alrededor de una mesa larga durante una celebración.',
      caption: 'Una mesa larga, muchas historias y el mismo entusiasmo de siempre.'
    },
    {
      id: 9,
      src: 'img/9.jpeg',
      shape: 'square',
      position: '50% 8%',
      alt: 'Selfie de tres docentes: dos mujeres y un hombre con lentes, sonriendo.',
      caption: 'Cercanía de equipo, la misma que llevan al aula cada día.'
    }
  ];

  const STATIC_PHOTOS = {
    estudiantes: {
      src: 'img/estudiantes.jpeg',
      alt: 'Estudiantes de Trayecto IV, Sección 1, posando en equipo con camisas azules.',
      caption: 'El equipo de Trayecto IV, Sección 1, segundo corte, que firma este saludo.',
      label: 'Estudiantes · Trayecto IV, Sección 1'
    }
  };

  const CELEBRATION_MESSAGE = '¡Salud, profes! Que tengan una Navidad tranquila y un gran cierre de año.';

  /* 02. UTILIDADES DEL DOM
     ====================================================================== */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const padNumber = (value) => String(value).padStart(2, '0');

  /* 03. AVISOS EFÍMEROS (TOAST)
     ====================================================================== */
  class Toast {
    constructor(root, messageNode) {
      this.root = root;
      this.messageNode = messageNode;
      this.timer = null;
    }

    show(message, duration = 3800) {
      if (!this.root || !this.messageNode) return;
      window.clearTimeout(this.timer);
      this.messageNode.textContent = message;
      this.root.classList.add('is-visible');
      this.timer = window.setTimeout(() => {
        this.root.classList.remove('is-visible');
      }, duration);
    }
  }

  /* 04. REPRODUCTOR DE MÚSICA (MUSICPLAYER)
     ------------------------------------------------------------------------
     La música solo comienza con una acción de la persona (política de
     reproducción automática de los navegadores). Todos los botones con
     [data-music-toggle] comparten el mismo estado.
     ---------------------------------------------------------------------- */
  class MusicPlayer {
    constructor(audio, toggles, toast) {
      this.audio = audio;
      this.toggles = toggles;
      this.toast = toast;
      this.preferredVolume = 0.72;
      this.fadeFrame = null;
      this.pending = false;
      this.playing = false;
      this.wantsPlay = false;
      this.recovering = false;
      this.lastTime = 0;
      this.lastProgressAt = performance.now();

      if (!this.audio) return;
      this.audio.volume = this.preferredVolume;
      this.audio.loop = true;

      this.toggles.forEach((button) => {
        button.addEventListener('click', () => this.toggle());
      });

      this.audio.addEventListener('play', () => this.setUI(true));
      this.audio.addEventListener('pause', () => this.setUI(false));
      this.audio.addEventListener('ended', () => {
        if (!this.wantsPlay) return;
        this.audio.currentTime = 0;
        this.audio.play().catch(() => {});
      });
      this.audio.addEventListener('error', () => {
        this.pending = false;
        this.wantsPlay = false;
        this.setUI(false);
        this.toast.show('No se pudo cargar la música. Comprueba que navidad.mp3 esté junto a la página.', 5000);
      });

      // Si el audio se corta o el navegador lo suspende, se retoma solo.
      ['stalled', 'waiting', 'suspend'].forEach((eventName) => {
        this.audio.addEventListener(eventName, () => this.recoverPlayback());
      });
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) this.recoverPlayback();
      });

      // Vigilante: si la reproducción se congela, la destraba.
      this.watchTimer = window.setInterval(() => this.watchPlayback(), 1500);
    }

    recoverPlayback() {
      if (!this.wantsPlay || !this.audio || this.audio.error) return;
      if (!this.audio.paused) return;
      this.audio.play().then(() => {
        this.lastTime = this.audio.currentTime;
        this.lastProgressAt = performance.now();
      }).catch(() => {});
    }

    watchPlayback() {
      if (!this.wantsPlay || !this.audio || this.audio.error) return;
      const now = performance.now();

      if (this.audio.paused) {
        this.recoverPlayback();
        this.lastTime = this.audio.currentTime;
        this.lastProgressAt = now;
        return;
      }

      const current = this.audio.currentTime;
      if (Math.abs(current - this.lastTime) > 0.02) {
        this.lastTime = current;
        this.lastProgressAt = now;
        return;
      }

      // La pista lleva varios segundos en el mismo punto: se empuja suavemente.
      if (now - this.lastProgressAt > 3500) {
        this.lastProgressAt = now;
        try {
          this.audio.currentTime = Math.min(current + 0.05, Math.max(this.audio.duration - 0.1, 0));
        } catch (error) {
          // Si el audio aún no permite mover el tiempo, se reintenta en el próximo ciclo.
        }
        if (this.audio.paused) this.recoverPlayback();
      }
    }

    async toggle() {
      if (!this.audio || this.pending) return;
      if (this.audio.paused) {
        await this.play();
      } else {
        this.pause();
      }
    }

    async play() {
      this.pending = true;
      this.wantsPlay = true;
      this.cancelFade();
      this.audio.volume = 0;

      try {
        await this.audio.play();
        this.setUI(true);
        this.fadeTo(this.preferredVolume, 900);
        this.lastTime = this.audio.currentTime;
        this.lastProgressAt = performance.now();
      } catch (error) {
        this.wantsPlay = false;
        this.audio.volume = this.preferredVolume;
        this.setUI(false);
        this.toast.show('El navegador no permitió reproducir el audio. Intenta de nuevo con otro toque.', 4600);
      } finally {
        this.pending = false;
      }
    }

    pause() {
      this.wantsPlay = false;
      this.cancelFade();
      this.audio.pause();
      this.audio.volume = this.preferredVolume;
      this.setUI(false);
    }

    fadeTo(target, duration) {
      this.cancelFade();
      const startVolume = this.audio.volume;
      const startTime = performance.now();

      const step = (now) => {
        const progress = clamp((now - startTime) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - progress, 2);
        this.audio.volume = clamp(startVolume + (target - startVolume) * eased, 0, 1);
        if (progress < 1) {
          this.fadeFrame = window.requestAnimationFrame(step);
        } else {
          this.fadeFrame = null;
        }
      };

      this.fadeFrame = window.requestAnimationFrame(step);
    }

    cancelFade() {
      if (this.fadeFrame !== null) {
        window.cancelAnimationFrame(this.fadeFrame);
        this.fadeFrame = null;
      }
    }

    setUI(isPlaying) {
      this.playing = isPlaying;
      this.toggles.forEach((button) => {
        button.classList.toggle('is-playing', isPlaying);
        button.setAttribute('aria-pressed', String(isPlaying));
        button.setAttribute('aria-label', isPlaying ? 'Pausar música navideña' : 'Activar música navideña');
        const label = button.querySelector('[data-music-label]');
        if (label) label.textContent = isPlaying ? 'Sonando' : 'Música';
      });
    }
  }

  /* 05. CABECERA Y MENÚ PLEGABLE (HEADERCONTROLLER)
     ====================================================================== */
  class HeaderController {
    constructor(header, nav, menuButton, links) {
      this.header = header;
      this.nav = nav;
      this.menuButton = menuButton;
      this.links = links;
      this.isOpen = false;
      this.desktopQuery = window.matchMedia('(min-width: 1100px)');

      if (!this.header || !this.nav || !this.menuButton) return;

      this.menuButton.addEventListener('click', () => this.setOpen(!this.isOpen));

      this.nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) this.setOpen(false);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && this.isOpen) {
          this.setOpen(false);
          this.menuButton.focus();
        }
      });

      document.addEventListener('pointerdown', (event) => {
        if (!this.isOpen) return;
        if (this.nav.contains(event.target) || this.menuButton.contains(event.target)) return;
        this.setOpen(false);
      });

      const handleBreakpointChange = (event) => {
        if (event.matches) this.setOpen(false);
      };

      if (typeof this.desktopQuery.addEventListener === 'function') {
        this.desktopQuery.addEventListener('change', handleBreakpointChange);
      } else if (typeof this.desktopQuery.addListener === 'function') {
        this.desktopQuery.addListener(handleBreakpointChange);
      }
    }

    setOpen(isOpen) {
      if (!this.header) return;
      this.isOpen = isOpen;
      this.nav.classList.toggle('is-open', isOpen);
      this.header.classList.toggle('is-menu-open', isOpen);
      this.menuButton.setAttribute('aria-expanded', String(isOpen));
      this.menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    }
  }

  /* 06. PROGRESO DE LECTURA (SCROLLCHROME)
     ====================================================================== */
  class ScrollChrome {
    constructor(header, progressBar) {
      this.header = header;
      this.progressBar = progressBar;
      this.ticking = false;
      this.update = this.update.bind(this);

      window.addEventListener('scroll', () => {
        if (this.ticking) return;
        this.ticking = true;
        window.requestAnimationFrame(() => {
          this.update();
          this.ticking = false;
        });
      }, { passive: true });

      window.addEventListener('resize', this.update, { passive: true });
      this.update();
    }

    update() {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      if (this.header) {
        this.header.classList.toggle('is-scrolled', scrollY > 24);
      }
      if (this.progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;
        this.progressBar.style.transform = `scaleX(${progress})`;
      }
    }
  }

  /* 07. SECCIÓN ACTIVA (SECTIONSPY)
     ====================================================================== */
  class SectionSpy {
    constructor(sections, links) {
      this.sections = sections;
      this.links = links;
      this.activeId = '';

      if (!sections.length || !links.length) return;

      if (!('IntersectionObserver' in window)) {
        this.setActive('inicio');
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) this.setActive(entry.target.id);
        });
      }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

      sections.forEach((section) => observer.observe(section));
    }

    setActive(id) {
      if (!id || id === this.activeId) return;
      this.activeId = id;
      this.links.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }
  }

  /* 08. APARICIÓN DE CONTENIDO (REVEALOBSERVER)
     ====================================================================== */
  class RevealObserver {
    constructor(elements) {
      this.elements = elements;
      if (!elements.length) return;

      if (!('IntersectionObserver' in window)) {
        elements.forEach((element) => element.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

      elements.forEach((element) => observer.observe(element));
    }
  }

  /* 09. FONDO INTERACTIVO (AMBIENTBACKGROUND)
     ------------------------------------------------------------------------
     Dibuja una red de partículas que evocan estrellas y copos de nieve.
     Reacciona al puntero, se adapta al tamaño de la pantalla, se detiene
     cuando la pestaña no está visible y respeta "reducir movimiento".
     ---------------------------------------------------------------------- */
  class AmbientBackground {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.disabled = !this.ctx;
      this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reduced = this.motionQuery.matches;
      this.particles = [];
      this.bursts = [];
      this.palette = [
        { r: 248, g: 243, b: 233 },
        { r: 244, g: 208, b: 138 },
        { r: 168, g: 226, b: 206 }
      ];
      this.burstPalette = ['#f4d08a', '#f8dfb0', '#a8e2ce', '#ec7c86', '#f8f3e9'];
      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.raf = null;
      this.resizeRaf = null;
      this.lastTime = 0;
      this.pointer = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        tx: window.innerWidth / 2,
        ty: window.innerHeight / 2,
        active: false
      };

      if (this.disabled) return;

      this.frame = this.frame.bind(this);
      this.handlePointerMove = this.handlePointerMove.bind(this);
      this.handleResize = this.handleResize.bind(this);
      this.handleVisibility = this.handleVisibility.bind(this);
      this.handleMotionPreference = this.handleMotionPreference.bind(this);

      window.addEventListener('resize', this.handleResize, { passive: true });
      window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', () => {
        this.pointer.active = false;
      }, { passive: true });
      document.addEventListener('visibilitychange', this.handleVisibility);

      if (typeof this.motionQuery.addEventListener === 'function') {
        this.motionQuery.addEventListener('change', this.handleMotionPreference);
      } else if (typeof this.motionQuery.addListener === 'function') {
        this.motionQuery.addListener(this.handleMotionPreference);
      }

      this.resize();
      this.start();
    }

    getTargetCount() {
      if (this.width <= 699) return 30;
      if (this.width <= 1099) return 46;
      if (this.width <= 1499) return 66;
      return 82;
    }

    createParticle(randomY = true) {
      const depth = Math.random();
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : -30,
        vx: (Math.random() - 0.5) * 0.1,
        vy: 0.06 + (1 - depth) * 0.34,
        depth: 0.35 + depth * 0.65,
        radius: 0.7 + Math.random() * 1.65,
        baseAlpha: 0.24 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.35 + Math.random() * 1.1,
        drift: Math.random() * Math.PI * 2,
        driftSpeed: 0.15 + Math.random() * 0.35,
        driftAmp: 8 + Math.random() * 22,
        color: this.palette[Math.floor(Math.random() * this.palette.length)],
        flake: Math.random() < 0.1,
        sparkle: Math.random() < 0.2,
        px: 0,
        py: 0
      };
    }

    seed() {
      const target = this.getTargetCount();
      while (this.particles.length < target) {
        this.particles.push(this.createParticle(true));
      }
      if (this.particles.length > target) {
        this.particles.length = target;
      }
    }

    resize() {
      if (this.disabled) return;
      this.width = Math.max(window.innerWidth, 1);
      this.height = Math.max(window.innerHeight, 1);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.seed();
      if (this.reduced) this.drawStatic();
    }

    handleResize() {
      if (this.resizeRaf !== null) return;
      this.resizeRaf = window.requestAnimationFrame(() => {
        this.resizeRaf = null;
        this.resize();
      });
    }

    handlePointerMove(event) {
      this.pointer.tx = event.clientX;
      this.pointer.ty = event.clientY;
      this.pointer.active = true;
    }

    handleVisibility() {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    }

    handleMotionPreference(event) {
      this.reduced = event.matches;
      this.stop();
      this.bursts = [];
      if (this.reduced) {
        this.drawStatic();
      } else {
        this.lastTime = 0;
        this.start();
      }
    }

    start() {
      if (this.disabled || document.hidden) return;
      if (this.reduced) {
        this.drawStatic();
        return;
      }
      if (this.raf !== null) return;
      this.lastTime = 0;
      this.raf = window.requestAnimationFrame(this.frame);
    }

    stop() {
      if (this.raf !== null) {
        window.cancelAnimationFrame(this.raf);
        this.raf = null;
      }
    }

    frame(timestamp) {
      if (!this.lastTime) this.lastTime = timestamp;
      const elapsed = Math.min(timestamp - this.lastTime, 40);
      this.lastTime = timestamp;
      const dt = elapsed / 16.667;

      this.pointer.x += (this.pointer.tx - this.pointer.x) * 0.055;
      this.pointer.y += (this.pointer.ty - this.pointer.y) * 0.055;

      this.update(dt);
      this.drawBursts(dt);

      if (this.reduced || document.hidden) {
        this.raf = null;
        return;
      }
      this.raf = window.requestAnimationFrame(this.frame);
    }

    update(dt) {
      const ctx = this.ctx;
      const width = this.width;
      const height = this.height;
      const pointer = this.pointer;
      const particles = this.particles;
      const tau = Math.PI * 2;

      ctx.clearRect(0, 0, width, height);

      const offsetX = ((pointer.x - width / 2) / Math.max(width, 1)) * 28;
      const offsetY = ((pointer.y - height / 2) / Math.max(height, 1)) * 18;

      for (const particle of particles) {
        particle.drift += particle.driftSpeed * 0.012 * dt;
        particle.phase += 0.012 * particle.twinkle * dt;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;

        if (particle.x < -60) particle.x = width + 40;
        else if (particle.x > width + 60) particle.x = -40;

        if (particle.y > height + 36) {
          particle.y = -30;
          particle.x = Math.random() * width;
        } else if (particle.y < -60) {
          particle.y = height + 20;
        }

        particle.px = particle.x + offsetX * particle.depth + Math.sin(particle.drift) * particle.driftAmp * particle.depth;
        particle.py = particle.y + offsetY * particle.depth;
      }

      if (pointer.active && dt > 0) {
        const radius = 140;
        const radiusSq = radius * radius;
        for (const particle of particles) {
          const dx = particle.px - pointer.x;
          const dy = particle.py - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > radiusSq || distSq < 0.01) continue;
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / radius) * 0.9 * dt * particle.depth;
          particle.x += (dx / dist) * force;
          particle.y += (dy / dist) * force;
        }
      }

      /* Constelación: líneas tenues entre partículas cercanas */
      const maxDist = 138;
      const maxDistSq = maxDist * maxDist;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          if (dx * dx + dy * dy < maxDistSq) {
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
          }
        }
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(168, 226, 206, 0.095)';
      ctx.stroke();

      /* Partículas */
      for (const particle of particles) {
        const alpha = particle.baseAlpha * (0.72 + 0.28 * Math.sin(particle.phase));
        const { r, g, b } = particle.color;
        const x = particle.px;
        const y = particle.py;

        if (particle.flake) {
          const arm = particle.radius * 2.3;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x - arm * 0.5, y - arm * 0.87);
          ctx.lineTo(x + arm * 0.5, y + arm * 0.87);
          ctx.moveTo(x + arm * 0.5, y - arm * 0.87);
          ctx.lineTo(x - arm * 0.5, y + arm * 0.87);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, particle.radius, 0, tau);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fill();

          if (particle.sparkle) {
            const ray = particle.radius * 2.7;
            ctx.beginPath();
            ctx.moveTo(x - ray, y);
            ctx.lineTo(x + ray, y);
            ctx.moveTo(x, y - ray);
            ctx.lineTo(x, y + ray);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.55).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    drawBursts(dt) {
      if (!this.bursts.length) return;
      const ctx = this.ctx;
      const alive = [];

      for (const piece of this.bursts) {
        piece.life += dt;
        piece.vx *= Math.pow(piece.drag, dt);
        piece.vy = piece.vy * Math.pow(piece.drag, dt) + piece.gravity * dt;
        piece.x += piece.vx * dt;
        piece.y += piece.vy * dt;
        piece.rot += piece.spin * dt;

        const remaining = 1 - piece.life / piece.maxLife;
        if (remaining <= 0 || piece.y > this.height + 40) continue;
        alive.push(piece);

        ctx.save();
        ctx.globalAlpha = clamp(remaining * 1.9, 0, 1);
        ctx.fillStyle = piece.color;
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rot);
        if (piece.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, piece.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-piece.size / 2, -piece.size * 0.28, piece.size, piece.size * 0.56);
        }
        ctx.restore();
      }

      this.bursts = alive;
    }

    drawStatic() {
      if (this.disabled) return;
      this.pointer.x = this.width / 2;
      this.pointer.y = this.height / 2;
      this.pointer.active = false;
      this.update(0);
    }

    celebrate(x, y) {
      if (this.disabled || this.reduced) return;

      const amount = this.width <= 699 ? 46 : 76;
      for (let i = 0; i < amount; i += 1) {
        const angle = -Math.PI * 0.9 + Math.random() * Math.PI * 0.8;
        const speed = 5 + Math.random() * 9;
        this.bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
          vy: Math.sin(angle) * speed - 1.6,
          gravity: 0.2 + Math.random() * 0.1,
          drag: 0.985,
          size: 4 + Math.random() * 5.5,
          color: this.burstPalette[Math.floor(Math.random() * this.burstPalette.length)],
          life: 0,
          maxLife: 95 + Math.random() * 55,
          rot: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.32,
          shape: Math.random() < 0.38 ? 'circle' : 'rect'
        });
      }

      if (this.bursts.length > 420) {
        this.bursts.splice(0, this.bursts.length - 420);
      }

      for (const particle of this.particles) {
        const dx = particle.px - x;
        const dy = particle.py - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 230) {
          const push = (1 - dist / 230) * 2.6;
          particle.vx += (dx / dist) * push * 0.26;
          particle.vy += (dy / dist) * push * 0.16;
        }
      }
    }
  }

  /* 10. GALERÍA DE FOTOGRAFÍAS (PHOTOGALLERY)
     ------------------------------------------------------------------------
     Renderiza las tarjetas a partir de PROFESSOR_PHOTOS usando una plantilla
     HTML reutilizable. La galería no conoce los detalles del visor: solo le
     entrega la colección y el índice de la foto seleccionada.
     ---------------------------------------------------------------------- */
  class PhotoGallery {
    constructor({ grid, template, photos, lightbox, label }) {
      this.grid = grid;
      this.template = template;
      this.photos = photos;
      this.lightbox = lightbox;
      this.label = label;
      if (!this.grid || !this.template || !this.photos.length) return;
      this.render();
    }

    render() {
      const fragment = document.createDocumentFragment();
      const total = this.photos.length;

      this.photos.forEach((photo, index) => {
        const card = this.template.content.firstElementChild.cloneNode(true);
        const trigger = $('.photo-card__trigger', card);
        const image = $('.photo-card__img', card);

        card.classList.add(`photo-card--${photo.shape}`);
        card.setAttribute('role', 'listitem');
        card.dataset.photoId = String(photo.id);

        image.src = photo.src;
        image.alt = photo.alt;
        image.loading = 'eager';
        image.decoding = 'async';
        image.style.setProperty('--photo-position', photo.position);

        $('.photo-card__number', card).textContent = padNumber(index + 1);
        $('.photo-card__text', card).textContent = photo.caption;
        trigger.setAttribute('aria-label', `Ampliar fotografía ${index + 1} de ${total}: ${photo.caption}`);

        trigger.addEventListener('click', () => {
          this.lightbox.open(this.photos, index, trigger, this.label);
        });

        fragment.appendChild(card);
      });

      this.grid.replaceChildren(fragment);
    }
  }

  /* 11. VISOR ACCESIBLE (LIGHTBOX)
     ------------------------------------------------------------------------
     Un único visor sirve tanto para la galería de profesores como para la
     fotografía de los estudiantes. Gestiona foco, teclado, deslizamiento
     táctil y bloqueo del desplazamiento de la página.
     ---------------------------------------------------------------------- */
  class Lightbox {
    constructor(root) {
      this.root = root;
      this.image = $('#lightbox-image');
      this.caption = $('#lightbox-caption');
      this.counter = $('#lightbox-counter');
      this.closeButton = $('.lightbox__close', root);
      this.prevButton = $('#lightbox-prev');
      this.nextButton = $('#lightbox-next');
      this.figure = $('.lightbox__figure', root);
      this.closeTargets = $$('[data-lightbox-close]', root);
      this.items = [];
      this.index = 0;
      this.trigger = null;
      this.label = '';
      this.touchStartX = null;
      this.onKeyDown = this.onKeyDown.bind(this);

      if (!this.root || !this.image) return;

      this.image.removeAttribute('width');
      this.image.removeAttribute('height');

      this.closeTargets.forEach((target) => {
        target.addEventListener('click', () => this.close());
      });
      this.prevButton.addEventListener('click', () => this.show(this.index - 1));
      this.nextButton.addEventListener('click', () => this.show(this.index + 1));

      this.figure.addEventListener('touchstart', (event) => {
        this.touchStartX = event.changedTouches[0].clientX;
      }, { passive: true });

      this.figure.addEventListener('touchend', (event) => {
        if (this.touchStartX === null) return;
        const distance = event.changedTouches[0].clientX - this.touchStartX;
        this.touchStartX = null;
        if (Math.abs(distance) < 48 || this.items.length < 2) return;
        this.show(distance < 0 ? this.index + 1 : this.index - 1);
      }, { passive: true });
    }

    open(items, index, trigger, label = 'Galería') {
      if (!this.root || !items || !items.length) return;
      this.items = items;
      this.index = index;
      this.trigger = trigger || null;
      this.label = label;
      this.root.hidden = false;
      document.body.classList.add('is-locked');
      this.setBackgroundInert(true);
      this.update();
      document.addEventListener('keydown', this.onKeyDown);
      window.requestAnimationFrame(() => {
        if (this.closeButton) this.closeButton.focus();
      });
    }

    close() {
      if (!this.root || this.root.hidden) return;
      this.root.hidden = true;
      document.body.classList.remove('is-locked');
      this.setBackgroundInert(false);
      document.removeEventListener('keydown', this.onKeyDown);
      if (this.trigger && document.contains(this.trigger)) {
        this.trigger.focus();
      }
    }

    show(nextIndex) {
      if (!this.items.length) return;
      const total = this.items.length;
      this.index = ((nextIndex % total) + total) % total;
      this.update();
    }

    update() {
      const item = this.items[this.index];
      if (!item) return;
      const total = this.items.length;

      this.image.classList.remove('is-changing');
      void this.image.offsetWidth;
      this.image.src = item.src;
      this.image.alt = item.alt || '';
      this.image.classList.add('is-changing');

      this.caption.textContent = item.caption || '';
      this.counter.textContent = total > 1
        ? `${this.label} · ${padNumber(this.index + 1)} / ${padNumber(total)}`
        : this.label;

      const hasNavigation = total > 1;
      this.prevButton.hidden = !hasNavigation;
      this.nextButton.hidden = !hasNavigation;
      this.root.setAttribute('aria-label', `${this.label}: ${item.caption || 'fotografía'}`);

      if (hasNavigation) {
        [this.index - 1, this.index + 1].forEach((neighbor) => {
          const neighborItem = this.items[((neighbor % total) + total) % total];
          if (neighborItem) {
            const preload = new Image();
            preload.src = neighborItem.src;
          }
        });
      }
    }

    setBackgroundInert(isInert) {
      [$('.site-header'), $('main'), $('.site-footer')].forEach((element) => {
        if (element) element.inert = isInert;
      });
    }

    onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.close();
      } else if (event.key === 'ArrowRight' && this.items.length > 1) {
        event.preventDefault();
        this.show(this.index + 1);
      } else if (event.key === 'ArrowLeft' && this.items.length > 1) {
        event.preventDefault();
        this.show(this.index - 1);
      } else if (event.key === 'Tab') {
        this.trapFocus(event);
      }
    }

    trapFocus(event) {
      const focusable = $$('button', this.root).filter((button) => !button.hidden && button.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  /* 12. BRINDIS (CELEBRATION)
     ====================================================================== */
  class Celebration {
    constructor(button, background, toast) {
      this.button = button;
      this.background = background;
      this.toast = toast;
      if (!this.button) return;

      this.button.addEventListener('click', (event) => {
        const rect = this.button.getBoundingClientRect();
        const fromKeyboard = event.detail === 0;
        const x = fromKeyboard ? rect.left + rect.width / 2 : event.clientX;
        const y = fromKeyboard ? rect.top + rect.height / 2 : event.clientY;
        this.background.celebrate(x, y);
        this.toast.show(CELEBRATION_MESSAGE, 4800);
      });
    }
  }

  /* 13. SECCIÓN DE INICIO (INTROGATE)
     ------------------------------------------------------------------------
     La página arranca detrás de una portada con el botón «Abrir sorpresa».
     Al pulsarlo, la música empieza de inmediato (dentro del gesto del clic) y
     la página se muestra con una animación de apertura de 5 segundos.
     ---------------------------------------------------------------------- */
  class IntroGate {
    constructor(intro, button, music) {
      this.intro = intro;
      this.button = button;
      this.music = music;
      this.opened = false;

      if (!this.intro || !this.button) return;

      this.lockScroll();
      this.button.addEventListener('click', () => this.open());

      window.setTimeout(() => {
        if (!this.opened && document.body.classList.contains('is-intro')) {
          this.button.focus({ preventScroll: true });
        }
      }, 400);
    }

    open() {
      if (this.opened) return;
      this.opened = true;

      // Se llama directamente dentro del clic para que el navegador permita el audio.
      if (this.music) this.music.play();

      // Primero se despide la portada; la página sigue oculta.
      this.intro.classList.add('is-leaving');
      this.intro.setAttribute('aria-hidden', 'true');
      this.button.disabled = true;

      // Después corre sola la animación de la estrella durante 5 segundos.
      document.body.classList.add('is-opening');

      window.setTimeout(() => {
        this.intro.hidden = true;
      }, 950);

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => this.showPage(), reduceMotion ? 400 : 5000);
    }

    lockScroll() {
      // Sin barra de desplazamiento mientras se ve la portada y la estrella.
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }

    unlockScroll() {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    showPage() {
      // Terminó la estrella: recién ahora se muestra la página, ya colocada arriba.
      const starStage = $('.opening-star');
      if (starStage) starStage.hidden = true;

      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';

      root.classList.remove('is-intro');
      document.body.classList.remove('is-intro', 'is-opening');
      this.unlockScroll();

      // Salto instantáneo al inicio (sin animación de subida).
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      root.scrollTop = 0;
      document.body.scrollTop = 0;

      const main = $('#contenido');
      if (main) {
        main.setAttribute('tabindex', '-1');
        main.focus({ preventScroll: true });
      }

      window.requestAnimationFrame(() => {
        root.style.scrollBehavior = previousScrollBehavior;
      });
    }
  }

  /* 14. ARRANQUE DE LA APLICACIÓN (APP)
     ====================================================================== */
  class App {
    constructor() {
      this.toast = new Toast($('#toast'), $('#toast-message'));
      this.music = new MusicPlayer($('#music'), $$('[data-music-toggle]'), this.toast);
      this.introGate = new IntroGate($('#intro'), $('#intro-open'), this.music);
      this.background = new AmbientBackground($('#ambient-canvas'));
      this.header = new HeaderController($('#site-header'), $('#primary-nav'), $('.menu-toggle'), $$('.nav__link'));
      this.scrollChrome = new ScrollChrome($('#site-header'), $('#scroll-progress-bar'));
      this.sectionSpy = new SectionSpy($$('[data-section]'), $$('.nav__link'));
      this.revealObserver = new RevealObserver($$('[data-reveal]'));
      this.lightbox = new Lightbox($('#lightbox'));

      this.gallery = new PhotoGallery({
        grid: $('#professor-gallery'),
        template: $('#photo-card-template'),
        photos: PROFESSOR_PHOTOS,
        lightbox: this.lightbox,
        label: PROFESSOR_LABEL
      });

      this.bindStaticPhotos();
      this.celebration = new Celebration($('[data-celebrate]'), this.background, this.toast);
      this.setCurrentYear();
    }

    bindStaticPhotos() {
      $$('[data-lightbox-static]').forEach((button) => {
        const key = button.dataset.lightboxStatic;
        const photo = STATIC_PHOTOS[key];
        if (!photo || !this.lightbox) return;
        button.addEventListener('click', () => {
          this.lightbox.open([photo], 0, button, photo.label || 'Galería');
        });
      });
    }

    setCurrentYear() {
      const year = String(new Date().getFullYear());
      $$('[data-year]').forEach((node) => {
        node.textContent = year;
      });
    }
  }

  const startApp = () => {
    new App();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp, { once: true });
  } else {
    startApp();
  }
})();
