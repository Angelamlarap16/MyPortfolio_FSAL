/* ==========================================================================
   Sección declarativa de contacto y acciones de hoja de vida en Contacto
   ========================================================================== */

(function () {
  "use strict";

  const app = window.PortfolioApp;
  if (!app || !app.dom) {
    return;
  }

  const createEl = app.dom.createEl;
  const buildExternalLink = app.dom.createExternalLink;
  const getSectionContainer = app.dom.getSectionContainer;

  /**
   * Devuelve iconos SVG discretos para los botones de contacto.
   * @param {string} iconKey
   * @returns {string}
   */
  function getContactIconSvg(iconKey) {
    const icons = {
      email:
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
      phone:
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
      github:
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
      linkedin:
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="3"/><line x1="7" y1="10" x2="7" y2="17"/><line x1="7" y1="7" x2="7" y2="7.01"/><path d="M11 17v-4a3 3 0 0 1 6 0v4"/><line x1="11" y1="10" x2="11" y2="17"/></svg>'
    };
    return icons[iconKey] || "";
  }

  /**
   * Construye un botón de contacto con icono, etiqueta y dato visible.
   * @param {object} config
   * @returns {HTMLAnchorElement}
   */
  function buildContactButton(config) {
    const link = createEl(
      "a",
      config.primary ? "contact-button contact-button-primary" : "contact-button"
    );
    link.href = config.href;
    if (config.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    const iconWrap = createEl("span", "contact-button-icon");
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.innerHTML = getContactIconSvg(config.icon);

    const textWrap = createEl("span", "contact-button-text");
    textWrap.appendChild(createEl("span", "contact-button-label", config.label));
    textWrap.appendChild(createEl("span", "contact-button-value", config.value));

    link.appendChild(iconWrap);
    link.appendChild(textWrap);
    return link;
  }

  /**
   * Renderiza la sección CONTÁCTAME con los cuatro canales y la acción de CV.
   * @param {object|null} data
   */
  function renderContact(data) {
    const container = getSectionContainer("contact");
    const contact = data && data.contact;
    if (!container || !contact) {
      return;
    }

    container.innerHTML = "";
    const layout = createEl("div", "contact-layout");
    const grid = createEl("div", "contact-grid");

    const subject = encodeURIComponent(
      contact.emailSubject || "Contacto profesional — Desarrollo Java Full Stack"
    );
    const cleanPhone = String(contact.phone || "").replace(/\s+/g, "");

    const items = [
      {
        label: "Correo",
        value: contact.email,
        href: "mailto:" + contact.email + "?subject=" + subject,
        icon: "email",
        primary: true,
        external: false
      },
      {
        label: "Teléfono",
        value: contact.phone,
        href: "tel:" + cleanPhone,
        icon: "phone",
        primary: false,
        external: false
      },
      {
        label: "GitHub",
        value: contact.githubHandle || "@Angelamlarap16",
        href: contact.github,
        icon: "github",
        primary: false,
        external: true
      },
      {
        label: "LinkedIn",
        value: contact.linkedinLabel || "Angela Lara",
        href: contact.linkedin,
        icon: "linkedin",
        primary: false,
        external: true
      }
    ];

    items.forEach(function (item) {
      if (item.value && item.href) {
        grid.appendChild(buildContactButton(item));
      }
    });

    layout.appendChild(grid);

    const cvConfig = (data && data.cv) || {};
    const cvPanel = createEl("div", "card contact-cv-panel");
    const cvCopy = createEl("div", "contact-cv-copy");
    cvCopy.appendChild(createEl("h3", "", "Hoja de vida orientada a desarrollo"));
    cvCopy.appendChild(
      createEl(
        "p",
        "",
        "Consulta el resumen técnico con perfil, proyectos, habilidades, experiencia y formación listo para imprimir o guardar en PDF."
      )
    );

    const cvActions = createEl("div", "contact-cv-actions");
    const printBtn = createEl(
      "button",
      "button button-secondary button-sm",
      cvConfig.printLabel || "Imprimir / Guardar PDF"
    );
    printBtn.type = "button";
    printBtn.addEventListener("click", function () {
      window.print();
    });
    cvActions.appendChild(printBtn);

    if (cvConfig.pdfUrl) {
      const pdfLabel = cvConfig.pdfLabel || "Abrir CV en PDF";
      const pdfLink = buildExternalLink(
        pdfLabel,
        cvConfig.pdfUrl,
        "button button-primary button-sm"
      );
      pdfLink.setAttribute("aria-label", pdfLabel + " (se abre en una nueva pestaña)");
      cvActions.appendChild(pdfLink);
    }

    cvPanel.appendChild(cvCopy);
    cvPanel.appendChild(cvActions);
    layout.appendChild(cvPanel);

    container.appendChild(layout);
  }

  /**
   * Inicializa la sección declarativa de contacto.
   * @param {object|null} data
   */
  function init(data) {
    renderContact(data);
  }

  app.registerModule("contact", {
    init: init
  });
})();
