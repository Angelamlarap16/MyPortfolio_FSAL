/* ==========================================================================
   Inicialización principal del portafolio
   Se ejecuta tras cargar el DOM gracias al atributo defer en index.html
   ========================================================================== */

(function () {
  "use strict";

  const app = window.PortfolioApp;
  if (!app) {
    return;
  }

  const createEl = app.dom.createEl;
  const buildExternalLink = app.dom.createExternalLink;

  /**
   * Devuelve una ilustración SVG conceptual para proyectos sin captura real.
   * @param {string} conceptKey
   * @returns {string}
   */
  function getProjectConceptSvg(conceptKey) {
    const svgs = {
      tmv:
        '<svg class="project-concept-svg" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
        '<rect x="16" y="16" width="124" height="88" rx="8" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>' +
        '<rect x="28" y="28" width="44" height="28" rx="4" stroke="currentColor" stroke-opacity="0.45"/>' +
        '<rect x="82" y="28" width="44" height="28" rx="4" stroke="currentColor" stroke-opacity="0.45"/>' +
        '<rect x="28" y="66" width="98" height="24" rx="4" stroke="currentColor" stroke-opacity="0.25"/>' +
        '<rect x="152" y="16" width="72" height="88" rx="8" stroke="var(--accent-link)" stroke-opacity="0.65" stroke-width="1.4"/>' +
        '<line x1="164" y1="36" x2="212" y2="36" stroke="var(--accent-link)" stroke-opacity="0.7" stroke-width="2"/>' +
        '<line x1="164" y1="54" x2="202" y2="54" stroke="currentColor" stroke-opacity="0.35" stroke-width="2"/>' +
        '<line x1="164" y1="70" x2="196" y2="70" stroke="currentColor" stroke-opacity="0.35" stroke-width="2"/>' +
        '<rect x="164" y="82" width="48" height="12" rx="4" fill="var(--accent-link)" fill-opacity="0.35"/>' +
        "</svg>",
      "pet-task-planner":
        '<svg class="project-concept-svg" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
        '<rect x="16" y="18" width="64" height="84" rx="7" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>' +
        '<rect x="88" y="18" width="64" height="84" rx="7" stroke="var(--accent-link)" stroke-opacity="0.55" stroke-width="1.4"/>' +
        '<rect x="160" y="18" width="64" height="84" rx="7" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>' +
        '<rect x="24" y="34" width="48" height="18" rx="4" stroke="currentColor" stroke-opacity="0.4"/>' +
        '<rect x="24" y="60" width="48" height="18" rx="4" stroke="currentColor" stroke-opacity="0.25"/>' +
        '<rect x="96" y="34" width="48" height="22" rx="4" stroke="var(--accent-link)" stroke-opacity="0.65"/>' +
        '<path d="M172 44l6 6 12-12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M172 72l6 6 12-12" stroke="currentColor" stroke-opacity="0.6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>",
      "agenda-telefonica-mvc":
        '<svg class="project-concept-svg" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
        '<rect x="20" y="20" width="56" height="32" rx="6" stroke="var(--accent-link)" stroke-opacity="0.65" stroke-width="1.4"/>' +
        '<rect x="92" y="20" width="56" height="32" rx="6" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.4"/>' +
        '<rect x="164" y="20" width="56" height="32" rx="6" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>' +
        '<line x1="76" y1="36" x2="92" y2="36" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>' +
        '<line x1="148" y1="36" x2="164" y2="36" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.4"/>' +
        '<rect x="20" y="66" width="200" height="36" rx="6" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.3"/>' +
        '<line x1="34" y1="80" x2="132" y2="80" stroke="currentColor" stroke-opacity="0.45" stroke-width="2"/>' +
        '<line x1="34" y1="92" x2="178" y2="92" stroke="currentColor" stroke-opacity="0.28" stroke-width="2"/>' +
        "</svg>",
      "qa-con-jest":
        '<svg class="project-concept-svg" viewBox="0 0 240 120" fill="none" aria-hidden="true">' +
        '<rect x="22" y="18" width="196" height="84" rx="8" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.4"/>' +
        '<circle cx="48" cy="42" r="8" stroke="currentColor" stroke-width="1.6"/>' +
        '<path d="M44 42l3 3 5-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="68" y1="42" x2="166" y2="42" stroke="currentColor" stroke-opacity="0.45" stroke-width="2"/>' +
        '<circle cx="48" cy="64" r="8" stroke="currentColor" stroke-width="1.6"/>' +
        '<path d="M44 64l3 3 5-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="68" y1="64" x2="188" y2="64" stroke="currentColor" stroke-opacity="0.45" stroke-width="2"/>' +
        '<circle cx="48" cy="86" r="8" stroke="var(--accent-link)" stroke-width="1.6"/>' +
        '<path d="M48 82v5M48 90h.01" stroke="var(--accent-link)" stroke-width="1.8" stroke-linecap="round"/>' +
        '<line x1="68" y1="86" x2="152" y2="86" stroke="var(--accent-link)" stroke-opacity="0.7" stroke-width="2"/>' +
        "</svg>"
    };

    return svgs[conceptKey] || svgs.tmv;
  }

  /**
   * Construye el contenedor visual del proyecto: captura real o vista conceptual SVG.
   * @param {object} project
   * @returns {HTMLElement}
   */
  function buildProjectMedia(project) {
    const media = createEl("div", "project-media");

    function renderConceptFallback() {
      media.innerHTML = "";
      const concept = createEl("div", "project-concept");
      concept.innerHTML = getProjectConceptSvg(project.conceptKey);
      const badge = createEl("span", "concept-badge", "Vista conceptual");
      concept.appendChild(badge);
      media.appendChild(concept);
    }

    if (project.image) {
      const img = createEl("img", "project-screenshot");
      img.alt = project.imageAlt || "Captura de " + project.name;
      img.loading = "lazy";
      img.addEventListener("error", renderConceptFallback);
      img.src = project.image;
      media.appendChild(img);
    } else {
      renderConceptFallback();
    }

    return media;
  }

  /**
   * Construye una lista de tecnologías si el proyecto tiene tecnologías confirmadas.
   * @param {object} project
   * @returns {HTMLElement|null}
   */
  function buildTechBlock(project) {
    if (!Array.isArray(project.technologies) || project.technologies.length === 0) {
      return null;
    }

    const wrapper = createEl("div", "project-tech-group");
    const label = createEl(
      "p",
      "project-block-label",
      project.technologiesLabel || "Tecnologías"
    );
    const list = createEl("ul", "project-tech-list");

    project.technologies.forEach(function (tech) {
      list.appendChild(createEl("li", "tag", tech));
    });

    wrapper.appendChild(label);
    wrapper.appendChild(list);
    return wrapper;
  }

  /**
   * Construye una tarjeta tipo carátula de álbum con foto (o SVG conceptual) y nombre.
   * @param {object} project
   * @param {number} index
   * @returns {HTMLButtonElement}
   */
  function buildAlbumCard(project, index) {
    const button = createEl("button", "album-card");
    button.type = "button";
    button.id = "album-card-" + project.id;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "project-detail-panel");

    const coverWrap = createEl("span", "album-cover-wrap");
    coverWrap.setAttribute("aria-hidden", "true");

    const discMark = createEl("span", "album-disc-mark", String(index + 1).padStart(2, "0"));
    coverWrap.appendChild(discMark);

    const cover = createEl("span", "album-cover");

    function renderCoverFallback() {
      cover.innerHTML = getProjectConceptSvg(project.conceptKey);
    }

    if (project.image) {
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.addEventListener("error", renderCoverFallback);
      img.src = project.image;
      cover.appendChild(img);
    } else {
      renderCoverFallback();
    }

    coverWrap.appendChild(cover);
    button.appendChild(coverWrap);
    button.appendChild(createEl("span", "album-title", project.name));
    return button;
  }

  /**
   * Crea un bloque de detalle dentro del panel común solo cuando existen datos disponibles.
   * @param {string} title
   * @param {string|string[]} content
   * @returns {HTMLElement|null}
   */
  function buildProjectDetailBlock(title, content) {
    if (!content || (Array.isArray(content) && content.length === 0)) {
      return null;
    }

    const block = createEl("section", "project-detail-block");
    block.appendChild(createEl("p", "project-block-label", title));

    if (Array.isArray(content)) {
      const list = createEl("ul", "project-detail-list");
      content.forEach(function (item) {
        list.appendChild(createEl("li", "", item));
      });
      block.appendChild(list);
    } else {
      block.appendChild(createEl("p", "", content));
    }

    return block;
  }

  /**
   * Actualiza el panel de ficha completa con el proyecto elegido y el botón de salida.
   * @param {HTMLElement} panelEl
   * @param {object} project
   * @param {Function} onClose
   */
  function renderProjectStage(panelEl, project, onClose) {
    panelEl.innerHTML = "";
    panelEl.setAttribute("aria-labelledby", "project-stage-title");

    const topBar = createEl("div", "project-stage-topbar");
    const meta = createEl("div", "project-meta");
    if (project.type) {
      meta.appendChild(createEl("span", "tag", project.type));
    }
    if (project.status) {
      meta.appendChild(createEl("span", "tag tag-sage", project.status));
    }
    topBar.appendChild(meta);

    const exitButton = createEl(
      "button",
      "button button-secondary button-sm",
      "Seguir explorando proyectos"
    );
    exitButton.type = "button";
    exitButton.addEventListener("click", onClose);
    topBar.appendChild(exitButton);
    panelEl.appendChild(topBar);

    const body = createEl("div", "project-stage-body");

    const aside = createEl("div", "project-stage-aside");
    aside.appendChild(buildProjectMedia(project));

    const techBlock = buildTechBlock(project);
    if (techBlock) {
      aside.appendChild(techBlock);
    }

    const actions = createEl("div", "project-actions");
    if (project.demoUrl) {
      actions.appendChild(
        buildExternalLink("Ver demo", project.demoUrl, "button button-primary button-sm")
      );
    }
    if (project.codeUrl) {
      actions.appendChild(
        buildExternalLink(
          "Código en GitHub",
          project.codeUrl,
          project.demoUrl ? "button button-secondary button-sm" : "button button-primary button-sm"
        )
      );
    }
    if (actions.children.length > 0) {
      aside.appendChild(actions);
    }

    const content = createEl("div", "project-stage-content");
    const titleEl = createEl("h3", "project-title", project.name);
    titleEl.id = "project-stage-title";
    content.appendChild(titleEl);
    content.appendChild(createEl("p", "project-description", project.description));

    const details = createEl("div", "project-stage-details");

    const contributionBlock = buildProjectDetailBlock(
      project.contributionTitle || "Mi contribución",
      project.contributions
    );
    if (contributionBlock) {
      details.appendChild(contributionBlock);
    }

    const featuresBlock = buildProjectDetailBlock(
      project.featuresTitle || "Funcionalidades",
      project.features
    );
    if (featuresBlock) {
      details.appendChild(featuresBlock);
    }

    const nextStepsBlock = buildProjectDetailBlock(
      "Próximos pasos conocidos",
      project.nextSteps
    );
    if (nextStepsBlock) {
      details.appendChild(nextStepsBlock);
    }

    if (details.children.length > 0) {
      content.appendChild(details);
    }

    body.appendChild(aside);
    body.appendChild(content);
    panelEl.appendChild(body);
  }

  /**
   * Renderiza el álbum compacto de proyectos y muestra la ficha completa solo al seleccionar uno.
   * @param {object|null} data
   */
  function renderProjects(data) {
    const container = document.querySelector('[data-section-container="projects"]');
    if (!container || !data || !Array.isArray(data.projects) || data.projects.length === 0) {
      return;
    }

    container.innerHTML = "";
    const projects = data.projects;
    let activeIndex = -1;

    const showcase = createEl("div", "projects-showcase");
    showcase.appendChild(
      createEl(
        "p",
        "projects-album-hint",
        "Explora el álbum de proyectos y selecciona el que quieras revisar en detalle."
      )
    );

    const albumTrack = createEl("div", "projects-album-track");
    albumTrack.setAttribute("role", "group");
    albumTrack.setAttribute("aria-label", "Álbum de proyectos");

    const stagePanel = createEl("article", "project-stage");
    stagePanel.id = "project-detail-panel";
    stagePanel.setAttribute("tabindex", "-1");
    stagePanel.hidden = true;

    const cards = projects.map(function (project, index) {
      return buildAlbumCard(project, index);
    });

    function closeProjectDetail(restoreFocus) {
      const previousIndex = activeIndex;
      activeIndex = -1;
      cards.forEach(function (card) {
        card.classList.remove("is-selected");
        card.setAttribute("aria-expanded", "false");
      });
      stagePanel.hidden = true;
      stagePanel.innerHTML = "";

      if (restoreFocus && previousIndex >= 0 && cards[previousIndex]) {
        cards[previousIndex].focus();
      }
    }

    function openProjectDetail(index) {
      if (activeIndex === index && !stagePanel.hidden) {
        closeProjectDetail(false);
        return;
      }

      activeIndex = index;
      cards.forEach(function (card, idx) {
        const isCurrent = idx === activeIndex;
        card.classList.toggle("is-selected", isCurrent);
        card.setAttribute("aria-expanded", String(isCurrent));
      });

      renderProjectStage(stagePanel, projects[activeIndex], function () {
        closeProjectDetail(true);
      });
      stagePanel.hidden = false;

      const prefersReduced = app.reducedMotion.isPreferred();
      stagePanel.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "nearest"
      });
    }

    cards.forEach(function (card, index) {
      card.addEventListener("click", function () {
        openProjectDetail(index);
      });

      card.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          cards[(index + 1) % cards.length].focus();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          cards[(index - 1 + cards.length) % cards.length].focus();
        }
      });

      albumTrack.appendChild(card);
    });

    stagePanel.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !stagePanel.hidden) {
        event.preventDefault();
        closeProjectDetail(true);
      }
    });

    showcase.appendChild(albumTrack);
    showcase.appendChild(stagePanel);
    container.appendChild(showcase);
  }

  /**
   * Punto de entrada para inicializar la interfaz del portafolio.
   */
  function initPortfolio() {
    if (app.modules.uiControls && typeof app.modules.uiControls.init === "function") {
      app.modules.uiControls.init();
    }

    const data = app.getData();
    if (app.modules.hero && typeof app.modules.hero.init === "function") {
      app.modules.hero.init(data);
    }
    renderProjects(data);
    if (app.modules.profile && typeof app.modules.profile.init === "function") {
      app.modules.profile.init(data);
    }
    if (app.modules.contact && typeof app.modules.contact.init === "function") {
      app.modules.contact.init(data);
    }
    if (app.modules.cv && typeof app.modules.cv.init === "function") {
      app.modules.cv.init(data);
    }
  }

  document.addEventListener("DOMContentLoaded", initPortfolio);
})();
