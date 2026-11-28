/* ==========================================================================
   Sección de portada (#portada):
   identidad visual/fotografía, máquina de escribir y capa sutil de copos
   ========================================================================== */

(function () {
  "use strict";

  const app = window.PortfolioApp;
  if (!app || !app.reducedMotion) {
    return;
  }

  let initialized = false;

  /**
   * Muestra la fotografía de portada si existe y es válida;
   * en caso contrario mantiene la composición tipográfica con iniciales.
   * @param {object|null} data
   */
  function initHeroMedia(data) {
    const frame = document.getElementById("hero-frame");
    const monogram = document.getElementById("hero-monogram");
    const imagePath = data && data.profile && data.profile.heroImage;

    if (!frame || !monogram || !imagePath) {
      return;
    }

    const probeImage = new Image();
    probeImage.alt = data.profile.fullName
      ? "Fotografía de " + data.profile.fullName
      : "Fotografía de portada";
    probeImage.className = "hero-photo";

    probeImage.addEventListener("load", function () {
      if (probeImage.naturalWidth > 0) {
        monogram.hidden = true;
        frame.insertBefore(probeImage, frame.querySelector(".hero-location-tag"));
      }
    });

    probeImage.addEventListener("error", function () {
      monogram.hidden = false;
    });

    probeImage.src = imagePath;
  }

  /**
   * Anima las frases del título profesional con efecto de máquina de escribir,
   * mostrando la frase principal al cargar y respetando accesibilidad, rendimiento y movimiento reducido.
   * @param {object|null} data
   */
  function initHeroTypewriter(data) {
    const roleEl = document.getElementById("hero-role");
    const textEl = document.getElementById("hero-role-text");

    if (!roleEl || !textEl) {
      return;
    }

    const defaultPhrases = [
      "Java Full Stack Developer",
      "Desarrollo Web & Diseño Responsivo",
      "Gestión de Bases de Datos y Backend"
    ];

    const configuredPhrases =
      data && data.profile && Array.isArray(data.profile.roles)
        ? data.profile.roles.filter(function (phrase) {
          return typeof phrase === "string" && phrase.trim().length > 0;
        })
        : [];

    const phrases = configuredPhrases.length > 0 ? configuredPhrases : defaultPhrases;
    const staticPhrase =
      (data && data.profile && data.profile.role) || phrases[0] || textEl.textContent.trim();

    const srEl = roleEl.querySelector("[data-hero-role-sr]");
    const ghostEl = roleEl.querySelector("[data-hero-role-ghost]");
    if (srEl) {
      srEl.textContent = staticPhrase;
    }
    if (ghostEl) {
      const longestPhrase = phrases.reduce(function (longest, current) {
        return current.length > longest.length ? current : longest;
      }, staticPhrase);
      ghostEl.textContent = longestPhrase;
    }

    const HOLD_DURATION_MS = 1000;
    const TYPE_STEP_MS = 32;
    const ERASE_STEP_MS = 12;
    const SWITCH_PAUSE_MS = 80;

    const motionQuery = app.reducedMotion.getQuery();

    let timerId = null;
    let isInView = true;
    let isPaused = false;
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let phase = "holding";

    function clearTimer() {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    }

    function scheduleNext(delayMs) {
      clearTimer();
      timerId = window.setTimeout(runStep, delayMs);
    }

    function showStaticRole() {
      clearTimer();
      roleEl.classList.remove("is-typewriter-active", "is-typewriter-paused");
      textEl.textContent = staticPhrase;
    }

    function shouldAnimate() {
      if (motionQuery && motionQuery.matches) {
        return false;
      }
      if (document.hidden || !isInView) {
        return false;
      }
      return true;
    }

    function pauseEffect() {
      if (isPaused) {
        return;
      }
      isPaused = true;
      clearTimer();
      roleEl.classList.add("is-typewriter-paused");
      const currentPhrase = phrases[phraseIndex] || staticPhrase;
      textEl.textContent = currentPhrase;
      charIndex = currentPhrase.length;
      phase = "holding";
    }

    function resumeEffect() {
      if (motionQuery && motionQuery.matches) {
        showStaticRole();
        return;
      }
      if (document.hidden || !isInView || phrases.length < 2) {
        return;
      }

      isPaused = false;
      roleEl.classList.add("is-typewriter-active");
      roleEl.classList.remove("is-typewriter-paused");
      scheduleNext(HOLD_DURATION_MS);
    }

    function runStep() {
      if (!shouldAnimate()) {
        if (motionQuery && motionQuery.matches) {
          showStaticRole();
        } else {
          pauseEffect();
        }
        return;
      }

      const currentPhrase = phrases[phraseIndex];

      if (phase === "holding") {
        phase = "erasing";
        scheduleNext(ERASE_STEP_MS);
        return;
      }

      if (phase === "erasing") {
        charIndex = Math.max(0, charIndex - 1);
        textEl.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex === 0) {
          phraseIndex = (phraseIndex + 1) % phrases.length;
          phase = "typing";
          scheduleNext(SWITCH_PAUSE_MS);
          return;
        }
        scheduleNext(ERASE_STEP_MS);
        return;
      }

      if (phase === "typing") {
        charIndex += 1;
        textEl.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex >= currentPhrase.length) {
          phase = "holding";
          scheduleNext(HOLD_DURATION_MS);
          return;
        }
        scheduleNext(TYPE_STEP_MS);
      }
    }

    if (phrases.length < 2 || (motionQuery && motionQuery.matches)) {
      showStaticRole();
      return;
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          const entry = entries[0];
          isInView = Boolean(entry && entry.isIntersecting);
          if (isInView) {
            resumeEffect();
          } else {
            pauseEffect();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(roleEl);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        pauseEffect();
      } else {
        resumeEffect();
      }
    });

    app.reducedMotion.onChange(motionQuery, function () {
      if (motionQuery && motionQuery.matches) {
        showStaticRole();
      } else {
        phraseIndex = 0;
        charIndex = phrases[0].length;
        phase = "holding";
        textEl.textContent = phrases[0];
        resumeEffect();
      }
    });

    roleEl.classList.add("is-typewriter-active");
    textEl.textContent = phrases[0];
    phraseIndex = 0;
    charIndex = phrases[0].length;
    phase = "holding";

    if (!document.hidden) {
      scheduleNext(HOLD_DURATION_MS);
    } else {
      pauseEffect();
    }
  }

  /**
   * Crea y gestiona una capa sutil y pausada de copos en la portada respetando
   * clic/lectura libres, pausa fuera de vista y preferencia de movimiento reducido.
   */
  function initHeroSnow() {
    const heroSection = document.getElementById("portada");
    const snowLayer = document.getElementById("hero-snow");

    if (!heroSection || !snowLayer) {
      return;
    }

    const motionQuery = app.reducedMotion.getQuery();

    const flakeConfigs = [
      { left: 2, size: 5, opacity: 0.52, duration: 28, delay: -6, driftA: 34, driftB: 16, driftC: 58, color: "var(--text-secondary)" },
      { left: 5, size: 4, opacity: 0.44, duration: 36, delay: -21, driftA: -12, driftB: 28, driftC: 42, color: "var(--accent-link)" },
      { left: 14, size: 6, opacity: 0.46, duration: 31, delay: -12, driftA: -36, driftB: -18, driftC: -56, color: "var(--accent-secondary)" },
      { left: 26, size: 4.5, opacity: 0.42, duration: 39, delay: -28, driftA: 42, driftB: 14, driftC: 66, color: "var(--text-secondary)" },
      { left: 41, size: 5.5, opacity: 0.48, duration: 33, delay: -17, driftA: -44, driftB: -22, driftC: -64, color: "var(--accent-link)" },
      { left: 57, size: 5, opacity: 0.54, duration: 27, delay: -4, driftA: 28, driftB: -16, driftC: 34, color: "var(--accent-secondary)" },
      { left: 61, size: 4, opacity: 0.48, duration: 35, delay: -23, driftA: -26, driftB: 20, driftC: -32, color: "var(--text-secondary)" },
      { left: 78, size: 6, opacity: 0.46, duration: 30, delay: -15, driftA: 48, driftB: 26, driftC: 72, color: "var(--accent-link)" },
      { left: 94, size: 5, opacity: 0.54, duration: 29, delay: -9, driftA: -38, driftB: -14, driftC: -58, color: "var(--accent-secondary)" },
      { left: 97, size: 4, opacity: 0.46, duration: 41, delay: -31, driftA: -24, driftB: 10, driftC: -44, color: "var(--text-secondary)" },
      { left: 3, size: 6, opacity: 0.48, duration: 34, delay: -19, driftA: 52, driftB: 24, driftC: 76, color: "var(--accent-secondary)", desktopOnly: true },
      { left: 19, size: 4, opacity: 0.42, duration: 42, delay: -33, driftA: -34, driftB: 12, driftC: -48, color: "var(--text-secondary)", desktopOnly: true },
      { left: 59, size: 6.5, opacity: 0.5, duration: 26, delay: -14, driftA: -22, driftB: 24, driftC: -12, color: "var(--accent-link)", desktopOnly: true },
      { left: 72, size: 4.5, opacity: 0.44, duration: 38, delay: -25, driftA: 36, driftB: -14, driftC: 54, color: "var(--text-secondary)", desktopOnly: true },
      { left: 88, size: 5.5, opacity: 0.5, duration: 32, delay: -2, driftA: -46, driftB: -20, driftC: -70, color: "var(--accent-link)", desktopOnly: true },
      { left: 96, size: 4.5, opacity: 0.52, duration: 37, delay: -27, driftA: -54, driftB: -28, driftC: -82, color: "var(--accent-secondary)", desktopOnly: true }
    ];

    let isInView = true;

    function renderFlakes() {
      if (snowLayer.childElementCount > 0) {
        return;
      }

      const fragment = document.createDocumentFragment();
      flakeConfigs.forEach(function (cfg) {
        const flake = document.createElement("span");
        flake.className = cfg.desktopOnly
          ? "hero-snowflake hero-snowflake--desktop"
          : "hero-snowflake";
        flake.style.setProperty("--snow-left", cfg.left + "%");
        flake.style.setProperty("--snow-size", cfg.size + "px");
        flake.style.setProperty("--snow-opacity", String(cfg.opacity));
        flake.style.setProperty("--snow-duration", cfg.duration + "s");
        flake.style.setProperty("--snow-delay", cfg.delay + "s");
        flake.style.setProperty("--snow-drift-a", cfg.driftA + "px");
        flake.style.setProperty("--snow-drift-b", cfg.driftB + "px");
        flake.style.setProperty("--snow-drift-c", cfg.driftC + "px");
        flake.style.setProperty("--snow-color", cfg.color);
        fragment.appendChild(flake);
      });
      snowLayer.appendChild(fragment);
    }

    function syncSnowState() {
      const reducedMotion = Boolean(motionQuery && motionQuery.matches);

      if (reducedMotion) {
        snowLayer.hidden = true;
        snowLayer.innerHTML = "";
        heroSection.classList.remove("is-snow-auto-paused");
        return;
      }

      renderFlakes();
      snowLayer.hidden = false;
      heroSection.classList.toggle("is-snow-auto-paused", document.hidden || !isInView);
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          const entry = entries[0];
          isInView = Boolean(entry && entry.isIntersecting);
          syncSnowState();
        },
        { threshold: 0.02 }
      );
      observer.observe(heroSection);
    }

    document.addEventListener("visibilitychange", syncSnowState);

    app.reducedMotion.onChange(motionQuery, syncSnowState);

    syncSnowState();
  }

  /**
   * Inicializa una sola vez los componentes de la portada.
   * @param {object|null} data
   */
  function init(data) {
    if (initialized) {
      return;
    }
    initialized = true;

    initHeroTypewriter(data);
    initHeroSnow();
    initHeroMedia(data);
  }

  app.registerModule("hero", {
    init: init
  });
})();
