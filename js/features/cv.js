/* ==========================================================================
   Funcionalidad transversal de hoja de vida:
   acciones globales (header/portada) y versión imprimible (#cv-imprimible)
   ========================================================================== */

(function () {
  "use strict";

  const app = window.PortfolioApp;
  if (!app || !app.dom) {
    return;
  }

  const createEl = app.dom.createEl;

  /**
   * Conecta los botones de CV del encabezado y la portada con el PDF o la versión imprimible.
   * @param {object|null} data
   */
  function initCvActions(data) {
    const cvConfig = (data && data.cv) || {};
    const pdfUrl = typeof cvConfig.pdfUrl === "string" ? cvConfig.pdfUrl.trim() : "";
    const targets = [
      document.getElementById("header-cv-action"),
      document.getElementById("hero-cv-action")
    ].filter(Boolean);

    targets.forEach(function (element) {
      if (pdfUrl) {
        element.setAttribute("href", pdfUrl);
        element.setAttribute("target", "_blank");
        element.setAttribute("rel", "noopener noreferrer");
        element.setAttribute(
          "aria-label",
          (cvConfig.pdfLabel || "Abrir CV en PDF") + " (se abre en una nueva pestaña)"
        );
        element.setAttribute("title", "Abrir CV en PDF");
      } else {
        element.setAttribute("aria-label", "Imprimir o guardar CV en PDF");
        element.setAttribute("title", "Imprimir o guardar CV en PDF");
        element.addEventListener("click", function (event) {
          event.preventDefault();
          window.print();
        });
      }
    });
  }

  /**
   * Construye la versión imprimible del CV usando exclusivamente los datos del sitio.
   * @param {object|null} data
   */
  function renderPrintableCv(data) {
    const container = document.getElementById("cv-imprimible");
    if (!container || !data) {
      return;
    }

    const profile = data.profile || {};
    const contact = data.contact || {};
    const about = data.about || {};
    const skills = Array.isArray(data.skills) ? data.skills : [];
    const projects = Array.isArray(data.projects) ? data.projects : [];
    const experience = data.experience || {};
    const education = data.education || {};

    container.innerHTML = "";

    const header = createEl("header", "cv-header");
    header.appendChild(createEl("h1", "cv-name", profile.fullName || "Angela María Lara Picón"));
    header.appendChild(createEl("p", "cv-role", profile.role || "Desarrolladora Java Full Stack"));

    const contactRow = createEl("ul", "cv-contact-row");
    [
      contact.location,
      contact.email,
      contact.phone,
      contact.github ? "GitHub: " + contact.github.replace("https://", "") : "",
      contact.linkedin ? "LinkedIn: " + contact.linkedin.replace("https://www.", "") : ""
    ]
      .filter(Boolean)
      .forEach(function (text) {
        contactRow.appendChild(createEl("li", "", text));
      });
    header.appendChild(contactRow);
    container.appendChild(header);

    if (Array.isArray(about.paragraphs) && about.paragraphs.length > 0) {
      const profileSection = createEl("section", "cv-section");
      profileSection.appendChild(createEl("h2", "cv-section-title", "Perfil"));
      about.paragraphs.forEach(function (text) {
        profileSection.appendChild(createEl("p", "", text));
      });
      container.appendChild(profileSection);
    }

    if (skills.length > 0) {
      const skillsSection = createEl("section", "cv-section");
      skillsSection.appendChild(createEl("h2", "cv-section-title", "Habilidades"));
      skills.forEach(function (group) {
        if (!Array.isArray(group.items) || group.items.length === 0) {
          return;
        }
        const suffix = group.contextTag ? " (" + group.contextTag + ")" : "";
        const line = createEl("p", "");
        const strong = createEl("strong", "", group.category + suffix + ": ");
        line.appendChild(strong);
        line.appendChild(document.createTextNode(group.items.join(", ") + "."));
        skillsSection.appendChild(line);
      });
      container.appendChild(skillsSection);
    }

    if (projects.length > 0) {
      const projectsSection = createEl("section", "cv-section");
      projectsSection.appendChild(createEl("h2", "cv-section-title", "Proyectos y contribuciones"));
      projects.forEach(function (project) {
        const item = createEl("div", "cv-item");
        item.appendChild(createEl("p", "cv-item-title", project.name));
        item.appendChild(
          createEl("p", "cv-item-meta", [project.type, project.status].filter(Boolean).join(" · "))
        );
        item.appendChild(createEl("p", "", project.description));

        const list = createEl("ul", "cv-list");
        if (Array.isArray(project.contributions)) {
          project.contributions.forEach(function (entry) {
            list.appendChild(createEl("li", "", entry));
          });
        }
        if (Array.isArray(project.features)) {
          project.features.forEach(function (entry) {
            list.appendChild(createEl("li", "", entry));
          });
        }
        if (Array.isArray(project.nextSteps)) {
          project.nextSteps.forEach(function (entry) {
            list.appendChild(createEl("li", "", entry));
          });
        }
        if (list.children.length > 0) {
          item.appendChild(list);
        }

        if (Array.isArray(project.technologies) && project.technologies.length > 0) {
          item.appendChild(
            createEl(
              "p",
              "cv-item-meta",
              (project.technologiesLabel || "Tecnologías") + ": " + project.technologies.join(", ")
            )
          );
        }

        const linksText = [project.codeUrl, project.demoUrl].filter(Boolean).join(" | ");
        if (linksText) {
          item.appendChild(createEl("p", "cv-item-meta", linksText));
        }

        projectsSection.appendChild(item);
      });
      container.appendChild(projectsSection);
    }

    const workItems = Array.isArray(experience.work) ? experience.work : [];
    const trainingItems = Array.isArray(experience.trainingProjects)
      ? experience.trainingProjects
      : [];
    if (workItems.length > 0 || trainingItems.length > 0) {
      const expSection = createEl("section", "cv-section");
      expSection.appendChild(createEl("h2", "cv-section-title", "Experiencia"));

      workItems.forEach(function (entry) {
        const item = createEl("div", "cv-item");
        item.appendChild(createEl("p", "cv-item-title", entry.role + " — " + entry.organization));
        item.appendChild(
          createEl(
            "p",
            "cv-item-meta",
            [entry.contextTag, entry.modality, entry.period].filter(Boolean).join(" · ")
          )
        );
        if (Array.isArray(entry.tasks) && entry.tasks.length > 0) {
          const list = createEl("ul", "cv-list");
          entry.tasks.forEach(function (task) {
            list.appendChild(createEl("li", "", task));
          });
          item.appendChild(list);
        }
        expSection.appendChild(item);
      });

      trainingItems.forEach(function (entry) {
        const item = createEl("div", "cv-item");
        item.appendChild(createEl("p", "cv-item-title", entry.role + " — " + entry.organization));
        item.appendChild(
          createEl(
            "p",
            "cv-item-meta",
            [entry.contextTag, entry.period].filter(Boolean).join(" · ")
          )
        );
        if (Array.isArray(entry.highlights) && entry.highlights.length > 0) {
          const list = createEl("ul", "cv-list");
          entry.highlights.forEach(function (highlight) {
            list.appendChild(createEl("li", "", highlight));
          });
          item.appendChild(list);
        }
        expSection.appendChild(item);
      });

      container.appendChild(expSection);
    }

    const primaryEdu = Array.isArray(education.primary) ? education.primary : [];
    const compEdu = Array.isArray(education.complementary) ? education.complementary : [];
    const languages = Array.isArray(profile.languages) ? profile.languages : [];

    if (primaryEdu.length > 0 || compEdu.length > 0 || languages.length > 0) {
      const eduSection = createEl("section", "cv-section");
      eduSection.appendChild(createEl("h2", "cv-section-title", "Formación e idiomas"));

      primaryEdu.concat(compEdu).forEach(function (entry) {
        const details = [entry.program, entry.institution, entry.period].filter(Boolean).join(" — ");
        eduSection.appendChild(createEl("p", "", details));
      });

      if (languages.length > 0) {
        const langText = languages
          .map(function (lang) {
            return lang.name + " (" + lang.level + ")";
          })
          .join(", ");
        eduSection.appendChild(createEl("p", "", "Idiomas: " + langText + "."));
      }

      container.appendChild(eduSection);
    }
  }

  /**
   * Inicializa las acciones de hoja de vida y genera su versión imprimible.
   * @param {object|null} data
   */
  function init(data) {
    initCvActions(data);
    renderPrintableCv(data);
  }

  app.registerModule("cv", {
    init: init
  });
})();
