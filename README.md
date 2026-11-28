# Portafolio Profesional — Angela María Lara Picón

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=111111)
![Responsive](https://img.shields.io/badge/Diseño-Mobile%20First-6D28D9?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/Despliegue-GitHub%20Pages%20Ready-241242?style=flat-square&logo=github)

Portafolio web orientado a desarrollo **Java Full Stack** (perfil junior / trainee), construido íntegramente con **HTML5, CSS3 y JavaScript puro** bajo una arquitectura modular clásica (sin frameworks ni herramientas de compilación). Funciona tanto en apertura directa local (`file://`) como en despliegue estático en GitHub Pages.

---

## ✨ Características principales

- **Sistema de temas claro y oscuro:** paleta púrpura oscura por defecto y variante clara opcional basadas en tokens CSS semánticos, con persistencia segura en `localStorage` y sincronización de `meta[name="theme-color"]`.
- **Portada animada con control de rendimiento:** título rotativo con efecto máquina de escribir (sin saltos de altura en móvil) y capa sutil de copos en CSS; ambos se pausan automáticamente fuera de pantalla (`IntersectionObserver`), al cambiar de pestaña (`visibilitychange`) o cuando el usuario prefiere movimiento reducido (`prefers-reduced-motion`).
- **Álbum interactivo de proyectos:** carrusel horizontal con `scroll-snap` en móvil (`< 640 px`), grilla adaptable de 2 a 4 columnas en tablet/escritorio y panel de detalle bajo demanda con ilustraciones SVG conceptuales, tecnologías, enlaces y navegación por teclado (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Trayectoria, habilidades y contacto:** secciones declarativas alimentadas desde un archivo de datos centralizado, con enlaces directos (`mailto:` con asunto predefinido, `tel:`, GitHub y LinkedIn).
- **Hoja de vida en PDF y versión imprimible:** acceso directo al CV en PDF y generación dinámica de una versión optimizada para impresión (`Ctrl + P` / botón dedicado) mediante hoja de estilos `media="print"`.
- **Accesibilidad y respaldo sin JavaScript:** marcado semántico, `skip-link`, estados ARIA (`aria-expanded`, `aria-controls`, `aria-current="location"`), foco visible y contenido legible sin JS (`<noscript>` en proyectos y datos base en perfil y contacto).

---

## 🏗️ Arquitectura modular

El proyecto separa estrictamente los **datos**, el **núcleo compartido**, los **módulos de interfaz** y las **capas de estilos**, evitando dependencias externas y garantizando que el fallo aislado de un módulo no bloquee el resto del sitio.

```mermaid
flowchart TD
    HTML["index.html (estructura semántica + defer)"]

    subgraph CSS["Capa de estilos en cascada"]
        T["css/tokens.css (paletas y tokens)"]
        B["css/base.css (reset, chrome y componentes)"]
        S["css/sections.css (secciones y responsive)"]
        P["css/print.css (media=print)"]
        T --> B --> S --> P
    end

    subgraph JS["Capa de ejecución JavaScript"]
        DATA["js/portfolio-data.js (window.PORTFOLIO_DATA)"]
        APP["js/core/app.js (window.PortfolioApp)"]
        UI["js/core/ui-controls.js (tema, menú, scroll, año)"]
        HERO["js/sections/hero.js"]
        PROJ["js/sections/projects.js"]
        PROF["js/sections/profile.js"]
        CONT["js/sections/contact.js"]
        CV["js/features/cv.js"]
        MAIN["js/main.js (orquestador try/catch)"]

        DATA --> APP
        APP --> UI
        APP --> HERO
        APP --> PROJ
        APP --> PROF
        APP --> CONT
        APP --> CV
        UI & HERO & PROJ & PROF & CONT & CV --> MAIN
    end

    HTML --> CSS
    HTML --> JS
```

---

## 📁 Estructura del proyecto

```text
MyPortfolio_FSAL/
├── index.html                  # Documento principal, carga diferida de scripts y respaldo sin JS
├── README.md                   # Documentación del proyecto
├── css/
│   ├── tokens.css              # Paletas oscura/clara, tipografía, espaciados y sombras
│   ├── base.css                # Reset, accesibilidad, header/nav, footer y componentes base
│   ├── sections.css            # Estilos específicos por sección y breakpoints responsive
│   └── print.css               # Reglas exclusivas de impresión (media="print")
├── img/
│   └── angela-hero.jpg         # Recurso gráfico de portada
└── js/
    ├── portfolio-data.js       # Fuente única de datos del portafolio (window.PORTFOLIO_DATA)
    ├── main.js                 # Orquestador de arranque con aislamiento de errores por módulo
    ├── core/
    │   ├── app.js              # Espacio de nombres PortfolioApp, DOM helpers, storage y media query
    │   └── ui-controls.js      # Selector de tema, menú móvil, indicador activo y año del footer
    ├── sections/
    │   ├── hero.js             # Portada: fotografía/monograma, máquina de escribir y copos
    │   ├── projects.js         # Álbum de carátulas, SVG conceptuales y ficha de detalle
    │   ├── profile.js          # Renderizadores de Sobre mí, Experiencia, Habilidades y Formación
    │   └── contact.js          # Canales de contacto y panel de acciones de CV
    └── features/
        └── cv.js               # Enlaces globales de CV y construcción de #cv-imprimible
```

| Carpeta / Archivo | Responsabilidad principal |
| :--- | :--- |
| `index.html` | Estructura semántica, contenido de respaldo accesible y orden de carga (`defer` y cascada CSS). |
| `css/` | Sistema visual desacoplado en tokens, base, secciones e impresión bajo enfoque *mobile-first*. |
| `js/portfolio-data.js` | Centraliza toda la información profesional para facilitar actualizaciones sin tocar la lógica. |
| `js/core/` | Infraestructura compartida (`PortfolioApp`), utilidades DOM/almacenamiento y controles transversales. |
| `js/sections/` | Módulos encapsulados por cada bloque visual de la página. |
| `js/features/` | Funcionalidades transversales como la generación e impresión del CV. |
| `js/main.js` | Coordina la inicialización ordenada de cada módulo registrado dentro de `try/catch`. |

---

## 🛠️ Buenas prácticas aplicadas

- **Separación de datos y presentación:** el contenido profesional reside en `js/portfolio-data.js` sin mezclar HTML ni lógica de interfaz.
- **Encapsulación sin contaminación global:** cada módulo opera dentro de una IIFE en `"use strict"` y se registra bajo un único espacio de nombres (`window.PortfolioApp`).
- **Tolerancia a fallos:** acceso protegido a `localStorage`, aislamiento `try/catch` por módulo en `js/main.js` y respaldos estáticos en `index.html`.
- **CSS *mobile-first* y temático:** variables semánticas centralizadas en `css/tokens.css`, sin colores sueltos en estilos base ni de sección, y hoja de impresión diferida con `media="print"`.
- **Accesibilidad y rendimiento:** navegación completa por teclado, gestión de foco al cerrar paneles/menús, carga diferida (`defer`) y pausa automática de animaciones fuera de vista.

---

## 🚀 Ejecución local

No requiere instalación de dependencias ni proceso de compilación:

1. Clona o descarga este repositorio:
   ```bash
   git clone https://github.com/Angelamlarap16/MyPortfolio_FSAL.git
   ```
2. Abre directamente el archivo `index.html` en tu navegador (doble clic o arrastrándolo a una pestaña), o sírvelo localmente con cualquier servidor estático (por ejemplo, la extensión *Live Server* o `python -m http.server`).

---

## 👩‍💻 Autora

**Angela María Lara Picón** — Desarrolladora Java Full Stack Jr. · Bogotá, Colombia

- **GitHub:** [@Angelamlarap16](https://github.com/Angelamlarap16)
- **LinkedIn:** [Angela Lara](https://www.linkedin.com/in/amlarap16/)
- **Correo:** [angelamlarap16@gmail.com](mailto:angelamlarap16@gmail.com)
