/* ==========================================================================
   Orquestador principal del portafolio
   Se ejecuta tras cargar el DOM gracias al atributo defer en index.html
   ========================================================================== */

(function () {
  "use strict";

  const app = window.PortfolioApp;
  if (!app) {
    return;
  }

  /**
   * Inicializa un módulo registrado de forma aislada para no bloquear el resto del sitio.
   * @param {string} moduleName
   * @param {*} [arg]
   */
  function runModule(moduleName, arg) {
    const mod = app.modules && app.modules[moduleName];
    if (!mod || typeof mod.init !== "function") {
      return;
    }

    try {
      mod.init(arg);
    } catch (error) {
      console.error('Error al inicializar el módulo "' + moduleName + '":', error);
    }
  }

  /**
   * Punto de entrada para inicializar la interfaz del portafolio en orden controlado.
   */
  function initPortfolio() {
    runModule("uiControls");

    const data = app.getData();
    runModule("hero", data);
    runModule("projects", data);
    runModule("profile", data);
    runModule("contact", data);
    runModule("cv", data);
  }

  document.addEventListener("DOMContentLoaded", initPortfolio);
})();
